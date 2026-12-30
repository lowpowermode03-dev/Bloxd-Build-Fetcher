# Changed — Bundle Modifications Report (Part 059 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `59 / 140` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 058](part-058.md) · [Part 060 →](part-060.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (2005 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 54. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L724` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L724) · [Before (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L724)

```diff
-           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Dxw().stopAnimation(this), this.Dxw().removeCame … [truncated]
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.xUm().stopAnimation(this), this.xUm().removeCame … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L743` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L743) · [Before (L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L743)

```diff
-           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.Dxw().RY().releaseRenderPassId(this.renderPassId), super.dispose(dw, xw)
+           this.customRenderTargets.length = 0, this._activeMeshes.dispose(), this.xUm().JR().releaseRenderPassId(this.renderPassId), super.dispose(Hm, Um)
```

#### 56. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L780) · [Before (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L780)

```diff
-           return Ow.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.RY().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
+           return Bm.c.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.JR().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 57. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L789) · [Before (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L789)

```diff
-           for (let ww = 0; ww < this._rigCameras.length; ww++) this._rigCameras[ww].minZ = this.minZ, this._rigCameras[ww].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[ww].fov = this.fov, this._rigCameras[ww].upVector.tdw(this.upVector);
+           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.LHm(this.upVector);
```

#### 58. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L794-L795` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L794-L795) · [Before (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L794-L795)

```diff
-           const ww = Dw.e.Serialize(this);
-           return ww.uniqueId = this.uniqueId, ww.type = this.getClassName(), this.parent && this.parent._serializeAsParent(ww), this.inputs && this.inputs.serialize(ww), Dw.e.AppendSerializedAnimations(this, ww), ww.Fb = this.serializeAnimationRanges(), ww.isEnabled = this.isEnab … [truncated]
+           const mm = km.b.Serialize(this);
+           return mm.uniqueId = this.uniqueId, mm.type = this.getClassName(), this.parent && this.parent._serializeAsParent(mm), this.inputs && this.inputs.serialize(mm), km.b.AppendSerializedAnimations(this, mm), mm.ub = this.serializeAnimationRanges(), mm.isEnabled = this.isEnab … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L799)

```diff
-           const sw = Dw.e.Clone(ww.GetConstructorFromName(this.getClassName(), dw, this.Dxw(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           const dm = km.b.Clone(mm.GetConstructorFromName(this.getClassName(), Hm, this.xUm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
```

#### 60. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L803) · [Before (L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L803)

```diff
-           const dw = Ow.q.Zero();
+           const Hm = Bm.m.Zero();
```

#### 61. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L810` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L810) · [Before (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L810)

```diff
-           Ow.q.TransformNormalToRef(ww, this.getWorldMatrix(), dw)
+           Bm.m.TransformNormalToRef(mm, this.getWorldMatrix(), Hm)
```

#### 62. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L815) · [Before (L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L815)

```diff
-           const vw = Ww.c.Construct(dw, xw, sw, {
+           const Dm = Pm.e.Construct(Hm, Um, dm, {
```

#### 63. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L825) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L825)

```diff
-           let ww = this.Dxw().useRightHandedSystem ? -1 : 1;
+           let mm = this.xUm().useRightHandedSystem ? -1 : 1;
```

#### 64. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L830)

```diff
-         dw = [(0, Kw.y)("position")], xw = [(0, Kw.y)("upVector")], Yw = [(0, Kw.z)()], tw = [(0, Kw.z)()], Mw = [(0, Kw.z)()], nw = [(0, Kw.z)()], Vw = [(0, Kw.z)()], Iw = [(0, Kw.z)()], Nw = [(0, Kw.z)()], Pw = [(0, Kw.z)()], yw = [(0, Kw.z)()], Ew = [(0, Kw.z)()], fw = [(0, Kw … [truncated]
+         Hm = [(0, xm.C)("position")], Um = [(0, xm.C)("upVector")], Rm = [(0, xm.G)()], lm = [(0, xm.G)()], Im = [(0, xm.G)()], Nm = [(0, xm.G)()], sm = [(0, xm.G)()], pm = [(0, xm.G)()], Mm = [(0, xm.G)()], Km = [(0, xm.G)()], Qm = [(0, xm.G)()], qm = [(0, xm.G)()], cm = [(0, xm … [truncated]
```

#### 65. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1053) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1053)

```diff
-         throw (0, Cw.h)("UniversalCamera")
+         throw (0, Fm.j)("UniversalCamera")
```

#### 66. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1057) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1057)

```diff
-   44154: (ww, dw, xw) => {
+   44453: (mm, Hm, Um) => {
```

#### 67. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1059) · [Before (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1059)

```diff
-       d: () => rw
+       c: () => em
```

#### 68. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1061-L1066` → after: `L1061-L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1061-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1061-L1066) · [Before (L1061-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1061-L1066)

```diff
-     var sw = xw(43968),
-       Kw = xw(43976),
-       ow = xw(43924),
-       vw = xw(44156),
-       Ow = xw(43933),
-       Ww = xw(44176);
+     var dm = Um(44259),
+       xm = Um(44264),
+       Am = Um(44226),
+       Dm = Um(44462),
+       Bm = Um(44234),
+       Pm = Um(44471);
```

#### 69. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1069)

```diff
-         this._cameraPosition = dw, this._behavior = xw, this.activeInput = !1, this.speed = 1, this.zoomSpeed = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panIner … [truncated]
+         this._cameraPosition = Hm, this._behavior = Um, this.activeInput = !1, this.speed = 1, this.zoomSpeed = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panIner … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1072` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1072) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1072)

```diff
-         const ww = this._scene.RY().getDeltaTime(),
+         const mm = this._scene.JR().getDeltaTime(),
```

#### 71. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1091) · [Before (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1091)

```diff
-         const dw = this._scene.RY().getDeltaTime(),
+         const Hm = this._scene.JR().getDeltaTime(),
```

#### 72. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1102) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1102)

```diff
-         return ww > 0 ? ww : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+         return mm > 0 ? mm : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
```

#### 73. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1106) · [Before (L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1106)

```diff
-         const Kw = this._scene.RY().getDeltaTime(),
+         const xm = this._scene.JR().getDeltaTime(),
```

#### 74. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1112` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1112) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1112)

```diff
-           sw += dw / ow * (ww > 0 ? (1 - vw) / ww : 1)
+           dm += Hm / Am * (mm > 0 ? (1 - Dm) / mm : 1)
```

#### 75. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1257) · [Before (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1257)

```diff
-       mw = ow.f.Identity();
+       am = Am.e.Identity();
```

#### 76. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1260` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1260) · [Before (L1260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1260)

```diff
-       let dw, xw, Sw, Cw, Dw = vw.b,
+       let Hm, Um, Lm, Fm, km = Dm.e,
```

#### 77. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1277` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1277) · [Before (L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1277)

```diff
-           super(ww, dw, xw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new ow.q(0, 0, 0), this.cameraRotation = new ow.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, sw.j)(this, Yw, !1), this.rotation = (( … [truncated]
+           super(mm, Hm, Um, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Am.m(0, 0, 0), this.cameraRotation = new Am.j(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, dm.i)(this, Rm, !1), this.rotation = (( … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1281-L1282` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1281-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1281-L1282) · [Before (L1281-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1281-L1282)

```diff
-           const dw = ow.k.ZJ[0],
-             xw = ow.k.ZJ[1];
+           const Hm = Am.g.hC[0],
+             Um = Am.g.hC[1];
```

#### 79. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1300) · [Before (L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1300)

```diff
-           super._initCache(), this._cache.lockedTarget = new ow.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new ow.q(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new ow.f(Number.MAX_VALUE, Number.MAX_V … [truncated]
+           super._initCache(), this._cache.lockedTarget = new Am.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotation = new Am.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.rotationQuaternion = new Am.e(Number.MAX_VALUE, Number.MAX_V … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1305` → after: `L1305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1305) · [Before (L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1305)

```diff
-           dw ? this._cache.lockedTarget ? this._cache.lockedTarget.tdw(dw) : this._cache.lockedTarget = dw.clone() : this._cache.lockedTarget = null, this._cache.rotation.tdw(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.tdw(this.rotationQuaternion)
+           Hm ? this._cache.lockedTarget ? this._cache.lockedTarget.LHm(Hm) : this._cache.lockedTarget = Hm.clone() : this._cache.lockedTarget = null, this._cache.rotation.LHm(this.rotation), this.rotationQuaternion && this._cache.rotationQuaternion.LHm(this.rotationQuaternion)
```

#### 81. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1313` → after: `L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1313) · [Before (L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1313)

```diff
-           const ww = this.RY();
+           const mm = this.JR();
```

#### 82. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1317` → after: `L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1317) · [Before (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1317)

```diff
-           this.upVector.normalize(), this._initialFocalDistance = ww.subtract(this.position).length(), this.position.z === ww.z && (this.position.z += Ow.b), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.Dxw().useRightHandedSystem ? ow.c.LookAtRH … [truncated]
+           this.upVector.normalize(), this._initialFocalDistance = mm.subtract(this.position).length(), this.position.z === mm.z && (this.position.z += Bm.e), this._referencePoint.normalize().scaleInPlace(this._initialFocalDistance), this.xUm().useRightHandedSystem ? Am.c.LookAtRH … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1319` → after: `L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1319) · [Before (L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1319)

```diff
-           ow.f.FromRotationMatrixToRef(bw, dw), dw.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
+           Am.e.FromRotationMatrixToRef(bm, Hm), Hm.toEulerAnglesToRef(this.rotation), this.rotation.z = 0
```

#### 84. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1334-L1335` → after: `L1334-L1335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1334-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1334-L1335) · [Before (L1334-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1334-L1335)

```diff
-           if (this.parent) return this.parent.getWorldMatrix().invertToRef(ow.k.Matrix[0]), ow.q.TransformNormalToRef(this.cameraDirection, ow.k.Matrix[0], ow.k.ZJ[0]), this._deferredPositionUpdate.addInPlace(ow.k.ZJ[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
-           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.tdw(this._deferredPositionUpdate)
+           if (this.parent) return this.parent.getWorldMatrix().invertToRef(Am.g.Matrix[0]), Am.m.TransformNormalToRef(this.cameraDirection, Am.g.Matrix[0], Am.g.hC[0]), this._deferredPositionUpdate.addInPlace(Am.g.hC[0]), void(this._deferOnly ? this._deferredUpdated = !0 : this.p … [truncated]
+           this._deferredPositionUpdate.addInPlace(this.cameraDirection), this._deferOnly ? this._deferredUpdated = !0 : this.position.LHm(this._deferredPositionUpdate)
```

#### 85. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1340` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1340) · [Before (L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1340)

```diff
-           ww.panAccumulatedPixels.addInPlace(this.cameraDirection), ww.rotationAccumulatedPixels.x += this.cameraRotation.x, ww.rotationAccumulatedPixels.y += this.cameraRotation.y, ww.computeCurrentFrameDeltas(), this.cameraDirection.tdw(ww.panDeltaCurrentFrame), this.cameraRota … [truncated]
+           mm.panAccumulatedPixels.addInPlace(this.cameraDirection), mm.rotationAccumulatedPixels.x += this.cameraRotation.x, mm.rotationAccumulatedPixels.y += this.cameraRotation.y, mm.computeCurrentFrameDeltas(), this.cameraDirection.LHm(mm.panDeltaCurrentFrame), this.cameraRota … [truncated]
```

#### 86. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1346` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1346) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1346)

```diff
-           if (this._deferredUpdated = !1, this._deferredRotationUpdate.tdw(this.rotation), this._deferredPositionUpdate.tdw(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.tdw(this.rotationQuaternion), Kw && this._updatePosition(), vw) {
+           if (this._deferredUpdated = !1, this._deferredRotationUpdate.LHm(this.rotation), this._deferredPositionUpdate.LHm(this.position), this.rotationQuaternion && this._deferredRotationQuaternionUpdate.LHm(this.rotationQuaternion), xm && this._updatePosition(), Dm) {
```

#### 87. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1351-L1352` → after: `L1351-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1351-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1351-L1352) · [Before (L1351-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1351-L1352)

```diff
-             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.tdw(this._deferredRotationUpdate), this.rotationQuaternion) {
-               this._deferredRotationUpdate.lengthSquared() && (ow.f.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
+             if (this._deferOnly ? this._deferredUpdated = !0 : this.rotation.LHm(this._deferredRotationUpdate), this.rotationQuaternion) {
+               this._deferredRotationUpdate.lengthSquared() && (Am.e.RotationYawPitchRollToRef(this._deferredRotationUpdate.y, this._deferredRotationUpdate.x, this._deferredRotationUpdate.z, this._deferredRotationQuaternionUpdate), this._deferOnly ? this._deferredUpdated = !0 : th … [truncated]
```

#### 88. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1361` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1361) · [Before (L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1361)

```diff
-           return ow.q.TransformNormalToRef(ow.q.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
+           return Am.m.TransformNormalToRef(Am.m.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 89. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1364` → after: `L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1364) · [Before (L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1364)

```diff
-           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1367` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1367) · [Before (L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1367)

```diff
-           if (this.Dxw().useRightHandedSystem ? ow.c.LookAtRHToRef(ww, dw, xw, this._viewMatrix) : ow.c.LookAtLHToRef(ww, dw, xw, this._viewMatrix), this.parent) {
+           if (this.xUm().useRightHandedSystem ? Am.c.LookAtRHToRef(mm, Hm, Um, this._viewMatrix) : Am.c.LookAtLHToRef(mm, Hm, Um, this._viewMatrix), this.parent) {
```

#### 91. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1373-L1375` → after: `L1373-L1375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1373-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1373-L1375) · [Before (L1373-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1373-L1375)

```diff
-           if (this.cameraRigMode !== vw.b.RIG_MODE_NONE) {
-             const xw = new ww(dw, this.position.clone(), this.Dxw());
-             return xw.isRigCamera = !0, xw.rigParent = this, this.cameraRigMode === vw.b.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new ow.f), xw._cameraRigParams = {}, xw.rotationQuaternion = new ow.f), xw.mode = this.mode, xw.orthoLeft = this.orthoLef … [truncated]
+           if (this.cameraRigMode !== Dm.e.RIG_MODE_NONE) {
+             const Um = new mm(Hm, this.position.clone(), this.xUm());
+             return Um.isRigCamera = !0, Um.rigParent = this, this.cameraRigMode === Dm.e.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Am.e), Um._cameraRigParams = {}, Um.rotationQuaternion = new Am.e), Um.mode = this.mode, Um.orthoLeft = this.orthoLef … [truncated]
```

#### 92. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1383-L1389` → after: `L1383-L1389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1383-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1383-L1389) · [Before (L1383-L1389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1383-L1389)

```diff
-             case vw.b.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
-             case vw.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
-             case vw.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
-             case vw.b.RIG_MODE_STEREOSCOPIC_OVERUNDER:
-             case vw.b.RIG_MODE_STEREOSCOPIC_INTERLACED: {
-               const xw = this.cameraRigMode === vw.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
-                 sw = this.cameraRigMode === vw.b.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
+             case Dm.e.RIG_MODE_STEREOSCOPIC_ANAGLYPH:
+             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL:
+             case Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED:
+             case Dm.e.RIG_MODE_STEREOSCOPIC_OVERUNDER:
+             case Dm.e.RIG_MODE_STEREOSCOPIC_INTERLACED: {
+               const Um = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? 1 : -1,
+                 dm = this.cameraRigMode === Dm.e.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED ? -1 : 1;
```

#### 93. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1393-L1394` → after: `L1393-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1393-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1393-L1394) · [Before (L1393-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1393-L1394)

```diff
-             case vw.b.RIG_MODE_VR:
-               ww.rotationQuaternion && dw.rotationQuaternion && this.rotationQuaternion ? (ww.rotationQuaternion.tdw(this.rotationQuaternion), dw.rotationQuaternion.tdw(this.rotationQuaternion)) : (ww.rotation.tdw(this.rotation), dw.rotation.tdw(this.rotation)), ww.position.tdw(t … [truncated]
+             case Dm.e.RIG_MODE_VR:
+               mm.rotationQuaternion && Hm.rotationQuaternion && this.rotationQuaternion ? (mm.rotationQuaternion.LHm(this.rotationQuaternion), Hm.rotationQuaternion.LHm(this.rotationQuaternion)) : (mm.rotation.LHm(this.rotation), Hm.rotation.LHm(this.rotation)), mm.position.LHm(t … [truncated]
```

#### 94. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1401` → after: `L1401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1401) · [Before (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1401)

```diff
-           ow.c.TranslationToRef(-sw.x, -sw.y, -sw.z, ww._TargetTransformMatrix), ww._TargetTransformMatrix.multiplyToRef(ow.c.RotationAxis(xw.upVector, dw), ww._RigCamTransformMatrix), ow.c.TranslationToRef(sw.x, sw.y, sw.z, ww._TargetTransformMatrix), ww._RigCamTransformMatrix.m … [truncated]
+           Am.c.TranslationToRef(-dm.x, -dm.y, -dm.z, mm._TargetTransformMatrix), mm._TargetTransformMatrix.multiplyToRef(Am.c.RotationAxis(Um.upVector, Hm), mm._RigCamTransformMatrix), Am.c.TranslationToRef(dm.x, dm.y, dm.z, mm._TargetTransformMatrix), mm._RigCamTransformMatrix.m … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1408` → after: `L1408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1408) · [Before (L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1408)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.y)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.t)("lockedTargetId")], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.C)()], Lm = [(0, xm.G)()], Fm = [(0, xm.u)("lockedTargetId")], (0, dm.h)(null, null, Hm, {
```

#### 96. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1466` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1466) · [Before (L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1466)

```diff
-       })(), ww._RigCamTransformMatrix = new ow.c, ww._TargetTransformMatrix = new ow.c, ww._TargetFocalPoint = new ow.q, ww
+       })(), mm._RigCamTransformMatrix = new Am.c, mm._TargetTransformMatrix = new Am.c, mm._TargetFocalPoint = new Am.m, mm
```

#### 97. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1468-L1469` → after: `L1468-L1469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1468-L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1468-L1469) · [Before (L1468-L1469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1468-L1469)

```diff
-     var Yw = xw(43799),
-       tw = xw(43997),
+     var Rm = Um(44114),
+       lm = Um(44282),
```

#### 98. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1477` → after: `L1477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1477) · [Before (L1477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1477)

```diff
-         this.attached[dw] ? Yw.d.Warn("camera input of type " + dw + " already exists on camera") : (this.attached[dw] = ww, ww.camera = this.camera, ww.checkInputs && (this.checkInputs = this._addCheckInputs(ww.checkInputs.bind(ww))), this.attachedToElement && ww.attachControl(t … [truncated]
+         this.attached[Hm] ? Rm.c.Warn("camera input of type " + Hm + " already exists on camera") : (this.attached[Hm] = mm, mm.camera = this.camera, mm.checkInputs && (this.checkInputs = this._addCheckInputs(mm.checkInputs.bind(mm))), this.attachedToElement && mm.attachControl(t … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1503` → after: `L1503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1503) · [Before (L1503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1503)

```diff
-           ww = !vw.b.ForceAttachControlToAlwaysPreventDefault && ww, this.attachedToElement = !0, this.noPreventDefault = ww;
+           mm = !Dm.e.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
```

#### 100. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1526` → after: `L1526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1526) · [Before (L1526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1526)

```diff
-             sw = tw.e.Serialize(ww);
+             dm = lm.b.Serialize(mm);
```

#### 101. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1539` → after: `L1539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1539) · [Before (L1539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1539)

```diff
-                 Kw = tw.e.Parse((() => new xw), sw, null);
+                 xm = lm.b.Parse((() => new Um), dm, null);
```

#### 102. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1547` → after: `L1547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1547) · [Before (L1547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1547)

```diff
-               const sw = tw.e.Parse((() => new dw), ww, null);
+               const dm = lm.b.Parse((() => new Hm), mm, null);
```

#### 103. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1553-L1554` → after: `L1553-L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1553-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1553-L1554) · [Before (L1553-L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1553-L1554)

```diff
-     var Vw = xw(44121),
-       Iw = xw(44048);
+     var sm = Um(44423),
+       pm = Um(44330);
```

#### 104. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1581) · [Before (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1581)

```diff
-           this.keysUp = (0, sw.j)(this, Yw, [38]), this.keysUpward = ((0, sw.j)(this, tw), (0, sw.j)(this, Mw, [33])), this.keysDown = ((0, sw.j)(this, nw), (0, sw.j)(this, Nw, [40])), this.keysDownward = ((0, sw.j)(this, Pw), (0, sw.j)(this, yw, [34])), this.keysLeft = ((0, sw.j … [truncated]
+           this.keysUp = (0, dm.i)(this, Rm, [38]), this.keysUpward = ((0, dm.i)(this, lm), (0, dm.i)(this, Im, [33])), this.keysDown = ((0, dm.i)(this, Nm), (0, dm.i)(this, Mm, [40])), this.keysDownward = ((0, dm.i)(this, Km), (0, dm.i)(this, Qm, [34])), this.keysLeft = ((0, dm.i … [truncated]
```

#### 105. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1584` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1584) · [Before (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1584)

```diff
-           ww = Iw.d.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Dxw(), this._engine = this._scene.RY(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           mm = pm.g.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.xUm(), this._engine = this._scene.JR(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 106. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1615` → after: `L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1615) · [Before (L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1615)

```diff
-               vw.normalize().scaleInPlace(dw), ww.Dxw().useRightHandedSystem && (vw.z *= -1), ww.getViewMatrix().invertToRef(ww._cameraTransformMatrix), ow.q.TransformNormalToRef(vw, ww._cameraTransformMatrix, ww._transformedDirection), ww.cameraDirection.addInPlace(ww._transform … [truncated]
+               Dm.normalize().scaleInPlace(Hm), mm.xUm().useRightHandedSystem && (Dm.z *= -1), mm.getViewMatrix().invertToRef(mm._cameraTransformMatrix), Am.m.TransformNormalToRef(Dm, mm._cameraTransformMatrix, mm._transformedDirection), mm.cameraDirection.addInPlace(mm._transform … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1634) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1634)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], vw = [(0, Kw.z)()], Ow = [(0, Kw.z)()], Ww = [(0, Kw.z)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.z)()], Hw = [(0, Kw.z)()], bw = [(0, Kw.z)()], mw = [(0, Kw.z)()], Dw = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], am = [(0, xm.G)()], km = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 108. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1786-L1787` → after: `L1786-L1787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1786-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1786-L1787) · [Before (L1786-L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1786-L1787)

```diff
-     var Pw = xw(43778),
-       yw = xw(44118);
+     var Km = Um(44085),
+       Qm = Um(44420);
```

#### 109. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1805)

```diff
-           this.touchEnabled = ww, this.buttons = (0, sw.j)(this, ow, [0, 1, 2]), this.angularSensibility = ((0, sw.j)(this, vw), (0, sw.j)(this, Ow, 2e3)), this._pointerInput = (0, sw.j)(this, Ww), this._previousPosition = null, this.onPointerMovedObservable = new Pw.d, this._all … [truncated]
+           this.touchEnabled = mm, this.buttons = (0, dm.i)(this, Am, [0, 1, 2]), this.angularSensibility = ((0, dm.i)(this, Dm), (0, dm.i)(this, Bm, 2e3)), this._pointerInput = (0, dm.i)(this, Pm), this._previousPosition = null, this.onPointerMovedObservable = new Km.c, this._all … [truncated]
```

#### 110. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1808-L1809` → after: `L1808-L1809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1808-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1808-L1809) · [Before (L1808-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1808-L1809)

```diff
-           ww = Iw.d.BackCompatCameraNoPreventDefault(arguments);
-           const dw = this.camera.RY(),
+           mm = pm.g.BackCompatCameraNoPreventDefault(arguments);
+           const Hm = this.camera.JR(),
```

#### 111. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1815)

```diff
-             if (sw.type !== yw.d.POINTERMOVE && -1 === this.buttons.indexOf(Kw.button)) return;
+             if (dm.type !== Qm.c.POINTERMOVE && -1 === this.buttons.indexOf(xm.button)) return;
```

#### 112. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1817) · [Before (L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1817)

```diff
-             if (sw.type === yw.d.POINTERDOWN) {
+             if (dm.type === Qm.c.POINTERDOWN) {
```

#### 113. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1826` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1826) · [Before (L1826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1826)

```diff
-             } else if (sw.type === yw.d.POINTERUP) {
+             } else if (dm.type === Qm.c.POINTERUP) {
```

#### 114. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1832` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1832) · [Before (L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1832)

```diff
-             } else if (sw.type === yw.d.POINTERMOVE && (this._activePointerId === Kw.pointerId || !ow))
+             } else if (dm.type === Qm.c.POINTERMOVE && (this._activePointerId === xm.pointerId || !Am))
```

#### 115. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1850` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1850) · [Before (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1850)

```diff
-           }, this._observer = this.camera.Dxw()._inputManager._addCameraPointerObserver(this._pointerInput, yw.d.POINTERDOWN | yw.d.POINTERUP | yw.d.POINTERMOVE), xw && (this._contextMenuBind = ww => this.onContextMenu(ww), xw.addEventListener("contextmenu", this._contextMenuBind … [truncated]
+           }, this._observer = this.camera.xUm()._inputManager._addCameraPointerObserver(this._pointerInput, Qm.c.POINTERDOWN | Qm.c.POINTERUP | Qm.c.POINTERMOVE), Um && (this._contextMenuBind = mm => this.onContextMenu(mm), Um.addEventListener("contextmenu", this._contextMenuBind … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1857-L1858` → after: `L1857-L1858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1857-L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1857-L1858) · [Before (L1857-L1858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1857-L1858)

```diff
-             if (this.camera.Dxw()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const ww = this.camera.RY().getInputElement();
+             if (this.camera.xUm()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const mm = this.camera.JR().getInputElement();
```

#### 117. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1873` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1873) · [Before (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1873)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 118. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1908` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1908) · [Before (L1908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1908)

```diff
-     var fw = xw(44126);
+     var cm = Um(44432);
```

#### 119. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1919) · [Before (L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1919)

```diff
-           this.wheelPrecisionX = (0, sw.j)(this, vw, 3), this.wheelPrecisionY = ((0, sw.j)(this, Ow), (0, sw.j)(this, Ww, 3)), this.wheelPrecisionZ = ((0, sw.j)(this, Sw), (0, sw.j)(this, Cw, 3)), this.onChangedObservable = ((0, sw.j)(this, Hw), new Pw.d), this._wheelDeltaX = 0,  … [truncated]
+           this.wheelPrecisionX = (0, dm.i)(this, Dm, 3), this.wheelPrecisionY = ((0, dm.i)(this, Bm), (0, dm.i)(this, Pm, 3)), this.wheelPrecisionZ = ((0, dm.i)(this, Lm), (0, dm.i)(this, Fm, 3)), this.onChangedObservable = ((0, dm.i)(this, hm), new Km.c), this._wheelDeltaX = 0,  … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1922-L1923` → after: `L1922-L1923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1922-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1922-L1923) · [Before (L1922-L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1922-L1923)

```diff
-           ww = Iw.d.BackCompatCameraNoPreventDefault(arguments), this._wheel = dw => {
-             if (dw.type !== yw.d.POINTERWHEEL) return;
+           mm = pm.g.BackCompatCameraNoPreventDefault(arguments), this._wheel = Hm => {
+             if (Hm.type !== Qm.c.POINTERWHEEL) return;
```

#### 121. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1925` → after: `L1925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1925) · [Before (L1925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1925)

```diff
-               sw = xw.deltaMode === fw.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+               dm = Um.deltaMode === cm.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
```

#### 122. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1927` → after: `L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1927) · [Before (L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1927)

```diff
-           }, this._observer = this.camera.Dxw()._inputManager._addCameraPointerObserver(this._wheel, yw.d.POINTERWHEEL)
+           }, this._observer = this.camera.xUm()._inputManager._addCameraPointerObserver(this._wheel, Qm.c.POINTERWHEEL)
```

#### 123. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1930)

```diff
-           this._observer && (this.camera.Dxw()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+           this._observer && (this.camera.xUm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 124. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L1947` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L1947) · [Before (L1947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L1947)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], ow = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Am = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 125. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2004` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2004) · [Before (L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2004)

```diff
-           super(...arguments), this.camera = (0, sw.j)(this, Dw), this._moveRelative = ow.q.Zero(), this._rotateRelative = ow.q.Zero(), this._moveScene = ow.q.Zero(), this._wheelXAction = pw.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = pw.MoveRelative, thi … [truncated]
+           super(...arguments), this.camera = (0, dm.i)(this, km), this._moveRelative = Am.m.Zero(), this._rotateRelative = Am.m.Zero(), this._moveScene = Am.m.Zero(), this._wheelXAction = tm.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = tm.MoveRelative, thi … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2065` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2065) · [Before (L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2065)

```diff
-           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.Dxw().useRightHandedSystem && (this._moveRelative.z *= -1);
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.xUm().useRightHandedSystem && (this._moveRelative.z *= -1);
```

#### 127. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2068-L2069` → after: `L2068-L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2068-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2068-L2069) · [Before (L2068-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2068-L2069)

```diff
-           const dw = ow.q.Zero();
-           ow.q.TransformNormalToRef(this._moveRelative, ww, dw), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(dw), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+           const Hm = Am.m.Zero();
+           Am.m.TransformNormalToRef(this._moveRelative, mm, Hm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Hm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2101)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], vw = [(0, Kw.z)()], Ow = [(0, Kw.z)()], Ww = [(0, Kw.z)()], Sw = [(0, Kw.z)()], Cw = [(0, Kw.z)()], Hw = [(0, Kw.z)()], bw = [(0, Kw.z)()], (0, sw.h)(ww, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], (0, dm.h)(mm, null, Hm, {
```

#### 129. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2227) · [Before (L2227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2227)

```diff
-           this.allowMouse = ww, this.touchAngularSensibility = (0, sw.j)(this, vw, 2e5), this.touchMoveSensibility = ((0, sw.j)(this, Ow), (0, sw.j)(this, Ww, 250)), this.singleFingerRotate = ((0, sw.j)(this, Sw), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+           this.allowMouse = mm, this.touchAngularSensibility = (0, dm.i)(this, Dm, 2e5), this.touchMoveSensibility = ((0, dm.i)(this, Bm), (0, dm.i)(this, Pm, 250)), this.singleFingerRotate = ((0, dm.i)(this, Lm), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2230) · [Before (L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2230)

```diff
-           ww = Iw.d.BackCompatCameraNoPreventDefault(arguments);
+           mm = pm.g.BackCompatCameraNoPreventDefault(arguments);
```

#### 131. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2238) · [Before (L2238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2238)

```diff
-                 if (xw.type === yw.d.POINTERDOWN) {
+                 if (Um.type === Qm.c.POINTERDOWN) {
```

#### 132. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2244` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2244) · [Before (L2244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2244)

```diff
-                 } else if (xw.type === yw.d.POINTERUP) {
+                 } else if (Um.type === Qm.c.POINTERUP) {
```

#### 133. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2250) · [Before (L2250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2250)

```diff
-               } else if (xw.type === yw.d.POINTERMOVE) {
+               } else if (Um.type === Qm.c.POINTERMOVE) {
```

#### 134. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2255-L2256` → after: `L2255-L2256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2255-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2255-L2256) · [Before (L2255-L2256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2255-L2256)

```diff
-             }), this._observer = this.camera.Dxw()._inputManager._addCameraPointerObserver(this._pointerInput, yw.d.POINTERDOWN | yw.d.POINTERUP | yw.d.POINTERMOVE), this._onLostFocus) {
-             const ww = this.camera.RY().getInputElement();
+             }), this._observer = this.camera.xUm()._inputManager._addCameraPointerObserver(this._pointerInput, Qm.c.POINTERDOWN | Qm.c.POINTERUP | Qm.c.POINTERMOVE), this._onLostFocus) {
+             const mm = this.camera.JR().getInputElement();
```

#### 135. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2262-L2263` → after: `L2262-L2263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2262-L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2262-L2263) · [Before (L2262-L2263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2262-L2263)

```diff
-             if (this._observer && (this.camera.Dxw()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const ww = this.camera.RY().getInputElement();
+             if (this._observer && (this.camera.xUm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const mm = this.camera.JR().getInputElement();
```

#### 136. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2285-L2286` → after: `L2285-L2286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2285-L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2285-L2286) · [Before (L2285-L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2285-L2286)

```diff
-               Kw = ow.k.ZJ[0];
-             Kw.copyFromFloats(0, 0, dw * this._offsetY * xw), ow.c.RotationYawPitchRollToRef(ww.rotation.y, ww.rotation.x, 0, ww._cameraRotationMatrix), ow.q.TransformCoordinatesToRef(Kw, ww._cameraRotationMatrix, Kw), ww.cameraDirection.addInPlace(Kw)
+               xm = Am.g.hC[0];
+             xm.copyFromFloats(0, 0, Hm * this._offsetY * Um), Am.c.RotationYawPitchRollToRef(mm.rotation.y, mm.rotation.x, 0, mm._cameraRotationMatrix), Am.m.TransformCoordinatesToRef(xm, mm._cameraRotationMatrix, xm), mm.cameraDirection.addInPlace(xm)
```

#### 137. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2297` → after: `L2297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2297) · [Before (L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2297)

```diff
-         dw = [(0, Kw.z)()], xw = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 138. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2332` → after: `L2332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2332) · [Before (L2332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2332)

```diff
-     var iw, aw, Aw, jw = xw(43831);
+     var Cm, nm, om, zm = Um(44136);
```

#### 139. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2359-L2361` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2359-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2359-L2361) · [Before (L2359-L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2359-L2361)

```diff
-     }(iw = hw.prototype).addDeviceOrientation ?? (iw.addDeviceOrientation = (0, jw.g)("FreeCameraInputsManager", "addDeviceOrientation")), (aw = hw.prototype).addVirtualJoystick ?? (aw.addVirtualJoystick = (0, jw.g)("FreeCameraInputsManager", "addVirtualJoystick")), (Aw = hw.prot … [truncated]
-     var qw = xw(43849),
-       uw = xw(43959);
+     }(Cm = Jm.prototype).addDeviceOrientation ?? (Cm.addDeviceOrientation = (0, zm.i)("FreeCameraInputsManager", "addDeviceOrientation")), (nm = Jm.prototype).addVirtualJoystick ?? (nm.addVirtualJoystick = (0, zm.i)("FreeCameraInputsManager", "addVirtualJoystick")), (om = Jm.prot … [truncated]
+     var um = Um(44157),
+       Tm = Um(44252);
```

#### 140. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2464) · [Before (L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2464)

```diff
-             super(ww, dw, xw, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Kw = this, this.ellipsoid = (0, sw.j)(this, Sw, new ow.q(.5, 1, .5)), this.ellipsoidOffset = ((0, sw.j)(this, Cw), (0, sw.j)(this, Hw, new ow.q(0, 0, 0))), this.checkCollisions = (( … [truncated]
+             super(mm, Hm, Um, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), xm = this, this.ellipsoid = (0, dm.i)(this, Lm, new Am.m(.5, 1, .5)), this.ellipsoidOffset = ((0, dm.i)(this, Fm), (0, dm.i)(this, hm, new Am.m(0, 0, 0))), this.checkCollisions = (( … [truncated]
```

#### 141. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2466` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2466) · [Before (L2466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2466)

```diff
-               Kw._newPosition.tdw(dw), Kw._newPosition.subtractToRef(Kw._oldPosition, Kw._diffPosition), Kw._diffPosition.length() > qw.c.CollisionsEpsilon && (Kw.position.addToRef(Kw._diffPosition, Kw._deferredPositionUpdate), Kw._deferOnly ? Kw._deferredUpdated = !0 : Kw.positi … [truncated]
+               xm._newPosition.LHm(Hm), xm._newPosition.subtractToRef(xm._oldPosition, xm._diffPosition), xm._diffPosition.length() > um.e.CollisionsEpsilon && (xm.position.addToRef(xm._diffPosition, xm._deferredPositionUpdate), xm._deferOnly ? xm._deferredUpdated = !0 : xm.positi … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2470` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2470) · [Before (L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2470)

```diff
-             dw = Iw.d.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(dw)
+             Hm = pm.g.BackCompatCameraNoPreventDefault(arguments), this.inputs.attachElement(Hm)
```

#### 143. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2473` → after: `L2473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2473) · [Before (L2473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2473)

```diff
-             this.inputs.detachElement(), this.cameraDirection = new ow.q(0, 0, 0), this.cameraRotation = new ow.m(0, 0)
+             this.inputs.detachElement(), this.cameraDirection = new Am.m(0, 0, 0), this.cameraRotation = new Am.j(0, 0)
```

#### 144. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2483-L2484` → after: `L2483-L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2483-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2483-L2484) · [Before (L2483-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2483-L2484)

```diff
-             dw = this.parent ? ow.q.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, dw.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
-             const xw = this.Dxw().collisionCoordinator;
+             Hm = this.parent ? Am.m.TransformCoordinates(this.position, this.parent.getWorldMatrix()) : this.position, Hm.subtractFromFloatsToRef(0, this.ellipsoid.y, 0, this._oldPosition), this._oldPosition.addInPlace(this.ellipsoidOffset);
+             const Um = this.xUm().collisionCoordinator;
```

#### 145. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2487` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2487) · [Before (L2487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2487)

```diff
-             this.applyGravity && (sw = ww.add(this.Dxw().gravity)), xw.getNewPosition(this._oldPosition, sw, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+             this.applyGravity && (dm = mm.add(this.xUm().gravity)), Um.getNewPosition(this._oldPosition, dm, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
```

#### 146. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2490` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2490) · [Before (L2490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2490)

```diff
-             this._localDirection || (this._localDirection = ow.q.Zero(), this._transformedDirection = ow.q.Zero()), this.inputs.checkInputs(), super._checkInputs()
+             this._localDirection || (this._localDirection = Am.m.Zero(), this._transformedDirection = Am.m.Zero()), this.inputs.checkInputs(), super._checkInputs()
```

#### 147. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2502) · [Before (L2502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2502)

```diff
-             this.checkCollisions && this.Dxw().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+             this.checkCollisions && this.xUm().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 148. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2512` → after: `L2512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2512) · [Before (L2512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2512)

```diff
-           dw = [(0, Kw.y)()], xw = [(0, Kw.y)()], vw = [(0, Kw.z)()], Ow = [(0, Kw.z)()], (0, sw.h)(null, null, dw, {
+           Hm = [(0, xm.C)()], Um = [(0, xm.C)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], (0, dm.h)(null, null, Hm, {
```

#### 149. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2575) · [Before (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2575)

```diff
-   44089: (ww, dw, xw) => {
+   44371: (mm, Hm, Um) => {
```

#### 150. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2577) · [Before (L2577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2577)

```diff
-       c: () => ow
+       e: () => Am
```

#### 151. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2579-L2580` → after: `L2579-L2580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2579-L2580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2579-L2580) · [Before (L2579-L2580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2579-L2580)

```diff
-     var sw = xw(43924),
-       Kw = xw(44091);
+     var dm = Um(44226),
+       xm = Um(44380);
```

#### 152. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2588-L2589` → after: `L2588-L2589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2588-L2589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2588-L2589) · [Before (L2588-L2589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2588-L2589)

```diff
-         if (!this.pickedMesh || dw && !this.pickedMesh.isVerticesDataPresent(Kw.i.NormalKind)) return null;
-         let xw, ow = this.pickedMesh.pxw();
+         if (!this.pickedMesh || Hm && !this.pickedMesh.isVerticesDataPresent(xm.e.NormalKind)) return null;
+         let Um, Am = this.pickedMesh.NUm();
```

#### 153. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2591-L2593` → after: `L2591-L2593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2591-L2593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2591-L2593) · [Before (L2591-L2593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2591-L2593)

```diff
-         const vw = sw.k.ZJ[0],
-           Ow = sw.k.ZJ[1],
-           Ww = sw.k.ZJ[2];
+         const Dm = dm.g.hC[0],
+           Bm = dm.g.hC[1],
+           Pm = dm.g.hC[2];
```

#### 154. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2595-L2599` → after: `L2595-L2599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2595-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2595-L2599) · [Before (L2595-L2599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2595-L2599)

```diff
-           const ww = this.pickedMesh.getVerticesData(Kw.i.NormalKind);
-           let dw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId], vw) : vw.copyFromFloats(ww[3 * this.faceId * 3], ww[3 * this.faceId * 3 + 1], ww[3 * this.faceId * 3 + 2]),
-             Sw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId + 1], Ow) : Ow.copyFromFloats(ww[3 * (3 * this.faceId + 1)], ww[3 * (3 * this.faceId + 1) + 1], ww[3 * (3 * this.faceId + 1) + 2]),
-             Cw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId + 2], Ww) : Ww.copyFromFloats(ww[3 * (3 * this.faceId + 2)], ww[3 * (3 * this.faceId + 2) + 1], ww[3 * (3 * this.faceId + 2) + 2]);
-           dw = dw.scale(this.bu), Sw = Sw.scale(this.bv), Cw = Cw.scale(1 - this.bu - this.bv), xw = new sw.q(dw.x + Sw.x + Cw.x, dw.y + Sw.y + Cw.y, dw.z + Sw.z + Cw.z)
+           const mm = this.pickedMesh.getVerticesData(xm.e.NormalKind);
+           let Hm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId], Dm) : Dm.copyFromFloats(mm[3 * this.faceId * 3], mm[3 * this.faceId * 3 + 1], mm[3 * this.faceId * 3 + 2]),
+             Lm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId + 1], Bm) : Bm.copyFromFloats(mm[3 * (3 * this.faceId + 1)], mm[3 * (3 * this.faceId + 1) + 1], mm[3 * (3 * this.faceId + 1) + 2]),
+             Fm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId + 2], Pm) : Pm.copyFromFloats(mm[3 * (3 * this.faceId + 2)], mm[3 * (3 * this.faceId + 2) + 1], mm[3 * (3 * this.faceId + 2) + 2]);
+           Hm = Hm.scale(this.bu), Lm = Lm.scale(this.bv), Fm = Fm.scale(1 - this.bu - this.bv), Um = new dm.m(Hm.x + Lm.x + Fm.x, Hm.y + Lm.y + Fm.y, Hm.z + Lm.z + Fm.z)
```

#### 155. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2601-L2604` → after: `L2601-L2604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2601-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2601-L2604) · [Before (L2601-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2601-L2604)

```diff
-           const ww = this.pickedMesh.getVerticesData(Kw.i.PositionKind),
-             dw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId], vw) : vw.copyFromFloats(ww[3 * this.faceId * 3], ww[3 * this.faceId * 3 + 1], ww[3 * this.faceId * 3 + 2]),
-             Sw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId + 1], Ow) : Ow.copyFromFloats(ww[3 * (3 * this.faceId + 1)], ww[3 * (3 * this.faceId + 1) + 1], ww[3 * (3 * this.faceId + 1) + 2]),
-             Cw = ow ? sw.q.FromArrayToRef(ww, 3 * ow[3 * this.faceId + 2], Ww) : Ww.copyFromFloats(ww[3 * (3 * this.faceId + 2)], ww[3 * (3 * this.faceId + 2) + 1], ww[3 * (3 * this.faceId + 2) + 2]),
+           const mm = this.pickedMesh.getVerticesData(xm.e.PositionKind),
+             Hm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId], Dm) : Dm.copyFromFloats(mm[3 * this.faceId * 3], mm[3 * this.faceId * 3 + 1], mm[3 * this.faceId * 3 + 2]),
+             Lm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId + 1], Bm) : Bm.copyFromFloats(mm[3 * (3 * this.faceId + 1)], mm[3 * (3 * this.faceId + 1) + 1], mm[3 * (3 * this.faceId + 1) + 2]),
+             Fm = Am ? dm.m.FromArrayToRef(mm, 3 * Am[3 * this.faceId + 2], Pm) : Pm.copyFromFloats(mm[3 * (3 * this.faceId + 2)], mm[3 * (3 * this.faceId + 2) + 1], mm[3 * (3 * this.faceId + 2) + 2]),
```

#### 156. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2607` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2607) · [Before (L2607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2607)

```diff
-           xw = sw.q.Cross(Hw, bw)
+           Um = dm.m.Cross(hm, bm)
```

#### 157. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2614-L2615` → after: `L2614-L2615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2614-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2614-L2615) · [Before (L2614-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2614-L2615)

```diff
-               const ww = sw.k.Matrix[0];
-               sw.c.FromArrayToRef(xw, Kw, ww), sw.q.TransformNormalToRef(dw, ww, dw)
+               const mm = dm.g.Matrix[0];
+               dm.c.FromArrayToRef(Um, xm, mm), dm.m.TransformNormalToRef(Hm, mm, Hm)
```

#### 158. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2619` → after: `L2619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2619) · [Before (L2619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2619)

```diff
-           ww.nonUniformScaling && (sw.k.Matrix[0].tdw(xw), xw = sw.k.Matrix[0], xw.setTranslationFromFloats(0, 0, 0), xw.invert(), xw.transposeToRef(sw.k.Matrix[1]), xw = sw.k.Matrix[1]), sw.q.TransformNormalToRef(dw, xw, dw)
+           mm.nonUniformScaling && (dm.g.Matrix[0].LHm(Um), Um = dm.g.Matrix[0], Um.setTranslationFromFloats(0, 0, 0), Um.invert(), Um.transposeToRef(dm.g.Matrix[1]), Um = dm.g.Matrix[1]), dm.m.TransformNormalToRef(Hm, Um, Hm)
```

#### 159. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2622-L2623` → after: `L2622-L2623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2622-L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2622-L2623) · [Before (L2622-L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2622-L2623)

```diff
-           const dw = sw.k.ZJ[0].tdw(xw);
-           ww || Sw(this.pickedMesh, dw), sw.q.Dot(dw, this.ray.direction) > 0 && xw.negateInPlace()
+           const Hm = dm.g.hC[0].LHm(Um);
+           mm || Lm(this.pickedMesh, Hm), dm.m.Dot(Hm, this.ray.direction) > 0 && Um.negateInPlace()
```

#### 160. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2628` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2628) · [Before (L2628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2628)

```diff
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw.i.UVKind;
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.e.UVKind;
```

#### 161. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2630` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2630) · [Before (L2630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2630)

```diff
-         const dw = this.pickedMesh.pxw();
+         const Hm = this.pickedMesh.NUm();
```

#### 162. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2634-L2637` → after: `L2634-L2637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2634-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2634-L2637) · [Before (L2634-L2637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2634-L2637)

```diff
-         let ow = sw.m.FromArray(xw, 2 * dw[3 * this.faceId]),
-           vw = sw.m.FromArray(xw, 2 * dw[3 * this.faceId + 1]),
-           Ow = sw.m.FromArray(xw, 2 * dw[3 * this.faceId + 2]);
-         return ow = ow.scale(this.bu), vw = vw.scale(this.bv), Ow = Ow.scale(1 - this.bu - this.bv), new sw.m(ow.x + vw.x + Ow.x, ow.y + vw.y + Ow.y)
+         let Am = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId]),
+           Dm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 1]),
+           Bm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 2]);
+         return Am = Am.scale(this.bu), Dm = Dm.scale(this.bv), Bm = Bm.scale(1 - this.bu - this.bv), new dm.j(Am.x + Dm.x + Bm.x, Am.y + Dm.y + Bm.y)
```

#### 163. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2641) · [Before (L2641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2641)

```diff
-   44306: (ww, dw, xw) => {
+   44593: (mm, Hm, Um) => {
```

#### 164. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2643` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2643) · [Before (L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2643)

```diff
-       d: () => sw
+       c: () => dm
```

#### 165. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2647) · [Before (L2647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2647)

```diff
-   44207: (ww, dw, xw) => {
+   44498: (mm, Hm, Um) => {
```

#### 166. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2649` → after: `L2649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2649) · [Before (L2649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2649)

```diff
-       d: () => bw
+       c: () => bm
```

#### 167. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2651-L2653` → after: `L2651-L2653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2651-L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2651-L2653) · [Before (L2651-L2653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2651-L2653)

```diff
-     var sw = xw(43935),
-       Kw = xw(43924),
-       ow = xw(43933);
+     var dm = Um(44243),
+       xm = Um(44226),
+       Am = Um(44234);
```

#### 168. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2656` → after: `L2656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2656) · [Before (L2656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2656)

```diff
-         this.vectors = (0, sw.b)(8, Kw.q.Zero), this.center = Kw.q.Zero(), this.centerWorld = Kw.q.Zero(), this.extendSize = Kw.q.Zero(), this.extendSizeWorld = Kw.q.Zero(), this.directions = (0, sw.b)(3, Kw.q.Zero), this.vectorsWorld = (0, sw.b)(8, Kw.q.Zero), this.minimumWorld  … [truncated]
+         this.vectors = (0, dm.e)(8, xm.m.Zero), this.center = xm.m.Zero(), this.centerWorld = xm.m.Zero(), this.extendSize = xm.m.Zero(), this.extendSizeWorld = xm.m.Zero(), this.directions = (0, dm.e)(3, xm.m.Zero), this.vectorsWorld = (0, dm.e)(8, xm.m.Zero), this.minimumWorld  … [truncated]
```

#### 169. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2689-L2691` → after: `L2689-L2691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2689-L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2689-L2691) · [Before (L2689-L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2689-L2691)

```diff
-           dw.tdw(this.minimum), xw.tdw(this.maximum);
-           for (let ww = 0; ww < 8; ++ww) ow[ww].tdw(vw[ww]);
-           this.extendSizeWorld.tdw(this.extendSize), this.centerWorld.tdw(this.center)
+           Hm.LHm(this.minimum), Um.LHm(this.maximum);
+           for (let mm = 0; mm < 8; ++mm) Am[mm].LHm(Dm[mm]);
+           this.extendSizeWorld.LHm(this.extendSize), this.centerWorld.LHm(this.center)
```

#### 170. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2696` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2696) · [Before (L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2696)

```diff
-             Kw.q.TransformCoordinatesToRef(vw[sw], ww, Ow), dw.minimizeInPlace(Ow), xw.maximizeInPlace(Ow)
+             xm.m.TransformCoordinatesToRef(Dm[dm], mm, Bm), Hm.minimizeInPlace(Bm), Um.maximizeInPlace(Bm)
```

#### 171. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2700` → after: `L2700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2700) · [Before (L2700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2700)

```diff
-         Kw.q.FromArrayToRef(ww.m, 0, sw[0]), Kw.q.FromArrayToRef(ww.m, 4, sw[1]), Kw.q.FromArrayToRef(ww.m, 8, sw[2]), this._worldMatrix = ww
+         xm.m.FromArrayToRef(mm.m, 0, dm[0]), xm.m.FromArrayToRef(mm.m, 4, dm[1]), xm.m.FromArrayToRef(mm.m, 8, dm[2]), this._worldMatrix = mm
```

#### 172. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2720` → after: `L2720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2720) · [Before (L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2720)

```diff
-           mw = -ow.b;
+           am = -Am.e;
```

#### 173. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2751-L2752` → after: `L2751-L2752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2751-L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2751-L2752) · [Before (L2751-L2752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2751-L2752)

```diff
-         Kw.q.ClampToRef(xw, ww, dw, ow);
-         return Kw.q.DistanceSquared(xw, ow) <= sw * sw
+         xm.m.ClampToRef(Um, mm, Hm, Am);
+         return xm.m.DistanceSquared(Um, Am) <= dm * dm
```

#### 174. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2775) · [Before (L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2775)

```diff
-     vw._TmpVector3 = (0, sw.b)(3, Kw.q.Zero);
+     Dm._TmpVector3 = (0, dm.e)(3, xm.m.Zero);
```

#### 175. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2778) · [Before (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2778)

```diff
-         this.center = Kw.q.Zero(), this.centerWorld = Kw.q.Zero(), this.minimum = Kw.q.Zero(), this.maximum = Kw.q.Zero(), this.reConstruct(ww, dw, xw)
+         this.center = xm.m.Zero(), this.centerWorld = xm.m.Zero(), this.minimum = xm.m.Zero(), this.maximum = xm.m.Zero(), this.reConstruct(mm, Hm, Um)
```

#### 176. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2781-L2782` → after: `L2781-L2782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2781-L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2781-L2782) · [Before (L2781-L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2781-L2782)

```diff
-         this.minimum.tdw(ww), this.maximum.tdw(dw);
-         const sw = Kw.q.Distance(ww, dw);
+         this.minimum.LHm(mm), this.maximum.LHm(Hm);
+         const dm = xm.m.Distance(mm, Hm);
```

#### 177. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2800` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2800) · [Before (L2800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2800)

```diff
-         if (ww.isIdentity()) this.centerWorld.tdw(this.center), this.radiusWorld = this.radius;
+         if (mm.isIdentity()) this.centerWorld.LHm(this.center), this.radiusWorld = this.radius;
```

#### 178. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2802` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2802) · [Before (L2802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2802)

```diff
-           Kw.q.TransformCoordinatesToRef(this.center, ww, this.centerWorld);
+           xm.m.TransformCoordinatesToRef(this.center, mm, this.centerWorld);
```

#### 179. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2804` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2804) · [Before (L2804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2804)

```diff
-           Kw.q.TransformNormalFromFloatsToRef(1, 1, 1, ww, dw), this.radiusWorld = Math.max(Math.abs(dw.x), Math.abs(dw.y), Math.abs(dw.z)) * this.radius
+           xm.m.TransformNormalFromFloatsToRef(1, 1, 1, mm, Hm), this.radiusWorld = Math.max(Math.abs(Hm.x), Math.abs(Hm.y), Math.abs(Hm.z)) * this.radius
```

#### 180. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2821` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2821) · [Before (L2821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2821)

```diff
-         const dw = Kw.q.DistanceSquared(this.centerWorld, ww);
+         const Hm = xm.m.DistanceSquared(this.centerWorld, mm);
```

#### 181. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2825` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2825) · [Before (L2825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2825)

```diff
-         const xw = Kw.q.DistanceSquared(ww.centerWorld, dw.centerWorld),
+         const Um = xm.m.DistanceSquared(mm.centerWorld, Hm.centerWorld),
```

#### 182. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2830` → after: `L2830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2830) · [Before (L2830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2830)

```diff
-         this._TmpVector3[0].tdw(ww), this._TmpVector3[1].copyFromFloats(0, 0, dw), this._TmpVector3[2].tdw(ww), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
+         this._TmpVector3[0].LHm(mm), this._TmpVector3[1].copyFromFloats(0, 0, Hm), this._TmpVector3[2].LHm(mm), this._TmpVector3[0].addInPlace(this._TmpVector3[1]), this._TmpVector3[2].subtractInPlace(this._TmpVector3[1]);
```

#### 183. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2835` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2835) · [Before (L2835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2835)

```diff
-     Ow._TmpVector3 = (0, sw.b)(3, Kw.q.Zero);
+     Bm._TmpVector3 = (0, dm.e)(3, xm.m.Zero);
```

#### 184. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2845-L2846` → after: `L2845-L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2845-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2845-L2846) · [Before (L2845-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2845-L2846)

```diff
-         const sw = Kw.q.Dot(dw.centerWorld, ww),
-           ow = Math.abs(Kw.q.Dot(dw.directions[0], ww)) * dw.extendSize.x + Math.abs(Kw.q.Dot(dw.directions[1], ww)) * dw.extendSize.y + Math.abs(Kw.q.Dot(dw.directions[2], ww)) * dw.extendSize.z;
+         const dm = xm.m.Dot(Hm.centerWorld, mm),
+           Am = Math.abs(xm.m.Dot(Hm.directions[0], mm)) * Hm.extendSize.x + Math.abs(xm.m.Dot(Hm.directions[1], mm)) * Hm.extendSize.y + Math.abs(xm.m.Dot(Hm.directions[2], mm)) * Hm.extendSize.z;
```

#### 185. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2873-L2874` → after: `L2873-L2874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2873-L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2873-L2874) · [Before (L2873-L2874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2873-L2874)

```diff
-         const xw = bw._TmpVector3[0].tdw(ww).subtractInPlace(dw),
-           sw = bw._TmpVector3[1].tdw(ww).addInPlace(dw);
+         const Um = bm._TmpVector3[0].LHm(mm).subtractInPlace(Hm),
+           dm = bm._TmpVector3[1].LHm(mm).addInPlace(Hm);
```

#### 186. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2878-L2879` → after: `L2878-L2879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2878-L2879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2878-L2879) · [Before (L2878-L2879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2878-L2879)

```diff
-         const dw = Kw.q.Minimize(this.minimum, ww),
-           xw = Kw.q.Maximize(this.maximum, ww);
+         const Hm = xm.m.Minimize(this.minimum, mm),
+           Um = xm.m.Maximize(this.maximum, mm);
```

#### 187. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2883` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2883) · [Before (L2883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2883)

```diff
-         const dw = Kw.k.Matrix[0];
+         const Hm = xm.g.Matrix[0];
```

#### 188. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2885-L2886` → after: `L2885-L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2885-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2885-L2886) · [Before (L2885-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2885-L2886)

```diff
-         const xw = Kw.k.ZJ[0];
-         return Kw.q.TransformCoordinatesToRef(ww.boundingBox.minimumWorld, dw, xw), this.encapsulate(xw), Kw.q.TransformCoordinatesToRef(ww.boundingBox.maximumWorld, dw, xw), this.encapsulate(xw), this
+         const Um = xm.g.hC[0];
+         return xm.m.TransformCoordinatesToRef(mm.boundingBox.minimumWorld, Hm, Um), this.encapsulate(Um), xm.m.TransformCoordinatesToRef(mm.boundingBox.maximumWorld, Hm, Um), this.encapsulate(Um), this
```

#### 189. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2916` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2916) · [Before (L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2916)

```diff
-         return !!Hw(xw.directions[0], xw, sw) && (!!Hw(xw.directions[1], xw, sw) && (!!Hw(xw.directions[2], xw, sw) && (!!Hw(sw.directions[0], xw, sw) && (!!Hw(sw.directions[1], xw, sw) && (!!Hw(sw.directions[2], xw, sw) && (!!Hw(Kw.q.Cross(xw.directions[0], sw.directions[0]), xw … [truncated]
+         return !!hm(Um.directions[0], Um, dm) && (!!hm(Um.directions[1], Um, dm) && (!!hm(Um.directions[2], Um, dm) && (!!hm(dm.directions[0], Um, dm) && (!!hm(dm.directions[1], Um, dm) && (!!hm(dm.directions[2], Um, dm) && (!!hm(xm.m.Cross(Um.directions[0], dm.directions[0]), Um … [truncated]
```

#### 190. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2919` → after: `L2919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2919) · [Before (L2919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2919)

```diff
-     bw._TmpVector3 = (0, sw.b)(2, Kw.q.Zero)
+     bm._TmpVector3 = (0, dm.e)(2, xm.m.Zero)
```

#### 191. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2921) · [Before (L2921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2921)

```diff
-   43903: (ww, dw, xw) => {
+   44212: (mm, Hm, Um) => {
```

#### 192. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2925) · [Before (L2925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2925)

```diff
-     var sw = xw(43849);
+     var dm = Um(44157);
```

#### 193. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2929) · [Before (L2929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2929)

```diff
-       Kw || (Kw = !0, sw.c.prototype.getRenderPassNames = function() {
+       xm || (xm = !0, dm.e.prototype.getRenderPassNames = function() {
```

#### 194. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2931` → after: `L2931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2931) · [Before (L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2931)

```diff
-       }, sw.c.prototype.getCurrentRenderPassName = function() {
+       }, dm.e.prototype.getCurrentRenderPassName = function() {
```

#### 195. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2933-L2934` → after: `L2933-L2934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2933-L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2933-L2934) · [Before (L2933-L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2933-L2934)

```diff
-       }, sw.c.prototype.createRenderPassId = function(ww) {
-         const dw = ++sw.c._RenderPassIdCounter;
+       }, dm.e.prototype.createRenderPassId = function(mm) {
+         const Hm = ++dm.e._RenderPassIdCounter;
```

#### 196. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2936` → after: `L2936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2936) · [Before (L2936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2936)

```diff
-       }, sw.c.prototype.releaseRenderPassId = function(ww) {
+       }, dm.e.prototype.releaseRenderPassId = function(mm) {
```

#### 197. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2942-L2944` → after: `L2942-L2944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2942-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2942-L2944) · [Before (L2942-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2942-L2944)

```diff
-             if (sw._releaseRenderPassId(ww), sw.txw)
-               for (let dw = 0; dw < sw.txw.length; ++dw) {
-                 sw.txw[dw]._removeDrawWrapper(ww)
+             if (dm._releaseRenderPassId(mm), dm.DUm)
+               for (let Hm = 0; Hm < dm.DUm.length; ++Hm) {
+                 dm.DUm[Hm]._removeDrawWrapper(mm)
```

#### 198. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2952` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2952) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2952)

```diff
-   43910: (ww, dw, xw) => {
+   44214: (mm, Hm, Um) => {
```

#### 199. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2956` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2956) · [Before (L2956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2956)

```diff
-     var sw = xw(43783);
+     var dm = Um(44097);
```

#### 200. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2962` → after: `L2962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2962) · [Before (L2962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2962)

```diff
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(ww), xw = ww.is32Bits ? dw instanceof Uint32Array ? dw : new Uint32Array(dw) : dw instanceof Uint16Array ? dw : new Uint16Array(dw), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, xw, … [truncated]
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Um = mm.is32Bits ? Hm instanceof Uint32Array ? Hm : new Uint32Array(Hm) : Hm instanceof Uint16Array ? Hm : new Uint16Array(Hm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Um, … [truncated]
```

#### 201. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2970` → after: `L2970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2970) · [Before (L2970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2970)

```diff
-   43837: (ww, dw, xw) => {
+   44139: (mm, Hm, Um) => {
```

#### 202. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2973` → after: `L2973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2973) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2973)

```diff
-       f: () => Pw,
+       e: () => Km,
```

#### 203. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2975-L2976` → after: `L2975-L2976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2975-L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L2975-L2976) · [Before (L2975-L2976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L2975-L2976)

```diff
-       g: () => aw,
-       o: () => Aw
+       h: () => nm,
+       m: () => om
```

#### 204. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3072` → after: `L3072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3072) · [Before (L3072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3072)

```diff
-             dw.length -= 2, dw.push(`(${sw}${xw}${ww})`)
+             Hm.length -= 2, Hm.push(`(${dm}${Um}${mm})`)
```

#### 205. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3175-L3176` → after: `L3175-L3176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3175-L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3175-L3176) · [Before (L3175-L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3175-L3176)

```diff
-     var bw = xw(43831),
-       mw = xw(43823);
+     var bm = Um(44136),
+       am = Um(44131);
```

#### 206. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3196` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3196) · [Before (L3196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3196)

```diff
-             const xw = dw.shouldUseHighPrecisionShader; - 1 === ww.indexOf("precision highp float") ? ww = xw ? "precision highp float;\n" + ww : "precision mediump float;\n" + ww : xw || (ww = ww.replace("precision highp float", "precision mediump float"));
+             const Um = Hm.shouldUseHighPrecisionShader; - 1 === mm.indexOf("precision highp float") ? mm = Um ? "precision highp float;\n" + mm : "precision mediump float;\n" + mm : Um || (mm = mm.replace("precision highp float", "precision mediump float"));
```

#### 207. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3250` → after: `L3250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3250) · [Before (L3250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3250)

```diff
-           const sw = "&&" == Kw ? new Cw : new Sw;
+           const dm = "&&" == xm ? new Fm : new Lm;
```

#### 208. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3286` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3286) · [Before (L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3286)

```diff
-                 sw.children.push(vw), pw(ww, sw, vw, xw);
+                 dm.children.push(Dm), tm(mm, dm, Dm, Um);
```

#### 209. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3298` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3298) · [Before (L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3298)

```diff
-                 sw.children.push(vw), pw(ww, sw, vw, xw);
+                 dm.children.push(Dm), tm(mm, dm, Dm, Um);
```

#### 210. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3304` → after: `L3304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3304) · [Before (L3304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3304)

```diff
-                 dw.children.push(sw), sw.children.push(vw), pw(ww, sw, vw, xw);
+                 Hm.children.push(dm), dm.children.push(Dm), tm(mm, dm, Dm, Um);
```

#### 211. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3333` → after: `L3333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3333) · [Before (L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3333)

```diff
-       return 0 === ww.processor?.shaderLanguage && (sw.GL_ES = "true"), sw.__VERSION__ = ww.version, sw[ww.platformName] = "true", (0, mw.k)(sw, dw?.isNDCHalfZRange, dw?.useReverseDepthBuffer, dw?.useExactSrgbConversions), sw
+       return 0 === mm.processor?.shaderLanguage && (dm.GL_ES = "true"), dm.__VERSION__ = mm.version, dm[mm.platformName] = "true", (0, am.f)(dm, Hm?.isNDCHalfZRange, Hm?.useReverseDepthBuffer, Hm?.useExactSrgbConversions), dm
```

#### 212. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3384` → after: `L3384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3384) · [Before (L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3384)

```diff
-         throw (0, bw.h)("FileTools")
+         throw (0, bm.j)("FileTools")
```

#### 213. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3388` → after: `L3388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3388) · [Before (L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3388)

```diff
-   43889: (ww, dw, xw) => {
+   44204: (mm, Hm, Um) => {
```

#### 214. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3390) · [Before (L3390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3390)

```diff
-       b: () => sw
+       e: () => dm
```

#### 215. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3427) · [Before (L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3427)

```diff
-   43823: (ww, dw, xw) => {
+   44131: (mm, Hm, Um) => {
```

#### 216. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3430-L3433` → after: `L3431-L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3431-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3431-L3433) · [Before (L3430-L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3430-L3433)

```diff
-       g: () => ow,
-       k: () => Ow,
-       n: () => vw,
-       q: () => Ww
+       f: () => Bm,
+       h: () => Dm,
+       i: () => Pm
```

#### 217. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3435` → after: `L3435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3435) · [Before (L3435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3435)

```diff
-     var sw = xw(43831);
+     var dm = Um(44136);
```

#### 218. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3444` → after: `L3444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3444) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3444)

```diff
-       if (!Sw) throw (0, sw.h)("FileTools");
+       if (!Lm) throw (0, dm.j)("FileTools");
```

#### 219. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3462` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3462) · [Before (L3462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3462)

```diff
-           return sw && ww.set(new Int8Array(sw)), ww
+           return dm && mm.set(new Int8Array(dm)), mm
```

#### 220. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3466` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3466) · [Before (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3466)

```diff
-           return sw && ww.set(new Uint8Array(sw)), ww
+           return dm && mm.set(new Uint8Array(dm)), mm
```

#### 221. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3470` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3470) · [Before (L3470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3470)

```diff
-           return sw && ww.set(new Int16Array(sw)), ww
+           return dm && mm.set(new Int16Array(dm)), mm
```

#### 222. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3478` → after: `L3478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3478) · [Before (L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3478)

```diff
-           return sw && ww.set(new Uint16Array(sw)), ww
+           return dm && mm.set(new Uint16Array(dm)), mm
```

#### 223. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3482` → after: `L3482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3482) · [Before (L3482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3482)

```diff
-           return sw && ww.set(new Int32Array(sw)), ww
+           return dm && mm.set(new Int32Array(dm)), mm
```

#### 224. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3491` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3491) · [Before (L3491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3491)

```diff
-           return sw && ww.set(new Uint32Array(sw)), ww
+           return dm && mm.set(new Uint32Array(dm)), mm
```

#### 225. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3495` → after: `L3495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3495) · [Before (L3495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3495)

```diff
-           return sw && ww.set(new Float32Array(sw)), ww
+           return dm && mm.set(new Float32Array(dm)), mm
```

#### 226. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3502` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3502) · [Before (L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3502)

```diff
-   43849: (ww, dw, xw) => {
+   44157: (mm, Hm, Um) => {
```

#### 227. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3504` → after: `L3504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3504) · [Before (L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3504)

```diff
-       c: () => nw
+       e: () => Nm
```

#### 228. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3506-L3511` → after: `L3506-L3511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3506-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3506-L3511) · [Before (L3506-L3511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3506-L3511)

```diff
-     var sw = xw(43778),
-       Kw = xw(43790),
-       ow = xw(43780),
-       vw = xw(43799),
-       Ow = xw(43856),
-       Ww = xw(43858);
+     var dm = Um(44085),
+       xm = Um(44105),
+       Am = Um(44094),
+       Dm = Um(44114),
+       Bm = Um(44162),
+       Pm = Um(44164);
```

#### 229. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3745-L3749` → after: `L3745-L3749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3745-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3745-L3749) · [Before (L3745-L3749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3745-L3749)

```diff
-     var bw = xw(43863),
-       mw = xw(43831),
-       Dw = xw(43775),
-       Yw = xw(43812),
-       tw = xw(43823);
+     var bm = Um(44168),
+       am = Um(44136),
+       km = Um(44079),
+       Rm = Um(44124),
+       lm = Um(44131);
```

#### 230. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3758` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3758) · [Before (L3758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3758)

```diff
-       if ((0, Yw.i)()) {
+       if ((0, Rm.k)()) {
```

#### 231. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3829)

```diff
-         Kw.e.ResetCache()
+         xm.b.ResetCache()
```

#### 232. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3835` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3835) · [Before (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3835)

```diff
-         vw.d.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
+         Dm.c.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
```

#### 233. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3847` → after: `L3847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3847) · [Before (L3847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3847)

```diff
-       get cxw() {
+       get BUm() {
```

#### 234. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3896` → after: `L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3896) · [Before (L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3896)

```diff
-             ww && ww(this.customAnimationFrameRequester.Txw), delete this.customAnimationFrameRequester.Txw
+             mm && mm(this.customAnimationFrameRequester.sUm), delete this.customAnimationFrameRequester.sUm
```

#### 235. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3900` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3900) · [Before (L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3900)

```diff
-           if (this._frameHandler = 0, (0, Yw.i)()) {
+           if (this._frameHandler = 0, (0, Rm.k)()) {
```

#### 236. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3929` → after: `L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3929) · [Before (L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3929)

```diff
-           (this.cxw || !this.renderEvenInBackground && this._windowIsBackground) && (ww = !1), ww && (this.beginFrame(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.endFrame())
+           (this.BUm || !this.renderEvenInBackground && this._windowIsBackground) && (mm = !1), mm && (this.beginFrame(), this.skipFrameRender || this._renderViews() || this._renderFrame(), this.endFrame())
```

#### 237. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3947` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3947) · [Before (L3947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3947)

```diff
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Txw = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.sUm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
```

#### 238. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3959` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3959) · [Before (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3959)

```diff
-         this._depthCullingState.zOffset = this.useReverseDepthBuffer ? -ww : ww
+         this._depthCullingState.zOffset = this.useReverseDepthBuffer ? -mm : mm
```

#### 239. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3963` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3963) · [Before (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3963)

```diff
-         return this.useReverseDepthBuffer ? -ww : ww
+         return this.useReverseDepthBuffer ? -mm : mm
```

#### 240. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3966` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3966) · [Before (L3966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3966)

```diff
-         this._depthCullingState.zOffsetUnits = this.useReverseDepthBuffer ? -ww : ww
+         this._depthCullingState.zOffsetUnits = this.useReverseDepthBuffer ? -mm : mm
```

#### 241. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3970` → after: `L3970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3970) · [Before (L3970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3970)

```diff
-         return this.useReverseDepthBuffer ? -ww : ww
+         return this.useReverseDepthBuffer ? -mm : mm
```

#### 242. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3973` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L3973) · [Before (L3973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L3973)

```diff
-         return (0, Yw.i)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+         return (0, Rm.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
```

#### 243. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4036` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4036) · [Before (L4036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4036)

```diff
-           sw && sw.removePendingData(yw), ww === Ew ? (Tw && yw.onLoadedObservable.remove(Tw), ow.d.UseFallbackTexture && ww !== ow.d.FallbackTexture && this._createTextureBase(ow.d.FallbackTexture, dw, yw.invertY, sw, Kw, null, Ww, Sw, Cw, Hw, yw), xw = (xw || "Unknown error") + … [truncated]
+           dm && dm.removePendingData(Qm), mm === qm ? (jm && Qm.onLoadedObservable.remove(jm), Am.e.UseFallbackTexture && mm !== Am.e.FallbackTexture && this._createTextureBase(Am.e.FallbackTexture, Hm, Qm.invertY, dm, xm, null, Pm, Lm, Fm, hm, Qm), Um = (Um || "Unknown error") + … [truncated]
```

#### 244. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4039` → after: `L4039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4039) · [Before (L4039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4039)

```diff
-           }), Ww && Ww(xw, bw)) : (vw.d.Warn(`Failed to load ${ww}, falling back to ${Ew}`), this._createTextureBase(Ew, dw, yw.invertY, sw, Kw, Ow, Ww, Sw, Cw, Hw, yw, mw, Yw, tw, Mw, Vw))
+           }), Pm && Pm(Um, bm)) : (Dm.c.Warn(`Failed to load ${mm}, falling back to ${qm}`), this._createTextureBase(qm, Hm, Qm.invertY, dm, xm, Bm, Pm, Lm, Fm, hm, Qm, am, Rm, lm, Im, sm))
```

#### 245. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4087` → after: `L4087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4087) · [Before (L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4087)

```diff
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Yw.e)() ? document : null
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Rm.f)() ? document : null
```

#### 246. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4142` → after: `L4142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4142) · [Before (L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4142)

```diff
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Sw, this._stencilStateComposer = new Cw, this._stencilState = new Hw, this._alphaState = new bw.b(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new Lm, this._stencilStateComposer = new Fm, this._stencilState = new hm, this._alphaState = new bm.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
```

#### 247. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4147` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4147) · [Before (L4147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4147)

```diff
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new sw.d, this.onCanvasFocusObservable = new sw.d, this.onNewSceneAddedObservable = new sw.d, this.onResizeObservable = new sw.d, this.onCanvasPointerOutObservable = new sw.d, this.onE … [truncated]
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new dm.c, this.onCanvasFocusObservable = new dm.c, this.onNewSceneAddedObservable = new dm.c, this.onResizeObservable = new dm.c, this.onCanvasPointerOutObservable = new dm.c, this.onE … [truncated]
```

#### 248. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4149-L4150` → after: `L4149-L4150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4149-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4149-L4150) · [Before (L4149-L4150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4149-L4150)

```diff
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const Kw = (0, Yw.i)() && window.devicePixelRatio || 1,
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const xm = (0, Rm.k)() && window.devicePixelRatio || 1,
```

#### 249. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4157` → after: `L4157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4157) · [Before (L4157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4157)

```diff
-           const ww = (0, Yw.i)() && window.devicePixelRatio || 1,
+           const mm = (0, Rm.k)() && window.devicePixelRatio || 1,
```

#### 250. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4161` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4161) · [Before (L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4161)

```diff
-         if ((0, Yw.i)() && (0, Yw.e)())
+         if ((0, Rm.k)() && (0, Rm.f)())
```

#### 251. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4185` → after: `L4185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4185) · [Before (L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4185)

```diff
-         throw (0, mw.h)("engine.rawTexture")
+         throw (0, am.j)("engine.rawTexture")
```

#### 252. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4188` → after: `L4188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4188) · [Before (L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4188)

```diff
-         throw (0, mw.h)("engine.rawTexture")
+         throw (0, am.j)("engine.rawTexture")
```

#### 253. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4191` → after: `L4191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4191) · [Before (L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4191)

```diff
-         throw (0, mw.h)("engine.rawTexture")
+         throw (0, am.j)("engine.rawTexture")
```

#### 254. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4194` → after: `L4194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4194) · [Before (L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4194)

```diff
-         throw (0, mw.h)("engine.rawTexture")
+         throw (0, am.j)("engine.rawTexture")
```

#### 255. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4202-L4203` → after: `L4202-L4203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4202-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4202-L4203) · [Before (L4202-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4202-L4203)

```diff
-           this.hostInformation.isMobile = -1 !== ww.indexOf("Mobile") || -1 !== ww.indexOf("Mac") && (0, Yw.e)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, Yw.i)() && window.addEventListener("resize", this._checkForMobile))
+           this.hostInformation.isMobile = -1 !== mm.indexOf("Mobile") || -1 !== mm.indexOf("Mac") && (0, Rm.f)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Rm.k)() && window.addEventListener("resize", this._checkForMobile))
```

#### 256. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4248-L4249` → after: `L4248-L4249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4248-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4248-L4249) · [Before (L4248-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4248-L4249)

```diff
-         if (!tw.d.loadImage) throw (0, mw.h)("FileTools");
-         return tw.d.loadImage(ww, dw, xw, sw, Kw, ow, vw)
+         if (!lm.b.loadImage) throw (0, am.j)("FileTools");
+         return lm.b.loadImage(mm, Hm, Um, dm, xm, Am, Dm)
```

#### 257. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4252` → after: `L4252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4252) · [Before (L4252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4252)

```diff
-         const vw = (0, tw.n)(ww, dw, xw, sw, Kw, ow);
+         const Dm = (0, lm.h)(mm, Hm, Um, dm, xm, Am);
```

#### 258. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4258-L4259` → after: `L4258-L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4258-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4258-L4259) · [Before (L4258-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4258-L4259)

```diff
-         if (tw.d.loadFile) return tw.d.loadFile(ww, dw, xw, sw, Kw, ow);
-         throw (0, mw.h)("FileTools")
+         if (lm.b.loadFile) return lm.b.loadFile(mm, Hm, Um, dm, xm, Am);
+         throw (0, am.j)("FileTools")
```

#### 259. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4265` → after: `L4265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4265) · [Before (L4265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4265)

```diff
-         this.releaseComputeEffects?.(), Kw.e.ResetCache();
+         this.releaseComputeEffects?.(), xm.b.ResetCache();
```

#### 260. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4267-L4269` → after: `L4267-L4269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4267-L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4267-L4269) · [Before (L4267-L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4267-L4269)

```diff
-         this._boundRenderFunction = null, this.Yxw.notifyObservers(this), this.Yxw.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
-         const ww = ow.d.Instances.indexOf(this);
-         ww >= 0 && ow.d.Instances.splice(ww, 1), ow.d.Instances.length || (ow.d.OnEnginesDisposedObservable.notifyObservers(this), ow.d.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+         this._boundRenderFunction = null, this.AUm.notifyObservers(this), this.AUm.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
+         const mm = Am.e.Instances.indexOf(this);
+         mm >= 0 && Am.e.Instances.splice(mm, 1), Am.e.Instances.length || (Am.e.OnEnginesDisposedObservable.notifyObservers(this), Am.e.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 261. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4272` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4272) · [Before (L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4272)

```diff
-         throw (0, mw.h)("LoadingScreen")
+         throw (0, am.j)("LoadingScreen")
```

#### 262. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4275-L4276` → after: `L4275-L4276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4275-L4276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4275-L4276) · [Before (L4275-L4276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4275-L4276)

```diff
-         for (let xw = 0; xw < ow.d.Instances.length; xw++) {
-           const sw = ow.d.Instances[xw];
+         for (let Um = 0; Um < Am.e.Instances.length; Um++) {
+           const dm = Am.e.Instances[Um];
```

#### 263. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4286` → after: `L4286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4286) · [Before (L4286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4286)

```diff
-   43773: (ww, dw, xw) => {
+   44070: (mm, Hm, Um) => {
```

#### 264. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4290-L4293` → after: `L4290-L4293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4290-L4293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4290-L4293) · [Before (L4290-L4293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4290-L4293)

```diff
-     var sw = xw(43775),
-       Kw = xw(43780),
-       ow = xw(43783),
-       vw = xw(43858);
+     var dm = Um(44079),
+       xm = Um(44094),
+       Am = Um(44097),
+       Dm = Um(44164);
```

#### 265. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4300` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4300) · [Before (L4300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4300)

```diff
-         let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vw.e.Now;
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dm.b.Now;
```

#### 266. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4369-L4373` → after: `L4369-L4373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4369-L4373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4369-L4373) · [Before (L4369-L4373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4369-L4373)

```diff
-     var Sw = xw(43873),
-       Cw = xw(43799),
-       Hw = xw(43889),
-       bw = xw(43849),
-       mw = xw(43812);
+     var Lm = Um(44182),
+       Fm = Um(44114),
+       hm = Um(44204),
+       bm = Um(44157),
+       am = Um(44124);
```

#### 267. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4377` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4377) · [Before (L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4377)

```diff
-         if (!(0, mw.e)() || !document.body) return null;
+         if (!(0, am.f)() || !document.body) return null;
```

#### 268. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4395` → after: `L4395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4395) · [Before (L4395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4395)

```diff
-         return Yw(vw) ? vw : null
+         return Rm(Dm) ? Dm : null
```

#### 269. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4401` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4401) · [Before (L4401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4401)

```diff
-           "undefined" !== typeof OffscreenCanvas ? dw = new OffscreenCanvas(64, 64) : (0, mw.e)() && "function" === typeof document.createElement && (dw = document.createElement("canvas"), dw.width = 64, dw.height = 64);
+           "undefined" !== typeof OffscreenCanvas ? Hm = new OffscreenCanvas(64, 64) : (0, am.f)() && "function" === typeof document.createElement && (Hm = document.createElement("canvas"), Hm.width = 64, Hm.height = 64);
```

#### 270. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4413` → after: `L4413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4413) · [Before (L4413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4413)

```diff
-           return Yw(vw) ? vw : null
+           return Rm(Dm) ? Dm : null
```

#### 271. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4448-L4449` → after: `L4448-L4449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4448-L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4448-L4449) · [Before (L4448-L4449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4448-L4449)

```diff
-     var Mw = xw(43897),
-       nw = xw(43844);
+     var Im = Um(44209),
+       Nm = Um(44148);
```

#### 272. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4453` → after: `L4453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4453) · [Before (L4453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4453)

```diff
-       Vw || (Vw = !0, bw.c.prototype.getInputElement = function() {
+       sm || (sm = !0, bm.e.prototype.getInputElement = function() {
```

#### 273. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4455` → after: `L4455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4455) · [Before (L4455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4455)

```diff
-       }, bw.c.prototype.getRenderingCanvasClientRect = function() {
+       }, bm.e.prototype.getRenderingCanvasClientRect = function() {
```

#### 274. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4457` → after: `L4457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4457) · [Before (L4457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4457)

```diff
-       }, bw.c.prototype.getInputElementClientRect = function() {
+       }, bm.e.prototype.getInputElementClientRect = function() {
```

#### 275. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4459` → after: `L4459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4459) · [Before (L4459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4459)

```diff
-       }, bw.c.prototype.getAspectRatio = function(ww) {
+       }, bm.e.prototype.getAspectRatio = function(mm) {
```

#### 276. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4463` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4463) · [Before (L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4463)

```diff
-       }, bw.c.prototype.getScreenAspectRatio = function() {
+       }, bm.e.prototype.getScreenAspectRatio = function() {
```

#### 277. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4465` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4465) · [Before (L4465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4465)

```diff
-       }, bw.c.prototype._verifyPointerLock = function() {
+       }, bm.e.prototype._verifyPointerLock = function() {
```

#### 278. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4469) · [Before (L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4469)

```diff
-     var Nw = xw(43903);
+     var Mm = Um(44212);
```

#### 279. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4472` → after: `L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4472) · [Before (L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4472)

```diff
-         return bw.c.NpmPackage
+         return bm.e.NpmPackage
```

#### 280. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4475` → after: `L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4475) · [Before (L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4475)

```diff
-         return bw.c.Version
+         return bm.e.Version
```

#### 281. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4478` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4478) · [Before (L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4478)

```diff
-         return Kw.d.Instances
+         return xm.e.Instances
```

#### 282. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4481` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4481) · [Before (L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4481)

```diff
-         return Kw.d.LastCreatedEngine
+         return xm.e.LastCreatedEngine
```

#### 283. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4484` → after: `L4484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4484) · [Before (L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4484)

```diff
-         return Kw.d.LastCreatedScene
+         return xm.e.LastCreatedScene
```

#### 284. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4487` → after: `L4487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4487) · [Before (L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4487)

```diff
-         return bw.c.DefaultLoadingScreenFactory(ww)
+         return bm.e.DefaultLoadingScreenFactory(mm)
```

#### 285. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4500` → after: `L4500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4500) · [Before (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4500)

```diff
-         Iw(), (0, Nw.e)(), super(ww, dw, xw, sw), this._performanceMonitor = new Ow, this._drawCalls = new Mw.d, ww && (this._features.supportRenderPasses = !0)
+         pm(), (0, Mm.e)(), super(mm, Hm, Um, dm), this._performanceMonitor = new Bm, this._drawCalls = new Im.e, mm && (this._features.supportRenderPasses = !0)
```

#### 286. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4524` → after: `L4524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4524) · [Before (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4524)

```diff
-             }(dw), !bw.c.audioEngine && xw.audioEngine && bw.c.AudioEngineFactory && (bw.c.audioEngine = bw.c.AudioEngineFactory(ww.getRenderingCanvas(), ww.getAudioContext(), ww.getAudioDestination())), (0, mw.e)() && (ww._onFullscreenChange = () => {
+             }(Hm), !bm.e.audioEngine && Um.audioEngine && bm.e.AudioEngineFactory && (bm.e.audioEngine = bm.e.AudioEngineFactory(mm.getRenderingCanvas(), mm.getAudioContext(), mm.getAudioDestination())), (0, am.f)() && (mm._onFullscreenChange = () => {
```

#### 287. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4528` → after: `L4528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4528) · [Before (L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4528)

```diff
-             }, document.addEventListener("pointerlockchange", ww._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", ww._onPointerLockChange, !1)), ww.enableOfflineSupport = void 0 !== bw.c.OfflineProviderFactory, ww._deterministicLockstep = !!xw.deter … [truncated]
+             }, document.addEventListener("pointerlockchange", mm._onPointerLockChange, !1), document.addEventListener("webkitpointerlockchange", mm._onPointerLockChange, !1)), mm.enableOfflineSupport = void 0 !== bm.e.OfflineProviderFactory, mm._deterministicLockstep = !!Um.deter … [truncated]
```

#### 288. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4549` → after: `L4549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4549) · [Before (L4549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4549)

```diff
-               Kw(`Error loading image ${ow.src}`)
+               xm(`Error loading image ${Am.src}`)
```

#### 289. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4673` → after: `L4673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4673) · [Before (L4673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4673)

```diff
-         const vw = new Hw.b(ww, this._gl),
+         const Dm = new hm.e(mm, this._gl),
```

#### 290. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4683` → after: `L4683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4683) · [Before (L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4683)

```diff
-           } ww._hardwareTexture = new Hw.b(dw, this._gl), ww.isReady = !0, ww._cachedCoordinatesMode = null, ww._cachedWrapU = null, ww._cachedWrapV = null, ww._cachedWrapR = null, ww._cachedAnisotropicFilteringLevel = null;
+           } mm._hardwareTexture = new hm.e(Hm, this._gl), mm.isReady = !0, mm._cachedCoordinatesMode = null, mm._cachedWrapU = null, mm._cachedWrapV = null, mm._cachedWrapR = null, mm._cachedAnisotropicFilteringLevel = null;
```

#### 291. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4711` → after: `L4711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4711) · [Before (L4711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4711)

```diff
-         if (1 === this.webGLVersion) return void Cw.d.Error("WebGL 1 does not support texture comparison.");
+         if (1 === this.webGLVersion) return void Fm.c.Error("WebGL 1 does not support texture comparison.");
```

#### 292. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4718` → after: `L4718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4718) · [Before (L4718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4718)

```diff
-         const xw = new Sw.e(dw);
+         const Um = new Lm.b(Hm);
```

#### 293. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4747` → after: `L4747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4747) · [Before (L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4747)

```diff
-             1 === Kw.d.Instances.length && bw.c.audioEngine && (bw.c.audioEngine.dispose(), bw.c.audioEngine = null);
+             1 === xm.e.Instances.length && bm.e.audioEngine && (bm.e.audioEngine.dispose(), bm.e.audioEngine = null);
```

#### 294. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4749` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4749) · [Before (L4749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4749)

```diff
-             xw && "function" === typeof xw.removeEventListener && (xw.removeEventListener("blur", ww._onBlur), xw.removeEventListener("focus", ww._onFocus)), dw && (dw.removeEventListener("focus", ww._onCanvasFocus), dw.removeEventListener("blur", ww._onCanvasBlur), dw.removeEven … [truncated]
+             Um && "function" === typeof Um.removeEventListener && (Um.removeEventListener("blur", mm._onBlur), Um.removeEventListener("focus", mm._onFocus)), Hm && (Hm.removeEventListener("focus", mm._onCanvasFocus), Hm.removeEventListener("blur", mm._onCanvasBlur), Hm.removeEven … [truncated]
```

#### 295. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4788) · [Before (L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4788)

```diff
-     var fw = xw(43885);
+     var cm = Um(44196);
```

#### 296. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4851` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4851) · [Before (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4851)

```diff
-         mw === Sw.RGB && (mw = Sw.RGBA), bw !== Sw.FLOAT || this._caps.textureFloatLinearFiltering ? bw !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? bw !== Sw.FLOAT || this._caps.textureFloatRender ? bw !== Sw.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
+         am === Lm.RGB && (am = Lm.RGBA), bm !== Lm.FLOAT || this._caps.textureFloatLinearFiltering ? bm !== this._gl.HALF_FLOAT_OES || this._caps.textureHalfFloatLinearFiltering ? bm !== Lm.FLOAT || this._caps.textureFloatRender ? bm !== Lm.HALF_FLOAT || this._caps.colorBufferFlo … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4855` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4855) · [Before (L4855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4855)

```diff
-         if (!this.needPOTTextures || (0, fw.i)(Hw.width) && (0, fw.i)(Hw.height) || (ow = !1), ww) this.updateRawCubeTexture(Hw, ww, xw, Kw, vw, Ww);
+         if (!this.needPOTTextures || (0, cm.f)(hm.width) && (0, cm.f)(hm.height) || (Am = !1), mm) this.updateRawCubeTexture(hm, mm, Um, xm, Dm, Pm);
```

#### 298. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4879` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4879) · [Before (L4879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4879)

```diff
-         }(!this.needPOTTextures || (0, fw.i)(dw.width) && (0, fw.i)(dw.height)) && dw.generateMipMaps && 0 === Ow && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), dw.isReady = !0
+         }(!this.needPOTTextures || (0, cm.f)(Hm.width) && (0, cm.f)(Hm.height)) && Hm.generateMipMaps && 0 === Bm && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), Hm.isReady = !0
```

#### 299. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4895` → after: `L4895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4895) · [Before (L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4895)

```diff
-             const vw = sw instanceof Promise ? await sw : sw,
+             const Dm = dm instanceof Promise ? await dm : dm,
```

#### 300. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4922` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4922) · [Before (L4922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4922)

```diff
-     var pw = xw(43823);
+     var tm = Um(44131);
```

#### 301. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4941` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4941) · [Before (L4941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4941)

```diff
-       return Ow ? ow || (ow = (0, pw.q)(ww.type, 4 * dw * xw)) : Hw === Cw.UNSIGNED_BYTE ? (ow || (ow = new Uint8Array(4 * dw * xw)), Hw = Cw.UNSIGNED_BYTE) : (ow || (ow = new Float32Array(4 * dw * xw)), Hw = Cw.FLOAT), vw && this.flushFramebuffer(), Cw.readPixels(Ww, Sw, dw, xw, … [truncated]
+       return Bm ? Am || (Am = (0, tm.i)(mm.type, 4 * Hm * Um)) : hm === Fm.UNSIGNED_BYTE ? (Am || (Am = new Uint8Array(4 * Hm * Um)), hm = Fm.UNSIGNED_BYTE) : (Am || (Am = new Float32Array(4 * Hm * Um)), hm = Fm.FLOAT), Dm && this.flushFramebuffer(), Fm.readPixels(Pm, Lm, Hm, Um, … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4951` → after: `L4951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4951) · [Before (L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4951)

```diff
-     }), (0, xw(43910).c)();
+     }), (0, Um(44214).c)();
```

#### 303. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4955` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4955) · [Before (L4955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4955)

```diff
-       if (xw.isCube = !0, 1 === this.webGLVersion) return Cw.d.Error("Depth cube texture is not supported by WebGL 1."), xw;
+       if (Um.isCube = !0, 1 === this.webGLVersion) return Fm.c.Error("Depth cube texture is not supported by WebGL 1."), Um;
```

#### 304. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4982` → after: `L4982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4982) · [Before (L4982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4982)

```diff
-         const xw = this.needPOTTextures ? (0, fw.e)(dw[0].width, this._caps.maxCubemapTextureSize) : dw[0].width,
+         const Um = this.needPOTTextures ? (0, cm.d)(Hm[0].width, this._caps.maxCubemapTextureSize) : Hm[0].width,
```

#### 305. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L4991) · [Before (L4991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L4991)

```diff
-             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Cw.d.Warn("Cannot create canvas to resize texture.");
+             if (this._prepareWorkingCanvas(), !this._workingCanvas || !this._workingContext) return void Fm.c.Warn("Cannot create canvas to resize texture.");
```

#### 306. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5003) · [Before (L5003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5003)

```diff
-     var iw = xw(43893);
+     var Cm = Um(44206);
```

#### 307. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5009) · [Before (L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5009)

```diff
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = ww, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, w … [truncated]
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = mm, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, m … [truncated]
```

#### 308. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5058` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5058) · [Before (L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5058)

```diff
-         return dw.isCube ? 6 * xw + sw : dw.is3D ? 0 : xw
+         return Hm.isCube ? 6 * Um + dm : Hm.is3D ? 0 : Um
```

#### 309. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5080` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5080) · [Before (L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5080)

```diff
-         Array.isArray(ww) ? this._textures = ww : this._textures = ww ? [ww] : null
+         Array.isArray(mm) ? this._textures = mm : this._textures = mm ? [mm] : null
```

#### 310. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5223) · [Before (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5223)

```diff
-           xw._bindUnboundFramebuffer(this._MSAAFramebuffer), sw.framebufferRenderbuffer(sw.FRAMEBUFFER, (0, iw.b)(ww.format) ? sw.DEPTH_STENCIL_ATTACHMENT : sw.DEPTH_ATTACHMENT, sw.RENDERBUFFER, Kw.getMSAARenderBuffer()), xw._bindUnboundFramebuffer(dw)
+           Um._bindUnboundFramebuffer(this._MSAAFramebuffer), dm.framebufferRenderbuffer(dm.FRAMEBUFFER, (0, Cm.e)(mm.format) ? dm.DEPTH_STENCIL_ATTACHMENT : dm.DEPTH_ATTACHMENT, dm.RENDERBUFFER, xm.getMSAARenderBuffer()), Um._bindUnboundFramebuffer(Hm)
```

#### 311. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5277) · [Before (L5277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5277)

```diff
-           const ow = void 0 !== xw ? ww.TEXTURE_CUBE_MAP_POSITIVE_X + xw : ww.TEXTURE_2D;
+           const Am = void 0 !== Um ? mm.TEXTURE_CUBE_MAP_POSITIVE_X + Um : mm.TEXTURE_2D;
```

#### 312. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5349) · [Before (L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5349)

```diff
-       if (Ww.label = dw.label, !this._caps.depthTextureExtension) return Cw.d.Error("Depth texture is not supported by your browser or hardware."), Ww;
+       if (Pm.label = Hm.label, !this._caps.depthTextureExtension) return Fm.c.Error("Depth texture is not supported by your browser or hardware."), Pm;
```

#### 313. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5357` → after: `L5357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5357) · [Before (L5357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5357)

```diff
-         if (15 !== Sw.depthTextureFormat && 16 !== Sw.depthTextureFormat && 17 !== Sw.depthTextureFormat && 13 !== Sw.depthTextureFormat && 14 !== Sw.depthTextureFormat && 18 !== Sw.depthTextureFormat) return Cw.d.Error(`Depth texture ${Sw.depthTextureFormat} format is not suppor … [truncated]
+         if (15 !== Lm.depthTextureFormat && 16 !== Lm.depthTextureFormat && 17 !== Lm.depthTextureFormat && 13 !== Lm.depthTextureFormat && 14 !== Lm.depthTextureFormat && 18 !== Lm.depthTextureFormat) return Fm.c.Error(`Depth texture ${Lm.depthTextureFormat} format is not suppor … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5360` → after: `L5360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5360) · [Before (L5360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5360)

```diff
-       const Hw = (0, iw.b)(Ww.format),
+       const hm = (0, Cm.e)(Pm.format),
```

#### 315. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5415) · [Before (L5415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5415)

```diff
-       1 !== Kw.type || this._caps.textureFloat || (Kw.type = 0, Cw.d.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), ow.texParameteri(ow.TEXTURE_CUBE_MAP, ow.TEXTURE_MAG_FILTER, Ow.mag), ow.texParameteri(ow.TEXTURE_CUBE_MAP … [truncated]
+       1 !== xm.type || this._caps.textureFloat || (xm.type = 0, Fm.c.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), Am.texParameteri(Am.TEXTURE_CUBE_MAP, Am.TEXTURE_MAG_FILTER, Bm.mag), Am.texParameteri(Am.TEXTURE_CUBE_MAP … [truncated]
```

#### 316. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5420-L5421` → after: `L5420-L5421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5420-L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5420-L5421) · [Before (L5420-L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5420-L5421)

```diff
-     var uw = xw(43917),
-       rw = xw(43964);
+     var Tm = Um(44219),
+       em = Um(44255);
```

#### 317. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5439) · [Before (L5439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5439)

```diff
-         } = await xw.e(373).then((() => xw(55555))), mw = [];
+         } = await Um.e(373).then((() => Um(55782))), am = [];
```

#### 318. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5451) · [Before (L5451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5451)

```diff
-           } else Cw.d.Warn("DDS is the only prefiltered cube map supported so far.");
+           } else Fm.c.Warn("DDS is the only prefiltered cube map supported so far.");
```

#### 319. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5453) · [Before (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5453)

```diff
-           const nw = new rw.d(dw);
+           const Nm = new em.e(Hm);
```

#### 320. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5463) · [Before (L5463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5463)

```diff
-       const sw = new Sw.e(xw);
+       const dm = new Lm.b(Um);
```

#### 321. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5468` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5468) · [Before (L5468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5468)

```diff
-       const sw = new Sw.e(xw);
+       const dm = new Lm.b(Um);
```

#### 322. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5482-L5483` → after: `L5482-L5483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5482-L5483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5482-L5483) · [Before (L5482-L5483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5482-L5483)

```diff
-     Qw || (Qw = !0, bw.c.prototype.displayLoadingUI = function() {
-       if (!(0, mw.i)()) return;
+     gm || (gm = !0, bm.e.prototype.displayLoadingUI = function() {
+       if (!(0, am.k)()) return;
```

#### 323. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5486-L5487` → after: `L5486-L5487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5486-L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5486-L5487) · [Before (L5486-L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5486-L5487)

```diff
-     }, bw.c.prototype.hideLoadingUI = function() {
-       if (!(0, mw.i)()) return;
+     }, bm.e.prototype.hideLoadingUI = function() {
+       if (!(0, am.k)()) return;
```

#### 324. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5490) · [Before (L5490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5490)

```diff
-     }, Object.defineProperty(bw.c.prototype, "loadingScreen", {
+     }, Object.defineProperty(bm.e.prototype, "loadingScreen", {
```

#### 325. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5492` → after: `L5492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5492) · [Before (L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5492)

```diff
-         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = bw.c.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
+         return !this._loadingScreen && this._renderingCanvas && (this._loadingScreen = bm.e.DefaultLoadingScreenFactory(this._renderingCanvas)), this._loadingScreen
```

#### 326. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5499) · [Before (L5499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5499)

```diff
-     }), Object.defineProperty(bw.c.prototype, "loadingUIText", {
+     }), Object.defineProperty(bm.e.prototype, "loadingUIText", {
```

#### 327. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5505) · [Before (L5505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5505)

```diff
-     }), Object.defineProperty(bw.c.prototype, "loadingUIBackgroundColor", {
+     }), Object.defineProperty(bm.e.prototype, "loadingUIBackgroundColor", {
```

#### 328. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5513` → after: `L5513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5513) · [Before (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5513)

```diff
-     Rw || (Rw = !0, bw.c.prototype.getInputElement = function() {
+     ym || (ym = !0, bm.e.prototype.getInputElement = function() {
```

#### 329. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5515) · [Before (L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5515)

```diff
-     }, bw.c.prototype.getDepthFunction = function() {
+     }, bm.e.prototype.getDepthFunction = function() {
```

#### 330. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5517) · [Before (L5517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5517)

```diff
-     }, bw.c.prototype.setDepthFunction = function(ww) {
+     }, bm.e.prototype.setDepthFunction = function(mm) {
```

#### 331. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5519` → after: `L5519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5519) · [Before (L5519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5519)

```diff
-     }, bw.c.prototype.setDepthFunctionToGreater = function() {
+     }, bm.e.prototype.setDepthFunctionToGreater = function() {
```

#### 332. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5521` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5521) · [Before (L5521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5521)

```diff
-     }, bw.c.prototype.setDepthFunctionToGreaterOrEqual = function() {
+     }, bm.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
```

#### 333. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5523) · [Before (L5523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5523)

```diff
-     }, bw.c.prototype.setDepthFunctionToLess = function() {
+     }, bm.e.prototype.setDepthFunctionToLess = function() {
```

#### 334. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5525` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5525) · [Before (L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5525)

```diff
-     }, bw.c.prototype.setDepthFunctionToLessOrEqual = function() {
+     }, bm.e.prototype.setDepthFunctionToLessOrEqual = function() {
```

#### 335. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5527` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5527) · [Before (L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5527)

```diff
-     }, bw.c.prototype.getDepthWrite = function() {
+     }, bm.e.prototype.getDepthWrite = function() {
```

#### 336. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5529) · [Before (L5529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5529)

```diff
-     }, bw.c.prototype.setDepthWrite = function(ww) {
+     }, bm.e.prototype.setDepthWrite = function(mm) {
```

#### 337. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5531` → after: `L5531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5531) · [Before (L5531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5531)

```diff
-     }, bw.c.prototype.setAlphaConstants = function(ww, dw, xw, sw) {
+     }, bm.e.prototype.setAlphaConstants = function(mm, Hm, Um, dm) {
```

#### 338. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5533` → after: `L5533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5533) · [Before (L5533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5533)

```diff
-     }, bw.c.prototype.getAlphaMode = function() {
+     }, bm.e.prototype.getAlphaMode = function() {
```

#### 339. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5536` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5536) · [Before (L5536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5536)

```diff
-     }, bw.c.prototype.getAlphaEquation = function() {
+     }, bm.e.prototype.getAlphaEquation = function() {
```

#### 340. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5541) · [Before (L5541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5541)

```diff
-     zw || (zw = !0, bw.c.prototype.getStencilBuffer = function() {
+     Em || (Em = !0, bm.e.prototype.getStencilBuffer = function() {
```

#### 341. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5543` → after: `L5543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5543) · [Before (L5543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5543)

```diff
-     }, bw.c.prototype.setStencilBuffer = function(ww) {
+     }, bm.e.prototype.setStencilBuffer = function(mm) {
```

#### 342. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5545` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5545) · [Before (L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5545)

```diff
-     }, bw.c.prototype.getStencilMask = function() {
+     }, bm.e.prototype.getStencilMask = function() {
```

#### 343. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5547) · [Before (L5547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5547)

```diff
-     }, bw.c.prototype.setStencilMask = function(ww) {
+     }, bm.e.prototype.setStencilMask = function(mm) {
```

#### 344. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5549` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5549) · [Before (L5549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5549)

```diff
-     }, bw.c.prototype.getStencilFunction = function() {
+     }, bm.e.prototype.getStencilFunction = function() {
```

#### 345. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5551` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5551) · [Before (L5551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5551)

```diff
-     }, bw.c.prototype.getStencilBackFunction = function() {
+     }, bm.e.prototype.getStencilBackFunction = function() {
```

#### 346. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5553) · [Before (L5553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5553)

```diff
-     }, bw.c.prototype.getStencilFunctionReference = function() {
+     }, bm.e.prototype.getStencilFunctionReference = function() {
```

#### 347. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5555` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5555) · [Before (L5555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5555)

```diff
-     }, bw.c.prototype.getStencilFunctionMask = function() {
+     }, bm.e.prototype.getStencilFunctionMask = function() {
```

#### 348. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5557` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5557) · [Before (L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5557)

```diff
-     }, bw.c.prototype.setStencilFunction = function(ww) {
+     }, bm.e.prototype.setStencilFunction = function(mm) {
```

#### 349. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5559) · [Before (L5559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5559)

```diff
-     }, bw.c.prototype.setStencilBackFunction = function(ww) {
+     }, bm.e.prototype.setStencilBackFunction = function(mm) {
```

#### 350. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5561` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5561) · [Before (L5561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5561)

```diff
-     }, bw.c.prototype.setStencilFunctionReference = function(ww) {
+     }, bm.e.prototype.setStencilFunctionReference = function(mm) {
```

#### 351. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5563` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5563) · [Before (L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5563)

```diff
-     }, bw.c.prototype.setStencilFunctionMask = function(ww) {
+     }, bm.e.prototype.setStencilFunctionMask = function(mm) {
```

#### 352. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5565) · [Before (L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5565)

```diff
-     }, bw.c.prototype.getStencilOperationFail = function() {
+     }, bm.e.prototype.getStencilOperationFail = function() {
```

#### 353. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5567` → after: `L5567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5567) · [Before (L5567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5567)

```diff
-     }, bw.c.prototype.getStencilBackOperationFail = function() {
+     }, bm.e.prototype.getStencilBackOperationFail = function() {
```

#### 354. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5569` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5569) · [Before (L5569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5569)

```diff
-     }, bw.c.prototype.getStencilOperationDepthFail = function() {
+     }, bm.e.prototype.getStencilOperationDepthFail = function() {
```

#### 355. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5571) · [Before (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5571)

```diff
-     }, bw.c.prototype.getStencilBackOperationDepthFail = function() {
+     }, bm.e.prototype.getStencilBackOperationDepthFail = function() {
```

#### 356. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5573` → after: `L5573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5573) · [Before (L5573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5573)

```diff
-     }, bw.c.prototype.getStencilOperationPass = function() {
+     }, bm.e.prototype.getStencilOperationPass = function() {
```

#### 357. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5575` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5575) · [Before (L5575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5575)

```diff
-     }, bw.c.prototype.getStencilBackOperationPass = function() {
+     }, bm.e.prototype.getStencilBackOperationPass = function() {
```

#### 358. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5577) · [Before (L5577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5577)

```diff
-     }, bw.c.prototype.setStencilOperationFail = function(ww) {
+     }, bm.e.prototype.setStencilOperationFail = function(mm) {
```

#### 359. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5579` → after: `L5579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5579) · [Before (L5579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5579)

```diff
-     }, bw.c.prototype.setStencilBackOperationFail = function(ww) {
+     }, bm.e.prototype.setStencilBackOperationFail = function(mm) {
```

#### 360. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5581` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5581) · [Before (L5581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5581)

```diff
-     }, bw.c.prototype.setStencilOperationDepthFail = function(ww) {
+     }, bm.e.prototype.setStencilOperationDepthFail = function(mm) {
```

#### 361. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5583` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5583) · [Before (L5583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5583)

```diff
-     }, bw.c.prototype.setStencilBackOperationDepthFail = function(ww) {
+     }, bm.e.prototype.setStencilBackOperationDepthFail = function(mm) {
```

#### 362. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5585) · [Before (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5585)

```diff
-     }, bw.c.prototype.setStencilOperationPass = function(ww) {
+     }, bm.e.prototype.setStencilOperationPass = function(mm) {
```

#### 363. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5587` → after: `L5587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5587) · [Before (L5587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5587)

```diff
-     }, bw.c.prototype.setStencilBackOperationPass = function(ww) {
+     }, bm.e.prototype.setStencilBackOperationPass = function(mm) {
```

#### 364. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5589` → after: `L5589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5589) · [Before (L5589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5589)

```diff
-     }, bw.c.prototype.cacheStencilState = function() {
+     }, bm.e.prototype.cacheStencilState = function() {
```

#### 365. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5591) · [Before (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5591)

```diff
-     }, bw.c.prototype.restoreStencilState = function() {
+     }, bm.e.prototype.restoreStencilState = function() {
```

#### 366. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5595` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5595) · [Before (L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5595)

```diff
-     ew || (ew = !0, bw.c.prototype.createDepthStencilTexture = function(ww, dw, xw) {
+     Vm || (Vm = !0, bm.e.prototype.createDepthStencilTexture = function(mm, Hm, Um) {
```

#### 367. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5602` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5602) · [Before (L5602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5602)

```diff
-     var Gw = xw(44012);
+     var Wm = Um(44289);
```

#### 368. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5604` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5604) · [Before (L5604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5604)

```diff
-     Fw || (Fw = !0, (0, Gw.q)(), bw.c.prototype._loadFileAsync = async function(ww, dw, xw) {
+     Om || (Om = !0, (0, Wm.r)(), bm.e.prototype._loadFileAsync = async function(mm, Hm, Um) {
```

#### 369. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5618` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5618) · [Before (L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5618)

```diff
-       })(ww) && Cw.d.Warn(`Extension with the name '${ww}' already exists`), Zw.set(ww, dw)
+       })(mm) && Fm.c.Warn(`Extension with the name '${mm}' already exists`), fm.set(mm, Hm)
```

#### 370. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5622` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5622) · [Before (L5622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5622)

```diff
-       "image/ktx" !== dw && "image/ktx2" !== dw || (ww = ".ktx"), Zw.has(ww) || (ww.endsWith(".ies") && Xw(".ies", (async () => await xw.e(376).then((() => xw(55568))).then((ww => new ww._IESTextureLoader)))), ww.endsWith(".dds") && Xw(".dds", (async () => await xw.e(374).then((( … [truncated]
+       "image/ktx" !== Hm && "image/ktx2" !== Hm || (mm = ".ktx"), fm.has(mm) || (mm.endsWith(".ies") && Gm(".ies", (async () => await Um.e(376).then((() => Um(55786))).then((mm => new mm._IESTextureLoader)))), mm.endsWith(".dds") && Gm(".dds", (async () => await Um.e(374).then((( … [truncated]
```

#### 371. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5627` → after: `L5627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5627) · [Before (L5627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5627)

```diff
-     Lw || (Lw = !0, bw.c.GetCompatibleTextureLoader = Bw);
+     Ym || (Ym = !0, bm.e.GetCompatibleTextureLoader = wm);
```

#### 372. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5637` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5637) · [Before (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5637)

```diff
-   43780: (ww, dw, xw) => {
+   44094: (mm, Hm, Um) => {
```

#### 373. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5639` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5639) · [Before (L5639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5639)

```diff
-       d: () => Kw
+       e: () => xm
```

#### 374. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5641` → after: `L5641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5641) · [Before (L5641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5641)

```diff
-     var sw = xw(43778);
+     var dm = Um(44085);
```

#### 375. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5650` → after: `L5650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5650) · [Before (L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5650)

```diff
-     Kw.Instances = [], Kw.OnEnginesDisposedObservable = new sw.d, Kw._LastCreatedScene = null, Kw.UseFallbackTexture = !0, Kw.FallbackTexture = ""
+     xm.Instances = [], xm.OnEnginesDisposedObservable = new dm.c, xm._LastCreatedScene = null, xm.UseFallbackTexture = !0, xm.FallbackTexture = ""
```

#### 376. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5652` → after: `L5652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5652) · [Before (L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5652)

```diff
-   43856: (ww, dw, xw) => {
+   44162: (mm, Hm, Um) => {
```

#### 377. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5654` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5654) · [Before (L5654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5654)

```diff
-       d: () => sw
+       b: () => dm
```

#### 378. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5670` → after: `L5670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5670) · [Before (L5670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5670)

```diff
-   43801: (ww, dw, xw) => {
+   44116: (mm, Hm, Um) => {
```

#### 379. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5687` → after: `L5687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5687) · [Before (L5687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5687)

```diff
-   43817: (ww, dw, xw) => {
+   44129: (mm, Hm, Um) => {
```

#### 380. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5689-L5692` → after: `L5689-L5691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5689-L5691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5689-L5691) · [Before (L5689-L5692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5689-L5692)

```diff
-       c: () => bw,
-       f: () => Vw,
-       g: () => Dw,
-       k: () => mw,
+       e: () => bm,
+       h: () => sm,
+       l: () => km,
```

#### 381. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5694` → after: `L5693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5693) · [Before (L5694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5694)

```diff
-       p: () => nw,
+       q: () => Rm,
```

#### 382. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5697-L5699` → after: `L5696-L5699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5696-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5696-L5699) · [Before (L5697-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5697-L5699)

```diff
-       x: () => Cw,
-       z: () => Ww,
-       B: () => Ow
+       y: () => Lm,
+       B: () => Fm,
+       C: () => Pm,
+       E: () => Bm
```

#### 383. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5739) · [Before (L5739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5739)

```diff
-         const Kw = dw.bxw();
+         const xm = Hm.dUm();
```

#### 384. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5835) · [Before (L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5835)

```diff
-         this._cacheMatrix(ww, dw) && (this.engine.setMatrices(this._uniforms[ww], dw.bxw()) || (this._valueCache[ww] = null))
+         this._cacheMatrix(mm, Hm) && (this.engine.setMatrices(this._uniforms[mm], Hm.dUm()) || (this._valueCache[mm] = null))
```

#### 385. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5884` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5884) · [Before (L5884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5884)

```diff
-     var Kw = xw(43823);
+     var xm = Um(44131);
```

#### 386. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5982` → after: `L5982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5982) · [Before (L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5982)

```diff
-       return Mw((0, Kw.g)(ww, xw, sw), dw, ow, vw)
+       return Im((0, xm.d)(mm, Um, dm), Hm, Am, Dm)
```

#### 387. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5991` → after: `L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L5991) · [Before (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L5991)

```diff
-         throw new Error(`Something went wrong while creating a gl ${dw} shader object. gl error=${Kw}, gl isContextLost=${xw.isContextLost()}, _contextWasLost=${sw}`)
+         throw new Error(`Something went wrong while creating a gl ${Hm} shader object. gl error=${xm}, gl isContextLost=${Um.isContextLost()}, _contextWasLost=${dm}`)
```

#### 388. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6009` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6009) · [Before (L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6009)

```diff
-   43783: (ww, dw, xw) => {
+   44097: (mm, Hm, Um) => {
```

#### 389. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6013-L6018` → after: `L6013-L6018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6013-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6013-L6018) · [Before (L6013-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6013-L6018)

```diff
-     var sw = xw(43790),
-       Kw = xw(43817),
-       ow = xw(43849),
-       vw = xw(43869),
-       Ow = xw(43799),
-       Ww = xw(43812);
+     var dm = Um(44105),
+       xm = Um(44129),
+       Am = Um(44157),
+       Dm = Um(44176),
+       Bm = Um(44114),
+       Pm = Um(44124);
```

#### 390. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6059-L6066` → after: `L6059-L6066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6059-L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6059-L6066) · [Before (L6059-L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6059-L6066)

```diff
-     var bw = xw(43873),
-       mw = xw(43885),
-       Dw = xw(43889),
-       Yw = xw(43775),
-       tw = xw(43823),
-       Mw = xw(43804),
-       nw = xw(43893),
-       Vw = xw(43863);
+     var bm = Um(44182),
+       am = Um(44196),
+       km = Um(44204),
+       Rm = Um(44079),
+       lm = Um(44131),
+       Im = Um(44122),
+       Nm = Um(44206),
+       sm = Um(44168);
```

#### 391. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6068` → after: `L6068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6068) · [Before (L6068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6068)

```diff
-     class Nw extends ow.c {
+     class Mm extends Am.e {
```

#### 392. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6079` → after: `L6079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6079) · [Before (L6079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6079)

```diff
-         return sw.e.ShadersRepository
+         return dm.b.ShadersRepository
```

#### 393. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6082) · [Before (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6082)

```diff
-         sw.e.ShadersRepository = ww
+         dm.b.ShadersRepository = mm
```

#### 394. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6132` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6132) · [Before (L6132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6132)

```diff
-               (0, Kw.z)(this._gl)
+               (0, xm.C)(this._gl)
```

#### 395. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6134` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6134) · [Before (L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6134)

```diff
-               ww.preventDefault(), this._contextWasLost = !0, (0, Kw.z)(this._gl), Ow.d.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+               mm.preventDefault(), this._contextWasLost = !0, (0, xm.C)(this._gl), Bm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
```

#### 396. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6158-L6161` → after: `L6158-L6161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6158-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6158-L6161) · [Before (L6158-L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6158-L6161)

```diff
-         this._shaderProcessor = this.webGLVersion > 1 ? new Hw : new Sw;
-         const vw = `Babylon.js v${Nw.Version}`;
-         Ow.d.Log(vw + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", vw);
-         const Ww = (0, Kw.B)(this._gl);
+         this._shaderProcessor = this.webGLVersion > 1 ? new hm : new Lm;
+         const Dm = `Babylon.js v${Mm.Version}`;
+         Bm.c.Log(Dm + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Dm);
+         const Pm = (0, xm.E)(this._gl);
```

#### 397. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6244` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6244) · [Before (L6244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6244)

```diff
-         if (this._caps.blendParametersPerTarget = !!dw, this._alphaState = new Vw.b(this._caps.blendParametersPerTarget), dw && (this._gl.blendEquationSeparateIndexed = dw.blendEquationSeparateiOES.bind(dw), this._gl.blendEquationIndexed = dw.blendEquationiOES.bind(dw), this._gl. … [truncated]
+         if (this._caps.blendParametersPerTarget = !!Hm, this._alphaState = new sm.c(this._caps.blendParametersPerTarget), Hm && (this._gl.blendEquationSeparateIndexed = Hm.blendEquationSeparateiOES.bind(Hm), this._gl.blendEquationIndexed = Hm.blendEquationiOES.bind(Hm), this._gl. … [truncated]
```

#### 398. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6378) · [Before (L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6378)

```diff
-             if (void 0 !== xw && (0, nw.g)(xw)) {
+             if (void 0 !== Um && (0, Nm.k)(Um)) {
```

#### 399. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6380` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6380) · [Before (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6380)

```diff
-               void 0 !== xw && (0, nw.k)(xw) ? (Nw._TempClearColorUint32[0] = 255 * ww.r, Nw._TempClearColorUint32[1] = 255 * ww.g, Nw._TempClearColorUint32[2] = 255 * ww.b, Nw._TempClearColorUint32[3] = 255 * ww.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Nw._TempClearColorUin … [truncated]
+               void 0 !== Um && (0, Nm.o)(Um) ? (Mm._TempClearColorUint32[0] = 255 * mm.r, Mm._TempClearColorUint32[1] = 255 * mm.g, Mm._TempClearColorUint32[2] = 255 * mm.b, Mm._TempClearColorUint32[3] = 255 * mm.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Mm._TempClearColorUin … [truncated]
```

#### 400. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6388-L6389` → after: `L6388-L6389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6388-L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6388-L6389) · [Before (L6388-L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6388-L6389)

```diff
-         if ((0, nw.g)(xw)) {
-           const xw = (0, nw.k)(sw),
+         if ((0, Nm.k)(Um)) {
+           const Um = (0, Nm.o)(dm),
```

#### 401. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6412` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6412) · [Before (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6412)

```diff
-         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = ww, this._integerMRTAttachmentsMask = !ww.isMulti && ww.texture && (0, nw.g)(ww.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Ww._frameb … [truncated]
+         this._currentRenderTarget && this._resolveAndGenerateMipMapsFramebuffer(this._currentRenderTarget), this._currentRenderTarget = mm, this._integerMRTAttachmentsMask = !mm.isMulti && mm.texture && (0, Nm.k)(mm.texture.format) ? 1 : 0, this._bindUnboundFramebuffer(Pm._frameb … [truncated]
```

#### 402. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6417` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6417) · [Before (L6417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6417)

```diff
-           ww.is3D && (ww.texture.width === Cw.width && ww.texture.height === Cw.height && ww.texture.depth === Cw.depth || Ow.d.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
+           mm.is3D && (mm.texture.width === Fm.width && mm.texture.height === Fm.height && mm.texture.depth === Fm.depth || Bm.c.Warn("Depth/Stencil attachment for 3D target must have same dimensions as color attachment"));
```

#### 403. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6481` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6481) · [Before (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6481)

```diff
-         const sw = new bw.e(xw);
+         const dm = new bm.b(Um);
```

#### 404. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6492` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6492) · [Before (L6492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6492)

```diff
-           Kw = new bw.e(sw);
+           xm = new bm.b(dm);
```

#### 405. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6679` → after: `L6679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6679) · [Before (L6679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6679)

```diff
-         dw && dw.program && (dw.program.__SPECTOR_rebuildProgram = null, (0, Mw.i)(dw), this._gl && (this._currentProgram === dw.program && this._setProgram(null), this._gl.deleteProgram(dw.program)))
+         Hm && Hm.program && (Hm.program.__SPECTOR_rebuildProgram = null, (0, Im.m)(Hm), this._gl && (this._currentProgram === Hm.program && this._setProgram(null), this._gl.deleteProgram(Hm.program)))
```

#### 406. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6682` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6682) · [Before (L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6682)

```diff
-         return (0, tw.k)(ww, this.isNDCHalfZRange, this.useReverseDepthBuffer, this.useExactSrgbConversions)
+         return (0, lm.f)(mm, this.isNDCHalfZRange, this.useReverseDepthBuffer, this.useExactSrgbConversions)
```

#### 407. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6687-L6688` → after: `L6687-L6688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6687-L6688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6687-L6688) · [Before (L6687-L6688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6687-L6688)

```diff
-         const mw = "string" === typeof ww ? ww : ww.vertexToken || ww.vertexSource || ww.vertexElement || ww.vertex,
-           Dw = "string" === typeof ww ? ww : ww.fragmentToken || ww.fragmentSource || ww.fragmentElement || ww.fragment,
+         const am = "string" === typeof mm ? mm : mm.vertexToken || mm.vertexSource || mm.vertexElement || mm.vertex,
+           km = "string" === typeof mm ? mm : mm.fragmentToken || mm.fragmentSource || mm.fragmentElement || mm.fragment,
```

#### 408. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6698-L6699` → after: `L6698-L6699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6698-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6698-L6699) · [Before (L6698-L6699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6698-L6699)

```diff
-         this._gl && (0, Kw.B)(this._gl);
-         const Vw = new sw.e(ww, dw, tw ? this : xw, ow, this, vw, Ow, Ww, Sw, Cw, nw, dw.shaderLanguage ?? Hw, dw.extraInitializationsAsync ?? bw);
+         this._gl && (0, xm.E)(this._gl);
+         const sm = new dm.b(mm, Hm, lm ? this : Um, Am, this, Dm, Bm, Pm, Lm, Fm, Nm, Hm.shaderLanguage ?? hm, Hm.extraInitializationsAsync ?? bm);
```

#### 409. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6707-L6708` → after: `L6707-L6708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6707-L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6707-L6708) · [Before (L6707-L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6707-L6708)

```diff
-         const vw = (0, Kw.B)(this._gl);
-         return vw._contextWasLost = this._contextWasLost, vw.validateShaderPrograms = this.validateShaderPrograms, (0, Kw.u)(ww, dw, xw, sw || this._gl, ow)
+         const Dm = (0, xm.E)(this._gl);
+         return Dm._contextWasLost = this._contextWasLost, Dm.validateShaderPrograms = this.validateShaderPrograms, (0, xm.y)(mm, Hm, Um, dm || this._gl, Am)
```

#### 410. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6712-L6713` → after: `L6712-L6713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6712-L6713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6712-L6713) · [Before (L6712-L6713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6712-L6713)

```diff
-         const Ow = (0, Kw.B)(this._gl);
-         return Ow._contextWasLost = this._contextWasLost, Ow.validateShaderPrograms = this.validateShaderPrograms, (0, Kw.x)(ww, dw, xw, sw, ow || this._gl, vw)
+         const Bm = (0, xm.E)(this._gl);
+         return Bm._contextWasLost = this._contextWasLost, Bm.validateShaderPrograms = this.validateShaderPrograms, (0, xm.B)(mm, Hm, Um, dm, Am || this._gl, Dm)
```

#### 411. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6720` → after: `L6720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6720) · [Before (L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6720)

```diff
-           (0, Kw.B)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+           (0, xm.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
```

#### 412. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6722` → after: `L6722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6722) · [Before (L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6722)

```diff
-         const dw = (0, Kw.t)(this._gl, ww);
+         const Hm = (0, xm.u)(this._gl, mm);
```

#### 413. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6728` → after: `L6728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6728) · [Before (L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6728)

```diff
-         return (0, Kw.g)(ww, this._gl, this.validateShaderPrograms)
+         return (0, xm.l)(mm, this._gl, this.validateShaderPrograms)
```

#### 414. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6731-L6732` → after: `L6731-L6732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6731-L6732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6731-L6732) · [Before (L6731-L6732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6731-L6732)

```diff
-         const bw = (0, Kw.B)(this._gl);
-         return bw._contextWasLost = this._contextWasLost, bw.validateShaderPrograms = this.validateShaderPrograms, bw._createShaderProgramInjection = this._createShaderProgram.bind(this), bw.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), bw.createShader … [truncated]
+         const bm = (0, xm.E)(this._gl);
+         return bm._contextWasLost = this._contextWasLost, bm.validateShaderPrograms = this.validateShaderPrograms, bm._createShaderProgramInjection = this._createShaderProgram.bind(this), bm.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), bm.createShader … [truncated]
```

#### 415. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6736` → after: `L6736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6736) · [Before (L6736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6736)

```diff
-         return (0, Kw.c)(ww, dw, xw, sw, ow)
+         return (0, xm.e)(mm, Hm, Um, dm, Am)
```

#### 416. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6739` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6739) · [Before (L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6739)

```diff
-         return !this._isDisposed && (0, Kw.k)(ww, this._gl, this.validateShaderPrograms)
+         return !this._isDisposed && (0, xm.m)(mm, this._gl, this.validateShaderPrograms)
```

#### 417. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6742` → after: `L6742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6742) · [Before (L6742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6742)

```diff
-         (0, Kw.f)(ww, dw)
+         (0, xm.h)(mm, Hm)
```

#### 418. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6911` → after: `L6911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6911) · [Before (L6911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6911)

```diff
-         return new Dw.b(this._createTexture(), this._gl)
+         return new km.e(this._createTexture(), this._gl)
```

#### 419. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6924-L6926` → after: `L6924-L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6924-L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6924-L6926) · [Before (L6924-L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6924-L6926)

```diff
-         void 0 !== dw && "object" === typeof dw ? (xw = !!dw.generateMipMaps, ow = !!dw.createMipMaps, vw = void 0 === dw.type ? 0 : dw.type, Ww = void 0 === dw.samplingMode ? 3 : dw.samplingMode, Sw = void 0 === dw.format ? 5 : dw.format, Cw = void 0 !== dw.useSRGBBuffer && dw.u … [truncated]
-         const tw = (0, nw.f)(Sw),
-           Mw = (0, nw.b)(Sw),
+         void 0 !== Hm && "object" === typeof Hm ? (Um = !!Hm.generateMipMaps, Am = !!Hm.createMipMaps, Dm = void 0 === Hm.type ? 0 : Hm.type, Pm = void 0 === Hm.samplingMode ? 3 : Hm.samplingMode, Lm = void 0 === Hm.format ? 5 : Hm.format, Fm = void 0 !== Hm.useSRGBBuffer && Hm.u … [truncated]
+         const lm = (0, Nm.g)(Lm),
+           Im = (0, Nm.e)(Lm),
```

#### 420. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6946` → after: `L6946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L6946) · [Before (L6946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L6946)

```diff
-           if (ww = (0, nw.f)(Iw.format) ? this._setupFramebufferDepthAttachments((0, nw.b)(Iw.format), 19 !== Iw.format, Iw.width, Iw.height, Hw, Iw.format, !0) : this._createRenderBuffer(Iw.width, Iw.height, Hw, -1, this._getRGBABufferInternalSizedFormat(Iw.type, Iw.format, Iw._ … [truncated]
+           if (mm = (0, Nm.g)(pm.format) ? this._setupFramebufferDepthAttachments((0, Nm.e)(pm.format), 19 !== pm.format, pm.width, pm.height, hm, pm.format, !0) : this._createRenderBuffer(pm.width, pm.height, hm, -1, this._getRGBABufferInternalSizedFormat(pm.type, pm.format, pm._ … [truncated]
```

#### 421. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7140-L7141` → after: `L7140-L7141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7140-L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7140-L7141) · [Before (L7140-L7141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7140-L7141)

```diff
-           Hw = Math.min(Cw, this.needPOTTextures ? (0, mw.e)(sw.width, Cw) : sw.width),
-           bw = Math.min(Cw, this.needPOTTextures ? (0, mw.e)(sw.height, Cw) : sw.height),
+           hm = Math.min(Fm, this.needPOTTextures ? (0, am.d)(dm.width, Fm) : dm.width),
+           bm = Math.min(Fm, this.needPOTTextures ? (0, am.d)(dm.height, Fm) : dm.height),
```

#### 422. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7185` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7185) · [Before (L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7185)

```diff
-         this._currentProgram !== ww && ((0, Kw.p)(ww, this._gl), this._currentProgram = ww)
+         this._currentProgram !== mm && ((0, xm.t)(mm, this._gl), this._currentProgram = mm)
```

#### 423. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7207` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7207) · [Before (L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7207)

```diff
-           if (this._activateCurrentTexture(), dw && dw.isMultiview) throw Ow.d.Error(["_bindTextureDirectly called with a multiview texture!", ww, dw]), "_bindTextureDirectly called with a multiview texture!";
+           if (this._activateCurrentTexture(), Hm && Hm.isMultiview) throw Bm.c.Error(["_bindTextureDirectly called with a multiview texture!", mm, Hm]), "_bindTextureDirectly called with a multiview texture!";
```

#### 424. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7294` → after: `L7294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7294) · [Before (L7294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7294)

```diff
-         (0, Ww.i)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
+         (0, Pm.k)() && this._renderingCanvas && (this._renderingCanvas.removeEventListener("webglcontextlost", this._onContextLost), this._onContextRestored && this._renderingCanvas.removeEventListener("webglcontextrestored", this._onContextRestored)), super.dispose(), this._dumm … [truncated]
```

#### 425. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7605` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7605) · [Before (L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7605)

```diff
-           if (vw.length < Cw) return Ow.d.Error(`Data buffer is too small to store the read pixels (${vw.length} should be more than ${Cw})`), Promise.resolve(vw)
+           if (Dm.length < Fm) return Bm.c.Error(`Data buffer is too small to store the read pixels (${Dm.length} should be more than ${Fm})`), Promise.resolve(Dm)
```

#### 426. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7618` → after: `L7618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7618) · [Before (L7618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7618)

```diff
-           const ww = ow.c._CreateCanvas(1, 1),
+           const mm = Am.e._CreateCanvas(1, 1),
```

#### 427. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7628` → after: `L7628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7628) · [Before (L7628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7628)

```diff
-           const ww = ow.c._CreateCanvas(1, 1),
+           const mm = Am.e._CreateCanvas(1, 1),
```

#### 428. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7701` → after: `L7701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7701) · [Before (L7701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7701)

```diff
-     }], Nw._ConcatenateShader = tw.g, Nw._IsSupported = null, Nw._HasMajorPerformanceCaveat = null
+     }], Mm._ConcatenateShader = lm.d, Mm._IsSupported = null, Mm._HasMajorPerformanceCaveat = null
```

#### 429. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7703` → after: `L7703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7703) · [Before (L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7703)

```diff
-   44126: (ww, dw, xw) => {
+   44432: (mm, Hm, Um) => {
```

#### 430. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7706` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7706) · [Before (L7706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7706)

```diff
-         c: () => Kw
+         e: () => xm
```

#### 431. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7714) · [Before (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7714)

```diff
-   44121: (ww, dw, xw) => {
+   44423: (mm, Hm, Um) => {
```

#### 432. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7717-L7718` → after: `L7717-L7718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7717-L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7717-L7718) · [Before (L7717-L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7717-L7718)

```diff
-       f: () => ow,
-       i: () => Kw
+       c: () => Am,
+       e: () => xm
```

#### 433. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7739` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7739) · [Before (L7739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7739)

```diff
-   44118: (ww, dw, xw) => {
+   44420: (mm, Hm, Um) => {
```

#### 434. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7741-L7743` → after: `L7741-L7743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7741-L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7741-L7743) · [Before (L7741-L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7741-L7743)

```diff
-       d: () => Kw,
-       f: () => vw,
-       g: () => Ow
+       c: () => xm,
+       e: () => Dm,
+       h: () => Bm
```

#### 435. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7745) · [Before (L7745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7745)

```diff
-     var sw = xw(43924);
+     var dm = Um(44226);
```

#### 436. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7755` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7755) · [Before (L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7755)

```diff
-         super(ww, dw), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new sw.m(xw, Kw)
+         super(mm, Hm), this.ray = null, this.originalPickingInfo = null, this.skipOnPointerObservable = !1, this.localPosition = new dm.j(Um, xm)
```

#### 437. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7771` → after: `L7771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7771) · [Before (L7771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7771)

```diff
-   44181: (ww, dw, xw) => {
+   44478: (mm, Hm, Um) => {
```

#### 438. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7773` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7773) · [Before (L7773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7773)

```diff
-       c: () => mw
+       b: () => am
```

#### 439. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7775-L7783` → after: `L7775-L7783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7775-L7783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7775-L7783) · [Before (L7775-L7783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7775-L7783)

```diff
-     var sw = xw(43968),
-       Kw = xw(43976),
-       ow = xw(43924),
-       vw = xw(44008),
-       Ow = xw(44159),
-       Ww = xw(44080),
-       Sw = xw(43959),
-       Cw = xw(44147),
-       Hw = xw(43997);
+     var dm = Um(44259),
+       xm = Um(44264),
+       Am = Um(44226),
+       Dm = Um(44287),
+       Bm = Um(44464),
+       Pm = Um(44362),
+       Lm = Um(44252),
+       Fm = Um(44449),
+       hm = Um(44282);
```

#### 440. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7786` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7786) · [Before (L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7786)

```diff
-         let xw, bw, mw, Dw, Yw, tw, Mw, nw, Vw, Iw, Nw, Pw, yw, Ew = Ow.c,
+         let Um, bm, am, km, Rm, lm, Im, Nm, sm, pm, Mm, Km, Qm, qm = Bm.e,
```

#### 441. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7828` → after: `L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7828) · [Before (L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7828)

```diff
-             return (0, sw.d)(this, dw, "f")
+             return (0, dm.c)(this, Hm, "f")
```

#### 442. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7831` → after: `L7831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7831) · [Before (L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7831)

```diff
-             (0, sw.f)(this, dw, ww, "f")
+             (0, dm.d)(this, Hm, mm, "f")
```

#### 443. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7876` → after: `L7876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7876) · [Before (L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7876)

```diff
-             super(xw, Kw, !1), this.diffuse = ((0, sw.j)(this, fw), (0, sw.j)(this, Jw, new vw.e(1, 1, 1))), this.specular = ((0, sw.j)(this, pw), (0, sw.j)(this, Tw, new vw.e(1, 1, 1))), this.falloffType = ((0, sw.j)(this, Uw), (0, sw.j)(this, iw, ww.FALLOFF_DEFAULT)), this.inte … [truncated]
+             super(Um, xm, !1), this.diffuse = ((0, dm.i)(this, cm), (0, dm.i)(this, Xm, new Dm.c(1, 1, 1))), this.specular = ((0, dm.i)(this, tm), (0, dm.i)(this, jm, new Dm.c(1, 1, 1))), this.falloffType = ((0, dm.i)(this, Zm), (0, dm.i)(this, Cm, mm.FALLOFF_DEFAULT)), this.inte … [truncated]
```

#### 444. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7888` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7888) · [Before (L7888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7888)

```diff
-               this.transferToEffect(xw, ow), this.diffuse.scaleToRef(ww, vw.l.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", vw.l.Color3[0], this.range, ow), sw && (this.specular.scaleToRef(ww, vw.l.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", vw. … [truncated]
+               this.transferToEffect(Um, Am), this.diffuse.scaleToRef(mm, Dm.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Dm.h.Color3[0], this.range, Am), dm && (this.specular.scaleToRef(mm, Dm.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Dm. … [truncated]
```

#### 445. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7906` → after: `L7906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7906) · [Before (L7906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7906)

```diff
-             super._syncParentEnabledState(), this.cxw() || this._resyncMeshes()
+             super._syncParentEnabledState(), this.BUm() || this._resyncMeshes()
```

#### 446. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7909` → after: `L7909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7909) · [Before (L7909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7909)

```diff
-             super.yE(ww), this._resyncMeshes()
+             super.Mq(mm), this._resyncMeshes()
```

#### 447. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7919` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7919) · [Before (L7919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7919)

```diff
-             return ow.q.Zero()
+             return Am.m.Zero()
```

#### 448. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7933` → after: `L7933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7933) · [Before (L7933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7933)

```diff
-             if (this.Dxw().stopAnimation(this), this._parentContainer) {
+             if (this.xUm().stopAnimation(this), this._parentContainer) {
```

#### 449. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7937-L7938` → after: `L7937-L7938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7937-L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7937-L7938) · [Before (L7937-L7938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7937-L7938)

```diff
-             for (const xw of this.Dxw().meshes) xw._removeLightSource(this, !0);
-             this._uniformBuffer.dispose(), this.Dxw().removeLight(this), super.dispose(ww, dw)
+             for (const Um of this.xUm().meshes) Um._removeLightSource(this, !0);
+             this._uniformBuffer.dispose(), this.xUm().removeLight(this), super.dispose(mm, Hm)
```

#### 450. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7948` → after: `L7948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/338.js#L7948) · [Before (L7948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/338.js#L7948)

```diff
-             const sw = ww.GetConstructorFromName(this.getTypeID(), dw, this.Dxw());
+             const dm = mm.GetConstructorFromName(this.getTypeID(), Hm, this.xUm());
```
