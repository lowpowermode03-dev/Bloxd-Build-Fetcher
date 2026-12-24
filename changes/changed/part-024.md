# Changed — Bundle Modifications Report (Part 024 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `24 / 87` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (593 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 127. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2203-L2207` → after: `L1276-L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1276-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1276-L1355) · [Before (L2203-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2203-L2207)

```diff
-         warn(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
-           let kV = new VV(GV, FV);
-           return this.messages.push(kV), kV
+         constructor(ii, ui, Ui) {
+           super(ii, ui, Ui, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Wi.p(0, 0, 0), this.cameraRotation = new Wi.l(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, ei.h)(this, Xi, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(ii) {
+           this.getWorldMatrix();
+           const ui = Wi.i.XE[0],
+             Ui = Wi.i.XE[1];
+           return Ui.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Ui, ui), ui.scaleInPlace(ii), this.globalPosition.add(ui)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const ii = this.lockedTarget;
+             ii.computeWorldMatrix().getTranslationToRef(ii.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
+ ... (64 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2209-L2210` → after: `L1357-L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1357-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1357-L1358) · [Before (L2209-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((VV => "warning" === VV.type))
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Wi.d.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 129. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2212-L2213` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1360-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1360-L1361) · [Before (L2212-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return Wi.p.TransformNormalToRef(Wi.p.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 130. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2215-L2225` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1363-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1363-L1364) · [Before (L2215-L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2215-L2225)

```diff
-       }
-       return zG = GV, GV.default = GV, zG
-     }
- 
-     function ZF() {
-       if (GF) return VF;
-       GF = 1;
-       let VV = UF();
-       class GV extends VV {
-         constructor(VV) {
-           super(VV), this.type = "atrule"
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2227-L2228` → after: `L1366-L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1366-L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1366-L1370) · [Before (L2227-L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _computeViewMatrix(ii, ui, Ui) {
+           if (this.aui().useRightHandedSystem ? Wi.d.LookAtRHToRef(ii, ui, Ui, this._viewMatrix) : Wi.d.LookAtLHToRef(ii, ui, Ui, this._viewMatrix), this.parent) {
+             const ii = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(ii, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 132. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2230-L2231` → after: `L1372-L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1372-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1372-L1377) · [Before (L2230-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         createRigCamera(ui, Ui) {
+           if (this.cameraRigMode !== mi.b.RIG_MODE_NONE) {
+             const Ui = new ii(ui, this.position.clone(), this.aui());
+             return Ui.isRigCamera = !0, Ui.rigParent = this, this.cameraRigMode === mi.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Wi.f), Ui._cameraRigParams = {}, Ui.rotationQuaternion = new Wi.f), Ui.mode = this.mode, Ui.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 133. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2234-L2255` → after: `L1475-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1475-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1475-L1482) · [Before (L2234-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2234-L2255)

```diff
-       return VF = GV, GV.default = GV, VV.registerAtRule(GV), VF
-     }
- 
-     function WF() {
-       if (kF) return FF;
-       kF = 1;
-       let VV, GV, FV = UF();
-       class kV extends FV {
-         constructor(VV) {
-           super(VV), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(VV, GV, FV) {
-           let kV = super.normalize(VV);
-           if (GV)
-             if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
-             else if (this.first !== GV)
- ... (6 more removed lines; see GitHub link above)
+       add(ii) {
+         const ui = ii.getSimpleName();
+         this.attached[ui] ? Xi.d.Warn("camera input of type " + ui + " already exists on camera") : (this.attached[ui] = ii, ii.camera = this.camera, ii.checkInputs && (this.checkInputs = this._addCheckInputs(ii.checkInputs.bind(ii))), this.attachedToElement && ii.attachControl(t … [truncated]
+       }
+       remove(ii) {
+         for (const ui in this.attached) {
+           const Ui = this.attached[ui];
+           if (Ui === ii) return Ui.detachControl(), Ui.camera = null, delete this.attached[ui], void this.rebuildInputCheck()
```

#### 134. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2257-L2259` → after: `L1484-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1484-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1484-L1488) · [Before (L2257-L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2257-L2259)

```diff
-         toResult() {
-           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new VV(new GV, this, FV).stringify()
+       }
+       removeByType(ii) {
+         for (const ui in this.attached) {
+           const Ui = this.attached[ui];
+           Ui.getClassName() === ii && (Ui.detachControl(), Ui.camera = null, delete this.attached[ui], this.rebuildInputCheck())
```

#### 135. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2262-L2284` → after: `L1491-L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1491-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1491-L1494) · [Before (L2262-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2262-L2284)

```diff
-       return kV.registerLazyResult = GV => {
-         VV = GV
-       }, kV.registerProcessor = VV => {
-         GV = VV
-       }, FF = kV, kV.default = kV, FV.registerRoot(kV), FF
-     }
- 
-     function vF() {
-       if (lF) return iF;
-       lF = 1;
-       let VV = {
-         comma: GV => VV.split(GV, [","], !0),
-         space: GV => VV.split(GV, [" ", "\n", "\t"]),
-         split(VV, GV, FV) {
-           let kV = [],
-             iV = "",
- ... (7 more removed lines; see GitHub link above)
+       _addCheckInputs(ii) {
+         const ui = this.checkInputs;
+         return () => {
+           ui(), ii()
```

#### 136. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2286-L2297` → after: `L1496-L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1496-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1496-L1504) · [Before (L2286-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2286-L2297)

```diff
-       };
-       return iF = VV, VV.default = VV, iF
-     }
- 
-     function SF() {
-       if (KF) return fF;
-       KF = 1;
-       let VV = UF(),
-         GV = vF();
-       class FV extends VV {
-         constructor(VV) {
-           super(VV), this.type = "rule", this.nodes || (this.nodes = [])
+       }
+       attachInput(ii) {
+         this.attachedToElement && ii.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           ii = !mi.b.ForceAttachControlToAlwaysPreventDefault && ii, this.attachedToElement = !0, this.noPreventDefault = ii;
+           for (const ui in this.attached) this.attached[ui].attachControl(ii)
```

#### 137. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2299-L2300` → after: `L1506-L1516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1506-L1516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1506-L1516) · [Before (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2299-L2300)

```diff
-         get selectors() {
-           return GV.comma(this.selector)
+       }
+       detachElement() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const ui in this.attached) this.attached[ui].detachControl(), ii && (this.attached[ui].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const ii in this.attached) {
+           const ui = this.attached[ii];
+           ui.checkInputs && (this.checkInputs = this._addCheckInputs(ui.checkInputs.bind(ui)))
```

#### 138. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2302-L2305` → after: `L1518-L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1518-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1518-L1527) · [Before (L2302-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2302-L2305)

```diff
-         set selectors(VV) {
-           let GV = this.selector ? this.selector.match(/,\s*/) : null,
-             FV = GV ? GV[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = VV.join(FV)
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(ii) {
+         const ui = {};
+         for (const Ui in this.attached) {
+           const ii = this.attached[Ui],
+             ei = Qi.c.Serialize(ii);
+           ui[ii.getClassName()] = ei
```

#### 139. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2308-L2436` → after: `L1531-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1531-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1531-L1540) · [Before (L2308-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2308-L2436)

```diff
-       return fF = FV, FV.default = FV, VV.registerRule(FV), fF
-     }
- 
-     function PF() {
-       if (IF) return yF;
-       IF = 1;
-       let VV = pF(),
-         GV = function() {
-           if (QG) return hG;
-           QG = 1;
-           const VV = "'".charCodeAt(0),
-             GV = '"'.charCodeAt(0),
-             FV = "\\".charCodeAt(0),
-             kV = "/".charCodeAt(0),
-             iV = "\n".charCodeAt(0),
-             lV = " ".charCodeAt(0),
- ... (113 more removed lines; see GitHub link above)
+       parse(ii) {
+         const ui = ii.inputsmgr;
+         if (ui) {
+           this.clear();
+           for (const ii in ui) {
+             const Ui = zi[ii];
+             if (Ui) {
+               const ei = ui[ii],
+                 Ri = Qi.c.Parse((() => new Ui), ei, null);
+               this.add(Ri)
```

#### 140. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2438-L2455` → after: `L1542-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1542-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1542-L1548) · [Before (L2438-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2438-L2455)

```diff
-           }, hG
-         }(),
-         FV = CF(),
-         kV = ZF(),
-         iV = WF(),
-         lV = SF();
-       const fV = {
-         empty: !0,
-         space: !0
-       };
-       return yF = class {
-         constructor(VV) {
-           this.input = VV, this.root = new iV, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
-             input: VV,
-             start: {
-               column: 1,
- ... (2 more removed lines; see GitHub link above)
+           }
+         } else
+           for (const Ui in this.attached) {
+             const ui = zi[this.attached[Ui].getClassName()];
+             if (ui) {
+               const ei = Qi.c.Parse((() => new ui), ii, null);
+               this.remove(this.attached[Ui]), this.add(ei)
```

#### 141. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2458-L2479` → after: `L1551-L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1551-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1551-L1591) · [Before (L2458-L2479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2458-L2479)

```diff
-         }
-         atrule(VV) {
-           let GV, FV, iV, lV = new kV;
-           lV.name = VV[1].slice(1), "" === lV.name && this.unnamedAtrule(lV, VV), this.init(lV, VV[2]);
-           let fV = !1,
-             KV = !1,
-             yV = [],
-             IV = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (GV = (VV = this.tokenizer.nextToken())[0], "(" === GV || "[" === GV ? IV.push("(" === GV ? ")" : "]") : "{" === GV && IV.length > 0 ? IV.push("}") : GV === IV[IV.length - 1] && IV.pop(), 0 === IV.length) {
-               if (";" === GV) {
-                 lV.source.end = this.Yq(VV[2]), lV.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === GV) {
-                 KV = !0;
- ... (6 more removed lines; see GitHub link above)
+       }
+     }
+     var di = Ui(43633),
+       si = Ui(43552);
+     let Oi = (() => {
+       var ii;
+       let ui, Ui, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi = [],
+         Qi = [],
+         zi = [],
+         Yi = [],
+         Oi = [],
+         ti = [],
+         Ti = [],
+         qi = [],
+         gi = [],
+         ri = [],
+ ... (25 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2481-L2488` → after: `L1593-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1593-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1593-L1595) · [Before (L2481-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2481-L2488)

```diff
-                 this.end(VV);
-                 break
-               }
-               yV.push(VV)
-             } else yV.push(VV);
-             if (this.tokenizer.endOfFile()) {
-               fV = !0;
-               break
+               } else if (-1 !== this.keysUp.indexOf(Ui.keyCode) || -1 !== this.keysDown.indexOf(Ui.keyCode) || -1 !== this.keysLeft.indexOf(Ui.keyCode) || -1 !== this.keysRight.indexOf(Ui.keyCode) || -1 !== this.keysUpward.indexOf(Ui.keyCode) || -1 !== this.keysDownward.indexOf(U … [truncated]
+               const ui = this._keys.indexOf(Ui.keyCode);
+               ui >= 0 && this._keys.splice(ui, 1), ii || Ui.preventDefault()
```

#### 143. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2490-L2498` → after: `L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1597) · [Before (L2490-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2490-L2498)

```diff
-           }
-           lV.raws.between = this.spacesAndCommentsFromEnd(yV), yV.length ? (lV.raws.afterName = this.spacesAndCommentsFromStart(yV), this.raw(lV, "params", yV), fV && (VV = yV[yV.length - 1], lV.source.end = this.Yq(VV[3] || VV[2]), lV.source.end.offset++, this.spaces = lV.raws.b … [truncated]
-         }
-         checkMissedSemicolon(VV) {
-           let GV = this.colon(VV);
-           if (!1 === GV) return;
-           let FV, kV = 0;
-           for (let iV = GV - 1; iV >= 0 && (FV = VV[iV], "space" === FV[0] || (kV += 1, 2 !== kV)); iV--);
-           throw this.input.error("Missed semicolon", "word" === FV[0] ? FV[3] + 1 : FV[2])
+           })))
```

#### 144. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2500-L2508` → after: `L1599-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1599-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1599-L1615) · [Before (L2500-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2500-L2508)

```diff
-         colon(VV) {
-           let GV, FV, kV, iV = 0;
-           for (let [lV, fV] of VV.entries()) {
-             if (GV = fV, FV = GV[0], "(" === FV && (iV += 1), ")" === FV && (iV -= 1), 0 === iV && ":" === FV) {
-               if (kV) {
-                 if ("word" === kV[0] && "progid" === kV[1]) continue;
-                 return lV
-               }
-               this.doubleColon(GV)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const ii = this.camera,
+               ui = ii.movement.input,
+               Ui = ui.getEntry("keyboard", "translate"),
+               ei = ui.getEntry("keyboard", "rotate"),
+               Ri = ei?.sensitivity ?? 1,
+               mi = ii._localDirection.copyFromFloats(0, 0, 0);
+             for (let Wi = 0; Wi < this._keys.length; Wi++) {
+               const ui = this._keys[Wi]; - 1 !== this.keysLeft.indexOf(ui) ? mi.x -= 1 : -1 !== this.keysUp.indexOf(ui) ? mi.z += 1 : -1 !== this.keysRight.indexOf(ui) ? mi.x += 1 : -1 !== this.keysDown.indexOf(ui) ? mi.z -= 1 : -1 !== this.keysUpward.indexOf(ui) ? mi.y += 1 : -1 … [truncated]
+             }
+             if (Ui && (0 !== mi.x || 0 !== mi.y || 0 !== mi.z)) {
+               const ui = ii._computeLocalCameraSpeed() * (Ui.sensitivity ?? 1);
+ ... (1 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2514-L2547` → after: `L1619-L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1619-L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1619-L1643) · [Before (L2514-L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2514-L2547)

```diff
-         comment(VV) {
-           let GV = new FV;
-           this.init(GV, VV[2]), GV.source.end = this.Yq(VV[3] || VV[2]), GV.source.end.offset++;
-           let kV = VV[1].slice(2, -2);
-           if (/^\s*$/.test(kV)) GV.text = "", GV.raws.left = kV, GV.raws.right = "";
-           else {
-             let VV = kV.match(/^(\s*)([^]*\S)(\s*)$/);
-             GV.text = VV[2], GV.raws.left = VV[1], GV.raws.right = VV[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = GV(this.input)
-         }
-         decl(GV, FV) {
-           let kV = new VV;
-           this.init(kV, GV[0][2]);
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
+           const ii = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * ii
+         }
+       }, (() => {
+         const Wi = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         ui = [(0, Ri.z)()], Ui = [(0, Ri.z)()], mi = [(0, Ri.z)()], li = [(0, Ri.z)()], Gi = [(0, Ri.z)()], Ii = [(0, Ri.z)()], vi = [(0, Ri.z)()], Si = [(0, Ri.z)()], Pi = [(0, Ri.z)()], Di = [(0, Ri.z)()], Zi = [(0, Ri.z)()], (0, ei.g)(null, null, ui, {
+ ... (9 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2549-L2560` → after: `L1645-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1645-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1645-L1656) · [Before (L2549-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2549-L2560)

```diff
-             "word" === iV[0] && /\w/.test(iV[1]) && this.unknownWord([iV]), kV.raws.between += iV[1]
-           }
-           "_" !== kV.prop[0] && "*" !== kV.prop[0] || (kV.raws.before += kV.prop[0], kV.prop = kV.prop.slice(1));
-           let fV, KV = [];
-           for (; GV.length && (fV = GV[0][0], "space" === fV || "comment" === fV);) KV.push(GV.shift());
-           this.precheckMissedSemicolon(GV);
-           for (let VV = GV.length - 1; VV >= 0; VV--) {
-             if (iV = GV[VV], "!important" === iV[1].toLowerCase()) {
-               kV.important = !0;
-               let FV = this.stringFrom(GV, VV);
-               FV = this.spacesFromEnd(GV) + FV, " !important" !== FV && (kV.raws.important = FV);
-               break
+           },
+           metadata: Wi
+         }, Xi, Qi), (0, ei.g)(null, null, Ui, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "keysUpward" in ii,
+             get: ii => ii.keysUpward,
+             set: (ii, ui) => {
+               ii.keysUpward = ui
```

#### 147. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2562-L2570` → after: `L1658-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1658-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1658-L1669) · [Before (L2562-L2570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2562-L2570)

```diff
-             if ("important" === iV[1].toLowerCase()) {
-               let FV = GV.slice(0),
-                 iV = "";
-               for (let GV = VV; GV > 0; GV--) {
-                 let VV = FV[GV][0];
-                 if (0 === iV.trim().indexOf("!") && "space" !== VV) break;
-                 iV = FV.pop()[1] + iV
-               }
-               0 === iV.trim().indexOf("!") && (kV.important = !0, kV.raws.important = iV, GV = FV)
+           },
+           metadata: Wi
+         }, zi, Yi), (0, ei.g)(null, null, mi, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "keysDown" in ii,
+             get: ii => ii.keysDown,
+             set: (ii, ui) => {
+               ii.keysDown = ui
```

#### 148. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2572-L2597` → after: `L1671-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1671-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1671-L1801) · [Before (L2572-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2572-L2597)

```diff
-             if ("space" !== iV[0] && "comment" !== iV[0]) break
-           }
-           GV.some((VV => "space" !== VV[0] && "comment" !== VV[0])) && (kV.raws.between += KV.map((VV => VV[1])).join(""), KV = []), this.raw(kV, "value", KV.concat(GV), FV), kV.value.includes(":") && !FV && this.checkMissedSemicolon(GV)
-         }
-         doubleColon(VV) {
-           throw this.input.error("Double colon", {
-             offset: VV[2]
-           }, {
-             offset: VV[2] + VV[1].length
-           })
-         }
-         emptyRule(VV) {
-           let GV = new lV;
-           this.init(GV, VV[2]), GV.selector = "", GV.raws.between = "", this.current = GV
-         }
-         end(VV) {
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: Wi
+         }, Oi, ti), (0, ei.g)(null, null, li, {
+           kind: "field",
+           name: "keysDownward",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "keysDownward" in ii,
+             get: ii => ii.keysDownward,
+             set: (ii, ui) => {
+               ii.keysDownward = ui
+             }
+           },
+           metadata: Wi
+         }, Ti, qi), (0, ei.g)(null, null, Gi, {
+ ... (115 more added lines; see GitHub link above)
```

#### 149. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2599-L2604` → after: `L1803-L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L1803-L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L1803-L1861) · [Before (L2599-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2599-L2604)

```diff
-         Yq(VV) {
-           let GV = this.input.fromOffset(VV);
-           return {
-             column: GV.col,
-             line: GV.line,
-             offset: VV
+         constructor() {
+           let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = ii, this.buttons = (0, ei.h)(this, Wi, [0, 1, 2]), this.angularSensibility = ((0, ei.h)(this, mi), (0, ei.h)(this, li, 2e3)), this._pointerInput = (0, ei.h)(this, Gi), this._previousPosition = null, this.onPointerMovedObservable = new ti.b, this._all … [truncated]
+         }
+         attachControl(ii) {
+           ii = si.f.BackCompatCameraNoPreventDefault(arguments);
+           const ui = this.camera.FX(),
+             Ui = ui.getInputElement();
+           this._pointerInput || (this._pointerInput = ei => {
+             const Ri = ei.event,
+               Wi = "touch" === Ri.pointerType;
+             if (!this.touchEnabled && Wi) return;
+             if (ei.type !== Ti.b.POINTERMOVE && -1 === this.buttons.indexOf(Ri.button)) return;
+             const mi = Ri.target;
+             if (ei.type === Ti.b.POINTERDOWN) {
+               if (Wi && -1 !== this._activePointerId || !Wi && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2607-L2643` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2006-L2007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2006-L2007) · [Before (L2607-L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2607-L2643)

```diff
-         init(VV, GV) {
-           this.current.push(VV), VV.source = {
-             input: this.input,
-             start: this.Yq(GV)
-           }, VV.raws.before = this.spaces, this.spaces = "", "comment" !== VV.type && (this.semicolon = !1)
-         }
-         other(VV) {
-           let GV = !1,
-             FV = null,
-             kV = !1,
-             iV = null,
-             lV = [],
-             fV = VV[1].startsWith("--"),
-             KV = [],
-             yV = VV;
-           for (; yV;) {
- ... (21 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 151. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2645-L2669` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2009-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2009-L2010) · [Before (L2645-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2645-L2669)

```diff
-         parse() {
-           let VV;
-           for (; !this.tokenizer.endOfFile();) switch (VV = this.tokenizer.nextToken(), VV[0]) {
-             case "space":
-               this.spaces += VV[1];
-               break;
-             case ";":
-               this.freeSemicolon(VV);
-               break;
-             case "}":
-               this.end(VV);
-               break;
-             case "comment":
-               this.comment(VV);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(ii) {
+           null === ii && this._wheelXAction !== ki.MoveRelative || (this._wheelXAction = ki.MoveRelative, this._wheelXActionCoordinate = ii)
```

#### 152. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2671-L2684` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2012-L2013) · [Before (L2671-L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(VV, GV, FV, kV) {
-           let iV, lV, KV, yV, IV = FV.length,
-             dV = "",
-             XV = !0;
-           for (let MV = 0; MV < IV; MV += 1) iV = FV[MV], lV = iV[0], "space" !== lV || MV !== IV - 1 || kV ? "comment" === lV ? (yV = FV[MV - 1] ? FV[MV - 1][0] : "empty", KV = FV[MV + 1] ? FV[MV + 1][0] : "empty", fV[yV] || fV[KV] || "," === dV.slice(-1) ? XV = !1 : dV += iV[1] … [truncated]
-           if (!XV) {
-             let kV = FV.reduce(((VV, GV) => VV + GV[1]), "");
-             VV.raws[GV] = {
-               raw: kV,
-               value: dV
-             }
-           }
-           VV[GV] = dV
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== ki.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 153. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2686-L2689` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2015-L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2015-L2016) · [Before (L2686-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2686-L2689)

```diff
-         rule(VV) {
-           VV.pop();
-           let GV = new lV;
-           this.init(GV, VV[0][2]), GV.raws.between = this.spacesAndCommentsFromEnd(VV), this.raw(GV, "selector", VV), this.current = GV
+         set wheelYMoveRelative(ii) {
+           null === ii && this._wheelYAction !== ki.MoveRelative || (this._wheelYAction = ki.MoveRelative, this._wheelYActionCoordinate = ii)
```

#### 154. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2691-L2694` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2018-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2018-L2019) · [Before (L2691-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(VV) {
-           let GV, FV = "";
-           for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV || "comment" === GV);) FV = VV.pop()[1] + FV;
-           return FV
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== ki.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 155. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2696-L2699` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2021-L2022) · [Before (L2696-L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(VV) {
-           let GV, FV = "";
-           for (; VV.length && (GV = VV[0][0], "space" === GV || "comment" === GV);) FV += VV.shift()[1];
-           return FV
+         set wheelZMoveRelative(ii) {
+           null === ii && this._wheelZAction !== ki.MoveRelative || (this._wheelZAction = ki.MoveRelative, this._wheelZActionCoordinate = ii)
```

#### 156. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2701-L2704` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2024-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2024-L2025) · [Before (L2701-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2701-L2704)

```diff
-         spacesFromEnd(VV) {
-           let GV, FV = "";
-           for (; VV.length && (GV = VV[VV.length - 1][0], "space" === GV);) FV = VV.pop()[1] + FV;
-           return FV
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== ki.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 157. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2706-L2720` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2027-L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2027-L2028) · [Before (L2706-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2706-L2720)

```diff
-         stringFrom(VV, GV) {
-           let FV = "";
-           for (let kV = GV; kV < VV.length; kV++) FV += VV[kV][1];
-           return VV.splice(GV, VV.length - GV), FV
-         }
-         unclosedBlock() {
-           let VV = this.current.source.start;
-           throw this.input.error("Unclosed block", VV.line, VV.column)
-         }
-         unclosedBracket(VV) {
-           throw this.input.error("Unclosed bracket", {
-             offset: VV[2]
-           }, {
-             offset: VV[2] + 1
-           })
+         set wheelXRotateRelative(ii) {
+           null === ii && this._wheelXAction !== ki.RotateRelative || (this._wheelXAction = ki.RotateRelative, this._wheelXActionCoordinate = ii)
```

#### 158. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2722-L2727` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2030-L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2030-L2031) · [Before (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2722-L2727)

```diff
-         unexpectedClose(VV) {
-           throw this.input.error("Unexpected }", {
-             offset: VV[2]
-           }, {
-             offset: VV[2] + 1
-           })
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== ki.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 159. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2729-L2734` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2033-L2034) · [Before (L2729-L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2729-L2734)

```diff
-         unknownWord(VV) {
-           throw this.input.error("Unknown word", {
-             offset: VV[0][2]
-           }, {
-             offset: VV[0][2] + VV[0][1].length
-           })
+         set wheelYRotateRelative(ii) {
+           null === ii && this._wheelYAction !== ki.RotateRelative || (this._wheelYAction = ki.RotateRelative, this._wheelYActionCoordinate = ii)
```

#### 160. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2736-L2741` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2036-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2036-L2037) · [Before (L2736-L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2736-L2741)

```diff
-         unnamedAtrule(VV, GV) {
-           throw this.input.error("At-rule without name", {
-             offset: GV[2]
-           }, {
-             offset: GV[2] + GV[1].length
-           })
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== ki.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 161. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2743-L2759` → after: `L2039-L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2039-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2039-L2040) · [Before (L2743-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function HF() {
-       if (XF) return dF;
-       XF = 1;
-       let VV = UF(),
-         GV = PF(),
-         FV = mF();
- 
-       function kV(VV, kV) {
-         let iV = new FV(VV, kV),
-           lV = new GV(iV);
-         try {
-           lV.parse()
-         } catch (fV) {
- ... (1 more removed lines; see GitHub link above)
+         set wheelZRotateRelative(ii) {
+           null === ii && this._wheelZAction !== ki.RotateRelative || (this._wheelZAction = ki.RotateRelative, this._wheelZActionCoordinate = ii)
```

#### 162. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2761-L2823` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2042-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2042-L2043) · [Before (L2761-L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2761-L2823)

```diff
-         return lV.root
-       }
-       return dF = kV, kV.default = kV, VV.registerParse(kV), dF
-     }
- 
-     function nF() {
-       if (LF) return MF;
-       LF = 1;
-       let {
-         isClean: VV,
-         my: GV
-       } = qF(), FV = DF(), kV = TF(), iV = UF(), lV = JF(), fV = (EF(), rF()), KV = HF(), yV = WF();
-       const IV = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== ki.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 163. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2825-L2861` → after: `L2045-L2046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2045-L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2045-L2046) · [Before (L2825-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2825-L2861)

```diff
-       }
- 
-       function RV(GV) {
-         return GV[VV] = !1, GV.nodes && GV.nodes.forEach((VV => RV(VV))), GV
-       }
-       let eV = {};
-       class gV {
-         constructor(VV, FV, kV) {
-           let lV;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof FV || null === FV || "root" !== FV.type && "document" !== FV.type)
-             if (FV instanceof gV || FV instanceof fV) lV = RV(FV.root), FV.map && ("undefined" === typeof kV.map && (kV.map = {}), kV.map.inline || (kV.map.inline = !1), kV.map.prev = FV.map);
-             else {
-               let VV = KV;
-               kV.syntax && (VV = kV.syntax.parse), kV.parser && (VV = kV.parser), VV.parse && (VV = VV.parse);
-               try {
-                 lV = VV(FV, kV)
- ... (21 more removed lines; see GitHub link above)
+         set wheelXMoveScene(ii) {
+           null === ii && this._wheelXAction !== ki.MoveScene || (this._wheelXAction = ki.MoveScene, this._wheelXActionCoordinate = ii)
```

#### 164. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2863-L2864` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2048-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2048-L2049) · [Before (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+         get wheelXMoveScene() {
+           return this._wheelXAction !== ki.MoveScene ? null : this._wheelXActionCoordinate
```

#### 165. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2866-L2873` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2051-L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2051-L2052) · [Before (L2866-L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2866-L2873)

```diff
-         handleError(VV, GV) {
-           let FV = this.result.lastPlugin;
-           try {
-             GV && GV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? FV.postcssVersion : (VV.plugin = FV.postcssPlugin, VV.setMessage())
-           } catch (kV) {
-             console && console.error && console.error(kV)
-           }
-           return VV
+         set wheelYMoveScene(ii) {
+           null === ii && this._wheelYAction !== ki.MoveScene || (this._wheelYAction = ki.MoveScene, this._wheelYActionCoordinate = ii)
```

#### 166. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2875-L2930` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2054-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2054-L2055) · [Before (L2875-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2875-L2930)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let VV = (VV, GV, FV) => {
-             this.listeners[GV] || (this.listeners[GV] = []), this.listeners[GV].push([VV, FV])
-           };
-           for (let GV of this.plugins)
-             if ("object" === typeof GV)
-               for (let FV in GV) {
-                 if (!dV[FV] && /^[A-Z]/.test(FV)) throw new Error(`Unknown event ${FV} in ${GV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!XV[FV])
-                   if ("object" === typeof GV[FV])
-                     for (let kV in GV[FV]) VV(GV, "*" === kV ? FV : FV + "-" + kV.toLowerCase(), GV[FV][kV]);
-                   else "function" === typeof GV[FV] && VV(GV, FV, GV[FV])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
- ... (40 more removed lines; see GitHub link above)
+         get wheelYMoveScene() {
+           return this._wheelYAction !== ki.MoveScene ? null : this._wheelYActionCoordinate
```

#### 167. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2932-L2945` → after: `L2057-L2058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2057-L2058) · [Before (L2932-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2932-L2945)

```diff
-         runOnRoot(VV) {
-           this.result.lastPlugin = VV;
-           try {
-             if ("object" === typeof VV && VV.Once) {
-               if ("document" === this.result.root.type) {
-                 let GV = this.result.root.nodes.map((GV => VV.Once(GV, this.helpers)));
-                 return MV(GV[0]) ? Promise.all(GV) : GV
-               }
-               return VV.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof VV) return VV(this.result.root, this.result)
-           } catch (GV) {
-             throw this.handleError(GV)
-           }
+         set wheelZMoveScene(ii) {
+           null === ii && this._wheelZAction !== ki.MoveScene || (this._wheelZAction = ki.MoveScene, this._wheelZActionCoordinate = ii)
```

#### 168. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2947-L2975` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2060-L2061) · [Before (L2947-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2947-L2975)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let VV = this.result.opts,
-             GV = kV;
-           VV.syntax && (GV = VV.syntax.stringify), VV.stringifier && (GV = VV.stringifier), GV.stringify && (GV = GV.stringify);
-           let iV = new FV(GV, this.result.root, this.result.opts).generate();
-           return this.result.css = iV[0], this.result.map = iV[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let VV of this.plugins) {
-             if (MV(this.runOnRoot(VV))) throw this.getAsyncError()
- ... (13 more removed lines; see GitHub link above)
+         get wheelZMoveScene() {
+           return this._wheelZAction !== ki.MoveScene ? null : this._wheelZActionCoordinate
```

#### 169. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2977-L2978` → after: `L2063-L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2063-L2069) · [Before (L2977-L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2977-L2978)

```diff
-         toString() {
-           return this.css
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.aui().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const ii = Wi.d.Zero();
+           this.camera.getViewMatrix().invertToRef(ii);
+           const ui = Wi.p.Zero();
+           Wi.p.TransformNormalToRef(this._moveRelative, ii, ui), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(ui), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 170. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2980-L2991` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2071-L2072) · [Before (L2980-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2980-L2991)

```diff
-         visitSync(VV, GV) {
-           for (let [kV, iV] of VV) {
-             let VV;
-             this.result.lastPlugin = kV;
-             try {
-               VV = iV(GV, this.helpers)
-             } catch (FV) {
-               throw this.handleError(FV, GV.proxyOf)
-             }
-             if ("root" !== GV.type && "document" !== GV.type && !GV.parent) return !0;
-             if (MV(VV)) throw this.getAsyncError()
-           }
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 171. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L2993-L3013` → after: `L2074-L2086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2074-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2074-L2086) · [Before (L2993-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L2993-L3013)

```diff
-         visitTick(GV) {
-           let FV = GV[GV.length - 1],
-             {
-               node: kV,
-               visitors: iV
-             } = FV;
-           if ("root" !== kV.type && "document" !== kV.type && !kV.parent) return void GV.pop();
-           if (iV.length > 0 && FV.visitorIndex < iV.length) {
-             let [VV, GV] = iV[FV.visitorIndex];
-             FV.visitorIndex += 1, FV.visitorIndex === iV.length && (FV.visitors = [], FV.visitorIndex = 0), this.result.lastPlugin = VV;
-             try {
-               return GV(kV.toProxy(), this.helpers)
-             } catch (fV) {
-               throw this.handleError(fV, kV)
-             }
-           }
- ... (5 more removed lines; see GitHub link above)
+         _updateCameraProperty(ii, ui, Ui) {
+           if (0 === ii) return;
+           if (null === ui || null === Ui) return;
+           let ei = null;
+           switch (ui) {
+             case ki.MoveRelative:
+               ei = this._moveRelative;
+               break;
+             case ki.RotateRelative:
+               ei = this._rotateRelative;
+               break;
+             case ki.MoveScene:
+               ei = this._moveScene
```

#### 172. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3015-L3019` → after: `L2088-L2096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2088-L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2088-L2096) · [Before (L3015-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3015-L3019)

```diff
-           let lV = FV.events;
-           for (; FV.eventIndex < lV.length;) {
-             let GV = lV[FV.eventIndex];
-             if (FV.eventIndex += 1, 0 === GV) return void(kV.nodes && kV.nodes.length && (kV[VV] = !0, FV.iterator = kV.getIterator()));
-             if (this.listeners[GV]) return void(FV.visitors = this.listeners[GV])
+           switch (Ui) {
+             case 0:
+               ei.set(ii, 0, 0);
+               break;
+             case 1:
+               ei.set(0, ii, 0);
+               break;
+             case 2:
+               ei.set(0, 0, ii)
```

#### 173. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3056-L3103` → after: `L2099-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2099-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2099-L2109) · [Before (L3056-L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3056-L3103)

```diff
-         get root() {
-           return this.sync().root
-         }
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
-         }
-       }
-       return gV.registerPostcss = VV => {
-         eV = VV
-       }, MF = gV, gV.default = gV, yV.registerLazyResult(gV), lV.registerLazyResult(gV), MF
-     }
- 
-     function xF() {
-       if (gF) return eF;
-       gF = 1;
-       let VV = function() {
- ... (32 more removed lines; see GitHub link above)
+       }, (() => {
+         const Wi = "function" === typeof Symbol && Symbol.metadata ? Object.create(Di[Symbol.metadata] ?? null) : void 0;
+         ui = [(0, Ri.z)()], Ui = [(0, Ri.z)()], mi = [(0, Ri.z)()], li = [(0, Ri.z)()], Gi = [(0, Ri.z)()], Ii = [(0, Ri.z)()], vi = [(0, Ri.z)()], Si = [(0, Ri.z)()], Pi = [(0, Ri.z)()], (0, ei.g)(ii, null, ui, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelXMoveRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelXMoveRelative = ui
```

#### 174. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3105-L3115` → after: `L2111-L2121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2111-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2111-L2121) · [Before (L3105-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3105-L3115)

```diff
-             then(VV, GV) {
-               return this.async().then(VV, GV)
-             }
-             toString() {
-               return this._css
-             }
-             warnings() {
-               return []
-             }
-             get content() {
-               return this.result.css
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, Ui, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelYMoveRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelYMoveRelative = ui
```

#### 175. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3117-L3118` → after: `L2123-L2133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2123-L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2123-L2133) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3117-L3118)

```diff
-             get css() {
-               return this.result.css
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, mi, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelZMoveRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelZMoveRelative = ui
```

#### 176. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3120-L3121` → after: `L2135-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2135-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2135-L2145) · [Before (L3120-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, li, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelXRotateRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelXRotateRelative = ui
```

#### 177. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3123-L3124` → after: `L2147-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2147-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2147-L2157) · [Before (L3123-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3123-L3124)

```diff
-             get messages() {
-               return []
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, Gi, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelYRotateRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelYRotateRelative = ui
```

#### 178. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3126-L3127` → after: `L2159-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2159-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2159-L2169) · [Before (L3126-L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, Ii, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelZRotateRelative" in ii,
+             set: (ii, ui) => {
+               ii.wheelZRotateRelative = ui
```

#### 179. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3129-L3130` → after: `L2171-L2181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2171-L2181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2171-L2181) · [Before (L3129-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, vi, {
+           kind: "setter",
+           name: "wheelXMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelXMoveScene" in ii,
+             set: (ii, ui) => {
+               ii.wheelXMoveScene = ui
```

#### 180. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3132-L3141` → after: `L2183-L2193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2183-L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2183-L2193) · [Before (L3132-L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3132-L3141)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let VV, GV = FV;
-               try {
-                 VV = GV(this._css, this._opts)
-               } catch (kV) {
-                 this.error = kV
-               }
-               if (this.error) throw this.error;
-               return this._root = VV, VV
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, Si, {
+           kind: "setter",
+           name: "wheelYMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelYMoveScene" in ii,
+             set: (ii, ui) => {
+               ii.wheelYMoveScene = ui
```

#### 181. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3143-L3144` → after: `L2195-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2195-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2195-L2205) · [Before (L3143-L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3143-L3144)

```diff
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
+           },
+           metadata: Wi
+         }, null, Zi), (0, ei.g)(ii, null, Pi, {
+           kind: "setter",
+           name: "wheelZMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "wheelZMoveScene" in ii,
+             set: (ii, ui) => {
+               ii.wheelZMoveScene = ui
```

#### 182. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3146-L3152` → after: `L2207-L2224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2207-L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2207-L2224) · [Before (L3146-L3152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3146-L3152)

```diff
-           }
-           return jF = iV, iV.default = iV, jF
-         }(),
-         GV = nF(),
-         FV = JF(),
-         kV = WF();
-       class iV {
+           },
+           metadata: Wi
+         }, null, Zi), Wi && Object.defineProperty(ii, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Wi
+         })
+       })(), ii
+     })();
+     zi.FreeCameraMouseWheelInput = ji;
+     let ni = (() => {
+       var ii;
+       let ui, Ui, mi = [],
+         li = [],
+         Gi = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3154-L3164` → after: `L2226-L2257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2226-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2226-L2257) · [Before (L3154-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3154-L3164)

```diff
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(VV)
-         }
-         normalize(VV) {
-           let GV = [];
-           for (let FV of VV)
-             if (!0 === FV.postcss ? FV = FV() : FV.postcss && (FV = FV.postcss), "object" === typeof FV && Array.isArray(FV.plugins)) GV = GV.concat(FV.plugins);
-             else if ("object" === typeof FV && FV.postcssPlugin) GV.push(FV);
-           else if ("function" === typeof FV) GV.push(FV);
-           else {
-             if ("object" !== typeof FV || !FV.parse && !FV.stringify) throw new Error(FV + " is not a PostCSS plugin")
+           let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           this.allowMouse = ii, this.touchAngularSensibility = (0, ei.h)(this, mi, 2e5), this.touchMoveSensibility = ((0, ei.h)(this, li), (0, ei.h)(this, Gi, 250)), this.singleFingerRotate = ((0, ei.h)(this, Ii), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+         }
+         attachControl(ii) {
+           ii = si.f.BackCompatCameraNoPreventDefault(arguments);
+           let ui = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = Ui => {
+               const ei = Ui.event,
+                 Ri = "mouse" === ei.pointerType || this._isSafari && "undefined" === typeof ei.pointerType;
+               if (this.allowMouse || !Ri)
+                 if (Ui.type === Ti.b.POINTERDOWN) {
+                   if (ii || ei.preventDefault(), this._pointerPressed.push(ei.pointerId), 1 !== this._pointerPressed.length) return;
+                   ui = {
+                     x: ei.clientX,
+ ... (16 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3168-L3170` → after: `L2260-L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2260-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2260-L2267) · [Before (L3168-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3168-L3170)

```diff
-         process(FV) {
-           let kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || kV.parser || kV.stringifier || kV.syntax ? new GV(this, FV, kV) : new VV(this, FV, kV)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.aui()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const ii = this.camera.FX().getInputElement();
+               ii && ii.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 185. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3172-L3173` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2269-L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2269-L2287) · [Before (L3172-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3172-L3173)

```diff
-         use(VV) {
-           return this.plugins = this.plugins.concat(this.normalize([VV])), this
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const ii = this.camera,
+             ui = ii.movement.input,
+             Ui = ui.getEntry("touch", "rotate"),
+             ei = ui.getEntry("touch", "translate"),
+             Ri = ii._calculateHandednessMultiplier(),
+             mi = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (Ui) {
+             const ui = Ui.sensitivity ?? 1 / this.touchAngularSensibility;
+             ii.cameraRotation.y = this._offsetX * Ri * ui, mi && (ii.cameraRotation.x = -this._offsetY * Ri * ui)
+           }
+           if (!mi && ei) {
+             const ui = ii._computeLocalCameraSpeed(),
+               Ui = ei.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3176-L3247` → after: `L2337-L2338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2337-L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2337-L2338) · [Before (L3176-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3176-L3247)

```diff
-       return eF = iV, iV.default = iV, kV.registerProcessor(iV), FV.registerProcessor(iV), eF
-     }
-     const sF = MG(function() {
-       if (OF) return oF;
-       OF = 1;
-       let VV = oG(),
-         GV = pF(),
-         FV = nF(),
-         kV = UF(),
-         iV = xF(),
-         lV = TF(),
-         fV = function() {
-           if (wF) return YF;
-           wF = 1;
-           let VV = pF(),
-             GV = BF(),
- ... (56 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new Oi), this
```

#### 187. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3249-L3328` → after: `L2340-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2340-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2340-L2342) · [Before (L3249-L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3249-L3328)

```diff
-       return YV.plugin = function(VV, GV) {
-         let FV, kV = !1;
- 
-         function lV() {
-           console && console.warn && !kV && (kV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
+       addMouse() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new qi(ii), this.add(this._mouseInput)), this
```

#### 188. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3330-L3335` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2344-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2344-L2345) · [Before (L3330-L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3330-L3335)

```diff
-       return null == GV || GV.stylesWithHoverClass.set(VV, kV), kV
-     }
- 
-     function bF() {
-       return {
-         stylesWithHoverClass: new Map
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 189. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3337-L3381` → after: `L2347-L2560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2347-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2347-L2560) · [Before (L3337-L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3337-L3381)

```diff
-     }
-     const hF = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       QF = new WeakSet;
- 
-     function Vk(VV) {
-       if (VV.UNSAFE_allowUnprotectedRebuild) return;
-       const GV = VV.doc.defaultView;
-       if (GV && (!QF.has(VV.doc) || ! function(VV) {
-           if (!VV || "IFRAME" !== VV.tagName) return !1;
-           if (!("sandbox" in VV)) return !1;
-           const GV = Array.from(VV.sandbox);
-           return 1 === GV.length && "allow-same-origin" === GV[0]
-         }(GV.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function Gk(VV, GV, FV, kV) {
- ... (29 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new ji, this.add(this._mouseWheelInput)), this
+       }
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       }
+       addTouch() {
+         return this.add(new ni), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Vi = Ni.prototype).addDeviceOrientation ?? (Vi.addDeviceOrientation = (0, fi.h)("FreeCameraInputsManager", "addDeviceOrientation")), (Hi = Ni.prototype).addVirtualJoystick ?? (Hi.addVirtualJoystick = (0, fi.h)("FreeCameraInputsManager", "addVirtualJoystick")), (Ei = Ni.prot … [truncated]
+     var yi = Ui(43334),
+       Ki = Ui(43444);
+     let ci = (() => {
+ ... (198 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3384-L3385` → after: `L2617-L2623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2617-L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2617-L2623) · [Before (L3384-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3384-L3385)

```diff
-             iV || (VV += GV.length), GV = fV.substring(KV, VV), KV = VV
-           } else FV && (GV = fV.substring(KV)); - 1 !== IV && (GV = GV.substring(IV)), kV && (-1 !== IV || GV.endsWith("0p") && kV.startsWith("x")) && (IV = kV.indexOf("}"), -1 !== IV && (IV += 1, GV += kV.substring(0, IV))), VV.textContent = GV
+           }
+           let Ui = ii.getWorldMatrix();
+           ii.nonUniformScaling && (ei.i.Matrix[0].aii(Ui), Ui = ei.i.Matrix[0], Ui.setTranslationFromFloats(0, 0, 0), Ui.invert(), Ui.transposeToRef(ei.i.Matrix[1]), Ui = ei.i.Matrix[1]), ei.p.TransformNormalToRef(ui, Ui, ui)
+         };
+         if (ii && Ii(this.pickedMesh, Ui), this.ray) {
+           const ui = ei.i.XE[0].aii(Ui);
+           ii || Ii(this.pickedMesh, ui), ei.p.Dot(ui, this.ray.direction) > 0 && Ui.negateInPlace()
```

#### 191. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3387` → after: `L2625-L2638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2625-L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2625-L2638) · [Before (L3387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3387)

```diff
-       }(VV, FV, lV, fV) : (lV && (FV = zF(FV, fV)), GV.appendChild(iV.createTextNode(FV)))
+         return Ui.normalize(), Ui
+       }
+       getTextureCoordinates() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri.g.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(ii)) return null;
+         const ui = this.pickedMesh.WUi();
+         if (!ui) return null;
+         const Ui = this.pickedMesh.getVerticesData(ii);
+         if (!Ui) return null;
+         let Wi = ei.l.FromArray(Ui, 2 * ui[3 * this.faceId]),
+           mi = ei.l.FromArray(Ui, 2 * ui[3 * this.faceId + 1]),
+           li = ei.l.FromArray(Ui, 2 * ui[3 * this.faceId + 2]);
+         return Wi = Wi.scale(this.bu), mi = mi.scale(this.bv), li = li.scale(1 - this.bu - this.bv), new ei.l(Wi.x + mi.x + li.x, Wi.y + mi.y + li.y)
+       }
```

#### 192. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3389-L3440` → after: `L2640-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2640-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2640-L2694) · [Before (L3389-L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3389-L3440)

```diff
- 
-     function Fk(VV, GV) {
-       var FV;
-       const {
-         doc: kV,
-         hackCss: iV,
-         cache: lV
-       } = GV;
-       switch (VV.type) {
-         case yV.Document:
-           return kV.implementation.createDocument(null, "", null);
-         case yV.DocumentType:
-           return kV.implementation.createDocumentType(VV.name || "html", VV.publicId, VV.systemId);
-         case yV.Element: {
-           const iV = function(VV) {
-             let GV = NF[VV.tagName] ? NF[VV.tagName] : VV.tagName;
- ... (36 more removed lines; see GitHub link above)
+   },
+   43787: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => ei
+     });
+     let ei = !1
+   },
+   43703: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Pi
+     });
+     var ei = Ui(43425),
+       Ri = Ui(43414),
+       Wi = Ui(43423);
+     class mi {
+       constructor(ii, ui, Ui) {
+ ... (39 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3442-L3478` → after: `L2696-L2760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2696-L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2696-L2760) · [Before (L3442-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3442-L3478)

```diff
-             if ("canvas" === iV && "rr_dataURL" === GV) {
-               const VV = kV.createElement("img");
-               VV.onload = () => {
-                 const GV = lV.getContext("2d");
-                 GV && GV.drawImage(VV, 0, 0, VV.width, VV.height)
-               }, VV.src = FV.toString(), lV.RRNodeType && (lV.rr_dataURL = FV.toString())
-             } else if ("img" === iV && "rr_dataURL" === GV) {
-               const GV = lV;
-               GV.currentSrc.startsWith("data:") || (GV.setAttribute("rrweb-original-src", VV.attributes.src), GV.src = FV.toString())
-             }
-             if ("rr_width" === GV) lV.style.setProperty("width", FV.toString());
-             else if ("rr_height" === GV) lV.style.setProperty("height", FV.toString());
-             else if ("rr_mediaCurrentTime" === GV && "number" === typeof FV) lV.currentTime = FV;
-             else if ("rr_mediaState" === GV) switch (FV) {
-               case "played":
-                 lV.play().catch((VV => console.warn("media playback error", VV)));
- ... (21 more removed lines; see GitHub link above)
+             Ri.p.TransformCoordinatesToRef(mi[ei], ii, li), ui.minimizeInPlace(li), Ui.maximizeInPlace(li)
+           }
+           Ui.subtractToRef(ui, this.extendSizeWorld).scaleInPlace(.5), Ui.addToRef(ui, this.centerWorld).scaleInPlace(.5)
+         }
+         Ri.p.FromArrayToRef(ii.m, 0, ei[0]), Ri.p.FromArrayToRef(ii.m, 4, ei[1]), Ri.p.FromArrayToRef(ii.m, 8, ei[2]), this._worldMatrix = ii
+       }
+       isInFrustum(ii) {
+         return mi.IsInFrustum(this.vectorsWorld, ii)
+       }
+       isCompletelyInFrustum(ii) {
+         return mi.IsCompletelyInFrustum(this.vectorsWorld, ii)
+       }
+       intersectsPoint(ii) {
+         const ui = this.minimumWorld,
+           Ui = this.maximumWorld,
+           ei = ui.x,
+ ... (49 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3480-L3523` → after: `L2762-L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2762-L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2762-L2770) · [Before (L3480-L3523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3480-L3523)

```diff
-     }
- 
-     function kk(VV, GV) {
-       const {
-         doc: FV,
-         mirror: kV,
-         skipChild: iV = !1,
-         hackCss: lV = !0,
-         afterAppend: fV,
-         cache: KV
-       } = GV;
-       if (kV.has(VV.id)) {
-         const GV = kV.QJ(VV.id),
-           FV = kV.getMeta(GV);
-         if (dV = VV, (IV = FV) && dV && IV.type === dV.type && (IV.type === yV.Document ? IV.compatMode === dV.compatMode : IV.type === yV.DocumentType ? IV.name === dV.name && IV.publicId === dV.publicId && IV.systemId === dV.systemId : IV.type === yV.Comment || IV.type === yV.T … [truncated]
-       }
- ... (28 more removed lines; see GitHub link above)
+       static IsInFrustum(ii, ui) {
+         for (let Ui = 0; Ui < 6; ++Ui) {
+           let ei = !0;
+           const Ri = ui[Ui];
+           for (let ui = 0; ui < 8; ++ui)
+             if (Ri.dotCoordinate(ii[ui]) >= 0) {
+               ei = !1;
+               break
+             } if (ei) return !1
```

#### 195. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3525` → after: `L2772-L2773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2772-L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2772-L2773) · [Before (L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3525)

```diff
-       return XV
+         return !0
+       }
```

#### 196. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3527-L3560` → after: `L2775-L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2775-L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2775-L2833) · [Before (L3527-L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3527-L3560)

```diff
- 
-     function ik(VV, GV) {
-       Vk(GV);
-       const {
-         doc: FV,
-         onVisit: kV,
-         hackCss: iV = !0,
-         afterAppend: lV,
-         cache: fV,
-         mirror: KV = new TV
-       } = GV, IV = kk(VV, {
-         doc: FV,
-         mirror: KV,
-         skipChild: !1,
-         hackCss: iV,
-         afterAppend: lV,
- ... (18 more removed lines; see GitHub link above)
+     mi._TmpVector3 = (0, ei.b)(3, Ri.p.Zero);
+     class li {
+       constructor(ii, ui, Ui) {
+         this.center = Ri.p.Zero(), this.centerWorld = Ri.p.Zero(), this.minimum = Ri.p.Zero(), this.maximum = Ri.p.Zero(), this.reConstruct(ii, ui, Ui)
+       }
+       reConstruct(ii, ui, Ui) {
+         this.minimum.aii(ii), this.maximum.aii(ui);
+         const ei = Ri.p.Distance(ii, ui);
+         ui.addToRef(ii, this.center).scaleInPlace(.5), this.radius = .5 * ei, this._update(Ui || Ri.d.IdentityReadOnly)
+       }
+       scale(ii) {
+         const ui = li._TmpVector3,
+           Ui = this.maximum.subtractToRef(this.minimum, ui[0]),
+           ei = Ui.length();
+         Ui.normalizeFromLength(ei);
+         const Ri = ei * ii,
+ ... (43 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3562-L3579` → after: `L2835-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2835-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2835-L2852) · [Before (L3562-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3562-L3579)

```diff
-     var lk = Object.defineProperty,
-       fk = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? lk(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV),
-       Kk = Object.defineProperty,
-       yk = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? Kk(VV, GV, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: FV
-       }) : VV[GV] = FV)(VV, "symbol" !== typeof GV ? GV + "" : GV, FV);
-     Date.now().toString();
-     let Ik = class {
- ... (2 more removed lines; see GitHub link above)
+     li._TmpVector3 = (0, ei.b)(3, Ri.p.Zero);
+     const Gi = {
+         min: 0,
+         max: 0
+       },
+       Ii = {
+         min: 0,
+         max: 0
+       },
+       vi = (ii, ui, Ui) => {
+         const ei = Ri.p.Dot(ui.centerWorld, ii),
+           Wi = Math.abs(Ri.p.Dot(ui.directions[0], ii)) * ui.extendSize.x + Math.abs(Ri.p.Dot(ui.directions[1], ii)) * ui.extendSize.y + Math.abs(Ri.p.Dot(ui.directions[2], ii)) * ui.extendSize.z;
+         Ui.min = ei - Wi, Ui.max = ei + Wi
+       },
+       Si = (ii, ui, Ui) => (vi(ii, ui, Gi), vi(ii, Ui, Ii), !(Gi.min > Ii.max || Ii.min > Gi.max));
+     class Pi {
+ ... (2 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3581-L3584` → after: `L2854-L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2854-L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2854-L2855) · [Before (L3581-L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3581-L3584)

```diff
-       getId(VV) {
-         var GV;
-         if (!VV) return -1;
-         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
+       reConstruct(ii, ui, Ui) {
+         this.boundingBox.reConstruct(ii, ui, Ui), this.boundingSphere.reConstruct(ii, ui, Ui)
```

#### 199. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3586-L3587` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2857-L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2857-L2858) · [Before (L3586-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3586-L3587)

```diff
-       QJ(VV) {
-         return this.idNodeMap.get(VV) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 200. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3589-L3590` → after: `L2860-L2861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2860-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2860-L2861) · [Before (L3589-L3590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 201. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3592-L3593` → after: `L2863-L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2863-L2864) · [Before (L3592-L3593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3592-L3593)

```diff
-       getMeta(VV) {
-         return this.nodeMetaMap.get(VV) || null
+       get isLocked() {
+         return this._isLocked
```

#### 202. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3595-L3597` → after: `L2866-L2867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2866-L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2866-L2867) · [Before (L3595-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3595-L3597)

```diff
-       removeNodeFromMap(VV) {
-         const GV = this.getId(VV);
-         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
+       set isLocked(ii) {
+         this._isLocked = ii
```

#### 203. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3599-L3600` → after: `L2869-L2870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2869-L2870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2869-L2870) · [Before (L3599-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3599-L3600)

```diff
-       has(VV) {
-         return this.idNodeMap.has(VV)
+       update(ii) {
+         this._isLocked || (this.boundingBox._update(ii), this.boundingSphere._update(ii))
```

#### 204. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3602-L3603` → after: `L2872-L2875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2872-L2875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2872-L2875) · [Before (L3602-L3603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3602-L3603)

```diff
-       hasNode(VV) {
-         return this.nodeMetaMap.has(VV)
+       centerOn(ii, ui) {
+         const Ui = Pi._TmpVector3[0].aii(ii).subtractInPlace(ui),
+           ei = Pi._TmpVector3[1].aii(ii).addInPlace(ui);
+         return this.boundingBox.reConstruct(Ui, ei, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(Ui, ei, this.boundingBox.getWorldMatrix()), this
```

#### 205. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3605-L3607` → after: `L2877-L2880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2877-L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2877-L2880) · [Before (L3605-L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3605-L3607)

```diff
-       add(VV, GV) {
-         const FV = GV.id;
-         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
+       encapsulate(ii) {
+         const ui = Ri.p.Minimize(this.minimum, ii),
+           Ui = Ri.p.Maximize(this.maximum, ii);
+         return this.reConstruct(ui, Ui, this.boundingBox.getWorldMatrix()), this
```

#### 206. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3609-L3615` → after: `L2882-L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2882-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2882-L2886) · [Before (L3609-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3609-L3615)

```diff
-       replace(VV, GV) {
-         const FV = this.QJ(VV);
-         if (FV) {
-           const VV = this.nodeMetaMap.get(FV);
-           VV && this.nodeMetaMap.set(GV, VV)
-         }
-         this.idNodeMap.set(VV, GV)
+       encapsulateBoundingInfo(ii) {
+         const ui = Ri.i.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(ui);
+         const Ui = Ri.i.XE[0];
+         return Ri.p.TransformCoordinatesToRef(ii.boundingBox.minimumWorld, ui, Ui), this.encapsulate(Ui), Ri.p.TransformCoordinatesToRef(ii.boundingBox.maximumWorld, ui, Ui), this.encapsulate(Ui), this
```

#### 207. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3617-L3618` → after: `L2888-L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2888-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2888-L2916) · [Before (L3617-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(ii) {
+         return this.boundingBox.scale(ii), this.boundingSphere.scale(ii), this
+       }
+       isInFrustum(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === ui || 3 === ui) && this.boundingSphere.isCenterInFrustum(ii)) return !0;
+         if (!this.boundingSphere.isInFrustum(ii)) return !1;
+         return !(1 !== ui && 3 !== ui) || this.boundingBox.isInFrustum(ii)
+       }
+       get diagonalLength() {
+         const ii = this.boundingBox;
+         return ii.maximumWorld.subtractToRef(ii.minimumWorld, Pi._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(ii) {
+         return this.boundingBox.isCompletelyInFrustum(ii)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3647-L3649` → after: `L2919-L2926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2919-L2926) · [Before (L3647-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3647-L3649)

```diff
-     var Mk, Lk = {
-       exports: {}
-     };
+     Pi._TmpVector3 = (0, ei.b)(2, Ri.p.Zero)
+   },
+   43392: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi
+     });
+     var ei = Ui(43334);
+     let Ri = !1;
```

#### 209. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3652-L3682` → after: `L2929-L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2929-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2929-L2945) · [Before (L3652-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3652-L3682)

```diff
-       if (Mk) return Lk.exports;
-       Mk = 1;
-       var VV = String,
-         GV = function() {
-           return {
-             isColorSupported: !1,
-             reset: VV,
-             bold: VV,
-             dim: VV,
-             italic: VV,
-             underline: VV,
-             inverse: VV,
-             hidden: VV,
-             strikethrough: VV,
-             black: VV,
-             red: VV,
- ... (15 more removed lines; see GitHub link above)
+       Ri || (Ri = !0, ei.e.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, ei.e.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, ei.e.prototype.createRenderPassId = function(ii) {
+         const ui = ++ei.e._RenderPassIdCounter;
+         return this._renderPassNames[ui] = ii ?? "NONAME", ui
+       }, ei.e.prototype.releaseRenderPassId = function(ii) {
+         this._renderPassNames[ii] = void 0;
+         for (let ui = 0; ui < this.scenes.length; ++ui) {
+           const Ui = this.scenes[ui];
+           for (let ui = 0; ui < Ui.meshes.length; ++ui) {
+             const ei = Ui.meshes[ui];
+             if (ei._releaseRenderPassId(ii), ei.Mui)
+               for (let ui = 0; ui < ei.Mui.length; ++ui) {
+                 ei.Mui[ui]._removeDrawWrapper(ii)
+ ... (1 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3684-L3685` → after: `L2947-L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2947-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2947-L2949) · [Before (L3684-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3684-L3685)

```diff
-         };
-       return Lk.exports = GV(), Lk.exports.createColors = GV, Lk.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(ii)
+       })
```

#### 211. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3687-L3693` → after: `L2951-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2951-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2951-L2957) · [Before (L3687-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3687-L3693)

```diff
-     const Rk = Xk(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var ek, gk;
+   },
+   43401: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi
+     });
+     var ei = Ui(43275);
+     let Ri = !1;
```

#### 212. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3696-L3714` → after: `L2960-L2989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2960-L2989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2960-L2989) · [Before (L3696-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3696-L3714)

```diff
-       if (gk) return ek;
-       gk = 1;
-       let VV = jk(),
-         GV = Rk;
-       class FV extends Error {
-         constructor(VV, GV, kV, iV, lV, fV) {
-           super(VV), this.name = "CssSyntaxError", this.reason = VV, lV && (this.file = lV), iV && (this.source = iV), fV && (this.plugin = fV), "undefined" !== typeof GV && "undefined" !== typeof kV && ("number" === typeof GV ? (this.line = GV, this.column = kV) : (this.line = G … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(FV) {
-           if (!this.source) return "";
-           let kV = this.source;
-           null == FV && (FV = VV.isColorSupported), GV && FV && (kV = GV(kV));
-           let iV, lV, fV = kV.split(/\r?\n/),
- ... (3 more removed lines; see GitHub link above)
+       Ri || (Ri = !0, ei.ThinEngine.prototype.updateDynamicIndexBuffer = function(ii, ui) {
+         let Ui;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ii), Ui = ii.is32Bits ? ui instanceof Uint32Array ? ui : new Uint32Array(ui) : ui instanceof Uint16Array ? ui : new Uint16Array(ui), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Ui, … [truncated]
+       }, ei.ThinEngine.prototype.updateDynamicVertexBuffer = function(ii, ui, Ui, ei) {
+         this.bindArrayBuffer(ii), void 0 === Ui && (Ui = 0);
+         const Ri = ui.byteLength || ui.length;
+         void 0 === ei || ei >= Ri && 0 === Ui ? ui instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ui, new Float32Array(ui)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ui, ui) : ui instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Ui, new Floa … [truncated]
+       })
+     }
+   },
+   43330: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => qi,
+       d: () => ti,
+       j: () => Ti,
+       f: () => Hi,
+ ... (14 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3716-L3735` → after: `L2991-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R2991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L2991-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L2991-L3004) · [Before (L3716-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3716-L3735)

```diff
-             let {
-               bold: GV,
-               gray: FV,
-               red: kV
-             } = VV.createColors(!0);
-             iV = VV => GV(kV(VV)), lV = VV => FV(VV)
-           } else iV = lV = VV => VV;
-           return fV.slice(KV, yV).map(((VV, GV) => {
-             let FV = KV + 1 + GV,
-               kV = " " + (" " + FV).slice(-IV) + " | ";
-             if (FV === this.line) {
-               let GV = lV(kV.replace(/\d/g, " ")) + VV.slice(0, this.column - 1).replace(/[^\t]/g, " ");
-               return iV(">") + lV(kV) + VV + "\n " + GV + iV("^")
-             }
-             return " " + lV(kV) + VV
-           })).join("\n")
- ... (4 more removed lines; see GitHub link above)
+             Ri.lineProcessor && (Ui = Ri.lineProcessor(Ui, ui.isFragment, ui.processingContext));
+             const ei = ui.processor?.attributeKeywordName ?? "attribute",
+               Wi = ui.isFragment && ui.processor?.varyingFragmentKeywordName ? ui.processor?.varyingFragmentKeywordName : !ui.isFragment && ui.processor?.varyingVertexKeywordName ? ui.processor?.varyingVertexKeywordName : "varying";
+             if (!ui.isFragment && Ri.attributeProcessor && this.line.startsWith(ei)) Ui = Ri.attributeProcessor(this.line, ii, ui.processingContext);
+             else if (Ri.varyingProcessor && (Ri.varyingCheck?.(this.line, ui.isFragment) || !Ri.varyingCheck && this.line.startsWith(Wi))) Ui = Ri.varyingProcessor(this.line, ui.isFragment, ii, ui.processingContext);
+             else if (Ri.uniformProcessor && Ri.uniformRegexp && Ri.uniformRegexp.test(this.line)) ui.lookForClosingBracketForUniformBuffer || (Ui = Ri.uniformProcessor(this.line, ui.isFragment, ii, ui.processingContext));
+             else if (Ri.uniformBufferProcessor && Ri.uniformBufferRegexp && Ri.uniformBufferRegexp.test(this.line)) ui.lookForClosingBracketForUniformBuffer || (Ui = Ri.uniformBufferProcessor(this.line, ui.isFragment, ui.processingContext), ui.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (Ri.textureProcessor && Ri.textureRegexp && Ri.textureRegexp.test(this.line)) Ui = Ri.textureProcessor(this.line, ui.isFragment, ii, ui.processingContext);
+             else if ((Ri.uniformProcessor || Ri.uniformBufferProcessor) && this.line.startsWith("uniform") && !ui.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Ri.uniformProcessor && (Ui = Ri.uniformProcessor(this.line, ui.isFragment, ii, ui.processingContext)) : Ri.uniformBufferProcessor && (Ui = Ri.uniformBufferProcessor(this.line, ui.isFragment,  … [truncated]
+             }
+             ui.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (ui.lookForClosingBracketForUniformBuffer = !1, Ri.endOfUniformBufferProcessor && (Ui = Ri.endOfUniformBufferProcessor(this.line, ui.isFragment, ui.processingContext)))
+           }
+           ei += Ui + "\n"
```

#### 214. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3745-L3800` → after: `L3010-L3026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3010-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3010-L3026) · [Before (L3745-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3745-L3800)

```diff
- 
-     function qi() {
-       if (tk) return Ok;
-       tk = 1;
-       const VV = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
- ... (40 more removed lines; see GitHub link above)
+     class Ri {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(ii) {
+         this._lines.length = 0;
+         for (const ui of ii) {
+           if (!ui || "\r" === ui) continue;
+           if ("#" === ui[0]) {
+             this._lines.push(ui);
+ ... (1 more added lines; see GitHub link above)
```

#### 215. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3802-L3832` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3028-L3032) · [Before (L3802-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3802-L3832)

```diff
-         }
-         comment(VV) {
-           let GV = this.raw(VV, "left", "commentLeft"),
-             FV = this.raw(VV, "right", "commentRight");
-           this.builder("/*" + GV + VV.text + FV + "*/", VV)
-         }
-         decl(VV, GV) {
-           let FV = this.raw(VV, "between", "colon"),
-             kV = VV.prop + FV + this.rawValue(VV, "value");
-           VV.important && (kV += VV.raws.important || " !important"), GV && (kV += ";"), this.builder(kV, VV)
-         }
-         document(VV) {
-           this.body(VV)
-         }
-         raw(GV, FV, kV) {
-           let iV;
- ... (15 more removed lines; see GitHub link above)
+           const ii = ui.trim();
+           if (!ii) continue;
+           if (ii.startsWith("//")) {
+             this._lines.push(ui);
+             continue
```

#### 216. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3834-L3886` → after: `L3034-L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3034-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3034-L3041) · [Before (L3834-L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3834-L3886)

```diff
-           var KV;
-           return "undefined" === typeof iV && (iV = VV[kV]), fV.rawCache[kV] = iV, iV
-         }
-         rawBeforeClose(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return GV = VV.raws.after, GV.includes("\n") && (GV = GV.replace(/[^\n]+$/, "")), !1
-           })), GV && (GV = GV.replace(/\S/g, "")), GV
-         }
-         rawBeforeComment(VV, GV) {
-           let FV;
-           return VV.walkComments((VV => {
-             if ("undefined" !== typeof VV.raws.before) return FV = VV.raws.before, FV.includes("\n") && (FV = FV.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof FV ? FV = this.raw(GV, null, "beforeDecl") : FV && (FV = FV.replace(/\S/g, "")), FV
-         }
-         rawBeforeDecl(VV, GV) {
- ... (37 more removed lines; see GitHub link above)
+           const Ui = ii.indexOf(";");
+           if (-1 === Ui) this._lines.push(ii);
+           else if (Ui === ii.length - 1) ii.length > 1 && this._lines.push(ii);
+           else {
+             const ii = ui.split(";");
+             for (let ui = 0; ui < ii.length; ui++) {
+               let Ui = ii[ui];
+               Ui && (Ui = Ui.trim(), Ui && this._lines.push(Ui + (ui !== ii.length - 1 ? ";" : "")))
```

#### 217. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3888-L3905` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3043) · [Before (L3888-L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3888-L3905)

```diff
-           })), GV
-         }
-         rawSemicolon(VV) {
-           let GV;
-           return VV.walk((VV => {
-             if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (GV = VV.raws.semicolon, "undefined" !== typeof GV)) return !1
-           })), GV
-         }
-         rawValue(VV, GV) {
-           let FV = VV[GV],
-             kV = VV.raws[GV];
-           return kV && kV.value === FV ? kV.raw : FV
-         }
-         root(VV) {
-           this.body(VV), VV.raws.after && this.builder(VV.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 218. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3907-L3909` → after: `L3045-L3051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3045-L3051) · [Before (L3907-L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3907-L3909)

```diff
-         stringify(VV, GV) {
-           if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
-           this[VV.type](VV, GV)
+       }
+     }
+     class Wi extends ei {
+       process(ii, ui, Ui) {
+         for (let ei = 0; ei < this.children.length; ei++) {
+           const Ri = this.children[ei];
+           if (Ri.isValid(ii)) return Ri.process(ii, ui, Ui)
```

#### 219. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3914-L3921` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3056-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3056-L3058) · [Before (L3914-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3914-L3921)

```diff
- 
-     function Ai() {
-       if (Ak) return qk;
-       Ak = 1;
-       let VV = qi();
- 
-       function GV(GV, FV) {
-         new VV(FV).stringify(GV)
+     class mi extends ei {
+       isValid(ii) {
+         return this.testExpression.isTrue(ii)
```

#### 220. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3925-L3941` → after: `L3061-L3170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3061-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3061-L3170) · [Before (L3925-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3925-L3941)

```diff
- 
-     function Ti() {
-       if (ck) return Tk;
-       ck = 1;
-       let {
-         isClean: VV,
-         my: GV
-       } = ti(), FV = Yk(), kV = qi(), iV = Ai();
- 
-       function lV(VV, GV) {
-         let FV = new VV.constructor;
-         for (let kV in VV) {
-           if (!Object.prototype.hasOwnProperty.call(VV, kV)) continue;
-           if ("proxyCache" === kV) continue;
-           let iV = VV[kV],
-             fV = typeof iV;
- ... (1 more removed lines; see GitHub link above)
+     class li {
+       isTrue(ii) {
+         return !0
+       }
+       static postfixToInfix(ii) {
+         const ui = [];
+         for (const Ui of ii)
+           if (void 0 === li._OperatorPriority[Ui]) ui.push(Ui);
+           else {
+             const ii = ui[ui.length - 1],
+               ei = ui[ui.length - 2];
+             ui.length -= 2, ui.push(`(${ei}${Ui}${ii})`)
+           } return ui[ui.length - 1]
+       }
+       static infixToPostfix(ii) {
+         const ui = li._InfixToPostfixCache.get(ii);
+ ... (94 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L3945-L4098` → after: `L3174-L3208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3174-L3208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3174-L3208) · [Before (L3945-L4098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L3945-L4098)

```diff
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
-           }
-           return VV
- ... (138 more removed lines; see GitHub link above)
+     }
+     var Pi = Ui(43322),
+       Di = Ui(43320);
+     const Zi = /defined\s*?\((.+?)\)/g,
+       Xi = /defined\s*?\[(.+?)\]/g,
+       Qi = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       zi = /__decl__/,
+       Yi = /light\{X\}.(\w*)/g,
+       di = /\{X\}/g,
+       si = [],
+       Oi = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function ti(ii) {
+       ii.processor && ii.processor.initializeShaders && ii.processor.initializeShaders(ii.processingContext)
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4100-L4145` → after: `L3210-L3212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3210-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3210-L3212) · [Before (L4100-L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4100-L4145)

```diff
-         }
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
- ... (30 more removed lines; see GitHub link above)
+         }(ii, ui, ei);
+         Ui(Ri, ii)
+       }))
```

#### 223. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4148-L4161` → after: `L3215-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3215-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3215-L3218) · [Before (L4148-L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4148-L4161)

```diff
-     function ci() {
-       if (ak) return pk;
-       ak = 1;
-       let VV = Ti();
-       class GV extends VV {
-         constructor(VV) {
-           VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
-             ...VV,
-             value: String(VV.value)
-           }), super(VV), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function qi(ii, ui, Ui) {
+       return Ui.processor && Ui.processor.finalizeShaders ? Ui.processor.finalizeShaders(ii, ui, Ui.processingContext) : {
+         vertexCode: ii,
+         fragmentCode: ui
```

#### 224. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4166-L4185` → after: `L3222-L3233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3222-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3222-L3233) · [Before (L4166-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4166-L4185)

```diff
-     function ai() {
-       if (mk) return Bk;
-       mk = 1;
-       return Bk = {
-         nanoid: function() {
-           let VV = "",
-             GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; GV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return VV
-         },
-         customAlphabet: function(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let FV = "",
-               kV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GV;
-             for (; kV--;) FV += VV[Math.random() * VV.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function gi(ii) {
+       const ui = /defined\((.+)\)/.exec(ii);
+       if (ui && ui.length) return new Gi(ui[1].trim(), "!" === ii[0]);
+       const Ui = ["==", "!=", ">=", "<=", "<", ">"];
+       let ei = "",
+         Ri = 0;
+       for (ei of Ui)
+         if (Ri = ii.indexOf(ei), Ri > -1) break;
+       if (-1 === Ri) return new Gi(ii);
+       const Wi = ii.substring(0, Ri).trim(),
+         mi = ii.substring(Ri + ei.length).trim();
+       return new Si(Wi, ei, mi)
```

#### 225. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4188-L4230` → after: `L3236-L3265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3236-L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3236-L3265) · [Before (L4188-L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4188-L4230)

```diff
-     function Bi() {
-       if (Ck) return Dk;
-       Ck = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = Rk, {
-         existsSync: FV,
-         readFileSync: kV
-       } = Rk, {
-         dirname: iV,
-         join: lV
-       } = Rk;
-       class fV {
-         constructor(VV, GV) {
-           if (!1 === GV.map) return;
- ... (27 more removed lines; see GitHub link above)
+     function ri(ii, ui) {
+       const Ui = new mi,
+         ei = ii.substring(0, ui);
+       let Ri = ii.substring(ui);
+       return Ri = Ri.substring(0, (Ri.indexOf("//") + 1 || Ri.length + 1) - 1).trim(), Ui.testExpression = "#ifdef" === ei ? new Gi(Ri) : "#ifndef" === ei ? new Gi(Ri, !0) : function(ii) {
+         ii = ii.replace(Zi, "defined[$1]");
+         const ui = li.infixToPostfix(ii),
+           Ui = [];
+         for (const Ri of ui)
+           if ("||" !== Ri && "&&" !== Ri) Ui.push(Ri);
+           else if (Ui.length >= 2) {
+           let ii = Ui[Ui.length - 1],
+             ui = Ui[Ui.length - 2];
+           Ui.length -= 2;
+           const ei = "&&" == Ri ? new vi : new Ii;
+           "string" === typeof ii && (ii = ii.replace(Xi, "defined($1)")), "string" === typeof ui && (ui = ui.replace(Xi, "defined($1)")), ei.leftOperand = "string" === typeof ui ? gi(ui) : ui, ei.rightOperand = "string" === typeof ii ? gi(ii) : ii, Ui.push(ei)
+ ... (14 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4232-L4233` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3267-L3269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3267-L3269) · [Before (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4232-L4233)

```diff
-         loadFile(VV) {
-           if (this.root = iV(VV), FV(VV)) return this.mapFile = VV, kV(VV, "utf-8").toString().trim()
+         if ("#elif" === mi) {
+           const ii = ri(Wi, 5);
+           ui.children.push(ii), Ui = ii
```

#### 227. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4235-L4249` → after: `L3271-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3271-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3271-L3305) · [Before (L4235-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4235-L4249)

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
+       }
+     }
+ 
+     function ji(ii, ui, Ui) {
+       for (; ii.canRead;) {
+         ii.lineIndex++;
+         const Ri = ii.currentLine;
+         if (Ri.indexOf("#") >= 0) {
+           const ei = Oi.exec(Ri);
+           if (ei && ei.length) {
+             switch (ei[0]) {
+               case "#ifdef": {
+                 const ei = new Wi;
+                 ui.children.push(ei);
+                 const mi = ri(Ri, 6);
+                 ei.children.push(mi), ki(ii, ei, mi, Ui);
+ ... (19 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4252-L4257` → after: `L3308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3308) · [Before (L4252-L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let VV = this.annotation;
-               return FV && (VV = lV(iV(FV), VV)), this.loadFile(VV)
-             }
+             continue
```

#### 229. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4260-L4264` → after: `L3311-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3311-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3311-L3314) · [Before (L4260-L4264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4260-L4264)

```diff
-         startWith(VV, GV) {
-           return !!VV && VV.substr(0, GV.length) === GV
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const mi = new ei;
+         if (mi.line = Ri, ui.children.push(mi), "#" === Ri[0] && "d" === Ri[1]) {
+           const ii = Ri.replace(";", "").split(" ");
+           mi.additionalDefineKey = ii[1], 3 === ii.length && (mi.additionalDefineValue = ii[2])
```

#### 230. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4267` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3317) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4267)

```diff
-       return Dk = fV, fV.default = fV, Dk
+       return !1
```

#### 231. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4270-L4294` → after: `L3320-L3355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3320-L3355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3320-L3355) · [Before (L4270-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4270-L4294)

```diff
-     function mi() {
-       if (Jk) return Uk;
-       Jk = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = Rk, {
-         fileURLToPath: FV,
-         pathToFileURL: kV
-       } = Rk, {
-         isAbsolute: iV,
-         resolve: lV
-       } = Rk, {
-         nanoid: fV
-       } = ai(), KV = Rk, yV = Yk(), IV = Bi(), dV = Symbol("fromOffsetCache"), XV = Boolean(VV && GV), MV = Boolean(lV && iV);
-       class LV {
- ... (9 more removed lines; see GitHub link above)
+     function ni(ii, ui, Ui, Wi) {
+       const mi = new ei,
+         li = new Ri;
+       return li.lineIndex = -1, li.lines = ii.split("\n"), ji(li, mi, Wi), mi.process(ui, Ui, Wi)
+     }
+ 
+     function Vi(ii, ui) {
+       const Ui = ii.defines,
+         ei = {};
+       for (const Ri of Ui) {
+         const ii = Ri.replace("#define", "").replace(";", "").trim().split(" ");
+         ei[ii[0]] = ii.length > 1 ? ii[1] : ""
+       }
+       return 0 === ii.processor?.shaderLanguage && (ei.GL_ES = "true"), ei.__VERSION__ = ii.version, ei[ii.platformName] = "true", (0, Di.j)(ei, ui?.isNDCHalfZRange, ui?.useReverseDepthBuffer, ui?.useExactSrgbConversions), ei
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 232. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4297-L4364` → after: `L3358-L3367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3358-L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3358-L3367) · [Before (L4297-L4364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4297-L4364)

```diff
-           this.file || (this.id = "<input css " + fV(6) + ">"), this.map && (this.map.file = this.from)
-         }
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
- ... (52 more removed lines; see GitHub link above)
+           if (li[4]) {
+             const ii = li[5];
+             if (-1 !== ii.indexOf("..")) {
+               const ei = ii.split(".."),
+                 Ri = parseInt(ei[0]);
+               let Wi = parseInt(ei[1]),
+                 mi = Ui.slice(0);
+               Ui = "", isNaN(Wi) && (Wi = ui.indexParameters[ei[1]]);
+               for (let ii = Ri; ii < Wi; ii++) ui.supportsUniformBuffers || (mi = mi.replace(Yi, ((ii, ui) => ui + "{X}"))), Ui += mi.replace(di, ii.toString()) + "\n"
+             } else ui.supportsUniformBuffers || (Ui = Ui.replace(Yi, ((ii, ui) => ui + "{X}"))), Ui = Ui.replace(di, ii)
```

#### 233. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4366-L4391` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3369-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3369-L3373) · [Before (L4366-L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4366-L4391)

```diff
-         }
-         mapResolve(VV) {
-           return /^\w+:\/\//.test(VV) ? VV : lV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
-         }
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
- ... (10 more removed lines; see GitHub link above)
+           const ei = [];
+           for (const ii of Ri) {
+             const ui = ii.split(li[0]);
+             for (let ii = 0; ii < ui.length - 1; ii++) ei.push(ui[ii]), ei.push(Ui);
+             ei.push(ui[ui.length - 1])
```

#### 234. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4393-L4404` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3375) · [Before (L4393-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4393-L4404)

```diff
-           let MV = IV.sourceContentFor(dV.source);
-           return MV && (XV.source = MV), XV
-         }
-         toJSON() {
-           let VV = {};
-           for (let GV of ["hasBOM", "css", "file", "id"]) null != this[GV] && (VV[GV] = this[GV]);
-           return this.map && (VV.map = {
-             ...this.map
-           }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
-         }
-         get from() {
-           return this.file || this.id
+           Ri = ei, Wi = Wi || Ui.indexOf("#include<") >= 0 || Ui.indexOf("#include <") >= 0
```

#### 235. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4407` → after: `L3378-L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3378-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3378-L3380) · [Before (L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4407)

```diff
-       return Uk = LV, LV.default = LV, KV && KV.registerInput && KV.registerInput(LV), Uk
+       si.length = 0;
+       const mi = Ri.join("");
+       Wi ? Hi(mi.toString(), ui, Ui) : Ui(mi)
```

#### 236. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4409-L4587` → after: `L3382-L3384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3382-L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3382-L3384) · [Before (L4409-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4409-L4587)

```diff
- 
-     function Di() {
-       if (uk) return Ek;
-       uk = 1;
-       let {
-         SourceMapConsumer: VV,
-         SourceMapGenerator: GV
-       } = Rk, {
-         dirname: FV,
-         relative: kV,
-         resolve: iV,
-         sep: lV
-       } = Rk, {
-         pathToFileURL: fV
-       } = Rk, KV = mi(), yV = Boolean(VV && GV), IV = Boolean(FV && iV && kV && lV);
-       return Ek = class {
- ... (163 more removed lines; see GitHub link above)
+     const Ei = {
+       loadFile: (ii, ui, Ui, ei, Ri, Wi) => {
+         throw (0, Pi.j)("FileTools")
```

#### 237. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4590-L4598` → after: `L3387-L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3387-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3387-L3394) · [Before (L4590-L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4590-L4598)

```diff
- 
-     function Ci() {
-       if (Zk) return rk;
-       Zk = 1;
-       let VV = Ti();
-       class GV extends VV {
-         constructor(VV) {
-           super(VV), this.type = "comment"
-         }
+   },
+   43378: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ei
+     });
+     class ei {
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 238. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4600-L4615` → after: `L3396-L3400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3396-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3396-L3400) · [Before (L4600-L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4600-L4615)

```diff
-       return rk = GV, GV.default = GV, rk
-     }
- 
-     function Ui() {
-       if (vk) return Wk;
-       vk = 1;
-       let VV, GV, FV, kV, {
-           isClean: iV,
-           my: lV
-         } = ti(),
-         fV = ci(),
-         KV = Ci(),
-         yV = Ti();
- 
-       function IV(VV) {
-         return VV.map((VV => (VV.nodes && (VV.nodes = IV(VV.nodes)), delete VV.source, VV)))
+       constructor() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           ui = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = ui, !ii && (ii = ui.createTexture(), !ii)) throw new Error("Unable to create webGL texture");
+         this.set(ii)
```

#### 239. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4617-L4620` → after: `L3402-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3402-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3402-L3404) · [Before (L4617-L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4617-L4620)

```diff
- 
-       function dV(VV) {
-         if (VV[iV] = !1, VV.proxyOf.nodes)
-           for (let GV of VV.proxyOf.nodes) dV(GV)
+       setUsage() {}
+       set(ii) {
+         this._webGLTexture = ii
```

#### 240. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4622-L4780` → after: `L3406-L3415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3406-L3415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3406-L3415) · [Before (L4622-L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4622-L4780)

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
- ... (143 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
+       }
+       addMSAARenderBuffer(ii) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(ii)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const ii of this._MSAARenderBuffers) this._context.deleteRenderbuffer(ii);
+           this._MSAARenderBuffers = null
```

#### 241. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4783-L4795` → after: `L3418-L3424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3418-L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3418-L3424) · [Before (L4783-L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4783-L4795)

```diff
-       return XV.registerParse = GV => {
-         VV = GV
-       }, XV.registerRule = VV => {
-         GV = VV
-       }, XV.registerAtRule = VV => {
-         FV = VV
-       }, XV.registerRoot = VV => {
-         kV = VV
-       }, Wk = XV, XV.default = XV, XV.rebuild = VV => {
-         "atrule" === VV.type ? Object.setPrototypeOf(VV, FV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, GV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, fV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, KV.prototype) : "root" === VV.t … [truncated]
-           XV.rebuild(VV)
-         }))
-       }, Wk
+       getMSAARenderBuffer() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[ii] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
```

#### 242. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4798-L4818` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3438-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3438-L3439) · [Before (L4798-L4818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4798-L4818)

```diff
-     function Ji() {
-       if (Pk) return Sk;
-       Pk = 1;
-       let VV, GV, FV = Ui();
-       class kV extends FV {
-         constructor(VV) {
-           super({
-             type: "document",
-             ...VV
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let FV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new VV(new GV, this, FV).stringify()
-         }
-       }
- ... (5 more removed lines; see GitHub link above)
+     function Wi(ii, ui) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (ui ? ui + "\n" : "") + ii
```

#### 243. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4821-L4827` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3442-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3442-L3445) · [Before (L4821-L4827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4821-L4827)

```diff
-     function Ei() {
-       if (nk) return Hk;
-       nk = 1;
-       let VV = {};
-       return Hk = function(GV) {
-         VV[GV] || (VV[GV] = !0, "undefined" !== typeof console && console.warn && console.warn(GV))
-       }
+     function mi(ii, ui, Ui, Wi, mi, li, Gi) {
+       const Ii = Gi || Ri.loadFile;
+       if (!Ii) throw (0, ei.j)("FileTools");
+       return Ii(ii, ui, Ui, Wi, mi, li)
```

#### 244. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4830-L4848` → after: `L3448-L3452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3448-L3452) · [Before (L4830-L4848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4830-L4848)

```diff
-     function ui() {
-       if (sk) return xk;
-       sk = 1;
-       class VV {
-         constructor(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = VV, GV.node && GV.node.source) {
-             let VV = GV.node.rangeBy(GV);
-             this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
-           }
-           for (let FV in GV) this[FV] = GV[FV]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (3 more removed lines; see GitHub link above)
+     function li(ii, ui, Ui, ei) {
+       if (ii) return ui ? ii.IS_NDC_HALF_ZRANGE = "" : delete ii.IS_NDC_HALF_ZRANGE, Ui ? ii.USE_REVERSE_DEPTHBUFFER = "" : delete ii.USE_REVERSE_DEPTHBUFFER, void(ei ? ii.USE_EXACT_SRGB_CONVERSIONS = "" : delete ii.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let ii = "";
+         return ui && (ii += "#define IS_NDC_HALF_ZRANGE"), Ui && (ii && (ii += "\n"), ii += "#define USE_REVERSE_DEPTHBUFFER"), ei && (ii && (ii += "\n"), ii += "#define USE_EXACT_SRGB_CONVERSIONS"), ii
```

#### 245. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4853-L4875` → after: `L3456-L3572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3456-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3456-L3572) · [Before (L4853-L4875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4853-L4875)

```diff
-     function ri() {
-       if (zk) return Nk;
-       zk = 1;
-       let VV = ui();
-       class GV {
-         constructor(VV, GV, FV) {
-           this.processor = VV, this.messages = [], this.root = GV, this.opts = FV, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           FV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FV.plugin = this.lastPlugin.postcssPlugin);
-           let kV = new VV(GV, FV);
-           return this.messages.push(kV), kV
- ... (7 more removed lines; see GitHub link above)
+     function Gi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         ei = arguments.length > 3 ? arguments[3] : void 0;
+       switch (ii) {
+         case 3: {
+           const ii = new Int8Array(ui);
+           return ei && ii.set(new Int8Array(ei)), ii
+         }
+         case 0: {
+           const ii = new Uint8Array(ui);
+           return ei && ii.set(new Uint8Array(ei)), ii
+         }
+         case 4: {
+           const ii = "number" !== typeof ui ? new Int16Array(ui) : new Int16Array(Ui ? ui / 2 : ui);
+           return ei && ii.set(new Int16Array(ei)), ii
+         }
+ ... (101 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4879-L4893` → after: `L3575-L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3575-L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3575-L3661) · [Before (L4879-L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4879-L4893)

```diff
- 
-     function Zi() {
-       if (Vi) return Qk;
-       Vi = 1;
-       let VV = Ui();
-       class GV extends VV {
-         constructor(VV) {
-           super(VV), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
+     class vi {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
+       }
+       get func() {
+         return this._func
+       }
+       set func(ii) {
+         this._func !== ii && (this._func = ii, this._isStencilFuncDirty = !0)
+       }
+       get backFunc() {
+         return this._func
+       }
+       set backFunc(ii) {
+         this._backFunc !== ii && (this._backFunc = ii, this._isStencilFuncDirty = !0)
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4897-L4921` → after: `L3664-L3741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3664-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3664-L3741) · [Before (L4897-L4921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4897-L4921)

```diff
- 
-     function Wi() {
-       if (Fi) return Gi;
-       Fi = 1;
-       let VV, GV, FV = Ui();
-       class kV extends FV {
-         constructor(VV) {
-           super(VV), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(VV, GV, FV) {
-           let kV = super.normalize(VV);
-           if (GV)
-             if ("prepend" === FV) this.nodes.length > 1 ? GV.raws.before = this.nodes[1].raws.before : delete GV.raws.before;
-             else if (this.first !== GV)
-             for (let iV of kV) iV.raws.before = GV.raws.before;
-           return kV
- ... (9 more removed lines; see GitHub link above)
+     class Si {
+       constructor() {
+         this.reset()
+       }
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = Si.ALWAYS, this.opStencilFail = Si.KEEP, this.opDepthFail = Si.KEEP, this.opStencilDepthPass = Si.REPLACE, this.backFunc = Si.ALWAYS, this.backOpStencilFail = Si.KEEP, this.backOpDepthF … [truncated]
+       }
+       get stencilFunc() {
+         return this.func
+       }
+       set stencilFunc(ii) {
+         this.func = ii
+       }
+       get stencilBackFunc() {
+         return this.backFunc
+       }
+ ... (62 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4930-L4948` → after: `L3751-L3764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3751-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3751-L3764) · [Before (L4930-L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4930-L4948)

```diff
-     function vi() {
-       if (ii) return ki;
-       ii = 1;
-       let VV = {
-         comma: GV => VV.split(GV, [","], !0),
-         space: GV => VV.split(GV, [" ", "\n", "\t"]),
-         split(VV, GV, FV) {
-           let kV = [],
-             iV = "",
-             lV = !1,
-             fV = 0,
-             KV = !1,
-             yV = "",
-             IV = !1;
-           for (let dV of VV) IV ? IV = !1 : "\\" === dV ? IV = !0 : KV ? dV === yV && (KV = !1) : '"' === dV || "'" === dV ? (KV = !0, yV = dV) : "(" === dV ? fV += 1 : ")" === dV ? fV > 0 && (fV -= 1) : 0 === fV && GV.includes(dV) && (lV = !0), lV ? ("" !== iV && kV.push(iV.trim … [truncated]
-           return (FV || "" !== iV) && kV.push(iV.trim()), kV
- ... (3 more removed lines; see GitHub link above)
+     function zi(ii, ui) {
+       if (ui) {
+         const {
+           requestAnimationFrame: Ui
+         } = ui;
+         if ("function" === typeof Ui) return Ui(ii)
+       }
+       if ((0, Xi.l)()) {
+         const {
+           requestAnimationFrame: Ui
+         } = ui || window;
+         if ("function" === typeof Ui) return Ui(ii)
+       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ii);
+       return setTimeout(ii, 16)
```

#### 249. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4950-L4967` → after: `L3766-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3766-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3766-L3768) · [Before (L4950-L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4950-L4967)

```diff
- 
-     function Si() {
-       if (fi) return li;
-       fi = 1;
-       let VV = Ui(),
-         GV = vi();
-       class FV extends VV {
-         constructor(VV) {
-           super(VV), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return GV.comma(this.selector)
-         }
-         set selectors(VV) {
-           let GV = this.selector ? this.selector.match(/,\s*/) : null,
-             FV = GV ? GV[0] : "," + this.raw("between", "beforeOpen");
- ... (2 more removed lines; see GitHub link above)
+     class Yi {
+       get frameId() {
+         return this._frameId
```

#### 250. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4969-L5367` → after: `L3770-L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3770-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3770-L3811) · [Before (L4969-L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L4969-L5367)

```diff
-       return li = FV, FV.default = FV, VV.registerRule(FV), li
-     }
- 
-     function Pi() {
-       if (yi) return Ki;
-       yi = 1;
-       let VV = ci(),
-         GV = function() {
-           if (hk) return bk;
-           hk = 1;
-           const VV = "'".charCodeAt(0),
-             GV = '"'.charCodeAt(0),
-             FV = "\\".charCodeAt(0),
-             kV = "/".charCodeAt(0),
-             iV = "\n".charCodeAt(0),
-             lV = " ".charCodeAt(0),
- ... (383 more removed lines; see GitHub link above)
+       get isWebGPU() {
+         return this._isWebGPU
+       }
+       _getShaderProcessor(ii) {
+         return this._shaderProcessor
+       }
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
+       }
+       get shaderPlatformName() {
+         return this._shaderPlatformName
+       }
+       _clearEmptyResources() {
+         this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
+       }
+       get useReverseDepthBuffer() {
+ ... (26 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5369-L5402` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3813) · [Before (L5369-L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5369-L5402)

```diff
-           for (let kV = GV; kV < VV.length; kV++) FV += VV[kV][1];
-           return VV.splice(GV, VV.length - GV), FV
-         }
-         unclosedBlock() {
-           let VV = this.current.source.start;
-           throw this.input.error("Unclosed block", VV.line, VV.column)
-         }
-         unclosedBracket(VV) {
-           throw this.input.error("Unclosed bracket", {
-             offset: VV[2]
-           }, {
-             offset: VV[2] + 1
-           })
-         }
-         unexpectedClose(VV) {
-           throw this.input.error("Unexpected }", {
- ... (18 more removed lines; see GitHub link above)
+           return this.isNDCHalfZRange && (ii += "#define IS_NDC_HALF_ZRANGE"), this.useReverseDepthBuffer && (ii && (ii += "\n"), ii += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (ii && (ii += "\n"), ii += "#define USE_EXACT_SRGB_CONVERSIONS"), ii
```

#### 252. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5405-L5420` → after: `L3816-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3816-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3816-L3827) · [Before (L5405-L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5405-L5420)

```diff
-     }
- 
-     function Hi() {
-       if (di) return Ii;
-       di = 1;
-       let VV = Ui(),
-         GV = Pi(),
-         FV = mi();
- 
-       function kV(VV, kV) {
-         let iV = new FV(VV, kV),
-           lV = new GV(iV);
-         try {
-           lV.parse()
-         } catch (fV) {
-           throw fV
+       _rebuildInternalTextures() {
+         const ii = this._internalTexturesCache.slice();
+         for (const ui of ii) ui._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const ii = this._renderTargetWrapperCache.slice();
+         for (const ui of ii) ui.textures?.some((ii => 15 === ii.source)) || ui._rebuild()
+       }
+       _rebuildEffects() {
+         for (const ii in this._compiledEffects) {
+           const ui = this._compiledEffects[ii];
+           ui._pipelineContext = null, ui._prepareEffect()
```

#### 253. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5422` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3829) · [Before (L5422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5422)

```diff
-         return lV.root
+         Ri.d.ResetCache()
```

#### 254. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5424-L5467` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3831-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3831-L3832) · [Before (L5424-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5424-L5467)

```diff
-       return Ii = kV, kV.default = kV, VV.registerParse(kV), Ii
-     }
- 
-     function ni() {
-       if (Mi) return Xi;
-       Mi = 1;
-       let {
-         isClean: VV,
-         my: GV
-       } = ti(), FV = Di(), kV = Ai(), iV = Ui(), lV = Ji(), fV = (Ei(), ri()), KV = Hi(), yV = Wi();
-       const IV = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
```

#### 255. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5469-L5473` → after: `L3834-L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3834-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3834-L3835) · [Before (L5469-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5469-L5473)

```diff
- 
-       function LV(VV) {
-         let GV = !1,
-           FV = IV[VV.type];
-         return "decl" === VV.type ? GV = VV.prop.toLowerCase() : "atrule" === VV.type && (GV = VV.name.toLowerCase()), GV && VV.append ? [FV, FV + "-" + GV, 0, FV + "Exit", FV + "Exit-" + GV] : GV ? [FV, FV + "-" + GV, FV + "Exit", FV + "Exit-" + GV] : VV.append ? [FV, 0, FV + "E … [truncated]
+       _flagContextRestored() {
+         mi.d.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
```

#### 256. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5475-L5484` → after: `L3837-L3874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3837-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3837-L3874) · [Before (L5475-L5484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5475-L5484)

```diff
- 
-       function jV(VV) {
-         let GV;
-         return GV = "document" === VV.type ? ["Document", 0, "DocumentExit"] : "root" === VV.type ? ["Root", 0, "RootExit"] : LV(VV), {
-           eventIndex: 0,
-           events: GV,
-           iterator: 0,
-           node: VV,
-           visitorIndex: 0,
-           visitors: []
+       _restoreEngineAfterContextLost(ii) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const ui = this._depthCullingState.depthTest,
+             Ui = this._depthCullingState.depthFunc,
+             ei = this._depthCullingState.depthMask,
+             Ri = this._stencilState.stencilTest;
+           ii(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = ui, this._depthCullingState.depthFunc = Ui, this._depthCullingState.depthMask = ei, this._stencilState.stencilTest = Ri, this._flagContextRestored()
+         }), 0)
+       }
+       get Jui() {
+         return this._isDisposed
+       }
+       get snapshotRendering() {
+         return !1
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5487-L5489` → after: `L3878-L3879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3878-L3879) · [Before (L5487-L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5487-L5489)

```diff
- 
-       function RV(GV) {
-         return GV[VV] = !1, GV.nodes && GV.nodes.forEach((VV => RV(VV))), GV
+       set framebufferDimensionsObject(ii) {
+         this._framebufferDimensionsObject = ii
```

#### 258. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5491-L5522` → after: `L3881-L3906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3881-L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3881-L3906) · [Before (L5491-L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5491-L5522)

```diff
-       let eV = {};
-       class gV {
-         constructor(VV, FV, kV) {
-           let lV;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof FV || null === FV || "root" !== FV.type && "document" !== FV.type)
-             if (FV instanceof gV || FV instanceof fV) lV = RV(FV.root), FV.map && ("undefined" === typeof kV.map && (kV.map = {}), kV.map.inline || (kV.map.inline = !1), kV.map.prev = FV.map);
-             else {
-               let VV = KV;
-               kV.syntax && (VV = kV.syntax.parse), kV.parser && (VV = kV.parser), VV.parse && (VV = VV.parse);
-               try {
-                 lV = VV(FV, kV)
-               } catch (yV) {
-                 this.processed = !0, this.error = yV
-               }
-               lV && !lV[GV] && iV.rebuild(lV)
-             }
- ... (16 more removed lines; see GitHub link above)
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(ii) {
+         if (!ii) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const ui = this._activeRenderLoops.indexOf(ii);
+         ui >= 0 && (this._activeRenderLoops.splice(ui, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+               cancelAnimationFrame: ii
+             } = this.customAnimationFrameRequester;
+             ii && ii(this.customAnimationFrameRequester.mUi), delete this.customAnimationFrameRequester.mUi
+ ... (10 more added lines; see GitHub link above)
```

#### 259. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5524-L5525` → after: `L3908-L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3908-L3929) · [Before (L5524-L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5524-L5525)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+       }
+       beginFrame() {
+         this.onBeginFrameObservable.notifyObservers(this)
+       }
+       endFrame() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(ii) {
+         this._maxFPS = ii, void 0 !== ii && (this._minFrameTime = ii <= 0 ? Number.MAX_VALUE : 1e3 / ii)
+       }
+       _isOverFrameTime(ii) {
+         if (!ii || void 0 === this._maxFPS) return !1;
+         const ui = ii - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5527-L5534` → after: `L3931-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3931-L3937) · [Before (L5527-L5534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5527-L5534)

```diff
-         handleError(VV, GV) {
-           let FV = this.result.lastPlugin;
-           try {
-             GV && GV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? FV.postcssVersion : (VV.plugin = FV.postcssPlugin, VV.setMessage())
-           } catch (kV) {
-             console && console.error && console.error(kV)
-           }
-           return VV
+       }
+       _renderLoop(ii) {
+         this._processFrame(ii), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let ii = 0; ii < this._activeRenderLoops.length; ii++) {
+           (0, this._activeRenderLoops[ii])()
```

#### 261. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5536-L5539` → after: `L3939-L4048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L3939-L4048) · [Before (L5536-L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5536-L5539)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let VV = (VV, GV, FV) => {
-             this.listeners[GV] || (this.listeners[GV] = []), this.listeners[GV].push([VV, FV])
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(ii, ui) {
+         return zi(ii, ui)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.mUi = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+       }
+       runRenderLoop(ii) {
+         -1 === this._activeRenderLoops.indexOf(ii) && (this._activeRenderLoops.push(ii), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (94 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5541-L5599` → after: `L4050-L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4050-L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4050-L4055) · [Before (L5541-L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5541-L5599)

```diff
-           for (let GV of this.plugins)
-             if ("object" === typeof GV)
-               for (let FV in GV) {
-                 if (!dV[FV] && /^[A-Z]/.test(FV)) throw new Error(`Unknown event ${FV} in ${GV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!XV[FV])
-                   if ("object" === typeof GV[FV])
-                     for (let kV in GV[FV]) VV(GV, "*" === kV ? FV : FV + "-" + kV.toLowerCase(), GV[FV][kV]);
-                   else "function" === typeof GV[FV] && VV(GV, FV, GV[FV])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
-         async runAsync() {
-           this.plugin = 0;
-           for (let VV = 0; VV < this.plugins.length; VV++) {
-             let FV = this.plugins[VV],
-               kV = this.runOnRoot(FV);
- ... (43 more removed lines; see GitHub link above)
+           if (Si) {
+             const ii = async ii => {
+               try {
+                 await ui(ii)
+               } catch (Ui) {
+                 ni("Failed to parse texture data", Ui)
```

#### 263. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5601-L5644` → after: `L4057-L4059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4057-L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4057-L4059) · [Before (L5601-L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5601-L5644)

```diff
-               return VV.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof VV) return VV(this.result.root, this.result)
-           } catch (GV) {
-             throw this.handleError(GV)
-           }
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let VV = this.result.opts,
-             GV = kV;
-           VV.syntax && (GV = VV.syntax.stringify), VV.stringifier && (GV = VV.stringifier), GV.stringify && (GV = GV.stringify);
-           let iV = new FV(GV, this.result.root, this.result.opts).generate();
-           return this.result.css = iV[0], this.result.map = iV[1], this.result
- ... (28 more removed lines; see GitHub link above)
+             };
+             Si instanceof ArrayBuffer ? ii(new Uint8Array(Si)) : ArrayBuffer.isView(Si) ? ii(Si) : Gi && Gi("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
+           } else this._loadFile(ii, (async ii => {
```

#### 264. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5646` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4061) · [Before (L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5646)

```diff
-               VV = iV(GV, this.helpers)
+               await ui(new Uint8Array(ii))
```

#### 265. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5648` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4063) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5648)

```diff
-               throw this.handleError(FV, GV.proxyOf)
+               ni("Failed to parse texture data", Ui)
```

#### 266. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5650-L5721` → after: `L4065-L4076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4065-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4065-L4076) · [Before (L5650-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5650-L5721)

```diff
-             if ("root" !== GV.type && "document" !== GV.type && !GV.parent) return !0;
-             if (MV(VV)) throw this.getAsyncError()
-           }
-         }
-         visitTick(GV) {
-           let FV = GV[GV.length - 1],
-             {
-               node: kV,
-               visitors: iV
-             } = FV;
-           if ("root" !== kV.type && "document" !== kV.type && !kV.parent) return void GV.pop();
-           if (iV.length > 0 && FV.visitorIndex < iV.length) {
-             let [VV, GV] = iV[FV.visitorIndex];
-             FV.visitorIndex += 1, FV.visitorIndex === iV.length && (FV.visitors = [], FV.visitorIndex = 0), this.result.lastPlugin = VV;
-             try {
-               return GV(kV.toProxy(), this.helpers)
- ... (56 more removed lines; see GitHub link above)
+           }), void 0, ei ? ei.offlineProvider : void 0, !0, ((ii, ui) => {
+             ni("Unable to load " + (ii && ii.responseURL, ui))
+           }))
+         } else {
+           const Ui = ii => {
+             Oi && !this._doNotHandleContextLost && (Ti._buffer = ii), Ii(Ti, ri, ei, ii, Ti.invertY, ui, !1, vi, Ri)
+           };
+           !si || ti ? Si && ("string" === typeof Si.decoding || Si.close) ? Ui(Si) : Yi._FileToolsLoadImage(ii || "", Ui, ni, ei ? ei.offlineProvider : null, Qi, Ti.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : "string" === typeof Si || Si instanceof ArrayBuffer || ArrayBuffer.isView(Si) || Si instanceof Blob ? Yi._FileToolsLoadImage(Si, Ui, ni, ei ? ei.offlineProvider : null, Qi, Ti.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : Si && Ui(Si)
```

#### 267. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5724-L5835` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4080-L4081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4080-L4081) · [Before (L5724-L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5724-L5835)

```diff
-       return gV.registerPostcss = VV => {
-         eV = VV
-       }, Xi = gV, gV.default = gV, yV.registerLazyResult(gV), lV.registerLazyResult(gV), Xi
-     }
- 
-     function xi() {
-       if (ei) return Ri;
-       ei = 1;
-       let VV = function() {
-           if (ji) return Li;
-           ji = 1;
-           let VV = Di(),
-             GV = Ai(),
-             FV = (Ei(), Hi());
-           const kV = ri();
-           class iV {
- ... (96 more removed lines; see GitHub link above)
+       _rebuildBuffers() {
+         for (const ii of this._uniformBuffers) ii._rebuildAfterContextLost()
```

#### 268. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5837-L5908` → after: `L4083-L4084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4083-L4084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4083-L4084) · [Before (L5837-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5837-L5908)

```diff
-       return Ri = iV, iV.default = iV, kV.registerProcessor(iV), FV.registerProcessor(iV), Ri
-     }
-     const si = dk(function() {
-       if (oi) return wi;
-       oi = 1;
-       let VV = Yk(),
-         GV = ci(),
-         FV = ni(),
-         kV = Ui(),
-         iV = xi(),
-         lV = Ai(),
-         fV = function() {
-           if (Yi) return gi;
-           Yi = 1;
-           let VV = ci(),
-             GV = Bi(),
- ... (56 more removed lines; see GitHub link above)
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
```

#### 269. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5910-L5950` → after: `L4086-L4087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4086-L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4086-L4087) · [Before (L5910-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5910-L5950)

```diff
-       return YV.plugin = function(VV, GV) {
-         let FV, kV = !1;
- 
-         function lV() {
-           console && console.warn && !kV && (kV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
- ... (25 more removed lines; see GitHub link above)
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Xi.g)() ? document : null
```

#### 270. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5952-L5961` → after: `L4089-L4090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4089-L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4089-L4090) · [Before (L5952-L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5952-L5961)

```diff
-       return GV.join(" ")
-     }
-     const bi = /-([a-z])/g,
-       Qi = /^--[a-zA-Z0-9-]+$/,
-       Vl = VV => Qi.test(VV) ? VV : VV.replace(bi, ((VV, GV) => GV ? GV.toUpperCase() : "")),
-       Gl = /\B([A-Z])/g,
-       Fl = VV => VV.replace(Gl, "-$1").toLowerCase();
-     class kl {
-       constructor() {
-         fk(this, "parentElement", null), fk(this, "parentNode", null), fk(this, "ownerDocument"), fk(this, "firstChild", null), fk(this, "lastChild", null), fk(this, "previousSibling", null), fk(this, "nextSibling", null), fk(this, "ELEMENT_NODE", 1), fk(this, "TEXT_NODE", 3), fk … [truncated]
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
```

#### 271. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5963-L5967` → after: `L4092-L4093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4092-L4093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4092-L4093) · [Before (L5963-L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5963-L5967)

```diff
-       get childNodes() {
-         const VV = [];
-         let GV = this.firstChild;
-         for (; GV;) VV.push(GV), GV = GV.nextSibling;
-         return VV
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
```

#### 272. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5969-L5977` → after: `L4095-L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4095-L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4095-L4096) · [Before (L5969-L5977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5969-L5977)

```diff
-       contains(VV) {
-         if (!(VV instanceof kl)) return !1;
-         if (VV.ownerDocument !== this.ownerDocument) return !1;
-         if (VV === this) return !0;
-         for (; VV.parentNode;) {
-           if (VV.parentNode === this) return !0;
-           VV = VV.parentNode
-         }
-         return !1
+       getCaps() {
+         return this._caps
```

#### 273. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5979-L5980` → after: `L4098-L4100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4098-L4100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4098-L4100) · [Before (L5979-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5979-L5980)

```diff
-       appendChild(VV) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       resetTextureCache() {
+         for (const ii in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, ii) && (this._boundTexturesCache[ii] = null);
+         this._currentTextureChannel = -1
```

#### 274. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5982-L5983` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4102-L4103) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5982-L5983)

```diff
-       insertBefore(VV, GV) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       get name() {
+         return this._name
```

#### 275. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5985-L5986` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4105-L4106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4105-L4106) · [Before (L5985-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5985-L5986)

```diff
-       removeChild(VV) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       set name(ii) {
+         this._name = ii
```

#### 276. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5988-L5989` → after: `L4108-L4109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4108-L4109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4108-L4109) · [Before (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       static get NpmPackage() {
+         return "babylonjs@9.28.0"
```

#### 277. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5991-L5995` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4111-L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4111-L4112) · [Before (L5991-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5991-L5995)

```diff
-     }
-     class il extends kl {
-       constructor() {
-         for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
-         super(GV), fk(this, "nodeType", 9), fk(this, "nodeName", "#document"), fk(this, "compatMode", "CSS1Compat"), fk(this, "RRNodeType", Ni.Document), fk(this, "textContent", null), this.ownerDocument = this
+       static get Version() {
+         return "9.28.0"
```

#### 278. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L5997-L5998` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4114-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4114-L4115) · [Before (L5997-L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((VV => VV.RRNodeType === Ni.Element && "HTML" === VV.tagName)) || null
+       getRenderingCanvas() {
+         return this._renderingCanvas
```

#### 279. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6000-L6002` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4117-L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4117-L4118) · [Before (L6000-L6002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6000-L6002)

```diff
-       get body() {
-         var VV;
-         return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ni.Element && "BODY" === VV.tagName))) || null
+       getAudioContext() {
+         return this._audioContext
```

#### 280. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6004-L6006` → after: `L4120-L4121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4120-L4121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4120-L4121) · [Before (L6004-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6004-L6006)

```diff
-       get head() {
-         var VV;
-         return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ni.Element && "HEAD" === VV.tagName))) || null
+       getAudioDestination() {
+         return this._audioDestination
```

#### 281. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6008-L6009` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4123-L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4123-L4124) · [Before (L6008-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       setHardwareScalingLevel(ii) {
+         this._hardwareScalingLevel = ii, this.resize()
```

#### 282. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6011-L6012` → after: `L4126-L4127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4126-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4126-L4127) · [Before (L6011-L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       getHardwareScalingLevel() {
+         return this._hardwareScalingLevel
```

#### 283. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6014-L6018` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4129-L4130) · [Before (L6014-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6014-L6018)

```diff
-       appendChild(VV) {
-         const GV = VV.RRNodeType;
-         if ((GV === Ni.Element || GV === Ni.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === GV))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${GV===Ni.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const FV = Ll(this, VV);
-         return FV.parentElement = null, FV
+       get doNotHandleContextLost() {
+         return this._doNotHandleContextLost
```

#### 284. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6020-L6024` → after: `L4132-L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4132-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4132-L4133) · [Before (L6020-L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6020-L6024)

```diff
-       insertBefore(VV, GV) {
-         const FV = VV.RRNodeType;
-         if ((FV === Ni.Element || FV === Ni.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === FV))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${FV===Ni.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const kV = jl(this, VV, GV);
-         return kV.parentElement = null, kV
+       set doNotHandleContextLost(ii) {
+         this._doNotHandleContextLost = ii
```

#### 285. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6026-L6027` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4135-L4136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4135-L4136) · [Before (L6026-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6026-L6027)

```diff
-       removeChild(VV) {
-         return Rl(this, VV)
+       get isStencilEnable() {
+         return this._isStencilEnable
```

#### 286. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6029-L6030` → after: `L4138-L4139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4138-L4139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4138-L4139) · [Before (L6029-L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       getCreationOptions() {
+         return this._creationOptions
```

#### 287. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6032-L6037` → after: `L4141-L4180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4141-L4180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4141-L4180) · [Before (L6032-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6032-L6037)

```diff
-       close() {}
-       write(VV) {
-         let GV;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === VV ? GV = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === VV && (GV = "-//W3C//DTD HTML 4.0 Transitional//EN"), GV) {
-           const VV = this.createDocumentType("html", GV, "");
-           this.open(), this.appendChild(VV)
+       constructor(ii, ui, Ui) {
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Ii, this._stencilStateComposer = new vi, this._stencilState = new Si, this._alphaState = new Pi.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+           x: 0,
+           y: 0,
+           z: 0,
+           w: 0
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new ei.b, this.onCanvasFocusObservable = new ei.b, this.onNewSceneAddedObservable = new ei.b, this.onResizeObservable = new ei.b, this.onCanvasPointerOutObservable = new ei.b, this.onE … [truncated]
+           isMobile: !1
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const Ri = (0, Xi.l)() && window.devicePixelRatio || 1,
+           mi = ui.limitDeviceRatio || Ri;
+         Ui = Ui || ui.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Ui, this._hardwareScalingLevel = Ui ? 1 / Math.min(mi, Ri) : 1, this._lastDevicePixelRatio = Ri, this._creationOptions = ui
+       }
+       resize() {
+         let ii, ui, Ui = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this.adaptToDeviceRatio) {
+ ... (24 more added lines; see GitHub link above)
```

#### 288. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6040-L6045` → after: `L4184-L4185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4184-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4184-L4185) · [Before (L6040-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6040-L6045)

```diff
-       createDocument(VV, GV, FV) {
-         return new il
-       }
-       createDocumentType(VV, GV, FV) {
-         const kV = new ll(VV, GV, FV);
-         return kV.ownerDocument = this, kV
+       createRawTexture(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si) {
+         throw (0, Di.j)("engine.rawTexture")
```

#### 289. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6047-L6049` → after: `L4187-L4188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4187-L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4187-L4188) · [Before (L6047-L6049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6047-L6049)

```diff
-       createElement(VV) {
-         const GV = new fl(VV);
-         return GV.ownerDocument = this, GV
+       createRawCubeTexture(ii, ui, Ui, ei, Ri, Wi, mi, li) {
+         throw (0, Di.j)("engine.rawTexture")
```

#### 290. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6051-L6052` → after: `L4190-L4191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4190-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4190-L4191) · [Before (L6051-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6051-L6052)

```diff
-       createElementNS(VV, GV) {
-         return this.createElement(GV)
+       createRawTexture3D(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi) {
+         throw (0, Di.j)("engine.rawTexture")
```

#### 291. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6054-L6056` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4193-L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4193-L4194) · [Before (L6054-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6054-L6056)

```diff
-       createTextNode(VV) {
-         const GV = new Il(VV);
-         return GV.ownerDocument = this, GV
+       createRawTexture2DArray(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si) {
+         throw (0, Di.j)("engine.rawTexture")
```

#### 292. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6058-L6060` → after: `L4196-L4197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4196-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4196-L4197) · [Before (L6058-L6060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6058-L6060)

```diff
-       createComment(VV) {
-         const GV = new dl(VV);
-         return GV.ownerDocument = this, GV
+       _sharedInit(ii) {
+         this._renderingCanvas = ii
```

#### 293. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6062-L6064` → after: `L4199-L4203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4199-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4199-L4203) · [Before (L6062-L6064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6062-L6064)

```diff
-       createCDATASection(VV) {
-         const GV = new Xl(VV);
-         return GV.ownerDocument = this, GV
+       _setupMobileChecks() {
+         navigator && navigator.userAgent && (this._checkForMobile = () => {
+           const ii = navigator.userAgent;
+           this.hostInformation.isMobile = -1 !== ii.indexOf("Mobile") || -1 !== ii.indexOf("Mac") && (0, Xi.g)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Xi.l)() && window.addEventListener("resize", this._checkForMobile))
```

#### 294. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6066-L6067` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4205-L4206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4205-L4206) · [Before (L6066-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       createVideoElement(ii) {
+         return document.createElement("video")
```

#### 295. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6069-L6072` → after: `L4208-L4210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4208-L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4208-L4210) · [Before (L6069-L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6069-L6072)

```diff
-     }
-     class ll extends kl {
-       constructor(VV, GV, FV) {
-         super(), fk(this, "nodeType", 10), fk(this, "RRNodeType", Ni.DocumentType), fk(this, "name"), fk(this, "publicId"), fk(this, "systemId"), fk(this, "textContent", null), this.name = VV, this.publicId = GV, this.systemId = FV, this.nodeName = VV
+       _reportDrawCall() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         this._drawCalls?.addCount(ii, !1)
```

#### 296. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6074-L6075` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4212-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4212-L4213) · [Before (L6074-L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       getFps() {
+         return this._fps
```

#### 297. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6077-L6080` → after: `L4215-L4216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4215-L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4215-L4216) · [Before (L6077-L6080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6077-L6080)

```diff
-     }
-     class fl extends kl {
-       constructor(VV) {
-         super(), fk(this, "nodeType", 1), fk(this, "RRNodeType", Ni.Element), fk(this, "tagName"), fk(this, "attributes", {}), fk(this, "shadowRoot", null), fk(this, "scrollLeft"), fk(this, "scrollTop"), this.tagName = VV.toUpperCase(), this.nodeName = VV.toUpperCase()
+       getDeltaTime() {
+         return this._deltaTime
```

#### 298. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6082-L6084` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4218-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4218-L4219) · [Before (L6082-L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6082-L6084)

```diff
-       get textContent() {
-         let VV = "";
-         return this.childNodes.forEach((GV => VV += GV.textContent)), VV
+       isDeterministicLockStep() {
+         return this._deterministicLockstep
```

#### 299. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6086-L6087` → after: `L4221-L4222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4221-L4222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4221-L4222) · [Before (L6086-L6087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6086-L6087)

```diff
-       set textContent(VV) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(VV))
+       getLockstepMaxSteps() {
+         return this._lockstepMaxSteps
```

#### 300. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6089-L6092` → after: `L4224-L4225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4224-L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4224-L4225) · [Before (L6089-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6089-L6092)

```diff
-       get classList() {
-         return new Ml(this.attributes.class, (VV => {
-           this.attributes.class = VV
-         }))
+       getTimeStep() {
+         return 1e3 * this._timeStep
```

#### 301. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6094-L6095` → after: `L4227-L4228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4227-L4228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4227-L4228) · [Before (L6094-L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       _createImageBitmapFromSource(ii, ui) {
+         throw new Error("createImageBitmapFromSource is not implemented")
```

#### 302. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6097-L6098` → after: `L4230-L4231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4230-L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4230-L4231) · [Before (L6097-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       createImageBitmap(ii, ui) {
+         return createImageBitmap(ii, ui)
```

#### 303. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6100-L6121` → after: `L4233-L4234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4233-L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4233-L4234) · [Before (L6100-L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6100-L6121)

```diff
-       get style() {
-         const VV = this.attributes.style ? function(VV) {
-             const GV = {},
-               FV = /:(.+)/;
-             return VV.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(VV) {
-               if (VV) {
-                 const kV = VV.split(FV);
-                 kV.length > 1 && (GV[Vl(kV[0].trim())] = kV[1].trim())
-               }
-             })), GV
-           }(this.attributes.style) : {},
-           GV = /\B([A-Z])/g;
-         return VV.setProperty = (FV, kV, iV) => {
-           if (GV.test(FV)) return;
-           const lV = Vl(FV);
-           kV ? VV[lV] = kV : delete VV[lV], "important" === iV && (VV[lV] += " !important"), this.attributes.style = zi(VV)
- ... (6 more removed lines; see GitHub link above)
+       resizeImageBitmap(ii, ui, Ui) {
+         throw new Error("resizeImageBitmap is not implemented")
```

#### 304. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6123-L6124` → after: `L4236-L4237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4236-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4236-L4237) · [Before (L6123-L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6123-L6124)

```diff
-       getAttribute(VV) {
-         return void 0 === this.attributes[VV] ? null : this.attributes[VV]
+       getFontOffset(ii) {
+         throw new Error("getFontOffset is not implemented")
```

#### 305. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6126-L6127` → after: `L4239-L4242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4239-L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4239-L4242) · [Before (L6126-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6126-L6127)

```diff
-       setAttribute(VV, GV) {
-         this.attributes[VV] = GV
+       static _CreateCanvas(ii, ui) {
+         if ("undefined" === typeof document) return new OffscreenCanvas(ii, ui);
+         const Ui = document.createElement("canvas");
+         return Ui.width = ii, Ui.height = ui, Ui
```

#### 306. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6129-L6130` → after: `L4244-L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4244-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4244-L4245) · [Before (L6129-L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6129-L6130)

```diff
-       setAttributeNS(VV, GV, FV) {
-         this.setAttribute(GV, FV)
+       createCanvas(ii, ui) {
+         return Yi._CreateCanvas(ii, ui)
```

#### 307. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6132-L6133` → after: `L4247-L4249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4247-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4247-L4249) · [Before (L6132-L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6132-L6133)

```diff
-       removeAttribute(VV) {
-         delete this.attributes[VV]
+       static _FileToolsLoadImage(ii, ui, Ui, ei, Ri, Wi, mi) {
+         if (!Qi.c.loadImage) throw (0, Di.j)("FileTools");
+         return Qi.c.loadImage(ii, ui, Ui, ei, Ri, Wi, mi)
```

#### 308. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6135-L6136` → after: `L4251-L4255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4251-L4255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4251-L4255) · [Before (L6135-L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6135-L6136)

```diff
-       appendChild(VV) {
-         return Ll(this, VV)
+       _loadFile(ii, ui, Ui, ei, Ri, Wi) {
+         const mi = (0, Qi.l)(ii, ui, Ui, ei, Ri, Wi);
+         return this._activeRequests.push(mi), mi.onCompleteObservable.add((() => {
+           const ii = this._activeRequests.indexOf(mi); - 1 !== ii && this._activeRequests.splice(ii, 1)
+         })), mi
```

#### 309. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6138-L6139` → after: `L4257-L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4257-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4257-L4259) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6138-L6139)

```diff
-       insertBefore(VV, GV) {
-         return jl(this, VV, GV)
+       static _FileToolsLoadFile(ii, ui, Ui, ei, Ri, Wi) {
+         if (Qi.c.loadFile) return Qi.c.loadFile(ii, ui, Ui, ei, Ri, Wi);
+         throw (0, Di.j)("FileTools")
```

#### 310. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6141-L6142` → after: `L4261-L4269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4261-L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4261-L4269) · [Before (L6141-L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6141-L6142)

```diff
-       removeChild(VV) {
-         return Rl(this, VV)
+       dispose() {
+         for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null),  … [truncated]
+         for (; this.scenes.length;) this.scenes[0].dispose();
+         for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
+         this.releaseComputeEffects?.(), Ri.d.ResetCache();
+         for (const ui of this._activeRequests) ui.abort();
+         this._boundRenderFunction = null, this.Aui.notifyObservers(this), this.Aui.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
+         const ii = Wi.d.Instances.indexOf(this);
+         ii >= 0 && Wi.d.Instances.splice(ii, 1), Wi.d.Instances.length || (Wi.d.OnEnginesDisposedObservable.notifyObservers(this), Wi.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 311. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6144-L6146` → after: `L4271-L4272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4271-L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4271-L4272) · [Before (L6144-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6144-L6146)

```diff
-       attachShadow(VV) {
-         const GV = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = GV, GV
+       static DefaultLoadingScreenFactory(ii) {
+         throw (0, Di.j)("LoadingScreen")
```

#### 312. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6148-L6149` → after: `L4274-L4278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4274-L4278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4274-L4278) · [Before (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6148-L6149)

```diff
-       dispatchEvent(VV) {
-         return !0
+       static MarkAllMaterialsAsDirty(ii, ui) {
+         for (let Ui = 0; Ui < Wi.d.Instances.length; Ui++) {
+           const ei = Wi.d.Instances[Ui];
+           for (let Ui = 0; Ui < ei.scenes.length; Ui++) ei.scenes[Ui].markAllMaterialsAsDirty(ii, ui)
+         }
```

#### 313. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6151-L6154` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4280-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4280-L4281) · [Before (L6151-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6151-L6154)

```diff
-       toString() {
-         let VV = "";
-         for (const GV in this.attributes) VV += `${GV}="${this.attributes[GV]}" `;
-         return `${this.tagName} ${VV}`
+       static GetCompatibleTextureLoader(ii, ui) {
+         return null
```

#### 314. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6157` → after: `L4284-L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4284-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4284-L4294) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6157)

```diff
-     class Kl extends fl {
+     Yi._RenderPassIdCounter = 0, Yi._RescalePostProcessFactory = null, Yi.CollisionsEpsilon = .001, Yi.QueueNewFrame = zi
+   },
+   43251: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => ti
+     });
+     var ei = Ui(43258),
+       Ri = Ui(43266),
+       Wi = Ui(43275),
+       mi = Ui(43343);
+     class li {
```

#### 315. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6159` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4296-L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4296-L4307) · [Before (L6159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6159)

```diff
-         super(...arguments), fk(this, "currentTime"), fk(this, "volume"), fk(this, "paused"), fk(this, "muted"), fk(this, "playbackRate"), fk(this, "loop")
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new Gi(ii)
+       }
+       sampleFrame() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mi.c.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const ui = ii - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(ui)
+           }
+           this._lastFrameTimeMs = ii
+         }
```

#### 316. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6161-L6162` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4309-L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4309-L4310) · [Before (L6161-L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6161-L6162)

```diff
-       attachShadow(VV) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
```

#### 317. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6164-L6165` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4312-L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4312-L4313) · [Before (L6164-L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
```

#### 318. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6167-L6168` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4315-L4316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4315-L4316) · [Before (L6167-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
```

#### 319. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6170-L6173` → after: `L4318-L4319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4318-L4319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4318-L4319) · [Before (L6170-L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6170-L6173)

```diff
-     }
-     class yl extends fl {
-       constructor() {
-         super(...arguments), fk(this, "tagName", "DIALOG"), fk(this, "nodeName", "DIALOG")
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
```

#### 320. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6175-L6176` → after: `L4321-L4323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4321-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4321-L4323) · [Before (L6175-L6176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       get instantaneousFPS() {
+         const ii = this._rollingFrameTime.history(0);
+         return 0 === ii ? 0 : 1e3 / ii
```

#### 321. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6178-L6179` → after: `L4325-L4326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4325-L4326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4325-L4326) · [Before (L6178-L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       get isSaturated() {
+         return this._rollingFrameTime.isSaturated()
```

#### 322. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6181-L6182` → after: `L4328-L4329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4328-L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4328-L4329) · [Before (L6181-L6182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       enable() {
+         this._enabled = !0
```

#### 323. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6184-L6185` → after: `L4331-L4332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4331-L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4331-L4332) · [Before (L6184-L6185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       disable() {
+         this._enabled = !1, this._lastFrameTimeMs = null
```

#### 324. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6187-L6188` → after: `L4334-L4338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4334-L4338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4334-L4338) · [Before (L6187-L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       get isEnabled() {
+         return this._enabled
+       }
+       reset() {
+         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
```

#### 325. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6191` → after: `L4341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4341) · [Before (L6191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6191)

```diff
-     class Il extends kl {
+     class Gi {
```

#### 326. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6193` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4343) · [Before (L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6193)

```diff
-         super(), fk(this, "nodeType", 3), fk(this, "nodeName", "#text"), fk(this, "RRNodeType", Ni.Text), fk(this, "data"), this.data = VV
+         this._samples = new Array(ii), this.reset()
```

#### 327. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6195-L6196` → after: `L4345-L4351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4345-L4351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4345-L4351) · [Before (L6195-L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       add(ii) {
+         let ui;
+         if (this.isSaturated()) {
+           const ii = this._samples[this._pos];
+           ui = ii - this.average, this.average -= ui / (this._sampleCount - 1), this._m2 -= ui * (ii - this.average)
+         } else this._sampleCount++;
+         ui = ii - this.average, this.average += ui / this._sampleCount, this._m2 += ui * (ii - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = ii, this._pos++, this._pos %= this._samples.length
```

#### 328. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6198-L6199` → after: `L4353-L4356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4353-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4353-L4356) · [Before (L6198-L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6198-L6199)

```diff
-       set textContent(VV) {
-         this.data = VV
+       history(ii) {
+         if (ii >= this._sampleCount || ii >= this._samples.length) return 0;
+         const ui = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(ui - ii)]
```

#### 329. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6201-L6202` → after: `L4358-L4366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4358-L4366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4358-L4366) · [Before (L6201-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       isSaturated() {
+         return this._sampleCount >= this._samples.length
+       }
+       reset() {
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
+       }
+       _wrapPosition(ii) {
+         const ui = this._samples.length;
+         return (ii % ui + ui) % ui
```

#### 330. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6205-L6207` → after: `L4369-L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4369-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4369-L4472) · [Before (L6205-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6205-L6207)

```diff
-     class dl extends kl {
-       constructor(VV) {
-         super(), fk(this, "nodeType", 8), fk(this, "nodeName", "#comment"), fk(this, "RRNodeType", Ni.Comment), fk(this, "data"), this.data = VV
+     var Ii = Ui(43365),
+       vi = Ui(43288),
+       Si = Ui(43378),
+       Pi = Ui(43334),
+       Di = Ui(43307);
+ 
+     function Zi(ii) {
+       const ui = function(ii) {
+         if (!(0, Di.g)() || !document.body) return null;
+         const ui = document.createElement("span");
+         ui.textContent = "Hg", ui.style.font = ii;
+         const Ui = document.createElement("div");
+         Ui.style.display = "inline-block", Ui.style.width = "1px", Ui.style.height = "0px", Ui.style.verticalAlign = "bottom";
+         const ei = document.createElement("div");
+         let Ri, Wi;
+         ei.style.whiteSpace = "nowrap", ei.appendChild(ui), ei.appendChild(Ui), document.body.appendChild(ei);
+ ... (88 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6209-L6210` → after: `L4474-L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4474-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4474-L4475) · [Before (L6209-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       static get Version() {
+         return Pi.e.Version
```

#### 332. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6212-L6213` → after: `L4477-L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4477-L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4477-L4478) · [Before (L6212-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6212-L6213)

```diff
-       set textContent(VV) {
-         this.data = VV
+       static get Instances() {
+         return Ri.d.Instances
```

#### 333. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6215-L6216` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4480-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4480-L4481) · [Before (L6215-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       static get LastCreatedEngine() {
+         return Ri.d.LastCreatedEngine
```

#### 334. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6218-L6221` → after: `L4483-L4484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4483-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4483-L4484) · [Before (L6218-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6218-L6221)

```diff
-     }
-     class Xl extends kl {
-       constructor(VV) {
-         super(), fk(this, "nodeName", "#cdata-section"), fk(this, "nodeType", 4), fk(this, "RRNodeType", Ni.CDATA), fk(this, "data"), this.data = VV
+       static get LastCreatedScene() {
+         return Ri.d.LastCreatedScene
```

#### 335. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6223-L6224` → after: `L4486-L4487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4486-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4486-L4487) · [Before (L6223-L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       static DefaultLoadingScreenFactory(ii) {
+         return Pi.e.DefaultLoadingScreenFactory(ii)
```

#### 336. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6226-L6227` → after: `L4489-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4489-L4490) · [Before (L6226-L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6226-L6227)

```diff
-       set textContent(VV) {
-         this.data = VV
+       get _supportsHardwareTextureRescaling() {
+         return !!ti._RescalePostProcessFactory
```

#### 337. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6229-L6230` → after: `L4492-L4493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4492-L4493) · [Before (L6229-L6230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```

#### 338. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6232-L6248` → after: `L4495-L4665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4495-L4665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4495-L4665) · [Before (L6232-L6248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6232-L6248)

```diff
-     }
-     class Ml {
-       constructor(VV, GV) {
-         var FV = this;
-         if (fk(this, "onChange"), fk(this, "classes", []), fk(this, "add", (function() {
-             for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
-             for (const iV of GV) {
-               const VV = String(iV);
-               FV.classes.indexOf(VV) >= 0 || FV.classes.push(VV)
-             }
-             FV.onChange && FV.onChange(FV.classes.join(" "))
-           })), fk(this, "remove", (function() {
-             for (var VV = arguments.length, GV = new Array(VV), kV = 0; kV < VV; kV++) GV[kV] = arguments[kV];
-             FV.classes = FV.classes.filter((VV => -1 === GV.indexOf(VV))), FV.onChange && FV.onChange(FV.classes.join(" "))
-           })), VV) {
-           const GV = VV.trim().split(/\s+/);
- ... (1 more removed lines; see GitHub link above)
+       get performanceMonitor() {
+         return this._performanceMonitor
+       }
+       constructor(ii, ui, Ui) {
+         let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         si(), (0, Oi.d)(), super(ii, ui, Ui, ei), this._performanceMonitor = new li, this._drawCalls = new zi.c, ii && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(ii) {
+         super._sharedInit(ii),
+           function(ii, ui, Ui) {
+             ii._onCanvasFocus = () => {
+               ii.onCanvasFocusObservable.notifyObservers(ii)
+             }, ii._onCanvasBlur = () => {
+ ... (155 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6250` → after: `L4667-L4750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4667-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4667-L4750) · [Before (L6250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6250)

```diff
-         this.onChange = GV
+       }
+       wrapWebGLTexture(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const mi = new Si.c(ii, this._gl),
+           li = new ei.d(this, 15, !0);
+         return li._hardwareTexture = mi, li.baseWidth = Ri, li.baseHeight = Wi, li.width = Ri, li.height = Wi, li.isReady = !0, li.useMipMaps = ui, this.updateTextureSamplingMode(Ui, li), li
+       }
+       updateWrappedWebGLTexture(ii, ui) {
+         if (15 !== ii.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const ei of this._renderTargetWrapperCache)
+           if (ei.textures?.includes(ii)) {
+             if (ei.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (ei._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (68 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6254-L6312` → after: `L4803-L4814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4803-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4803-L4814) · [Before (L6254-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6254-L6312)

```diff
-     function Ll(VV, GV) {
-       return GV.parentNode && GV.parentNode.removeChild(GV), VV.lastChild ? (VV.lastChild.nextSibling = GV, GV.previousSibling = VV.lastChild) : (VV.firstChild = GV, GV.previousSibling = null), VV.lastChild = GV, GV.nextSibling = null, GV.parentNode = VV, GV.parentElement = VV, G … [truncated]
-     }
- 
-     function jl(VV, GV, FV) {
-       if (!FV) return Ll(VV, GV);
-       if (FV.parentNode !== VV) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
-       return GV === FV || (GV.parentNode && GV.parentNode.removeChild(GV), GV.previousSibling = FV.previousSibling, FV.previousSibling = GV, GV.nextSibling = FV, GV.previousSibling ? GV.previousSibling.nextSibling = GV : VV.firstChild = GV, GV.parentElement = VV, GV.parentNode =  … [truncated]
-     }
- 
-     function Rl(VV, GV) {
-       if (GV.parentNode !== VV) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
-       return GV.previousSibling ? GV.previousSibling.nextSibling = GV.nextSibling : VV.firstChild = GV.nextSibling, GV.nextSibling ? GV.nextSibling.previousSibling = GV.previousSibling : VV.lastChild = GV.previousSibling, GV.previousSibling = null, GV.nextSibling = null, GV.paren … [truncated]
-     }
-     var el = (VV => (VV[VV.PLACEHOLDER = 0] = "PLACEHOLDER", VV[VV.ELEMENT_NODE = 1] = "ELEMENT_NODE", VV[VV.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", VV[VV.TEXT_NODE = 3] = "TEXT_NODE", VV[VV.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", VV[VV.ENTITY_REFERENCE_NODE = 5] = "ENTIT … [truncated]
-     const gl = {
- ... (43 more removed lines; see GitHub link above)
+       function ui(ii) {
+         return function(ui, Ui, Ri, Wi, mi, li, Gi, Ii) {
+           let vi = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             Si = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
+           const Pi = ii ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Di = ii ? 10 : 11,
+             Zi = new ei.d(this, Di);
+           Zi.baseWidth = Ui, Zi.baseHeight = Ri, Zi.baseDepth = Wi, Zi.width = Ui, Zi.height = Ri, Zi.depth = Wi, Zi.format = mi, Zi.type = Si, Zi.generateMipMaps = li, Zi.samplingMode = Ii, ii ? Zi.is3D = !0 : Zi.is2DArray = !0, this._doNotHandleContextLost || (Zi._bufferView =  … [truncated]
+           const Xi = this._getSamplingParameters(Ii, li);
+           return this._gl.texParameteri(Pi, this._gl.TEXTURE_MAG_FILTER, Xi.mag), this._gl.texParameteri(Pi, this._gl.TEXTURE_MIN_FILTER, Xi.min), li && this._gl.generateMipmap(Pi), this._bindTextureDirectly(Pi, null), this._internalTexturesCache.push(Zi), Zi
+         }
+       }
```

#### 341. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6314-L6340` → after: `L4816-L4908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4816-L4908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4816-L4908) · [Before (L6314-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6314-L6340)

```diff
-     function ol(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GV.mirror || GV.ownerDocument.mirror;
-       VV = function(VV, GV, FV, kV) {
-           var iV;
-           FV.afterAppend && !wl && (wl = new WeakSet, setTimeout((() => {
-             wl = null
-           }), 0));
-           if (!ql(VV, GV)) {
-             const lV = tl(GV, FV.mirror, kV);
-             null == (iV = VV.parentNode) || iV.replaceChild(lV, VV), VV = lV
-           }
-           switch (GV.RRNodeType) {
-             case Ni.Document:
-               if (!Al(VV, GV, FV.mirror, kV)) {
-                 const iV = kV.getMeta(GV);
-                 iV && (FV.mirror.removeNodeFromMap(VV), VV.close(), VV.open(), FV.mirror.add(VV, iV), null == wl || wl.add(VV))
- ... (11 more removed lines; see GitHub link above)
+       function Ui(ii) {
+         return function(ui, Ui, ei, Ri) {
+           let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+             mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const li = ii ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Gi = this._getWebGLTextureType(mi),
+             Ii = this._getInternalFormat(ei),
+             vi = this._getRGBABufferInternalSizedFormat(mi, ei);
+           this._bindTextureDirectly(li, ui, !0), this._unpackFlipY(void 0 === Ri || !!Ri), this._doNotHandleContextLost || (ui._bufferView = Ui, ui.format = ei, ui.invertY = Ri, ui._compression = Wi), ui.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Wi && … [truncated]
+         }
+       }
+       ri || (ri = !0, Wi.ThinEngine.prototype.updateRawTexture = function(ii, ui, Ui, ei) {
+         let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           mi = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (!ii) return;
+ ... (77 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6343-L6385` → after: `L4911-L5143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4911-L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L4911-L5143) · [Before (L6343-L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6343-L6385)

```diff
-               lV.shadowRoot && (iV.shadowRoot || iV.attachShadow({
-                   mode: "open"
-                 }), Ol(iV.shadowRoot, lV.shadowRoot, FV, kV)),
-                 function(VV, GV, FV) {
-                   const kV = VV.attributes,
-                     iV = GV.attributes;
-                   for (const fV in iV) {
-                     const kV = iV[fV],
-                       KV = FV.getMeta(GV);
-                     if ((null == KV ? void 0 : KV.isSVG) && gl[fV]) VV.setAttributeNS(gl[fV], fV, kV);
-                     else if ("CANVAS" === GV.tagName && "rr_dataURL" === fV) {
-                       const GV = document.createElement("img");
-                       GV.src = kV, GV.onload = () => {
-                         const FV = VV.getContext("2d");
-                         FV && FV.drawImage(GV, 0, 0, GV.width, GV.height)
-                       }
- ... (27 more removed lines; see GitHub link above)
+               this._bindTextureDirectly(Di.TEXTURE_CUBE_MAP, null)
+             } else this.updateRawCubeTexture(Zi, mi, Ri, Wi, Pi);
+             Zi.isReady = !0, Ui?.removePendingData(Zi), Zi.onLoadedObservable.notifyObservers(Zi), Zi.onLoadedObservable.clear(), Ii && Ii()
+           };
+         return this._loadFile(ui, (ii => {
+           Qi(ii).catch((ii => {
+             Xi(void 0, ii)
+           }))
+         }), void 0, Ui?.offlineProvider, !0, Xi), Zi
+       }, Wi.ThinEngine.prototype.createRawTexture2DArray = ui(!1), Wi.ThinEngine.prototype.createRawTexture3D = ui(!0), Wi.ThinEngine.prototype.updateRawTexture2DArray = Ui(!1), Wi.ThinEngine.prototype.updateRawTexture3D = Ui(!0))
+     }();
+     var ki = Ui(43320);
+     let ji = !1;
+     ji || (ji = !0, Wi.ThinEngine.prototype._readTexturePixelsSync = function(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
+         Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+ ... (217 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6387-L6432` → after: `L5145-L5170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5145-L5170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5145-L5170) · [Before (L6387-L6432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6387-L6432)

```diff
-             case Ni.Element: {
-               const kV = VV,
-                 lV = GV;
-               switch (lV.scrollData && FV.applyScroll(lV.scrollData, !0), lV.inputData && FV.applyInput(lV.inputData), lV.tagName) {
-                 case "AUDIO":
-                 case "VIDEO": {
-                   const GV = VV,
-                     FV = lV;
-                   void 0 !== FV.paused && (FV.paused ? GV.pause() : GV.play()), void 0 !== FV.muted && (GV.muted = FV.muted), void 0 !== FV.volume && (GV.volume = FV.volume), void 0 !== FV.currentTime && (GV.currentTime = FV.currentTime), void 0 !== FV.playbackRate && (GV.playbac … [truncated]
-                   break
-                 }
-                 case "CANVAS": {
-                   const iV = GV;
-                   if (null !== iV.rr_dataURL) {
-                     const VV = document.createElement("img");
-                     VV.onload = () => {
- ... (30 more removed lines; see GitHub link above)
+             const Zi = {
+                 samplingModes: mi,
+                 generateMipMaps: ui[0].generateMipMaps,
+                 generateDepthBuffer: this._generateDepthBuffer,
+                 generateStencilBuffer: this._generateStencilBuffer,
+                 generateDepthTexture: Ui,
+                 depthTextureFormat: Ri,
+                 types: li,
+                 formats: Gi,
+                 textureCount: ei,
+                 targetTypes: Ii,
+                 faceIndex: vi,
+                 layerIndex: Si,
+                 layerCounts: Pi,
+                 label: this.label
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6491-L6496` → after: `L5174-L5182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5174-L5182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5174-L5182) · [Before (L6491-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6491-L6496)

```diff
-           const GV = tl(jV, FV.mirror, kV);
-           "#document" === VV.nodeName && MV && (GV.nodeType === GV.DOCUMENT_TYPE_NODE && MV.nodeType === MV.DOCUMENT_TYPE_NODE || GV.nodeType === GV.ELEMENT_NODE && MV.nodeType === MV.ELEMENT_NODE) && (VV.removeChild(MV), FV.mirror.removeNodeFromMap(MV), MV = iV[++yV]);
-           try {
-             VV.insertBefore(GV, MV || null)
-           } catch (YV) {
-             console.warn(YV)
+           const ui = {};
+           if (ui.generateDepthBuffer = this._generateDepthBuffer, ui.generateMipMaps = this.texture?.generateMipMaps ?? !1, ui.generateStencilBuffer = this._generateStencilBuffer, ui.samplingMode = this.texture?.samplingMode, ui.type = this.texture?.type, ui.format = this.texture … [truncated]
+           else {
+             const Ui = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             ii = this._engine.createRenderTargetTexture(Ui, ui)
```

#### 345. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6499` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5186) · [Before (L6499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6499)

```diff
-         jV = lV[++dV]
+         return ii
```

#### 346. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6501-L6518` → after: `L5188-L5200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5188-L5200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5188-L5200) · [Before (L6501-L6518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6501-L6518)

```diff
-       if (yV > IV) {
-         const GV = lV[XV + 1];
-         let iV = null;
-         for (GV && (iV = FV.mirror.QJ(kV.getId(GV))); dV <= XV; ++dV) {
-           const GV = tl(lV[dV], FV.mirror, kV);
-           try {
-             VV.insertBefore(GV, iV)
-           } catch (YV) {
-             console.warn(YV)
-           }
-         }
-       } else if (dV > XV)
-         for (; yV <= IV; yV++) {
-           const GV = iV[yV];
-           if (GV && GV.parentNode === VV) try {
-             VV.removeChild(GV), FV.mirror.removeNodeFromMap(GV)
- ... (2 more removed lines; see GitHub link above)
+       _swapRenderTargetWrapper(ii) {
+         if (this._textures && ii._textures)
+           for (let ui = 0; ui < this._textures.length; ++ui) this._textures[ui]._swapAndDie(ii._textures[ui], !1), ii._textures[ui].isReady = !0;
+         this._depthStencilTexture && ii._depthStencilTexture && (this._depthStencilTexture._swapAndDie(ii._depthStencilTexture), ii._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const ii = this._cloneRenderTargetWrapper();
+         if (ii) {
+           if (this._depthStencilTexture) {
+             const ui = this._depthStencilTexture.samplingMode,
+               Ui = this._depthStencilTexture.format,
+               ei = 2 === ui || 3 === ui || 11 === ui;
+             ii.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, ei, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Ui, this._depthStencilTextureLabel)
```

#### 347. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6521-L6523` → after: `L5204-L5212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5204-L5212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5204-L5212) · [Before (L6521-L6523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6521-L6523)

```diff
-       let eV = VV.firstChild,
-         gV = GV.firstChild;
-       for (; null !== eV && null !== gV;) ol(eV, gV, FV, kV), eV = eV.nextSibling, gV = gV.nextSibling
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let ii = 0; ii < this._textures.length; ++ii) this._textures[ii].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       }
```

#### 348. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6525-L6541` → after: `L5214-L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5214-L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5214-L5223) · [Before (L6525-L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6525-L6541)

```diff
- 
-     function tl(VV, GV, FV) {
-       const kV = FV.getId(VV),
-         iV = FV.getMeta(VV);
-       let lV = null;
-       if (kV > -1 && (lV = GV.QJ(kV)), null !== lV && ql(lV, VV)) return lV;
-       switch (VV.RRNodeType) {
-         case Ni.Document:
-           lV = new Document;
-           break;
-         case Ni.DocumentType:
-           lV = document.implementation.createDocumentType(VV.name, VV.publicId, VV.systemId);
-           break;
-         case Ni.Element: {
-           let GV = VV.tagName.toLowerCase();
-           GV = Yl[GV] || GV, lV = iV && "isSVG" in iV && (null == iV ? void 0 : iV.isSVG) ? document.createElementNS(gl.svg, GV) : document.createElement(VV.tagName);
- ... (1 more removed lines; see GitHub link above)
+     class Ei extends Hi {
+       setDepthStencilTexture(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(ii, ui), !ii) return;
+         const Ui = this._engine,
+           ei = this._context,
+           Ri = ii._hardwareTexture;
+         if (Ri && ii._autoMSAAManagement && this._MSAAFramebuffer) {
+           const ui = Ui._currentFramebuffer;
+           Ui._bindUnboundFramebuffer(this._MSAAFramebuffer), ei.framebufferRenderbuffer(ei.FRAMEBUFFER, (0, Vi.d)(ii.format) ? ei.DEPTH_STENCIL_ATTACHMENT : ei.DEPTH_ATTACHMENT, ei.RENDERBUFFER, Ri.getMSAARenderBuffer()), Ui._bindUnboundFramebuffer(ui)
```

#### 349. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6552-L6558` → after: `L5226-L5316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5226-L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5226-L5316) · [Before (L6552-L6558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6552-L6558)

```diff
-       iV && GV.add(lV, {
-         ...iV
-       });
-       try {
-         null == wl || wl.add(lV)
-       } catch (fV) {}
-       return lV
+       constructor(ii, ui, Ui, ei, Ri) {
+         super(ii, ui, Ui, ei), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Ri
+       }
+       _cloneRenderTargetWrapper() {
+         let ii;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (ii = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), ii.texture.isReady = !0) : ii = super._cloneRenderTargetWrapper(), ii
+       }
+       _swapRenderTargetWrapper(ii) {
+         super._swapRenderTargetWrapper(ii), ii._framebuffer = this._framebuffer, ii._depthStencilBuffer = this._depthStencilBuffer, ii._MSAAFramebuffer = this._MSAAFramebuffer, ii._colorTextureArray = this._colorTextureArray, ii._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+ ... (75 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6562` → after: `L5616-L5618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5616-L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5616-L5618) · [Before (L6562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6562)

```diff
-       return VV.nodeType === GV.nodeType && (VV.nodeType !== VV.ELEMENT_NODE || VV.tagName.toUpperCase() === GV.tagName)
+       (function(ii) {
+         return wi.delete(ii)
+       })(ii) && vi.d.Warn(`Extension with the name '${ii}' already exists`), wi.set(ii, ui)
```

#### 351. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6565-L6568` → after: `L5621-L5624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5621-L5624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5621-L5624) · [Before (L6565-L6568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6565-L6568)

```diff
-     function Al(VV, GV, FV, kV) {
-       const iV = FV.getId(VV),
-         lV = kV.getId(GV);
-       return -1 !== iV && iV === lV && ql(VV, GV)
+     function Li(ii, ui) {
+       "image/ktx" !== ui && "image/ktx2" !== ui || (ii = ".ktx"), wi.has(ii) || (ii.endsWith(".ies") && Bi(".ies", (async () => await Ui.e(372).then((() => Ui(55171))).then((ii => new ii._IESTextureLoader)))), ii.endsWith(".dds") && Bi(".dds", (async () => await Ui.e(370).then((( … [truncated]
+       const ei = wi.get(ii);
+       return ei ? Promise.resolve(ei(ui)) : null
```

#### 352. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6570-L6572` → after: `L5626-L5706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5626-L5706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5626-L5706) · [Before (L6570-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6570-L6572)

```diff
-     class Tl extends il {
-       constructor(VV) {
-         super(), fk(this, "UNSERIALIZED_STARTING_ID", -2), fk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), fk(this, "mirror", new Zl), fk(this, "scrollData", null), VV && (this.mirror = VV)
+     let Ci = !1;
+     Ci || (Ci = !0, Pi.e.GetCompatibleTextureLoader = Li);
+     let iu = !1;
+     iu || (iu = !0, Wi.ThinEngine.prototype.enableScissor = function(ii, ui, Ui, ei) {
+       const Ri = this._gl;
+       Ri.enable(Ri.SCISSOR_TEST), Ri.scissor(ii, ui, Ui, ei)
+     }, Wi.ThinEngine.prototype.disableScissor = function() {
+       const ii = this._gl;
+       ii.disable(ii.SCISSOR_TEST)
+     })
+   },
+   43266: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri
+     });
+     var ei = Ui(43262);
+ ... (65 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6574-L6575` → after: `L5708-L5709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5708-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5708-L5709) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6574-L6575)

```diff
-       get unserializedId() {
-         return this._unserializedId--
+       get isReady() {
+         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
```

#### 354. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6577-L6578` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5711-L5712) · [Before (L6577-L6578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6577-L6578)

```diff
-       createDocument(VV, GV, FV) {
-         return new Tl
+       _handlesSpectorRebuildCallback(ii) {
+         ii && this.program && ii(this.program)
```

#### 355. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6580-L6582` → after: `L5714-L5715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5714-L5715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5714-L5715) · [Before (L6580-L6582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6580-L6582)

```diff
-       createDocumentType(VV, GV, FV) {
-         const kV = new cl(VV, GV, FV);
-         return kV.ownerDocument = this, kV
+       setEngine(ii) {
+         this.engine = ii
```

#### 356. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6584-L6585` → after: `L5717-L5720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5717-L5720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5717-L5720) · [Before (L6584-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6584-L6585)

```diff
-       createElement(VV) {
-         const GV = VV.toUpperCase();
+       _fillEffectInformation(ii, ui, Ui, ei, Ri, Wi, mi, li) {
+         const Gi = this.engine;
+         if (Gi.supportsUniformBuffers)
+           for (const vi in ui) ii.bindUniformBlock(vi, ui[vi]);
```

#### 357. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6587-L6605` → after: `L5722-L5747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5722-L5747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5722-L5747) · [Before (L6587-L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6587-L6605)

```diff
-         switch (GV) {
-           case "AUDIO":
-           case "VIDEO":
-             FV = new al(GV);
-             break;
-           case "IFRAME":
-             FV = new Cl(GV, this.mirror);
-             break;
-           case "CANVAS":
-             FV = new ml(GV);
-             break;
-           case "STYLE":
-             FV = new Dl(GV);
-             break;
-           case "DIALOG":
-             FV = new Bl(GV);
- ... (3 more removed lines; see GitHub link above)
+         for (this.engine.getUniforms(this, Ui).forEach(((ii, ui) => {
+             ei[Ui[ui]] = ii
+           })), this._uniforms = ei, Ii = 0; Ii < Ri.length; Ii++) {
+           null == ii.getUniform(Ri[Ii]) && (Ri.splice(Ii, 1), Ii--)
+         }
+         Ri.forEach(((ii, ui) => {
+           Wi[ii] = ui
+         }));
+         for (const vi of Gi.getAttributes(this, mi)) li.push(vi)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(ii, ui) {
+         const Ui = this._valueCache[ii],
+           ei = ui.updateFlag;
+ ... (10 more added lines; see GitHub link above)
```

#### 358. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6607` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5749) · [Before (L6607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6607)

```diff
-         return FV.ownerDocument = this, FV
+         return void 0 === Wi && (Wi = this._matrixValueCache[ii] = new Float32Array(16)), Wi.set(Ri), this._valueCache[ii] = ei, !0
```

#### 359. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6609-L6611` → after: `L5751-L5755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5751-L5755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5751-L5755) · [Before (L6609-L6611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6609-L6611)

```diff
-       createComment(VV) {
-         const GV = new Jl(VV);
-         return GV.ownerDocument = this, GV
+       _cacheFloat2(ii, ui, Ui) {
+         let ei = this._valueCache[ii];
+         if (!ei || 2 !== ei.length) return ei = [ui, Ui], this._valueCache[ii] = ei, !0;
+         let Ri = !1;
+         return ei[0] !== ui && (ei[0] = ui, Ri = !0), ei[1] !== Ui && (ei[1] = Ui, Ri = !0), Ri
```

#### 360. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6613-L6615` → after: `L5757-L5761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5757-L5761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5757-L5761) · [Before (L6613-L6615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6613-L6615)

```diff
-       createCDATASection(VV) {
-         const GV = new El(VV);
-         return GV.ownerDocument = this, GV
+       _cacheFloat3(ii, ui, Ui, ei) {
+         let Ri = this._valueCache[ii];
+         if (!Ri || 3 !== Ri.length) return Ri = [ui, Ui, ei], this._valueCache[ii] = Ri, !0;
+         let Wi = !1;
+         return Ri[0] !== ui && (Ri[0] = ui, Wi = !0), Ri[1] !== Ui && (Ri[1] = Ui, Wi = !0), Ri[2] !== ei && (Ri[2] = ei, Wi = !0), Wi
```

#### 361. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6617-L6619` → after: `L5763-L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5763-L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5763-L5767) · [Before (L6617-L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6617-L6619)

```diff
-       createTextNode(VV) {
-         const GV = new Ul(VV);
-         return GV.ownerDocument = this, GV
+       _cacheFloat4(ii, ui, Ui, ei, Ri) {
+         let Wi = this._valueCache[ii];
+         if (!Wi || 4 !== Wi.length) return Wi = [ui, Ui, ei, Ri], this._valueCache[ii] = Wi, !0;
+         let mi = !1;
+         return Wi[0] !== ui && (Wi[0] = ui, mi = !0), Wi[1] !== Ui && (Wi[1] = Ui, mi = !0), Wi[2] !== ei && (Wi[2] = ei, mi = !0), Wi[3] !== Ri && (Wi[3] = Ri, mi = !0), mi
```

#### 362. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6621-L6622` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5769-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5769-L5771) · [Before (L6621-L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6621-L6622)

```diff
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
+       setInt(ii, ui) {
+         const Ui = this._valueCache[ii];
+         void 0 !== Ui && Ui === ui || this.engine.setInt(this._uniforms[ii], ui) && (this._valueCache[ii] = ui)
```

#### 363. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6624-L6625` → after: `L5773-L5774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5773-L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5773-L5774) · [Before (L6624-L6625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6624-L6625)

```diff
-       open() {
-         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
+       setInt2(ii, ui, Ui) {
+         this._cacheFloat2(ii, ui, Ui) && (this.engine.setInt2(this._uniforms[ii], ui, Ui) || (this._valueCache[ii] = null))
```

#### 364. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6627-L6631` → after: `L5776-L5777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5776-L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5776-L5777) · [Before (L6627-L6631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6627-L6631)

```diff
-     }
-     const cl = ll;
-     class pl extends fl {
-       constructor() {
-         super(...arguments), fk(this, "inputData", null), fk(this, "scrollData", null)
+       setInt3(ii, ui, Ui, ei) {
+         this._cacheFloat3(ii, ui, Ui, ei) && (this.engine.setInt3(this._uniforms[ii], ui, Ui, ei) || (this._valueCache[ii] = null))
```

#### 365. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6633-L6638` → after: `L5779-L5780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5779-L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5779-L5780) · [Before (L6633-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6633-L6638)

```diff
-     }
-     class al extends Kl {}
-     class Bl extends yl {}
-     class ml extends pl {
-       constructor() {
-         super(...arguments), fk(this, "rr_dataURL", null), fk(this, "canvasMutations", [])
+       setInt4(ii, ui, Ui, ei, Ri) {
+         this._cacheFloat4(ii, ui, Ui, ei, Ri) && (this.engine.setInt4(this._uniforms[ii], ui, Ui, ei, Ri) || (this._valueCache[ii] = null))
```

#### 366. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6640-L6641` → after: `L5782-L5783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5782-L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5782-L5783) · [Before (L6640-L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       setIntArray(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setIntArray(this._uniforms[ii], ui)
```

#### 367. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6643-L6646` → after: `L5785-L5786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5785-L5786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5785-L5786) · [Before (L6643-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6643-L6646)

```diff
-     }
-     class Dl extends pl {
-       constructor() {
-         super(...arguments), fk(this, "rules", [])
+       setIntArray2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setIntArray2(this._uniforms[ii], ui)
```

#### 368. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6648-L6651` → after: `L5788-L5789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5788-L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5788-L5789) · [Before (L6648-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6648-L6651)

```diff
-     }
-     class Cl extends pl {
-       constructor(VV, GV) {
-         super(VV), fk(this, "contentDocument", new Tl), this.contentDocument.mirror = GV
+       setIntArray3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setIntArray3(this._uniforms[ii], ui)
```

#### 369. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6653-L6697` → after: `L5791-L5792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5791-L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5791-L5792) · [Before (L6653-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6653-L6697)

```diff
-     }
-     const Ul = Il,
-       Jl = dl,
-       El = Xl;
- 
-     function ul(VV, GV, FV, kV) {
-       let iV;
-       switch (VV.nodeType) {
-         case el.DOCUMENT_NODE:
-           kV && "IFRAME" === kV.nodeName ? iV = kV.contentDocument : (iV = GV, iV.compatMode = VV.compatMode);
-           break;
-         case el.DOCUMENT_TYPE_NODE: {
-           const FV = VV;
-           iV = GV.createDocumentType(FV.name, FV.publicId, FV.systemId);
-           break
-         }
- ... (29 more removed lines; see GitHub link above)
+       setIntArray4(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setIntArray4(this._uniforms[ii], ui)
```

#### 370. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6699-L6720` → after: `L5794-L5796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5794-L5796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5794-L5796) · [Before (L6699-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6699-L6720)

```diff
-       var lV;
-       let fV = FV.getMeta(VV);
-       return GV instanceof Tl && (fV || (fV = Wl(iV, GV.unserializedId), FV.add(VV, fV)), GV.mirror.add(iV, {
-         ...fV
-       })), iV
-     }
- 
-     function rl(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Ik,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Tl;
-       return function VV(kV, iV) {
-         const lV = ul(kV, FV, GV, iV);
-         if (null !== lV)
-           if ("IFRAME" !== (null == iV ? void 0 : iV.nodeName) && kV.nodeType !== el.DOCUMENT_FRAGMENT_NODE && (null == iV || iV.appendChild(lV), lV.parentNode = iV, lV.parentElement = iV), "IFRAME" === kV.nodeName) {
-             const GV = kV.contentDocument;
-             GV && VV(GV, lV)
- ... (6 more removed lines; see GitHub link above)
+       setUInt(ii, ui) {
+         const Ui = this._valueCache[ii];
+         void 0 !== Ui && Ui === ui || this.engine.setUInt(this._uniforms[ii], ui) && (this._valueCache[ii] = ui)
```

#### 371. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6722-L6725` → after: `L5798-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5798-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5798-L5799) · [Before (L6722-L6725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6722-L6725)

```diff
-       getId(VV) {
-         var GV;
-         if (!VV) return -1;
-         return (null == (GV = this.getMeta(VV)) ? void 0 : GV.id) ?? -1
+       setUInt2(ii, ui, Ui) {
+         this._cacheFloat2(ii, ui, Ui) && (this.engine.setUInt2(this._uniforms[ii], ui, Ui) || (this._valueCache[ii] = null))
```

#### 372. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6727-L6728` → after: `L5801-L5802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5801-L5802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5801-L5802) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6727-L6728)

```diff
-       QJ(VV) {
-         return this.idNodeMap.get(VV) || null
+       setUInt3(ii, ui, Ui, ei) {
+         this._cacheFloat3(ii, ui, Ui, ei) && (this.engine.setUInt3(this._uniforms[ii], ui, Ui, ei) || (this._valueCache[ii] = null))
```

#### 373. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6730-L6731` → after: `L5804-L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5804-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5804-L5805) · [Before (L6730-L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6730-L6731)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       setUInt4(ii, ui, Ui, ei, Ri) {
+         this._cacheFloat4(ii, ui, Ui, ei, Ri) && (this.engine.setUInt4(this._uniforms[ii], ui, Ui, ei, Ri) || (this._valueCache[ii] = null))
```

#### 374. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6733-L6734` → after: `L5807-L5808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5807-L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5807-L5808) · [Before (L6733-L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6733-L6734)

```diff
-       getMeta(VV) {
-         return this.nodeMetaMap.get(VV) || null
+       setUIntArray(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setUIntArray(this._uniforms[ii], ui)
```

#### 375. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6736-L6738` → after: `L5810-L5811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5810-L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5810-L5811) · [Before (L6736-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6736-L6738)

```diff
-       removeNodeFromMap(VV) {
-         const GV = this.getId(VV);
-         this.idNodeMap.delete(GV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
+       setUIntArray2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setUIntArray2(this._uniforms[ii], ui)
```

#### 376. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6740-L6741` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5813-L5814) · [Before (L6740-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6740-L6741)

```diff
-       has(VV) {
-         return this.idNodeMap.has(VV)
+       setUIntArray3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setUIntArray3(this._uniforms[ii], ui)
```

#### 377. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6743-L6744` → after: `L5816-L5817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5816-L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5816-L5817) · [Before (L6743-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6743-L6744)

```diff
-       hasNode(VV) {
-         return this.nodeMetaMap.has(VV)
+       setUIntArray4(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setUIntArray4(this._uniforms[ii], ui)
```

#### 378. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6746-L6748` → after: `L5819-L5820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5819-L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5819-L5820) · [Before (L6746-L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6746-L6748)

```diff
-       add(VV, GV) {
-         const FV = GV.id;
-         this.idNodeMap.set(FV, VV), this.nodeMetaMap.set(VV, GV)
+       setArray(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray(this._uniforms[ii], ui)
```

#### 379. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6750-L6756` → after: `L5822-L5823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5822-L5823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5822-L5823) · [Before (L6750-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6750-L6756)

```diff
-       replace(VV, GV) {
-         const FV = this.QJ(VV);
-         if (FV) {
-           const VV = this.nodeMetaMap.get(FV);
-           VV && this.nodeMetaMap.set(GV, VV)
-         }
-         this.idNodeMap.set(VV, GV)
+       setArray2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray2(this._uniforms[ii], ui)
```

#### 380. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6758-L6759` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5825-L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5825-L5826) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       setArray3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray3(this._uniforms[ii], ui)
```

#### 381. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6761-L6791` → after: `L5828-L5829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5828-L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5828-L5829) · [Before (L6761-L6791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6761-L6791)

```diff
-     }
- 
-     function Wl(VV, GV) {
-       switch (VV.RRNodeType) {
-         case Ni.Document:
-           return {
-             id: GV, type: VV.RRNodeType, childNodes: []
-           };
-         case Ni.DocumentType: {
-           const FV = VV;
-           return {
-             id: GV,
-             type: VV.RRNodeType,
-             name: FV.name,
-             publicId: FV.publicId,
-             systemId: FV.systemId
- ... (15 more removed lines; see GitHub link above)
+       setArray4(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setArray4(this._uniforms[ii], ui)
```

#### 382. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6793-L6834` → after: `L5831-L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5831-L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5831-L5832) · [Before (L6793-L6834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6793-L6834)

```diff
-     }
-     const vl = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       Sl = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       Pl = {},
-       Hl = {};
- 
- ... (26 more removed lines; see GitHub link above)
+       setMatrices(ii, ui) {
+         ui && (this._valueCache[ii] = null, this.engine.setMatrices(this._uniforms[ii], ui))
```

#### 383. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6836-L6875` → after: `L5834-L5835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5834-L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5834-L5835) · [Before (L6836-L6875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6836-L6875)

```diff
-     }
-     const xl = {};
- 
-     function sl(VV, GV, FV) {
-       var kV, iV;
-       const lV = null == (kV = xl[VV]) ? void 0 : kV[FV];
-       if (lV) return lV.call(GV);
-       const fV = nl(VV),
-         KV = null == (iV = Object.getOwnPropertyDescriptor(fV, FV)) ? void 0 : iV.get;
-       return KV ? ((xl[VV] || (xl[VV] = {}))[FV] = KV, KV.call(GV)) : GV[FV]
-     }
-     const Nl = {};
- 
-     function zl(VV, GV, FV) {
-       const kV = `${VV}.${String(FV)}`;
-       if (Nl[kV]) return Nl[kV].bind(GV);
- ... (24 more removed lines; see GitHub link above)
+       setMatrix(ii, ui) {
+         this._cacheMatrix(ii, ui) && (this.engine.setMatrices(this._uniforms[ii], ui.xui()) || (this._valueCache[ii] = null))
```

#### 384. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6877-L6951` → after: `L5837-L5838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5837-L5838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5837-L5838) · [Before (L6877-L6951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6877-L6951)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (hl = () => (new Date).getTime());
-     const Vf = {
-       ownerDocument: function(VV) {
-         return sl("Node", VV, "ownerDocument")
-       },
-       childNodes: function(VV) {
-         return sl("Node", VV, "childNodes")
-       },
-       parentNode: function(VV) {
-         return sl("Node", VV, "parentNode")
-       },
-       parentElement: function(VV) {
-         return sl("Node", VV, "parentElement")
-       },
-       textContent: function(VV) {
- ... (59 more removed lines; see GitHub link above)
+       setMatrix3x3(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setMatrix3x3(this._uniforms[ii], ui)
```

#### 385. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6953-L6967` → after: `L5840-L5881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5840-L5881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5840-L5881) · [Before (L6953-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6953-L6967)

```diff
-     };
- 
-     function lf(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         kV = null,
-         iV = 0;
-       return function() {
-         for (var lV = arguments.length, fV = new Array(lV), KV = 0; KV < lV; KV++) fV[KV] = arguments[KV];
-         const yV = Date.now();
-         iV || !1 !== FV.leading || (iV = yV);
-         const IV = GV - (yV - iV),
-           dV = this;
-         IV <= 0 || IV > GV ? (kV && (clearTimeout(kV), kV = null), iV = yV, VV.apply(dV, fV)) : kV || !1 === FV.trailing || (kV = setTimeout((() => {
-           iV = !1 === FV.leading ? 0 : Date.now(), kV = null, VV.apply(dV, fV)
-         }), IV))
+       setMatrix2x2(ii, ui) {
+         this._valueCache[ii] = null, this.engine.setMatrix2x2(this._uniforms[ii], ui)
+       }
+       setFloat(ii, ui) {
+         const Ui = this._valueCache[ii];
+         void 0 !== Ui && Ui === ui || this.engine.setFloat(this._uniforms[ii], ui) && (this._valueCache[ii] = ui)
+       }
+       setVector2(ii, ui) {
+         this._cacheFloat2(ii, ui.x, ui.y) && (this.engine.setFloat2(this._uniforms[ii], ui.x, ui.y) || (this._valueCache[ii] = null))
+       }
+       setFloat2(ii, ui, Ui) {
+         this._cacheFloat2(ii, ui, Ui) && (this.engine.setFloat2(this._uniforms[ii], ui, Ui) || (this._valueCache[ii] = null))
+       }
+       setVector3(ii, ui) {
+         this._cacheFloat3(ii, ui.x, ui.y, ui.z) && (this.engine.setFloat3(this._uniforms[ii], ui.x, ui.y, ui.z) || (this._valueCache[ii] = null))
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6970-L6981` → after: `L5884-L5889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5884-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5884-L5889) · [Before (L6970-L6981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6970-L6981)

```diff
- 
-     function ff(VV, GV, FV, kV) {
-       let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const lV = iV.Object.getOwnPropertyDescriptor(VV, GV);
-       return iV.Object.defineProperty(VV, GV, kV ? FV : {
-         set(VV) {
-           setTimeout((() => {
-             FV.set.call(this, VV)
-           }), 0), lV && lV.set && lV.set.call(this, VV)
-         }
-       }), () => ff(VV, GV, lV || {}, !0)
-     }
+     var Ri = Ui(43320);
+     const Wi = new WeakMap,
+       mi = {
+         _webGLVersion: 2,
+         cachedPipelines: {}
+       };
```

#### 387. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6984-L6988` → after: `L5892-L5900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5892-L5900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5892-L5900) · [Before (L6984-L6988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6984-L6988)

```diff
-       var GV, FV, kV, iV;
-       const lV = VV.document;
-       return {
-         left: lV.scrollingElement ? lV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : lV.documentElement.scrollLeft || (null == lV ? void 0 : lV.body) && (null == (GV = Vf.parentElement(lV.body)) ? void 0 : GV.scrollLeft) || (null == (FV = null == lV ? … [truncated]
-         top: lV.scrollingElement ? lV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == lV ? void 0 : lV.documentElement.scrollTop) || (null == lV ? void 0 : lV.body) && (null == (kV = Vf.parentElement(lV.body)) ? void 0 : kV.scrollTop) || (null = … [truncated]
+       let ui = Wi.get(ii);
+       if (!ui) {
+         if (!ii) return mi;
+         ui = {
+           _webGLVersion: ii.TEXTURE_BINDING_3D ? 2 : 1,
+           _context: ii,
+           parallelShaderCompile: ii.getExtension("KHR_parallel_shader_compile") || void 0,
+           cachedPipelines: {}
+         }, Wi.set(ii, ui)
```

#### 388. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L6990-L6997` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5902) · [Before (L6990-L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L6990-L6997)

```diff
-     }
- 
-     function yf() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function If() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+       return ui
```

#### 389. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7001-L7002` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5906) · [Before (L7001-L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7001-L7002)

```diff
-       if (!VV) return null;
-       return VV.nodeType === VV.ELEMENT_NODE ? VV : Vf.parentElement(VV)
+       Wi.delete(ii)
```

#### 390. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7005-L7006` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5909) · [Before (L7005-L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7005-L7006)

```diff
-     function Xf(VV, GV, FV, kV) {
-       if (!VV) return !1;
+     function Ii(ii, ui, Ui, ei, Ri, Wi) {
```

#### 391. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7008-L7023` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5911-L5912) · [Before (L7008-L7023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7008-L7023)

```diff
-       if (!iV) return !1;
-       try {
-         if ("string" === typeof GV) {
-           if (iV.classList.contains(GV)) return !0;
-           if (kV && null !== iV.closest("." + GV)) return !0
-         } else if (kG(iV, GV, kV)) return !0
-       } catch (lV) {}
-       if (FV) {
-         if (iV.matches(FV)) return !0;
-         if (kV && null !== iV.closest(FV)) return !0
-       }
-       return !1
-     }
- 
-     function Mf(VV, GV) {
-       return -1 !== GV.getId(VV)
+       Wi || (Wi = mi._createShaderProgramInjection ?? Pi);
+       return Wi(ii, zi(ui, "vertex", ei, mi._contextWasLost), zi(Ui, "fragment", ei, mi._contextWasLost), ei, Ri, mi.validateShaderPrograms)
```

#### 392. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7026-L7027` → after: `L5915-L5921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5915-L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5915-L5921) · [Before (L7026-L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7026-L7027)

```diff
-     function Lf(VV, GV, FV) {
-       return !("TITLE" !== VV.tagName || !FV.headTitleMutations) || -2 === GV.getId(VV)
+     function vi(ii, ui, Ui, ei, Ri) {
+       let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         mi = arguments.length > 6 ? arguments[6] : void 0;
+       const Gi = li(Ri);
+       mi || (mi = Gi._createShaderProgramInjection ?? Pi);
+       const Ii = Gi._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
+       return mi(ii, Qi(ui, "vertex", ei, Ii, Ri, Gi._contextWasLost), Qi(Ui, "fragment", ei, Ii, Ri, Gi._contextWasLost), Ri, Wi, Gi.validateShaderPrograms)
```

#### 393. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7031-L7035` → after: `L5925-L5927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5925-L5927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5925-L5927) · [Before (L7031-L7035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7031-L7035)

```diff
-       if (OV(VV)) return !1;
-       const FV = GV.getId(VV);
-       if (!GV.has(FV)) return !0;
-       const kV = Vf.parentNode(VV);
-       return (!kV || kV.nodeType !== VV.DOCUMENT_NODE) && (!kV || jf(kV, GV))
+       const Ui = new ei,
+         Ri = li(ii);
+       return Ri.parallelShaderCompile && !Ri.disableParallelShaderCompile && (Ui.isParallelCompiled = !0), Ui.context = Ri._context, Ui
```

#### 394. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7038-L7039` → after: `L5930-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5930-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5930-L5934) · [Before (L7038-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7038-L7039)

```diff
-     function Rf(VV) {
-       return Boolean(VV.changedTouches)
+     function Pi(ii, ui, Ui, ei) {
+       let Ri = arguments.length > 5 ? arguments[5] : void 0;
+       const Wi = ei.createProgram();
+       if (ii.program = Wi, !Wi) throw new Error("Unable to create program");
+       return ei.attachShader(Wi, ui), ei.attachShader(Wi, Ui), ei.linkProgram(Wi), ii.context = ei, ii.vertexShader = ui, ii.fragmentShader = Ui, ii.isParallelCompiled || Zi(ii, ei, Ri), Wi
```

#### 395. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7042-L7044` → after: `L5937-L5941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5937-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5937-L5941) · [Before (L7042-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7042-L7044)

```diff
-     function ef() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+     function Di(ii, ui, Ui) {
+       const ei = ii;
+       if (ei._isDisposed) return !1;
+       const Ri = li(ui);
+       return !!(Ri && Ri.parallelShaderCompile && Ri.parallelShaderCompile.COMPLETION_STATUS_KHR && ei.program && ui.getProgramParameter(ei.program, Ri.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (Zi(ei, ui, Ui), !0)
```

#### 396. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7047-L7075` → after: `L5944-L5959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5944-L5959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5944-L5959) · [Before (L7047-L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7047-L7075)

```diff
-     function gf(VV) {
-       const GV = {},
-         FV = (VV, FV) => {
-           const kV = {
-             value: VV,
-             parent: FV,
-             children: []
-           };
-           return GV[VV.node.id] = kV, kV
-         },
-         kV = [];
-       for (const iV of VV) {
-         const {
-           nextId: VV,
-           parentId: lV
-         } = iV;
- ... (13 more removed lines; see GitHub link above)
+     function Zi(ii, ui, Ui) {
+       const ei = ii.context,
+         Ri = ii.vertexShader,
+         Wi = ii.fragmentShader,
+         mi = ii.program;
+       if (!ei.getProgramParameter(mi, ei.LINK_STATUS)) {
+         if (!ui.getShaderParameter(Ri, ui.COMPILE_STATUS)) {
+           const Ui = ui.getShaderInfoLog(Ri);
+           if (Ui) throw ii.vertexCompilationError = Ui, new Error("VERTEX SHADER " + Ui)
+         }
+         if (!ui.getShaderParameter(Wi, ui.COMPILE_STATUS)) {
+           const Ui = ui.getShaderInfoLog(Wi);
+           if (Ui) throw ii.fragmentCompilationError = Ui, new Error("FRAGMENT SHADER " + Ui)
+         }
+         const Ui = ei.getProgramInfoLog(mi);
+         if (Ui) throw ii.programLinkError = Ui, new Error(Ui)
```

#### 397. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7077-L7082` → after: `L5961-L5968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5961-L5968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5961-L5968) · [Before (L7077-L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7077-L7082)

```diff
-       return kV
-     }
- 
-     function Yf(VV, GV) {
-       GV(VV.value);
-       for (let FV = VV.children.length - 1; FV >= 0; FV--) Yf(VV.children[FV], GV)
+       if (Ui) {
+         ei.validateProgram(mi);
+         if (!ei.getProgramParameter(mi, ei.VALIDATE_STATUS)) {
+           const ui = ei.getProgramInfoLog(mi);
+           if (ui) throw ii.programValidationError = ui, new Error(ui)
+         }
+       }
+       ei.deleteShader(Ri), ei.deleteShader(Wi), ii.vertexShader = void 0, ii.fragmentShader = void 0, ii.onCompiled && (ii.onCompiled(), ii.onCompiled = void 0)
```

#### 398. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7085-L7086` → after: `L5971-L5978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5971-L5978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5971-L5978) · [Before (L7085-L7086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7085-L7086)

```diff
-     function wf(VV, GV) {
-       return Boolean("IFRAME" === VV.nodeName && GV.getMeta(VV))
+     function Xi(ii, ui, Ui, ei, Ri, Wi, mi, Gi, Si) {
+       let Pi = arguments.length > 10 ? arguments[10] : void 0,
+         Di = arguments.length > 11 ? arguments[11] : void 0,
+         Zi = arguments.length > 12 ? arguments[12] : void 0;
+       const Xi = li(ii.context);
+       Di || (Di = Xi.createRawShaderProgramInjection ?? Ii), Zi || (Zi = Xi.createShaderProgramInjection ?? vi);
+       const Qi = ii;
+       Qi.program = ei ? Di(Qi, ui, Ui, Qi.context, Si) : Zi(Qi, ui, Ui, Gi, Qi.context, Si), Qi.program.__SPECTOR_rebuildProgram = mi, Pi()
```

#### 399. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7089-L7090` → after: `L5981-L5982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5981-L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5981-L5982) · [Before (L7089-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7089-L7090)

```diff
-     function of(VV, GV) {
-       return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && GV.getMeta(VV))
+     function Qi(ii, ui, Ui, ei, Wi, mi) {
+       return zi((0, Ri.g)(ii, Ui, ei), ui, Wi, mi)
```

#### 400. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7093-L7109` → after: `L5985-L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5985-L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5985-L5991) · [Before (L7093-L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7093-L7109)

```diff
-     function Of(VV, GV) {
-       var FV, kV;
-       const iV = null == (kV = null == (FV = VV.ownerDocument) ? void 0 : FV.defaultView) ? void 0 : kV.frameElement;
-       if (!iV || iV === GV) return {
-         x: 0,
-         y: 0,
-         relativeScale: 1,
-         absoluteScale: 1
-       };
-       const lV = iV.getBoundingClientRect(),
-         fV = Of(iV, GV),
-         KV = lV.height / iV.clientHeight;
-       return {
-         x: lV.x * fV.relativeScale + fV.x,
-         y: lV.y * fV.relativeScale + fV.y,
-         relativeScale: KV,
- ... (1 more removed lines; see GitHub link above)
+     function zi(ii, ui, Ui, ei) {
+       const Ri = Ui.createShader("vertex" === ui ? Ui.VERTEX_SHADER : Ui.FRAGMENT_SHADER);
+       if (!Ri) {
+         let ii, Ri = Ui.NO_ERROR;
+         for (;
+           (ii = Ui.getError()) !== Ui.NO_ERROR;) Ri = ii;
+         throw new Error(`Something went wrong while creating a gl ${ui} shader object. gl error=${Ri}, gl isContextLost=${Ui.isContextLost()}, _contextWasLost=${ei}`)
```

#### 401. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7111-L7114` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5993) · [Before (L7111-L7114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7111-L7114)

```diff
-     }
- 
-     function tf(VV) {
-       return !!VV && (VV instanceof kl && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(Vf.shadowRoot(VV)))
+       return Ui.shaderSource(Ri, ii), Ui.compileShader(Ri), Ri
```

#### 402. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7118-L7119` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L5997) · [Before (L7118-L7119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7118-L7119)

```diff
-       const FV = null == VV ? void 0 : VV[GV[0]];
-       return FV ? 1 === GV.length ? FV : qf(FV.cssRules, GV.slice(1)) : null
+       ui.useProgram(ii)
```

#### 403. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7122-L7127` → after: `L6000-L6005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6000-L6005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6000-L6005) · [Before (L7122-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7122-L7127)

```diff
-     function Af(VV) {
-       const GV = [...VV],
-         FV = GV.pop();
-       return {
-         positions: GV,
-         index: FV
+     function di(ii, ui) {
+       const Ui = ii;
+       if (!Ui.isParallelCompiled) return void ui(ii);
+       const ei = Ui.onCompiled;
+       Ui.onCompiled = () => {
+         ei?.(), ui(ii)
```

#### 404. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7130-L7136` → after: `L6008-L6028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6008-L6028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6008-L6028) · [Before (L7130-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7130-L7136)

```diff
- 
-     function Tf(VV) {
-       const GV = new Set,
-         FV = [];
-       for (let kV = VV.length; kV--;) {
-         const iV = VV[kV];
-         GV.has(iV.id) || (FV.push(iV), GV.add(iV.id))
+   },
+   43275: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       ThinEngine: () => Oi
+     });
+     var ei = Ui(43282),
+       Ri = Ui(43311),
+       Wi = Ui(43334),
+       mi = Ui(43358),
+       li = Ui(43288),
+       Gi = Ui(43307);
+     class Ii {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       postProcessor(ii, ui, Ui, ei, Ri) {
+ ... (5 more added lines; see GitHub link above)
```

#### 405. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7140-L7142` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6031) · [Before (L7140-L7142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7140-L7142)

```diff
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (kf = new Proxy(kf, {
-       get: (VV, GV, FV) => ("map" === GV && console.error(Ff), Reflect.get(VV, GV, FV))
-     }));
+     const vi = /(flat\s)?\s*varying\s*.*/;
```

#### 406. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7145` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6034) · [Before (L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7145)

```diff
-         lV(this, "id", 1), lV(this, "styleIDMap", new WeakMap), lV(this, "idStyleMap", new Map)
+         this.shaderLanguage = 0
```

#### 407. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7147-L7148` → after: `L6036-L6037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6036-L6037) · [Before (L7147-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7147-L7148)

```diff
-       getId(VV) {
-         return this.styleIDMap.get(VV) ?? -1
+       attributeProcessor(ii) {
+         return ii.replace("attribute", "in")
```

#### 408. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7150-L7151` → after: `L6039-L6040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6039-L6040) · [Before (L7150-L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7150-L7151)

```diff
-       has(VV) {
-         return this.styleIDMap.has(VV)
+       varyingCheck(ii, ui) {
+         return vi.test(ii)
```

#### 409. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7153-L7156` → after: `L6042-L6043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6042-L6043) · [Before (L7153-L7156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7153-L7156)

```diff
-       add(VV, GV) {
-         if (this.has(VV)) return this.getId(VV);
-         let FV;
-         return FV = void 0 === GV ? this.id++ : GV, this.styleIDMap.set(VV, FV), this.idStyleMap.set(FV, VV), FV
+       varyingProcessor(ii, ui) {
+         return ii.replace("varying", ui ? "in" : "out")
```

#### 410. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7158-L7159` → after: `L6045-L6056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6045-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6045-L6056) · [Before (L7158-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7158-L7159)

```diff
-       getStyle(VV) {
-         return this.idStyleMap.get(VV) || null
+       postProcessor(ii, ui, Ui) {
+         const ei = -1 !== ii.search(/#extension.+GL_EXT_draw_buffers.+require/);
+         if (ii = (ii = ii.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Ui) {
+           const Ui = -1 !== ii.search(/layout *\(location *= *0\) *out/g),
+             Ri = -1 !== ui.indexOf("#define DUAL_SOURCE_BLENDING"),
+             Wi = Ri ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
+           Ri && (ii = "#extension GL_EXT_blend_func_extended : require\n" + ii), ii = (ii = (ii = (ii = (ii = (ii = (ii = ii.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
+         } else {
+           ui.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (ii = "invariant gl_Position;\n" + ii);
+           if (-1 !== ui.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + ii
+         }
+         return ii
```

#### 411. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7161-L7162` → after: `L6058-L6091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6058-L6091) · [Before (L7161-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+     }
+     var Pi = Ui(43365),
+       Di = Ui(43375),
+       Zi = Ui(43378),
+       Xi = Ui(43258),
+       Qi = Ui(43320),
+       zi = Ui(43302),
+       Yi = Ui(43380),
+       di = Ui(43350);
+     class si {}
+     class Oi extends Wi.e {
+       get name() {
+         return this._name
+       }
+       set name(ii) {
+         this._name = ii
+ ... (18 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7164-L7165` → after: `L6093-L6094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6093-L6094) · [Before (L7164-L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       snapshotRenderingReset() {
+         this.snapshotRendering = !1
```

#### 413. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7167-L7234` → after: `L6096-L6126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6096-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6096-L6126) · [Before (L7167-L7234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7167-L7234)

```diff
-     }
- 
-     function af(VV) {
-       var GV;
-       let FV = null;
-       return "getRootNode" in VV && (null == (GV = Vf.getRootNode(VV)) ? void 0 : GV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Vf.host(Vf.getRootNode(VV)) && (FV = Vf.host(Vf.getRootNode(VV))), FV
-     }
- 
-     function Bf(VV) {
-       let GV, FV = VV;
-       for (; GV = af(FV);) FV = GV;
-       return FV
-     }
- 
-     function mf(VV) {
-       const GV = Vf.ownerDocument(VV);
- ... (52 more removed lines; see GitHub link above)
+       constructor(ii, ui, Ui, ei) {
+         if (Ui = Ui || {}, super(ui ?? Ui.antialias, Ui, ei), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
+         let Wi;
+         if (ii.getContext) {
+           if (Wi = ii, void 0 === Ui.preserveDrawingBuffer && (Ui.preserveDrawingBuffer = !1), void 0 === Ui.xrCompatible && (Ui.xrCompatible = !1), navigator && navigator.userAgent) {
+             this._setupMobileChecks();
+             const ii = navigator.userAgent;
+             for (const ui of Oi.ExceptionList) {
+               const ei = ui.key,
+                 Ri = ui.targets;
+               if (new RegExp(ei).test(ii)) {
+                 if (ui.capture && ui.captureConstraint) {
+                   const Ui = ui.capture,
+                     ei = ui.captureConstraint,
+                     Ri = new RegExp(Ui).exec(ii);
+                   if (Ri && Ri.length > 0) {
+ ... (15 more added lines; see GitHub link above)
```

#### 414. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7292-L7389` → after: `L6131-L6147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6131-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6131-L6147) · [Before (L7292-L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7292-L7389)

```diff
-           const dV = {
-             texts: this.texts.map((VV => {
-               const GV = VV.node,
-                 FV = Vf.parentNode(GV);
-               return FV && "TEXTAREA" === FV.tagName && this.genTextAreaValueMutation(FV), {
-                 id: this.mirror.getId(GV),
-                 value: VV.value
-               }
-             })).filter((VV => !GV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
-             attributes: this.attributes.map((VV => {
-               const {
-                 attributes: GV
-               } = VV;
-               if ("string" === typeof GV.style) {
-                 const FV = JSON.stringify(VV.styleDiff),
-                   kV = JSON.stringify(VV._unchangedStyles);
- ... (82 more removed lines; see GitHub link above)
+           if (this._doNotHandleContextLost ? this._onContextLost = () => {
+               (0, Ri.v)(this._gl)
+             } : (this._onContextLost = ii => {
+               ii.preventDefault(), this._contextWasLost = !0, (0, Ri.v)(this._gl), li.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+             }, this._onContextRestored = () => {
+               this._restoreEngineAfterContextLost((() => this._initGLContext()))
+             }, Wi.addEventListener("webglcontextrestored", this._onContextRestored, !1), Ui.powerPreference = Ui.powerPreference || "high-performance"), Wi.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Ui.xrCompatible = !1), !Ui.disableWebG … [truncated]
+             this._gl = Wi.getContext("webgl2", Ui) || Wi.getContext("experimental-webgl2", Ui), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
+           } catch (vi) {}
+           if (!this._gl) {
+             if (!Wi) throw new Error("The provided canvas is null or undefined.");
+             try {
+               this._gl = Wi.getContext("webgl", Ui) || Wi.getContext("experimental-webgl", Ui)
+             } catch (vi) {
+               throw new Error("WebGL not supported", {
+                 cause: vi
+ ... (1 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7410-L7442` → after: `L6150-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6150-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6150-L6168) · [Before (L7410-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7410-L7442)

```diff
-         })), lV(this, "genAdds", ((VV, GV) => {
-           if (!this.processedNodeManager.inOtherBuffer(VV, this) && !this.addedSet.has(VV) && !this.movedSet.has(VV)) {
-             if (this.mirror.hasNode(VV)) {
-               if (Lf(VV, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(VV);
-               let FV = null;
-               GV && this.mirror.hasNode(GV) && (FV = this.mirror.getId(GV)), FV && -1 !== FV && (this.movedMap[vf(this.mirror.getId(VV), FV)] = !0)
-             } else this.addedSet.add(VV), this.droppedSet.delete(VV);
-             Xf(VV, this.blockClass, this.blockSelector, !1) || (Vf.childNodes(VV).forEach((VV => this.genAdds(VV))), tf(VV) && Vf.childNodes(Vf.shadowRoot(VV)).forEach((GV => {
-               this.processedNodeManager.add(GV, this), this.genAdds(GV, VV)
-             })))
-           }
-         }))
-       }
-       init(VV) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
- ... (17 more removed lines; see GitHub link above)
+           if (!this._gl) throw new Error("WebGL not supported")
+         } else {
+           this._gl = ii, Wi = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
+           const ui = this._gl.getContextAttributes();
+           ui && (Ui.stencil = ui.stencil)
+         }
+         this._sharedInit(Wi), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Ui.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Ui.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Ri = 0; Ri < this._caps.maxVertexAttribs; Ri++) this._currentBufferPointers[Ri] = new si;
+         this._shaderProcessor = this.webGLVersion > 1 ? new Si : new Ii;
+         const mi = `Babylon.js v${Oi.Version}`;
+         li.d.Log(mi + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", mi);
+         const Gi = (0, Ri.w)(this._gl);
+         Gi.validateShaderPrograms = this.validateShaderPrograms, Gi.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+ ... (3 more added lines; see GitHub link above)
```

#### 416. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L7444-L7445` → after: `L6170-L6174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L6170-L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/335.js#L6170-L6174) · [Before (L7444-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/335.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       areAllEffectsReady() {
+         for (const ii in this._compiledEffects) {
+           if (!this._compiledEffects[ii].isReady()) return !1
+         }
+         return !0
```
