# Changed — Bundle Modifications Report (Part 040 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `40 / 210` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (574 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 181. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3140-L3144` → after: `L2257-L2266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2257-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2257-L2266) · [Before (L3140-L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3140-L3144)

```diff
-               if (this.error) throw this.error;
-               return this._root = DD, DD
-             }
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
+             }), this._observer = this.camera.CpU()._inputManager._addCameraPointerObserver(this._pointerInput, qU.e.POINTERDOWN | qU.e.POINTERUP | qU.e.POINTERMOVE), this._onLostFocus) {
+             const UU = this.camera.KV().getInputElement();
+             UU && UU.addEventListener("blur", this._onLostFocus)
+           }
+         }
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.CpU()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const UU = this.camera.KV().getInputElement();
+               UU && UU.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
```

#### 182. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3147-L3164` → after: `L2270-L2288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2270-L2288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2270-L2288) · [Before (L3147-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3147-L3164)

```diff
-           return Ca = mD, mD.default = mD, Ca
-         }(),
-         ED = ha(),
-         aD = Ja(),
-         cD = xa();
-       class mD {
-         constructor() {
-           let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(DD)
-         }
-         normalize(DD) {
-           let ED = [];
-           for (let aD of DD)
-             if (!0 === aD.postcss ? aD = aD() : aD.postcss && (aD = aD.postcss), "object" === typeof aD && Array.isArray(aD.plugins)) ED = ED.concat(aD.plugins);
-             else if ("object" === typeof aD && aD.postcssPlugin) ED.push(aD);
-           else if ("function" === typeof aD) ED.push(aD);
- ... (2 more removed lines; see GitHub link above)
+         }
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const UU = this.camera,
+             pU = UU.movement.input,
+             aU = pU.getEntry("touch", "rotate"),
+             EU = pU.getEntry("touch", "translate"),
+             cU = UU._calculateHandednessMultiplier(),
+             dU = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (aU) {
+             const pU = aU.sensitivity ?? 1 / this.touchAngularSensibility;
+             UU.cameraRotation.y = this._offsetX * cU * pU, dU && (UU.cameraRotation.x = -this._offsetY * cU * pU)
+           }
+           if (!dU && EU) {
+             const pU = UU._computeLocalCameraSpeed(),
+ ... (3 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3176-L3247` → after: `L2339-L2340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2339-L2340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2339-L2340) · [Before (L3176-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3176-L3247)

```diff
-       return ja = mD, mD.default = mD, cD.registerProcessor(mD), aD.registerProcessor(mD), ja
-     }
-     const Ua = yE(function() {
-       if (wa) return Wa;
-       wa = 1;
-       let DD = WE(),
-         ED = ta(),
-         aD = ha(),
-         cD = Ba(),
-         mD = Ya(),
-         kD = Na(),
-         TD = function() {
-           if (ba) return ea;
-           ba = 1;
-           let DD = ta(),
-             ED = Ha(),
- ... (56 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new fU), this
```

#### 184. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3249-L3328` → after: `L2342-L2344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2342-L2344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2342-L2344) · [Before (L3249-L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3249-L3328)

```diff
-       return eD.plugin = function(DD, ED) {
-         let aD, cD = !1;
- 
-         function kD() {
-           console && console.warn && !cD && (cD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new lU(UU), this.add(this._mouseInput)), this
```

#### 185. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3330-L3335` → after: `L2346-L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2346-L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2346-L2347) · [Before (L3330-L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3330-L3335)

```diff
-       return null == ED || ED.stylesWithHoverClass.set(DD, cD), cD
-     }
- 
-     function Za() {
-       return {
-         stylesWithHoverClass: new Map
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 186. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3337-L3381` → after: `L2349-L2536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2349-L2536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2349-L2536) · [Before (L3337-L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3337-L3381)

```diff
-     }
-     const Oa = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       da = new WeakSet;
- 
-     function Dc(DD) {
-       if (DD.UNSAFE_allowUnprotectedRebuild) return;
-       const ED = DD.doc.defaultView;
-       if (ED && (!da.has(DD.doc) || ! function(DD) {
-           if (!DD || "IFRAME" !== DD.tagName) return !1;
-           if (!("sandbox" in DD)) return !1;
-           const ED = Array.from(DD.sandbox);
-           return 1 === ED.length && "allow-same-origin" === ED[0]
-         }(ED.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function Ec(DD, ED, aD, cD) {
- ... (29 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new IU, this.add(this._mouseWheelInput)), this
+       }
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       }
+       addTouch() {
+         return this.add(new ZU), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(xU = YU.prototype).addDeviceOrientation ?? (xU.addDeviceOrientation = (0, uU.f)("FreeCameraInputsManager", "addDeviceOrientation")), (zU = YU.prototype).addVirtualJoystick ?? (zU.addVirtualJoystick = (0, uU.f)("FreeCameraInputsManager", "addVirtualJoystick")), (BU = YU.prot … [truncated]
+     var NU = aU(44367),
+       LU = aU(44486);
+     let GU = (() => {
+ ... (172 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3384-L3385` → after: `L2619-L2625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2619-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2619-L2625) · [Before (L3384-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3384-L3385)

```diff
-             mD || (DD += ED.length), ED = TD.substring(vD, DD), vD = DD
-           } else aD && (ED = TD.substring(vD)); - 1 !== sD && (ED = ED.substring(sD)), cD && (-1 !== sD || ED.endsWith("0p") && cD.startsWith("x")) && (sD = cD.indexOf("}"), -1 !== sD && (sD += 1, ED += cD.substring(0, sD))), DD.textContent = ED
+           }
+           let aU = UU.getWorldMatrix();
+           UU.nonUniformScaling && (EU.m.Matrix[0].qUU(aU), aU = EU.m.Matrix[0], aU.setTranslationFromFloats(0, 0, 0), aU.invert(), aU.transposeToRef(EU.m.Matrix[1]), aU = EU.m.Matrix[1]), EU.t.TransformNormalToRef(pU, aU, pU)
+         };
+         if (UU && hU(this.pickedMesh, aU), this.ray) {
+           const pU = EU.m.dF[0].qUU(aU);
+           UU || hU(this.pickedMesh, pU), EU.t.Dot(pU, this.ray.direction) > 0 && aU.negateInPlace()
```

#### 188. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3387` → after: `L2627-L2640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2627-L2640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2627-L2640) · [Before (L3387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3387)

```diff
-       }(DD, aD, kD, TD) : (kD && (aD = ga(aD, TD)), ED.appendChild(mD.createTextNode(aD)))
+         return aU.normalize(), aU
+       }
+       getTextureCoordinates() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.k.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(UU)) return null;
+         const pU = this.pickedMesh.BpU();
+         if (!pU) return null;
+         const aU = this.pickedMesh.getVerticesData(UU);
+         if (!aU) return null;
+         let XU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId]),
+           dU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId + 1]),
+           HU = EU.q.FromArray(aU, 2 * pU[3 * this.faceId + 2]);
+         return XU = XU.scale(this.bu), dU = dU.scale(this.bv), HU = HU.scale(1 - this.bu - this.bv), new EU.q(XU.x + dU.x + HU.x, XU.y + dU.y + HU.y)
+       }
```

#### 189. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3389-L3440` → after: `L2642-L2696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2642-L2696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2642-L2696) · [Before (L3389-L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3389-L3440)

```diff
- 
-     function ac(DD, ED) {
-       var aD;
-       const {
-         doc: cD,
-         hackCss: mD,
-         cache: kD
-       } = ED;
-       switch (DD.type) {
-         case nD.Document:
-           return cD.implementation.createDocument(null, "", null);
-         case nD.DocumentType:
-           return cD.implementation.createDocumentType(DD.name || "html", DD.publicId, DD.systemId);
-         case nD.Element: {
-           const mD = function(DD) {
-             let ED = pa[DD.tagName] ? pa[DD.tagName] : DD.tagName;
- ... (36 more removed lines; see GitHub link above)
+   },
+   44797: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => EU
+     });
+     let EU = !1
+   },
+   44714: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => AU
+     });
+     var EU = aU(44468),
+       cU = aU(44459),
+       XU = aU(44461);
+     class dU {
+       constructor(UU, pU, aU) {
+ ... (39 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3442-L3478` → after: `L2698-L2762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2698-L2762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2698-L2762) · [Before (L3442-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3442-L3478)

```diff
-             if ("canvas" === mD && "rr_dataURL" === ED) {
-               const DD = cD.createElement("img");
-               DD.onload = () => {
-                 const ED = kD.getContext("2d");
-                 ED && ED.drawImage(DD, 0, 0, DD.width, DD.height)
-               }, DD.src = aD.toString(), kD.RRNodeType && (kD.rr_dataURL = aD.toString())
-             } else if ("img" === mD && "rr_dataURL" === ED) {
-               const ED = kD;
-               ED.currentSrc.startsWith("data:") || (ED.setAttribute("rrweb-original-src", DD.attributes.src), ED.src = aD.toString())
-             }
-             if ("rr_width" === ED) kD.style.setProperty("width", aD.toString());
-             else if ("rr_height" === ED) kD.style.setProperty("height", aD.toString());
-             else if ("rr_mediaCurrentTime" === ED && "number" === typeof aD) kD.currentTime = aD;
-             else if ("rr_mediaState" === ED) switch (aD) {
-               case "played":
-                 kD.play().catch((DD => console.warn("media playback error", DD)));
- ... (21 more removed lines; see GitHub link above)
+             cU.t.TransformCoordinatesToRef(dU[EU], UU, HU), pU.minimizeInPlace(HU), aU.maximizeInPlace(HU)
+           }
+           aU.subtractToRef(pU, this.extendSizeWorld).scaleInPlace(.5), aU.addToRef(pU, this.centerWorld).scaleInPlace(.5)
+         }
+         cU.t.FromArrayToRef(UU.m, 0, EU[0]), cU.t.FromArrayToRef(UU.m, 4, EU[1]), cU.t.FromArrayToRef(UU.m, 8, EU[2]), this._worldMatrix = UU
+       }
+       isInFrustum(UU) {
+         return dU.IsInFrustum(this.vectorsWorld, UU)
+       }
+       isCompletelyInFrustum(UU) {
+         return dU.IsCompletelyInFrustum(this.vectorsWorld, UU)
+       }
+       intersectsPoint(UU) {
+         const pU = this.minimumWorld,
+           aU = this.maximumWorld,
+           EU = pU.x,
+ ... (49 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3480-L3523` → after: `L2764-L2772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2764-L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2764-L2772) · [Before (L3480-L3523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3480-L3523)

```diff
-     }
- 
-     function cc(DD, ED) {
-       const {
-         doc: aD,
-         mirror: cD,
-         skipChild: mD = !1,
-         hackCss: kD = !0,
-         afterAppend: TD,
-         cache: vD
-       } = ED;
-       if (cD.has(DD.id)) {
-         const ED = cD.getNode(DD.id),
-           aD = cD.getMeta(ED);
-         if (ID = DD, (sD = aD) && ID && sD.type === ID.type && (sD.type === nD.Document ? sD.compatMode === ID.compatMode : sD.type === nD.DocumentType ? sD.name === ID.name && sD.publicId === ID.publicId && sD.systemId === ID.systemId : sD.type === nD.Comment || sD.type === nD.T … [truncated]
-       }
- ... (28 more removed lines; see GitHub link above)
+       static IsInFrustum(UU, pU) {
+         for (let aU = 0; aU < 6; ++aU) {
+           let EU = !0;
+           const cU = pU[aU];
+           for (let pU = 0; pU < 8; ++pU)
+             if (cU.dotCoordinate(UU[pU]) >= 0) {
+               EU = !1;
+               break
+             } if (EU) return !1
```

#### 192. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3525` → after: `L2774-L2775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2774-L2775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2774-L2775) · [Before (L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3525)

```diff
-       return uD
+         return !0
+       }
```

#### 193. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3527-L3560` → after: `L2777-L2835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2777-L2835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2777-L2835) · [Before (L3527-L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3527-L3560)

```diff
- 
-     function mc(DD, ED) {
-       Dc(ED);
-       const {
-         doc: aD,
-         onVisit: cD,
-         hackCss: mD = !0,
-         afterAppend: kD,
-         cache: TD,
-         mirror: vD = new ND
-       } = ED, sD = cc(DD, {
-         doc: aD,
-         mirror: vD,
-         skipChild: !1,
-         hackCss: mD,
-         afterAppend: kD,
- ... (18 more removed lines; see GitHub link above)
+     dU._TmpVector3 = (0, EU.c)(3, cU.t.Zero);
+     class HU {
+       constructor(UU, pU, aU) {
+         this.center = cU.t.Zero(), this.centerWorld = cU.t.Zero(), this.minimum = cU.t.Zero(), this.maximum = cU.t.Zero(), this.reConstruct(UU, pU, aU)
+       }
+       reConstruct(UU, pU, aU) {
+         this.minimum.qUU(UU), this.maximum.qUU(pU);
+         const EU = cU.t.Distance(UU, pU);
+         pU.addToRef(UU, this.center).scaleInPlace(.5), this.radius = .5 * EU, this._update(aU || cU.e.IdentityReadOnly)
+       }
+       scale(UU) {
+         const pU = HU._TmpVector3,
+           aU = this.maximum.subtractToRef(this.minimum, pU[0]),
+           EU = aU.length();
+         aU.normalizeFromLength(EU);
+         const cU = EU * UU,
+ ... (43 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3562-L3579` → after: `L2837-L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2837-L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2837-L2854) · [Before (L3562-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3562-L3579)

```diff
-     var kc = Object.defineProperty,
-       Tc = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? kc(DD, ED, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: aD
-       }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD),
-       vc = Object.defineProperty,
-       nc = (DD, ED, aD) => ((DD, ED, aD) => ED in DD ? vc(DD, ED, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: aD
-       }) : DD[ED] = aD)(DD, "symbol" !== typeof ED ? ED + "" : ED, aD);
-     Date.now().toString();
-     let sc = class {
- ... (2 more removed lines; see GitHub link above)
+     HU._TmpVector3 = (0, EU.c)(3, cU.t.Zero);
+     const sU = {
+         min: 0,
+         max: 0
+       },
+       hU = {
+         min: 0,
+         max: 0
+       },
+       DU = (UU, pU, aU) => {
+         const EU = cU.t.Dot(pU.centerWorld, UU),
+           XU = Math.abs(cU.t.Dot(pU.directions[0], UU)) * pU.extendSize.x + Math.abs(cU.t.Dot(pU.directions[1], UU)) * pU.extendSize.y + Math.abs(cU.t.Dot(pU.directions[2], UU)) * pU.extendSize.z;
+         aU.min = EU - XU, aU.max = EU + XU
+       },
+       vU = (UU, pU, aU) => (DU(UU, pU, sU), DU(UU, aU, hU), !(sU.min > hU.max || hU.min > sU.max));
+     class AU {
+ ... (2 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3581-L3584` → after: `L2856-L2857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2856-L2857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2856-L2857) · [Before (L3581-L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3581-L3584)

```diff
-       getId(DD) {
-         var ED;
-         if (!DD) return -1;
-         return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
+       reConstruct(UU, pU, aU) {
+         this.boundingBox.reConstruct(UU, pU, aU), this.boundingSphere.reConstruct(UU, pU, aU)
```

#### 196. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3586-L3587` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2859-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2859-L2860) · [Before (L3586-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3586-L3587)

```diff
-       getNode(DD) {
-         return this.idNodeMap.get(DD) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 197. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3589-L3590` → after: `L2862-L2863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2862-L2863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2862-L2863) · [Before (L3589-L3590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 198. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3592-L3593` → after: `L2865-L2866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2865-L2866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2865-L2866) · [Before (L3592-L3593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3592-L3593)

```diff
-       getMeta(DD) {
-         return this.nodeMetaMap.get(DD) || null
+       get isLocked() {
+         return this._isLocked
```

#### 199. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3595-L3597` → after: `L2868-L2869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2868-L2869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2868-L2869) · [Before (L3595-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3595-L3597)

```diff
-       removeNodeFromMap(DD) {
-         const ED = this.getId(DD);
-         this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
+       set isLocked(UU) {
+         this._isLocked = UU
```

#### 200. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3599-L3600` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2871-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2871-L2872) · [Before (L3599-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3599-L3600)

```diff
-       has(DD) {
-         return this.idNodeMap.has(DD)
+       update(UU) {
+         this._isLocked || (this.boundingBox._update(UU), this.boundingSphere._update(UU))
```

#### 201. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3602-L3603` → after: `L2874-L2877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2874-L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2874-L2877) · [Before (L3602-L3603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3602-L3603)

```diff
-       hasNode(DD) {
-         return this.nodeMetaMap.has(DD)
+       centerOn(UU, pU) {
+         const aU = AU._TmpVector3[0].qUU(UU).subtractInPlace(pU),
+           EU = AU._TmpVector3[1].qUU(UU).addInPlace(pU);
+         return this.boundingBox.reConstruct(aU, EU, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(aU, EU, this.boundingBox.getWorldMatrix()), this
```

#### 202. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3605-L3607` → after: `L2879-L2882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2879-L2882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2879-L2882) · [Before (L3605-L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3605-L3607)

```diff
-       add(DD, ED) {
-         const aD = ED.id;
-         this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
+       encapsulate(UU) {
+         const pU = cU.t.Minimize(this.minimum, UU),
+           aU = cU.t.Maximize(this.maximum, UU);
+         return this.reConstruct(pU, aU, this.boundingBox.getWorldMatrix()), this
```

#### 203. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3609-L3615` → after: `L2884-L2888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2884-L2888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2884-L2888) · [Before (L3609-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3609-L3615)

```diff
-       replace(DD, ED) {
-         const aD = this.getNode(DD);
-         if (aD) {
-           const DD = this.nodeMetaMap.get(aD);
-           DD && this.nodeMetaMap.set(ED, DD)
-         }
-         this.idNodeMap.set(DD, ED)
+       encapsulateBoundingInfo(UU) {
+         const pU = cU.m.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(pU);
+         const aU = cU.m.dF[0];
+         return cU.t.TransformCoordinatesToRef(UU.boundingBox.minimumWorld, pU, aU), this.encapsulate(aU), cU.t.TransformCoordinatesToRef(UU.boundingBox.maximumWorld, pU, aU), this.encapsulate(aU), this
```

#### 204. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3617-L3618` → after: `L2890-L2918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2890-L2918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2890-L2918) · [Before (L3617-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(UU) {
+         return this.boundingBox.scale(UU), this.boundingSphere.scale(UU), this
+       }
+       isInFrustum(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === pU || 3 === pU) && this.boundingSphere.isCenterInFrustum(UU)) return !0;
+         if (!this.boundingSphere.isInFrustum(UU)) return !1;
+         return !(1 !== pU && 3 !== pU) || this.boundingBox.isInFrustum(UU)
+       }
+       get diagonalLength() {
+         const UU = this.boundingBox;
+         return UU.maximumWorld.subtractToRef(UU.minimumWorld, AU._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(UU) {
+         return this.boundingBox.isCompletelyInFrustum(UU)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3647-L3649` → after: `L2921-L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2921-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2921-L2928) · [Before (L3647-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3647-L3649)

```diff
-     var yc, Sc = {
-       exports: {}
-     };
+     AU._TmpVector3 = (0, EU.c)(2, cU.t.Zero)
+   },
+   44436: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => XU
+     });
+     var EU = aU(44367);
+     let cU = !1;
```

#### 206. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3652-L3682` → after: `L2931-L2947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2931-L2947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2931-L2947) · [Before (L3652-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3652-L3682)

```diff
-       if (yc) return Sc.exports;
-       yc = 1;
-       var DD = String,
-         ED = function() {
-           return {
-             isColorSupported: !1,
-             reset: DD,
-             bold: DD,
-             dim: DD,
-             italic: DD,
-             underline: DD,
-             inverse: DD,
-             hidden: DD,
-             strikethrough: DD,
-             black: DD,
-             red: DD,
- ... (15 more removed lines; see GitHub link above)
+       cU || (cU = !0, EU.b.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, EU.b.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, EU.b.prototype.createRenderPassId = function(UU) {
+         const pU = ++EU.b._RenderPassIdCounter;
+         return this._renderPassNames[pU] = UU ?? "NONAME", pU
+       }, EU.b.prototype.releaseRenderPassId = function(UU) {
+         this._renderPassNames[UU] = void 0;
+         for (let pU = 0; pU < this.scenes.length; ++pU) {
+           const aU = this.scenes[pU];
+           for (let pU = 0; pU < aU.meshes.length; ++pU) {
+             const EU = aU.meshes[pU];
+             if (EU._releaseRenderPassId(UU), EU.TpU)
+               for (let pU = 0; pU < EU.TpU.length; ++pU) {
+                 EU.TpU[pU]._removeDrawWrapper(UU)
+ ... (1 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3684-L3685` → after: `L2949-L2951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2949-L2951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2949-L2951) · [Before (L3684-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3684-L3685)

```diff
-         };
-       return Sc.exports = ED(), Sc.exports.createColors = ED, Sc.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(UU)
+       })
```

#### 208. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3687-L3693` → after: `L2953-L2959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2953-L2959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2953-L2959) · [Before (L3687-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3687-L3693)

```diff
-     const Fc = uc(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var jc, Vc;
+   },
+   44444: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => XU
+     });
+     var EU = aU(44309);
+     let cU = !1;
```

#### 209. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3696-L3714` → after: `L2962-L2991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2962-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2962-L2991) · [Before (L3696-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3696-L3714)

```diff
-       if (Vc) return jc;
-       Vc = 1;
-       let DD = Cc(),
-         ED = Fc;
-       class aD extends Error {
-         constructor(DD, ED, cD, mD, kD, TD) {
-           super(DD), this.name = "CssSyntaxError", this.reason = DD, kD && (this.file = kD), mD && (this.source = mD), TD && (this.plugin = TD), "undefined" !== typeof ED && "undefined" !== typeof cD && ("number" === typeof ED ? (this.line = ED, this.column = cD) : (this.line = E … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(aD) {
-           if (!this.source) return "";
-           let cD = this.source;
-           null == aD && (aD = DD.isColorSupported), ED && aD && (cD = ED(cD));
-           let mD, kD, TD = cD.split(/\r?\n/),
- ... (3 more removed lines; see GitHub link above)
+       cU || (cU = !0, EU.ThinEngine.prototype.updateDynamicIndexBuffer = function(UU, pU) {
+         let aU;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(UU), aU = UU.is32Bits ? pU instanceof Uint32Array ? pU : new Uint32Array(pU) : pU instanceof Uint16Array ? pU : new Uint16Array(pU), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, aU, … [truncated]
+       }, EU.ThinEngine.prototype.updateDynamicVertexBuffer = function(UU, pU, aU, EU) {
+         this.bindArrayBuffer(UU), void 0 === aU && (aU = 0);
+         const cU = pU.byteLength || pU.length;
+         void 0 === EU || EU >= cU && 0 === aU ? pU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, new Float32Array(pU)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, pU) : pU instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, aU, new Floa … [truncated]
+       })
+     }
+   },
+   44358: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => lU,
+       h: () => WU,
+       o: () => qU,
+       l: () => YU,
+ ... (14 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3716-L3735` → after: `L2993-L3006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R2993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L2993-L3006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L2993-L3006) · [Before (L3716-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3716-L3735)

```diff
-             let {
-               bold: ED,
-               gray: aD,
-               red: cD
-             } = DD.createColors(!0);
-             mD = DD => ED(cD(DD)), kD = DD => aD(DD)
-           } else mD = kD = DD => DD;
-           return TD.slice(vD, nD).map(((DD, ED) => {
-             let aD = vD + 1 + ED,
-               cD = " " + (" " + aD).slice(-sD) + " | ";
-             if (aD === this.line) {
-               let ED = kD(cD.replace(/\d/g, " ")) + DD.slice(0, this.column - 1).replace(/[^\t]/g, " ");
-               return mD(">") + kD(cD) + DD + "\n " + ED + mD("^")
-             }
-             return " " + kD(cD) + DD
-           })).join("\n")
- ... (4 more removed lines; see GitHub link above)
+             cU.lineProcessor && (aU = cU.lineProcessor(aU, pU.isFragment, pU.processingContext));
+             const EU = pU.processor?.attributeKeywordName ?? "attribute",
+               XU = pU.isFragment && pU.processor?.varyingFragmentKeywordName ? pU.processor?.varyingFragmentKeywordName : !pU.isFragment && pU.processor?.varyingVertexKeywordName ? pU.processor?.varyingVertexKeywordName : "varying";
+             if (!pU.isFragment && cU.attributeProcessor && this.line.startsWith(EU)) aU = cU.attributeProcessor(this.line, UU, pU.processingContext);
+             else if (cU.varyingProcessor && (cU.varyingCheck?.(this.line, pU.isFragment) || !cU.varyingCheck && this.line.startsWith(XU))) aU = cU.varyingProcessor(this.line, pU.isFragment, UU, pU.processingContext);
+             else if (cU.uniformProcessor && cU.uniformRegexp && cU.uniformRegexp.test(this.line)) pU.lookForClosingBracketForUniformBuffer || (aU = cU.uniformProcessor(this.line, pU.isFragment, UU, pU.processingContext));
+             else if (cU.uniformBufferProcessor && cU.uniformBufferRegexp && cU.uniformBufferRegexp.test(this.line)) pU.lookForClosingBracketForUniformBuffer || (aU = cU.uniformBufferProcessor(this.line, pU.isFragment, pU.processingContext), pU.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (cU.textureProcessor && cU.textureRegexp && cU.textureRegexp.test(this.line)) aU = cU.textureProcessor(this.line, pU.isFragment, UU, pU.processingContext);
+             else if ((cU.uniformProcessor || cU.uniformBufferProcessor) && this.line.startsWith("uniform") && !pU.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? cU.uniformProcessor && (aU = cU.uniformProcessor(this.line, pU.isFragment, UU, pU.processingContext)) : cU.uniformBufferProcessor && (aU = cU.uniformBufferProcessor(this.line, pU.isFragment,  … [truncated]
+             }
+             pU.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (pU.lookForClosingBracketForUniformBuffer = !1, cU.endOfUniformBufferProcessor && (aU = cU.endOfUniformBufferProcessor(this.line, pU.isFragment, pU.processingContext)))
+           }
+           EU += aU + "\n"
```

#### 211. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3745-L3800` → after: `L3012-L3028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3012-L3028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3012-L3028) · [Before (L3745-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3745-L3800)

```diff
- 
-     function Am() {
-       if (wc) return Wc;
-       wc = 1;
-       const DD = {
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
+     class cU {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(UU) {
+         this._lines.length = 0;
+         for (const pU of UU) {
+           if (!pU || "\r" === pU) continue;
+           if ("#" === pU[0]) {
+             this._lines.push(pU);
+ ... (1 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3802-L3832` → after: `L3030-L3034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3030-L3034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3030-L3034) · [Before (L3802-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3802-L3832)

```diff
-         }
-         comment(DD) {
-           let ED = this.raw(DD, "left", "commentLeft"),
-             aD = this.raw(DD, "right", "commentRight");
-           this.builder("/*" + ED + DD.text + aD + "*/", DD)
-         }
-         decl(DD, ED) {
-           let aD = this.raw(DD, "between", "colon"),
-             cD = DD.prop + aD + this.rawValue(DD, "value");
-           DD.important && (cD += DD.raws.important || " !important"), ED && (cD += ";"), this.builder(cD, DD)
-         }
-         document(DD) {
-           this.body(DD)
-         }
-         raw(ED, aD, cD) {
-           let mD;
- ... (15 more removed lines; see GitHub link above)
+           const UU = pU.trim();
+           if (!UU) continue;
+           if (UU.startsWith("//")) {
+             this._lines.push(pU);
+             continue
```

#### 213. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3834-L3886` → after: `L3036-L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3036-L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3036-L3043) · [Before (L3834-L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3834-L3886)

```diff
-           var vD;
-           return "undefined" === typeof mD && (mD = DD[cD]), TD.rawCache[cD] = mD, mD
-         }
-         rawBeforeClose(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return ED = DD.raws.after, ED.includes("\n") && (ED = ED.replace(/[^\n]+$/, "")), !1
-           })), ED && (ED = ED.replace(/\S/g, "")), ED
-         }
-         rawBeforeComment(DD, ED) {
-           let aD;
-           return DD.walkComments((DD => {
-             if ("undefined" !== typeof DD.raws.before) return aD = DD.raws.before, aD.includes("\n") && (aD = aD.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof aD ? aD = this.raw(ED, null, "beforeDecl") : aD && (aD = aD.replace(/\S/g, "")), aD
-         }
-         rawBeforeDecl(DD, ED) {
- ... (37 more removed lines; see GitHub link above)
+           const aU = UU.indexOf(";");
+           if (-1 === aU) this._lines.push(UU);
+           else if (aU === UU.length - 1) UU.length > 1 && this._lines.push(UU);
+           else {
+             const UU = pU.split(";");
+             for (let pU = 0; pU < UU.length; pU++) {
+               let aU = UU[pU];
+               aU && (aU = aU.trim(), aU && this._lines.push(aU + (pU !== UU.length - 1 ? ";" : "")))
```

#### 214. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3888-L3905` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3045) · [Before (L3888-L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3888-L3905)

```diff
-           })), ED
-         }
-         rawSemicolon(DD) {
-           let ED;
-           return DD.walk((DD => {
-             if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (ED = DD.raws.semicolon, "undefined" !== typeof ED)) return !1
-           })), ED
-         }
-         rawValue(DD, ED) {
-           let aD = DD[ED],
-             cD = DD.raws[ED];
-           return cD && cD.value === aD ? cD.raw : aD
-         }
-         root(DD) {
-           this.body(DD), DD.raws.after && this.builder(DD.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 215. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3907-L3909` → after: `L3047-L3053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3047-L3053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3047-L3053) · [Before (L3907-L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3907-L3909)

```diff
-         stringify(DD, ED) {
-           if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
-           this[DD.type](DD, ED)
+       }
+     }
+     class XU extends EU {
+       process(UU, pU, aU) {
+         for (let EU = 0; EU < this.children.length; EU++) {
+           const cU = this.children[EU];
+           if (cU.isValid(UU)) return cU.process(UU, pU, aU)
```

#### 216. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3914-L3921` → after: `L3058-L3060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3058-L3060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3058-L3060) · [Before (L3914-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3914-L3921)

```diff
- 
-     function Pm() {
-       if (Ac) return Mc;
-       Ac = 1;
-       let DD = Am();
- 
-       function ED(ED, aD) {
-         new DD(aD).stringify(ED)
+     class dU extends EU {
+       isValid(UU) {
+         return this.testExpression.isTrue(UU)
```

#### 217. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3925-L3943` → after: `L3063-L3065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3063-L3065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3063-L3065) · [Before (L3925-L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3925-L3943)

```diff
- 
-     function Nm() {
-       if (Nc) return Pc;
-       Nc = 1;
-       let {
-         isClean: DD,
-         my: ED
-       } = Mm(), aD = ec(), cD = Am(), mD = Pm();
- 
-       function kD(DD, ED) {
-         let aD = new DD.constructor;
-         for (let cD in DD) {
-           if (!Object.prototype.hasOwnProperty.call(DD, cD)) continue;
-           if ("proxyCache" === cD) continue;
-           let mD = DD[cD],
-             TD = typeof mD;
- ... (3 more removed lines; see GitHub link above)
+     class HU {
+       isTrue(UU) {
+         return !0
```

#### 218. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L3945-L4142` → after: `L3067-L3172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3067-L3172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3067-L3172) · [Before (L3945-L4142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L3945-L4142)

```diff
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
-           }
-           return DD
- ... (182 more removed lines; see GitHub link above)
+       static postfixToInfix(UU) {
+         const pU = [];
+         for (const aU of UU)
+           if (void 0 === HU._OperatorPriority[aU]) pU.push(aU);
+           else {
+             const UU = pU[pU.length - 1],
+               EU = pU[pU.length - 2];
+             pU.length -= 2, pU.push(`(${EU}${aU}${UU})`)
+           } return pU[pU.length - 1]
+       }
+       static infixToPostfix(UU) {
+         const pU = HU._InfixToPostfixCache.get(UU);
+         if (pU) return pU.accessTime = Date.now(), pU.result;
+         if (!UU.includes("&&") && !UU.includes("||") && !UU.includes(")") && !UU.includes("(")) return [UU];
+         const aU = [];
+         let EU = -1;
+ ... (90 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4148-L4161` → after: `L3188-L3203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3188-L3203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3188-L3203) · [Before (L4148-L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4148-L4161)

```diff
-     function Gm() {
-       if (tc) return Gc;
-       tc = 1;
-       let DD = Nm();
-       class ED extends DD {
-         constructor(DD) {
-           DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
-             ...DD,
-             value: String(DD.value)
-           }), super(DD), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function WU(UU) {
+       UU.processor && UU.processor.initializeShaders && UU.processor.initializeShaders(UU.processingContext)
+     }
+ 
+     function qU(UU, pU, aU, EU) {
+       pU.processor?.preProcessShaderCode && (UU = pU.processor.preProcessShaderCode(UU, pU.isFragment)), YU(UU, pU, (UU => {
+         pU.processCodeAfterIncludes && (UU = pU.processCodeAfterIncludes(pU.isFragment ? "fragment" : "vertex", UU, pU.defines));
+         const cU = uU(UU, pU, EU);
+         aU(cU, UU)
+       }))
+     }
+ 
+     function lU(UU, pU, aU) {
+       return aU.processor && aU.processor.finalizeShaders ? aU.processor.finalizeShaders(UU, pU, aU.processingContext) : {
+         vertexCode: UU,
+         fragmentCode: pU
```

#### 220. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4166-L4185` → after: `L3207-L3210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3207-L3210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3207-L3210) · [Before (L4166-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4166-L4185)

```diff
-     function tm() {
-       if (Hc) return Kc;
-       Hc = 1;
-       return Kc = {
-         nanoid: function() {
-           let DD = "",
-             ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; ED--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return DD
-         },
-         customAlphabet: function(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let aD = "",
-               cD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ED;
-             for (; cD--;) aD += DD[Math.random() * DD.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function RU(UU, pU) {
+       if (pU.processor?.noPrecision) return UU;
+       const aU = pU.shouldUseHighPrecisionShader;
+       return -1 === UU.indexOf("precision highp float") ? UU = aU ? "precision highp float;\n" + UU : "precision mediump float;\n" + UU : aU || (UU = UU.replace("precision highp float", "precision mediump float")), UU
```

#### 221. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4188-L4230` → after: `L3213-L3258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3213-L3258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3213-L3258) · [Before (L4188-L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4188-L4230)

```diff
-     function Km() {
-       if (rc) return Qc;
-       rc = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = Fc, {
-         existsSync: aD,
-         readFileSync: cD
-       } = Fc, {
-         dirname: mD,
-         join: kD
-       } = Fc;
-       class TD {
-         constructor(DD, ED) {
-           if (!1 === ED.map) return;
- ... (27 more removed lines; see GitHub link above)
+     function FU(UU) {
+       const pU = /defined\((.+)\)/.exec(UU);
+       if (pU && pU.length) return new sU(pU[1].trim(), "!" === UU[0]);
+       const aU = ["==", "!=", ">=", "<=", "<", ">"];
+       let EU = "",
+         cU = 0;
+       for (EU of aU)
+         if (cU = UU.indexOf(EU), cU > -1) break;
+       if (-1 === cU) return new sU(UU);
+       const XU = UU.substring(0, cU).trim(),
+         dU = UU.substring(cU + EU.length).trim();
+       return new vU(XU, EU, dU)
+     }
+ 
+     function PU(UU) {
+       UU = UU.replace(MU, "defined[$1]");
+ ... (30 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4232-L4233` → after: `L3260-L3262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3260-L3262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3260-L3262) · [Before (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4232-L4233)

```diff
-         loadFile(DD) {
-           if (this.root = mD(DD), aD(DD)) return this.mapFile = DD, cD(DD, "utf-8").toString().trim()
+         if ("#elif" === dU) {
+           const UU = IU(XU, 5);
+           pU.children.push(UU), aU = UU
```

#### 223. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4235-L4249` → after: `L3264-L3298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3264-L3298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3264-L3298) · [Before (L4235-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4235-L4249)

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
+       }
+     }
+ 
+     function xU(UU, pU, aU) {
+       for (; UU.canRead;) {
+         UU.lineIndex++;
+         const cU = UU.currentLine;
+         if (cU.indexOf("#") >= 0) {
+           const EU = fU.exec(cU);
+           if (EU && EU.length) {
+             switch (EU[0]) {
+               case "#ifdef": {
+                 const EU = new XU;
+                 pU.children.push(EU);
+                 const dU = IU(cU, 6);
+                 EU.children.push(dU), ZU(UU, EU, dU, aU);
+ ... (19 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4252-L4257` → after: `L3301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3301) · [Before (L4252-L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let DD = this.annotation;
-               return aD && (DD = kD(mD(aD), DD)), this.loadFile(DD)
-             }
+             continue
```

#### 225. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4260-L4264` → after: `L3304-L3307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3304-L3307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3304-L3307) · [Before (L4260-L4264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4260-L4264)

```diff
-         startWith(DD, ED) {
-           return !!DD && DD.substr(0, ED.length) === ED
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const dU = new EU;
+         if (dU.line = cU, pU.children.push(dU), "#" === cU[0] && "d" === cU[1]) {
+           const UU = cU.replace(";", "").split(" ");
+           dU.additionalDefineKey = UU[1], 3 === UU.length && (dU.additionalDefineValue = UU[2])
```

#### 226. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4267` → after: `L3310-L3326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3310-L3326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3310-L3326) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4267)

```diff
-       return Qc = TD, TD.default = TD, Qc
+       return !1
+     }
+ 
+     function zU(UU, pU, aU, XU) {
+       const dU = new EU,
+         HU = new cU;
+       return HU.lineIndex = -1, HU.lines = UU.split("\n"), xU(HU, dU, XU), dU.process(pU, aU, XU)
+     }
+ 
+     function BU(UU, pU) {
+       const aU = UU.defines,
+         EU = {};
+       for (const cU of aU) {
+         const UU = cU.replace("#define", "").replace(";", "").trim().split(" ");
+         EU[UU[0]] = UU.length > 1 ? UU[1] : ""
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4270-L4294` → after: `L3329-L3361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3329-L3361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3329-L3361) · [Before (L4270-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4270-L4294)

```diff
-     function Hm() {
-       if (Bc) return qc;
-       Bc = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = Fc, {
-         fileURLToPath: aD,
-         pathToFileURL: cD
-       } = Fc, {
-         isAbsolute: mD,
-         resolve: kD
-       } = Fc, {
-         nanoid: TD
-       } = tm(), vD = Fc, nD = ec(), sD = Km(), ID = Symbol("fromOffsetCache"), uD = Boolean(DD && ED), yD = Boolean(kD && mD);
-       class SD {
- ... (9 more removed lines; see GitHub link above)
+     function uU(UU, pU, aU) {
+       let EU = RU(UU, pU);
+       if (!pU.processor) return EU;
+       if (0 === pU.processor.shaderLanguage && -1 !== EU.indexOf("#version 3") && (EU = EU.replace("#version 300 es", ""), !pU.processor.parseGLES3)) return EU;
+       const cU = pU.defines,
+         XU = BU(pU, aU);
+       pU.processor.preProcessor && (EU = pU.processor.preProcessor(EU, cU, XU, pU.isFragment, pU.processingContext));
+       const dU = {};
+       return EU = zU(EU, XU, pU, dU), pU.processor.postProcessor && (EU = pU.processor.postProcessor(EU, cU, pU.isFragment, pU.processingContext, aU ? {
+         drawBuffersExtensionDisabled: !aU.getCaps().drawBuffersExtension
+       } : {}, XU, dU)), aU?._features.needShaderCodeInlining && (EU = aU.inlineShaderCode(EU)), EU
+     }
+ 
+     function YU(UU, pU, aU) {
+       let EU;
+       for (TU.length = 0; null !== (EU = VU.exec(UU));) TU.push(EU);
+ ... (17 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4297-L4345` → after: `L3364-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3364-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3364-L3373) · [Before (L4297-L4345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4297-L4345)

```diff
-           this.file || (this.id = "<input css " + TD(6) + ">"), this.map && (this.map.file = this.from)
-         }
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
- ... (33 more removed lines; see GitHub link above)
+           if (HU[4]) {
+             const UU = HU[5];
+             if (-1 !== UU.indexOf("..")) {
+               const EU = UU.split(".."),
+                 cU = parseInt(EU[0]);
+               let XU = parseInt(EU[1]),
+                 dU = aU.slice(0);
+               aU = "", isNaN(XU) && (XU = pU.indexParameters[EU[1]]);
+               for (let UU = cU; UU < XU; UU++) pU.supportsUniformBuffers || (dU = dU.replace(CU, ((UU, pU) => pU + "{X}"))), aU += dU.replace(rU, UU.toString()) + "\n"
+             } else pU.supportsUniformBuffers || (aU = aU.replace(CU, ((UU, pU) => pU + "{X}"))), aU = aU.replace(rU, UU)
```

#### 229. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4347-L4391` → after: `L3375-L3379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3375-L3379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3375-L3379) · [Before (L4347-L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4347-L4391)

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
-           }
-           return {
- ... (29 more removed lines; see GitHub link above)
+           const EU = [];
+           for (const UU of cU) {
+             const pU = UU.split(HU[0]);
+             for (let UU = 0; UU < pU.length - 1; UU++) EU.push(pU[UU]), EU.push(aU);
+             EU.push(pU[pU.length - 1])
```

#### 230. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4393-L4404` → after: `L3381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3381) · [Before (L4393-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4393-L4404)

```diff
-           let yD = sD.sourceContentFor(ID.source);
-           return yD && (uD.source = yD), uD
-         }
-         toJSON() {
-           let DD = {};
-           for (let ED of ["hasBOM", "css", "file", "id"]) null != this[ED] && (DD[ED] = this[ED]);
-           return this.map && (DD.map = {
-             ...this.map
-           }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
-         }
-         get from() {
-           return this.file || this.id
+           cU = EU, XU = XU || aU.indexOf("#include<") >= 0 || aU.indexOf("#include <") >= 0
```

#### 231. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4407` → after: `L3384-L3386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3384-L3386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3384-L3386) · [Before (L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4407)

```diff
-       return qc = SD, SD.default = SD, vD && vD.registerInput && vD.registerInput(SD), qc
+       TU.length = 0;
+       const dU = cU.join("");
+       XU ? YU(dU.toString(), pU, aU) : aU(dU)
```

#### 232. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4409-L4587` → after: `L3388-L3390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3388-L3390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3388-L3390) · [Before (L4409-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4409-L4587)

```diff
- 
-     function Qm() {
-       if (Rc) return Jc;
-       Rc = 1;
-       let {
-         SourceMapConsumer: DD,
-         SourceMapGenerator: ED
-       } = Fc, {
-         dirname: aD,
-         relative: cD,
-         resolve: mD,
-         sep: kD
-       } = Fc, {
-         pathToFileURL: TD
-       } = Fc, vD = Hm(), nD = Boolean(DD && ED), sD = Boolean(aD && mD && cD && kD);
-       return Jc = class {
- ... (163 more removed lines; see GitHub link above)
+     const NU = {
+       loadFile: (UU, pU, aU, EU, cU, XU) => {
+         throw (0, AU.g)("FileTools")
```

#### 233. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4590-L4598` → after: `L3393-L3400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3393-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3393-L3400) · [Before (L4590-L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4590-L4598)

```diff
- 
-     function rm() {
-       if (oc) return Xc;
-       oc = 1;
-       let DD = Nm();
-       class ED extends DD {
-         constructor(DD) {
-           super(DD), this.type = "comment"
-         }
+   },
+   44411: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     class EU {
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 234. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4600-L4615` → after: `L3402-L3406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3402-L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3402-L3406) · [Before (L4600-L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4600-L4615)

```diff
-       return Xc = ED, ED.default = ED, Xc
-     }
- 
-     function qm() {
-       if (xc) return Lc;
-       xc = 1;
-       let DD, ED, aD, cD, {
-           isClean: mD,
-           my: kD
-         } = Mm(),
-         TD = Gm(),
-         vD = rm(),
-         nD = Nm();
- 
-       function sD(DD) {
-         return DD.map((DD => (DD.nodes && (DD.nodes = sD(DD.nodes)), delete DD.source, DD)))
+       constructor() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pU = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = pU, !UU && (UU = pU.createTexture(), !UU)) throw new Error("Unable to create webGL texture");
+         this.set(UU)
```

#### 235. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4617-L4620` → after: `L3408-L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3408-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3408-L3410) · [Before (L4617-L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4617-L4620)

```diff
- 
-       function ID(DD) {
-         if (DD[mD] = !1, DD.proxyOf.nodes)
-           for (let ED of DD.proxyOf.nodes) ID(ED)
+       setUsage() {}
+       set(UU) {
+         this._webGLTexture = UU
```

#### 236. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4622-L4780` → after: `L3412-L3421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3412-L3421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3412-L3421) · [Before (L4622-L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4622-L4780)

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
- ... (143 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
+       }
+       addMSAARenderBuffer(UU) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(UU)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const UU of this._MSAARenderBuffers) this._context.deleteRenderbuffer(UU);
+           this._MSAARenderBuffers = null
```

#### 237. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4783-L4795` → after: `L3424-L3430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3424-L3430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3424-L3430) · [Before (L4783-L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4783-L4795)

```diff
-       return uD.registerParse = ED => {
-         DD = ED
-       }, uD.registerRule = DD => {
-         ED = DD
-       }, uD.registerAtRule = DD => {
-         aD = DD
-       }, uD.registerRoot = DD => {
-         cD = DD
-       }, Lc = uD, uD.default = uD, uD.rebuild = DD => {
-         "atrule" === DD.type ? Object.setPrototypeOf(DD, aD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, ED.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, TD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, vD.prototype) : "root" === DD.t … [truncated]
-           uD.rebuild(DD)
-         }))
-       }, Lc
+       getMSAARenderBuffer() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[UU] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
```

#### 238. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4798-L4818` → after: `L3444-L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3444-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3444-L3445) · [Before (L4798-L4818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4798-L4818)

```diff
-     function Bm() {
-       if (zc) return ic;
-       zc = 1;
-       let DD, ED, aD = qm();
-       class cD extends aD {
-         constructor(DD) {
-           super({
-             type: "document",
-             ...DD
-           }), this.nodes || (this.nodes = [])
-         }
-         toResult() {
-           let aD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new DD(new ED, this, aD).stringify()
-         }
-       }
- ... (5 more removed lines; see GitHub link above)
+     function XU(UU, pU) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (pU ? pU + "\n" : "") + UU
```

#### 239. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4821-L4827` → after: `L3448-L3451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3448-L3451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3448-L3451) · [Before (L4821-L4827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4821-L4827)

```diff
-     function Jm() {
-       if (lc) return fc;
-       lc = 1;
-       let DD = {};
-       return fc = function(ED) {
-         DD[ED] || (DD[ED] = !0, "undefined" !== typeof console && console.warn && console.warn(ED))
-       }
+     function dU(UU, pU, aU, XU, dU, HU, sU) {
+       const hU = sU || cU.loadFile;
+       if (!hU) throw (0, EU.g)("FileTools");
+       return hU(UU, pU, aU, XU, dU, HU)
```

#### 240. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4830-L4848` → after: `L3454-L3458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3454-L3458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3454-L3458) · [Before (L4830-L4848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4830-L4848)

```diff
-     function Rm() {
-       if (Yc) return hc;
-       Yc = 1;
-       class DD {
-         constructor(DD) {
-           let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = DD, ED.node && ED.node.source) {
-             let DD = ED.node.rangeBy(ED);
-             this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
-           }
-           for (let aD in ED) this[aD] = ED[aD]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (3 more removed lines; see GitHub link above)
+     function HU(UU, pU, aU, EU) {
+       if (UU) return pU ? UU.IS_NDC_HALF_ZRANGE = "" : delete UU.IS_NDC_HALF_ZRANGE, aU ? UU.USE_REVERSE_DEPTHBUFFER = "" : delete UU.USE_REVERSE_DEPTHBUFFER, void(EU ? UU.USE_EXACT_SRGB_CONVERSIONS = "" : delete UU.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let UU = "";
+         return pU && (UU += "#define IS_NDC_HALF_ZRANGE"), aU && (UU && (UU += "\n"), UU += "#define USE_REVERSE_DEPTHBUFFER"), EU && (UU && (UU += "\n"), UU += "#define USE_EXACT_SRGB_CONVERSIONS"), UU
```

#### 241. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4853-L4875` → after: `L3462-L3578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3462-L3578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3462-L3578) · [Before (L4853-L4875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4853-L4875)

```diff
-     function Xm() {
-       if (pc) return Uc;
-       pc = 1;
-       let DD = Rm();
-       class ED {
-         constructor(DD, ED, aD) {
-           this.processor = DD, this.messages = [], this.root = ED, this.opts = aD, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(ED) {
-           let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           aD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (aD.plugin = this.lastPlugin.postcssPlugin);
-           let cD = new DD(ED, aD);
-           return this.messages.push(cD), cD
- ... (7 more removed lines; see GitHub link above)
+     function sU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         EU = arguments.length > 3 ? arguments[3] : void 0;
+       switch (UU) {
+         case 3: {
+           const UU = new Int8Array(pU);
+           return EU && UU.set(new Int8Array(EU)), UU
+         }
+         case 0: {
+           const UU = new Uint8Array(pU);
+           return EU && UU.set(new Uint8Array(EU)), UU
+         }
+         case 4: {
+           const UU = "number" !== typeof pU ? new Int16Array(pU) : new Int16Array(aU ? pU / 2 : pU);
+           return EU && UU.set(new Int16Array(EU)), UU
+         }
+ ... (101 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4879-L4893` → after: `L3581-L3667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3581-L3667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3581-L3667) · [Before (L4879-L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4879-L4893)

```diff
- 
-     function om() {
-       if (dc) return Oc;
-       dc = 1;
-       let DD = qm();
-       class ED extends DD {
-         constructor(DD) {
-           super(DD), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
+     class DU {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
+       }
+       get func() {
+         return this._func
+       }
+       set func(UU) {
+         this._func !== UU && (this._func = UU, this._isStencilFuncDirty = !0)
+       }
+       get backFunc() {
+         return this._func
+       }
+       set backFunc(UU) {
+         this._backFunc !== UU && (this._backFunc = UU, this._isStencilFuncDirty = !0)
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4897-L4921` → after: `L3670-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3670-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3670-L3747) · [Before (L4897-L4921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4897-L4921)

```diff
- 
-     function Lm() {
-       if (Em) return Dm;
-       Em = 1;
-       let DD, ED, aD = qm();
-       class cD extends aD {
-         constructor(DD) {
-           super(DD), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(DD, ED, aD) {
-           let cD = super.normalize(DD);
-           if (ED)
-             if ("prepend" === aD) this.nodes.length > 1 ? ED.raws.before = this.nodes[1].raws.before : delete ED.raws.before;
-             else if (this.first !== ED)
-             for (let mD of cD) mD.raws.before = ED.raws.before;
-           return cD
- ... (9 more removed lines; see GitHub link above)
+     class vU {
+       constructor() {
+         this.reset()
+       }
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = vU.ALWAYS, this.opStencilFail = vU.KEEP, this.opDepthFail = vU.KEEP, this.opStencilDepthPass = vU.REPLACE, this.backFunc = vU.ALWAYS, this.backOpStencilFail = vU.KEEP, this.backOpDepthF … [truncated]
+       }
+       get stencilFunc() {
+         return this.func
+       }
+       set stencilFunc(UU) {
+         this.func = UU
+       }
+       get stencilBackFunc() {
+         return this.backFunc
+       }
+ ... (62 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4930-L4948` → after: `L3757-L3770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3757-L3770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3757-L3770) · [Before (L4930-L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4930-L4948)

```diff
-     function xm() {
-       if (cm) return am;
-       cm = 1;
-       let DD = {
-         comma: ED => DD.split(ED, [","], !0),
-         space: ED => DD.split(ED, [" ", "\n", "\t"]),
-         split(DD, ED, aD) {
-           let cD = [],
-             mD = "",
-             kD = !1,
-             TD = 0,
-             vD = !1,
-             nD = "",
-             sD = !1;
-           for (let ID of DD) sD ? sD = !1 : "\\" === ID ? sD = !0 : vD ? ID === nD && (vD = !1) : '"' === ID || "'" === ID ? (vD = !0, nD = ID) : "(" === ID ? TD += 1 : ")" === ID ? TD > 0 && (TD -= 1) : 0 === TD && ED.includes(ID) && (kD = !0), kD ? ("" !== mD && cD.push(mD.trim … [truncated]
-           return (aD || "" !== mD) && cD.push(mD.trim()), cD
- ... (3 more removed lines; see GitHub link above)
+     function bU(UU, pU) {
+       if (pU) {
+         const {
+           requestAnimationFrame: aU
+         } = pU;
+         if ("function" === typeof aU) return aU(UU)
+       }
+       if ((0, KU.m)()) {
+         const {
+           requestAnimationFrame: aU
+         } = pU || window;
+         if ("function" === typeof aU) return aU(UU)
+       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(UU);
+       return setTimeout(UU, 16)
```

#### 245. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4950-L4958` → after: `L3772-L3819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3772-L3819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3772-L3819) · [Before (L4950-L4958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4950-L4958)

```diff
- 
-     function im() {
-       if (km) return mm;
-       km = 1;
-       let DD = qm(),
-         ED = xm();
-       class aD extends DD {
-         constructor(DD) {
-           super(DD), this.type = "rule", this.nodes || (this.nodes = [])
+     class CU {
+       get frameId() {
+         return this._frameId
+       }
+       get isWebGPU() {
+         return this._isWebGPU
+       }
+       _getShaderProcessor(UU) {
+         return this._shaderProcessor
+       }
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
+       }
+       get shaderPlatformName() {
+         return this._shaderPlatformName
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4960-L4961` → after: `L3821-L3833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3821-L3833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3821-L3833) · [Before (L4960-L4961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4960-L4961)

```diff
-         get selectors() {
-           return ED.comma(this.selector)
+       }
+       _rebuildInternalTextures() {
+         const UU = this._internalTexturesCache.slice();
+         for (const pU of UU) pU._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const UU = this._renderTargetWrapperCache.slice();
+         for (const pU of UU) pU.textures?.some((UU => 15 === UU.source)) || pU._rebuild()
+       }
+       _rebuildEffects() {
+         for (const UU in this._compiledEffects) {
+           const pU = this._compiledEffects[UU];
+           pU._pipelineContext = null, pU._prepareEffect()
```

#### 247. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4963-L4966` → after: `L3835-L3880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3835-L3880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3835-L3880) · [Before (L4963-L4966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4963-L4966)

```diff
-         set selectors(DD) {
-           let ED = this.selector ? this.selector.match(/,\s*/) : null,
-             aD = ED ? ED[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = DD.join(aD)
+         cU.c.ResetCache()
+       }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         dU.b.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(UU) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const pU = this._depthCullingState.depthTest,
+             aU = this._depthCullingState.depthFunc,
+             EU = this._depthCullingState.depthMask,
+             cU = this._stencilState.stencilTest;
+           UU(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = pU, this._depthCullingState.depthFunc = aU, this._depthCullingState.depthMask = EU, this._stencilState.stencilTest = cU, this._flagContextRestored()
+ ... (30 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4969-L5117` → after: `L3884-L3902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3884-L3902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3884-L3902) · [Before (L4969-L5117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L4969-L5117)

```diff
-       return mm = aD, aD.default = aD, DD.registerRule(aD), mm
-     }
- 
-     function zm() {
-       if (nm) return Tm;
-       nm = 1;
-       let DD = Gm(),
-         ED = function() {
-           if (Zc) return gc;
-           Zc = 1;
-           const DD = "'".charCodeAt(0),
-             ED = '"'.charCodeAt(0),
-             aD = "\\".charCodeAt(0),
-             cD = "/".charCodeAt(0),
-             mD = "\n".charCodeAt(0),
-             kD = " ".charCodeAt(0),
- ... (133 more removed lines; see GitHub link above)
+       set framebufferDimensionsObject(UU) {
+         this._framebufferDimensionsObject = UU
+       }
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(UU) {
+         if (!UU) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const pU = this._activeRenderLoops.indexOf(UU);
+         pU >= 0 && (this._activeRenderLoops.splice(pU, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+ ... (3 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5120-L5152` → after: `L3914-L3935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3914-L3935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3914-L3935) · [Before (L5120-L5152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5120-L5152)

```diff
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
-                 break
- ... (17 more removed lines; see GitHub link above)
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
+       set maxFPS(UU) {
+         this._maxFPS = UU, void 0 !== UU && (this._minFrameTime = UU <= 0 ? Number.MAX_VALUE : 1e3 / UU)
+       }
+       _isOverFrameTime(UU) {
+         if (!UU || void 0 === this._maxFPS) return !1;
+         const pU = UU - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5154-L5159` → after: `L3937-L3943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3937-L3943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3937-L3943) · [Before (L5154-L5159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5154-L5159)

```diff
-         checkMissedSemicolon(DD) {
-           let ED = this.colon(DD);
-           if (!1 === ED) return;
-           let aD, cD = 0;
-           for (let mD = ED - 1; mD >= 0 && (aD = DD[mD], "space" === aD[0] || (cD += 1, 2 !== cD)); mD--);
-           throw this.input.error("Missed semicolon", "word" === aD[0] ? aD[3] + 1 : aD[2])
+       }
+       _renderLoop(UU) {
+         this._processFrame(UU), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let UU = 0; UU < this._activeRenderLoops.length; UU++) {
+           (0, this._activeRenderLoops[UU])()
```

#### 251. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5161-L5167` → after: `L3945-L4061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R3945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L3945-L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L3945-L4061) · [Before (L5161-L5167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5161-L5167)

```diff
-         colon(DD) {
-           let ED, aD, cD, mD = 0;
-           for (let [kD, TD] of DD.entries()) {
-             if (ED = TD, aD = ED[0], "(" === aD && (mD += 1), ")" === aD && (mD -= 1), 0 === mD && ":" === aD) {
-               if (cD) {
-                 if ("word" === cD[0] && "progid" === cD[1]) continue;
-                 return kD
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(UU, pU) {
+         return bU(UU, pU)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.YpU = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+       }
+       runRenderLoop(UU) {
+         -1 === this._activeRenderLoops.indexOf(UU) && (this._activeRenderLoops.push(UU), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (101 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5169` → after: `L4063-L4069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4063-L4069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4063-L4069) · [Before (L5169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5169)

```diff
-               this.doubleColon(ED)
+             };
+             vU instanceof ArrayBuffer ? UU(new Uint8Array(vU)) : ArrayBuffer.isView(vU) ? UU(vU) : sU && sU("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
+           } else this._loadFile(UU, (async UU => {
+             try {
+               await pU(new Uint8Array(UU))
+             } catch (aU) {
+               ZU("Failed to parse texture data", aU)
```

#### 253. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5171-L5173` → after: `L4071-L4082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4071-L4082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4071-L4082) · [Before (L5171-L5173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5171-L5173)

```diff
-             cD = ED
-           }
-           return !1
+           }), void 0, EU ? EU.offlineProvider : void 0, !0, ((UU, pU) => {
+             ZU("Unable to load " + (UU && UU.responseURL, pU))
+           }))
+         } else {
+           const aU = UU => {
+             fU && !this._doNotHandleContextLost && (qU._buffer = UU), hU(qU, FU, EU, UU, qU.invertY, pU, !1, DU, cU)
+           };
+           !TU || WU ? vU && ("string" === typeof vU.decoding || vU.close) ? aU(vU) : CU._FileToolsLoadImage(UU || "", aU, ZU, EU ? EU.offlineProvider : null, VU, qU.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : "string" === typeof vU || vU instanceof ArrayBuffer || ArrayBuffer.isView(vU) || vU instanceof Blob ? CU._FileToolsLoadImage(vU, aU, ZU, EU ? EU.offlineProvider : null, VU, qU.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : vU && aU(vU)
```

#### 254. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5175-L5231` → after: `L4084-L4183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4084-L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4084-L4183) · [Before (L5175-L5231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5175-L5231)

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
- ... (41 more removed lines; see GitHub link above)
+         return qU
+       }
+       _rebuildBuffers() {
+         for (const UU of this._uniformBuffers) UU._rebuildAfterContextLost()
+       }
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
+       }
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, KU.h)() ? document : null
+       }
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
+       }
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
+ ... (84 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5300-L5304` → after: `L4186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4186) · [Before (L5300-L5304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5300-L5304)

```diff
-           if (this.tokenizer.endOfFile() && (ED = !0), kD.length > 0 && this.unclosedBracket(mD), ED && cD) {
-             if (!TD)
-               for (; vD.length && (nD = vD[vD.length - 1][0], "space" === nD || "comment" === nD);) this.tokenizer.back(vD.pop());
-             this.decl(vD, TD)
-           } else this.unknownWord(vD)
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 256. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5306-L5330` → after: `L4188-L4283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4188-L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4188-L4283) · [Before (L5306-L5330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5306-L5330)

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
+         return !0
+       }
+       createRawTexture(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawCubeTexture(UU, pU, aU, EU, cU, XU, dU, HU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawTexture3D(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       createRawTexture2DArray(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU) {
+         throw (0, nU.g)("engine.rawTexture")
+       }
+       _sharedInit(UU) {
+         this._renderingCanvas = UU
+ ... (80 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5332-L5343` → after: `L4285-L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4285-L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4285-L4310) · [Before (L5332-L5343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5332-L5343)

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
+       }
+       static GetCompatibleTextureLoader(UU, pU) {
+         return null
+       }
+     }
+     CU._RenderPassIdCounter = 0, CU._RescalePostProcessFactory = null, CU.CollisionsEpsilon = .001, CU.QueueNewFrame = bU
+   },
+   44287: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => uU
+     });
+     var EU = aU(44292),
+       cU = aU(44300),
+       XU = aU(44309),
+       dU = aU(44380);
+     class HU {
+ ... (10 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5345-L5402` → after: `L4312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4312) · [Before (L5345-L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5345-L5402)

```diff
-           DD[ED] = ID
-         }
-         rule(DD) {
-           DD.pop();
-           let ED = new kD;
-           this.init(ED, DD[0][2]), ED.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(ED, "selector", DD), this.current = ED
-         }
-         spacesAndCommentsFromEnd(DD) {
-           let ED, aD = "";
-           for (; DD.length && (ED = DD[DD.length - 1][0], "space" === ED || "comment" === ED);) aD = DD.pop()[1] + aD;
-           return aD
-         }
-         spacesAndCommentsFromStart(DD) {
-           let ED, aD = "";
-           for (; DD.length && (ED = DD[0][0], "space" === ED || "comment" === ED);) aD += DD.shift()[1];
-           return aD
- ... (42 more removed lines; see GitHub link above)
+           this._lastFrameTimeMs = UU
```

#### 259. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5405-L5422` → after: `L4315-L27530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4315-L27530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L4315-L27530) · [Before (L5405-L5422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5405-L5422)

```diff
-     }
- 
-     function fm() {
-       if (Im) return sm;
-       Im = 1;
-       let DD = qm(),
-         ED = zm(),
-         aD = Hm();
- 
-       function cD(DD, cD) {
-         let mD = new aD(DD, cD),
-           kD = new ED(mD);
-         try {
-           kD.parse()
-         } catch (TD) {
-           throw TD
- ... (2 more removed lines; see GitHub link above)
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
+       }
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
+       }
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
+       }
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
+       }
+       get instantaneousFPS() {
+         const UU = this._rollingFrameTime.history(0);
+         return 0 === UU ? 0 : 1e3 / UU
+       }
+ ... (23200 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5424-L5467` → after: `L27532-L27533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27532-L27533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27532-L27533) · [Before (L5424-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5424-L5467)

```diff
-       return sm = cD, cD.default = cD, DD.registerParse(cD), sm
-     }
- 
-     function lm() {
-       if (ym) return um;
-       ym = 1;
-       let {
-         isClean: DD,
-         my: ED
-       } = Mm(), aD = Qm(), cD = Pm(), mD = qm(), kD = Bm(), TD = (Jm(), Xm()), vD = fm(), nD = Lm();
-       const sD = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       static MakeArray(UU, pU) {
+         return !0 === pU || void 0 !== UU && null != UU ? Array.isArray(UU) ? UU : [UU] : null
```

#### 261. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5469-L5473` → after: `L27535-L27536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27535-L27536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27535-L27536) · [Before (L5469-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5469-L5473)

```diff
- 
-       function SD(DD) {
-         let ED = !1,
-           aD = sD[DD.type];
-         return "decl" === DD.type ? ED = DD.prop.toLowerCase() : "atrule" === DD.type && (ED = DD.name.toLowerCase()), ED && DD.append ? [aD, aD + "-" + ED, 0, aD + "Exit", aD + "Exit-" + ED] : ED ? [aD, aD + "-" + ED, aD + "Exit", aD + "Exit-" + ED] : DD.append ? [aD, 0, aD + "E … [truncated]
+       static GetPointerPrefix(UU) {
+         return (0, XU.m)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 262. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5475-L5485` → after: `L27538-L27539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27538-L27539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27538-L27539) · [Before (L5475-L5485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5475-L5485)

```diff
- 
-       function CD(DD) {
-         let ED;
-         return ED = "document" === DD.type ? ["Document", 0, "DocumentExit"] : "root" === DD.type ? ["Root", 0, "RootExit"] : SD(DD), {
-           eventIndex: 0,
-           events: ED,
-           iterator: 0,
-           node: DD,
-           visitorIndex: 0,
-           visitors: []
-         }
+       static SetCorsBehavior(UU, pU) {
+         (0, AU.w)(UU, pU)
```

#### 263. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5487-L5489` → after: `L27541-L27542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27541-L27542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27541-L27542) · [Before (L5487-L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5487-L5489)

```diff
- 
-       function FD(ED) {
-         return ED[DD] = !1, ED.nodes && ED.nodes.forEach((DD => FD(DD))), ED
+       static SetReferrerPolicyBehavior(UU, pU) {
+         pU.referrerPolicy = UU
```

#### 264. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5491-L5525` → after: `L27544-L27570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27544-L27570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27544-L27570) · [Before (L5491-L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5491-L5525)

```diff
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
-               } catch (nD) {
-                 this.processed = !0, this.error = nD
-               }
-               kD && !kD[ED] && mD.rebuild(kD)
-             }
- ... (19 more removed lines; see GitHub link above)
+       static get PreprocessUrl() {
+         return AU.f.PreprocessUrl
+       }
+       static set PreprocessUrl(UU) {
+         AU.f.PreprocessUrl = UU
+       }
+       static LoadImage(UU, pU, aU, EU, cU, XU) {
+         return (0, AU.k)(UU, pU, aU, EU, cU, XU)
+       }
+       static LoadFile(UU, pU, aU, EU, cU, XU) {
+         return (0, AU.h)(UU, pU, aU, EU, cU, XU)
+       }
+       static async LoadFileAsync(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((aU, EU) => {
+           (0, AU.h)(UU, (UU => {
+ ... (11 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5527-L5532` → after: `L27572-L27596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27572-L27596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27572-L27596) · [Before (L5527-L5532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5527-L5532)

```diff
-         handleError(DD, ED) {
-           let aD = this.result.lastPlugin;
-           try {
-             ED && ED.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? aD.postcssVersion : (DD.plugin = aD.postcssPlugin, DD.setMessage())
-           } catch (cD) {
-             console && console.error && console.error(cD)
+         return UU
+       }
+       static GetBabylonScriptURL(UU, pU) {
+         if (!UU) return "";
+         if (UU.startsWith(EU._DefaultCdnUrl))
+           if (EU.ScriptBaseUrl) {
+             const pU = EU.ScriptBaseUrl.endsWith("/") ? EU.ScriptBaseUrl.slice(0, -1) : EU.ScriptBaseUrl;
+             UU = UU.replace(EU._DefaultCdnUrl, pU)
+           } else if (EU._CdnVersion) {
+           const pU = `${EU._DefaultCdnUrl}/v${EU._CdnVersion}`;
+           UU.startsWith(pU) || (UU = UU.replace(EU._DefaultCdnUrl, pU))
+         }
+         return UU = EU.ScriptPreprocessUrl(UU), pU && !EU.IsAbsoluteUrl(UU) && (UU = EU.GetAbsoluteUrl(UU)), UU
+       }
+       static LoadBabylonScript(UU, pU, aU, cU) {
+         UU = EU.GetBabylonScriptURL(UU), EU.LoadScript(UU, pU, aU)
+ ... (9 more added lines; see GitHub link above)
```

#### 266. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5534-L5558` → after: `L27598-L27600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27598-L27600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27598-L27600) · [Before (L5534-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5534-L5558)

```diff
-           return DD
-         }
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
- ... (9 more removed lines; see GitHub link above)
+           EU.LoadFile(UU, (UU => {
+             try {
+               Function(UU).apply(null), pU && pU()
```

#### 267. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5560-L5576` → after: `L27602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27602) · [Before (L5560-L5576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5560-L5576)

```diff
-               throw this.handleError(ED)
-             }
-           }
-           if (this.prepareVisitors(), this.hasListener) {
-             let ED = this.result.root;
-             for (; !ED[DD];) {
-               ED[DD] = !0;
-               let cD = [CD(ED)];
-               for (; cD.length > 0;) {
-                 let DD = this.visitTick(cD);
-                 if (yD(DD)) try {
-                   await DD
-                 } catch (aD) {
-                   let DD = cD[cD.length - 1].node;
-                   throw this.handleError(aD, DD)
-                 }
- ... (1 more removed lines; see GitHub link above)
+               aU && aU("LoadScript Error", EU)
```

#### 268. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5578-L5591` → after: `L27604-L27606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27604-L27606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27604-L27606) · [Before (L5578-L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5578-L5591)

```diff
-             if (this.listeners.OnceExit)
-               for (let [DD, cD] of this.listeners.OnceExit) {
-                 this.result.lastPlugin = DD;
-                 try {
-                   if ("document" === ED.type) {
-                     let DD = ED.nodes.map((DD => cD(DD, this.helpers)));
-                     await Promise.all(DD)
-                   } else await cD(ED, this.helpers)
-                 } catch (aD) {
-                   throw this.handleError(aD)
-                 }
-               }
-           }
-           return this.processed = !0, this.stringify()
+           }), void 0, void 0, !1, ((UU, pU) => {
+             aU && aU("LoadScript Error", pU)
+           }))
```

#### 269. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5593-L5594` → after: `L27608-L27611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27608-L27611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27608-L27611) · [Before (L5593-L5594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5593-L5594)

```diff
-         runOnRoot(DD) {
-           this.result.lastPlugin = DD;
+       }
+       static _LoadScriptWeb(UU, pU, aU, EU) {
+         let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
```

#### 270. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5596-L5603` → after: `L27613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27613) · [Before (L5596-L5603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5596-L5603)

```diff
-             if ("object" === typeof DD && DD.Once) {
-               if ("document" === this.result.root.type) {
-                 let ED = this.result.root.nodes.map((ED => DD.Once(ED, this.helpers)));
-                 return yD(ED[0]) ? Promise.all(ED) : ED
-               }
-               return DD.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof DD) return DD(this.result.root, this.result)
+             importScripts(UU), pU && pU()
```

#### 271. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5605` → after: `L27615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27615) · [Before (L5605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5605)

```diff
-             throw this.handleError(ED)
+             aU?.(`Unable to load script '${UU}' in worker`, sU)
```

#### 272. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5608-L5639` → after: `L27619-L27674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27619-L27674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27619-L27674) · [Before (L5608-L5639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5608-L5639)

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
- ... (16 more removed lines; see GitHub link above)
+         if (!(0, XU.m)()) return void aU?.(`Cannot load script '${UU}' outside of a window or a worker`);
+         const dU = document.getElementsByTagName("head")[0],
+           HU = document.createElement("script");
+         cU ? (HU.setAttribute("type", "module"), HU.innerText = UU) : (HU.setAttribute("type", "text/javascript"), HU.setAttribute("src", UU)), EU && (HU.id = EU), HU.onload = () => {
+           pU && pU()
+         }, HU.onerror = pU => {
+           aU && aU(`Unable to load script '${UU}'`, pU)
+         }, dU.appendChild(HU)
+       }
+       static async LoadScriptAsync(UU, pU) {
+         return await new Promise(((aU, EU) => {
+           this.LoadScript(UU, (() => {
+             aU()
+           }), ((UU, pU) => {
+             EU(pU || new Error(UU))
+           }), pU)
+ ... (40 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5641-L5652` → after: `L27676-L27683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27676-L27683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27676-L27683) · [Before (L5641-L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5641-L5652)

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
+       }
+       static UnregisterTopRootEvents(UU, pU) {
+         for (let EU = 0; EU < pU.length; EU++) {
+           const cU = pU[EU];
+           UU.removeEventListener(cU.name, cU.handler);
+           try {
+             UU.parent && UU.parent.removeEventListener(cU.name, cU.handler)
+           } catch (aU) {}
```

#### 274. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5654-L5680` → after: `L27685-L27720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27685-L27720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27685-L27720) · [Before (L5654-L5680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5654-L5680)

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
- ... (11 more removed lines; see GitHub link above)
+       }
+       static async DumpFramebuffer(UU, pU, aU, EU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static DumpData(UU, pU, aU, EU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static async DumpDataAsync(UU, pU, aU) {
+         throw (0, hU.g)("DumpTools")
+       }
+       static _IsOffScreenCanvas(UU) {
+         return void 0 !== UU.convertToBlob
+       }
+       static ToBlob(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           cU = arguments.length > 3 ? arguments[3] : void 0;
+ ... (20 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5682` → after: `L27722-L27730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27722-L27730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27722-L27730) · [Before (L5682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5682)

```diff
-           ED.pop()
+           EU.Download(UU, pU)
+         } else if (UU && "undefined" !== typeof URL) {
+           const pU = URL.createObjectURL(UU),
+             aU = window.open("");
+           if (!aU) return;
+           const EU = aU.document.createElement("img");
+           EU.onload = function() {
+             URL.revokeObjectURL(pU)
+           }, EU.src = pU, aU.document.body.appendChild(EU)
```

#### 276. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5684-L5689` → after: `L27732-L27747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27732-L27747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27732-L27747) · [Before (L5684-L5689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5684-L5689)

```diff
-         walkSync(ED) {
-           ED[DD] = !0;
-           let aD = SD(ED);
-           for (let cD of aD)
-             if (0 === cD) ED.nodes && ED.each((ED => {
-               ED[DD] || this.walkSync(ED)
+       }
+       static EncodeScreenshotCanvasData(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           cU = arguments.length > 3 ? arguments[3] : void 0,
+           XU = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof cU && pU) {
+           if (pU) {
+             if (EU._IsOffScreenCanvas(UU)) return void UU.convertToBlob({
+               type: aU,
+               quality: XU
+             }).then((UU => {
+               const aU = new FileReader;
+               aU.readAsDataURL(UU), aU.onloadend = () => {
+                 const UU = aU.result;
+                 pU(UU)
+               }
```

#### 277. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5691-L5700` → after: `L27749-L27818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27749-L27818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27749-L27818) · [Before (L5691-L5700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5691-L5700)

```diff
-             else {
-               let DD = this.listeners[cD];
-               if (DD && this.visitSync(DD, ED.toProxy())) return
-             }
-         }
-         warnings() {
-           return this.sync().warnings()
-         }
-         get content() {
-           return this.stringify().content
+             const cU = UU.toDataURL(aU, XU);
+             pU(cU)
+           }
+         } else this.ToBlob(UU, (function(UU) {
+           UU && EU.DownloadBlob(UU, cU), pU && pU("")
+         }), aU, XU)
+       }
+       static Download(UU, pU) {
+         if ("undefined" === typeof URL) return;
+         const aU = window.URL.createObjectURL(UU),
+           EU = document.createElement("a");
+         document.body.appendChild(EU), EU.style.display = "none", EU.href = aU, EU.download = pU, EU.addEventListener("click", (() => {
+           EU.parentElement && EU.parentElement.removeChild(EU)
+         })), EU.click(), window.URL.revokeObjectURL(aU)
+       }
+       static BackCompatCameraNoPreventDefault(UU) {
+ ... (54 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5702-L5703` → after: `L27820-L27844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27820-L27844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27820-L27844) · [Before (L5702-L5703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5702-L5703)

```diff
-         get css() {
-           return this.stringify().css
+         pU && EU._Performance.mark && EU._Performance.mark(UU + "-Begin")
+       }
+       static _EndUserMark(UU) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && EU._Performance.mark && (EU._Performance.mark(UU + "-End"), EU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
+       }
+       static _StartPerformanceConsole(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         pU && (EU._StartUserMark(UU, pU), console.time && console.time(UU))
+       }
+       static _EndPerformanceConsole(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         pU && (EU._EndUserMark(UU, pU), console.timeEnd(UU))
+       }
+       static _StartMarkNative(UU) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (EU._NativePerformanceCounterHandles.has(UU)) EU.Warn(`Performance counter with name ${UU} is already started.`);
+ ... (9 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5705-L5706` → after: `L27846-L27858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27846-L27858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27846-L27858) · [Before (L5705-L5706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5705-L5706)

```diff
-         get map() {
-           return this.stringify().map
+       }
+       static get Now() {
+         return sU.c.Now
+       }
+       static GetClassName(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           aU = null;
+         if (!pU && UU.getClassName) aU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             aU = (pU ? UU : Object.getPrototypeOf(UU)).constructor.__bjsclassName__
+           }
+           aU || (aU = typeof UU)
```

#### 280. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5708-L5709` → after: `L27860-L27877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27860-L27877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27860-L27877) · [Before (L5708-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5708-L5709)

```diff
-         get messages() {
-           return this.sync().messages
+         return aU
+       }
+       static First(UU, pU) {
+         for (const aU of UU)
+           if (pU(aU)) return aU;
+         return null
+       }
+       static getFullClassName(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           aU = null,
+           EU = null;
+         if (!pU && UU.getClassName) aU = UU.getClassName();
+         else {
+           if (UU instanceof Object) {
+             const cU = pU ? UU : Object.getPrototypeOf(UU);
+             aU = cU.constructor.__bjsclassName__, EU = cU.constructor.__bjsmoduleName__
+ ... (2 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5711-L5712` → after: `L27879-L27973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27879-L27973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27879-L27973) · [Before (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5711-L5712)

```diff
-         get opts() {
-           return this.result.opts
+         return aU ? (null != EU ? EU + "." : "") + aU : null
+       }
+       static async DelayAsync(UU) {
+         await new Promise((pU => {
+           setTimeout((() => {
+             pU()
+           }), UU)
+         }))
+       }
+       static IsSafari() {
+         return !!(0, XU.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       }
+     }
+     EU = VU, VU.AssetBaseUrl = "", VU.UseCustomRequestHeaders = !1, VU.CustomRequestHeaders = DU.b.CustomRequestHeaders, VU.GetDOMTextContent = XU.d, VU._DefaultCdnUrl = "https://cdn.babylonjs.com", VU._CdnVersion = "9.28.0", VU._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
+       const pU = document.createElement("a");
+       return pU.href = UU, pU.href
+ ... (79 more added lines; see GitHub link above)
```

#### 282. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5714-L5715` → after: `L27975-L27983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27975-L27983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27975-L27983) · [Before (L5714-L5715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5714-L5715)

```diff
-         get processor() {
-           return this.result.processor
+         const aU = {
+           setRequestHeader: (UU, aU) => {
+             pU[UU] = aU
+           }
+         };
+         for (const cU of EU.CustomRequestModifiers) {
+           if (EU._ShouldSkipRequestModifications(UU)) break;
+           const pU = cU(aU, UU);
+           "string" === typeof pU && (UU = pU)
```

#### 283. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5717-L5718` → after: `L27985-L27987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27985-L27987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27985-L27987) · [Before (L5717-L5718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5717-L5718)

```diff
-         get root() {
-           return this.sync().root
+         return {
+           url: UU,
+           headers: pU
```

#### 284. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5720-L5721` → after: `L27989-L28002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R27989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L27989-L28002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L27989-L28002) · [Before (L5720-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5720-L5721)

```diff
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
+       }
+       static async FetchAsync(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const aU = pU.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: cU,
+             headers: XU
+           } = EU._CollectCustomizations(EU._CleanUrl(UU), pU.headers ?? {});
+           return await fetch(cU, {
+             method: aU,
+             headers: XU,
+             body: pU.body ?? void 0
+           })
```

#### 285. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5728-L5827` → after: `L28094-L28120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28094-L28120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28094-L28120) · [Before (L5728-L5827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5728-L5827)

```diff
- 
-     function hm() {
-       if (jm) return Fm;
-       jm = 1;
-       let DD = function() {
-           if (Cm) return Sm;
-           Cm = 1;
-           let DD = Qm(),
-             ED = Pm(),
-             aD = (Jm(), fm());
-           const cD = Xm();
-           class mD {
-             constructor(aD, mD, kD) {
-               let TD;
-               mD = mD.toString(), this.stringified = !1, this._processor = aD, this._css = mD, this._opts = kD, this._map = void 0;
-               let vD = ED;
- ... (84 more removed lines; see GitHub link above)
+     EU.CustomRequestHeaders = {}, EU.CustomRequestModifiers = new Array, EU.SkipRequestModificationForBabylonCDN = !0
+   },
+   44619: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => XU
+     });
+     var EU = aU(44612),
+       cU = aU(44295);
+     class XU {
+       constructor(UU) {
+         this._vertexBuffers = {}, this._activePostProcesses = [], this.onBeforeRenderObservable = new cU.d, this._scene = UU
+       }
+       _prepareBuffers() {
+         if (this._vertexBuffers[EU.k.PositionKind]) return;
+         const UU = [];
+         UU.push(1, 1), UU.push(-1, 1), UU.push(-1, -1), UU.push(1, -1), this._vertexBuffers[EU.k.PositionKind] = new EU.k(this._scene.KV(), UU, EU.k.PositionKind, !1, !1, 2), this._buildIndexBuffer()
+ ... (11 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5829-L5831` → after: `L28122-L28146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28122-L28146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28122-L28146) · [Before (L5829-L5831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5829-L5831)

```diff
-         process(aD) {
-           let cD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || cD.parser || cD.stringifier || cD.syntax ? new ED(this, aD, cD) : new DD(this, aD, cD)
+         return pU
+       }
+       _rebuild() {
+         const UU = this._vertexBuffers[EU.k.PositionKind];
+         UU && (UU._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const aU = this._scene.activeCamera;
+         return !!aU && (pU = pU || this._getActivePostProcesses(aU._postProcesses), !(!pU || 0 === pU.length || !this._scene.postProcessesEnabled) && (pU[0].activate(aU, UU, null !== pU && void 0 !== pU), !0))
+       }
+       directRender(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5833-L5834` → after: `L28148-L28160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28148-L28160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28148-L28160) · [Before (L5833-L5834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5833-L5834)

```diff
-         use(DD) {
-           return this.plugins = this.plugins.concat(this.normalize([DD])), this
+         HU.setDepthBuffer(!0), HU.setDepthWrite(!0)
+       }
+       _finalizeFrame(UU, pU, aU, EU) {
+         let cU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const XU = this._scene.activeCamera;
+         if (!XU) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (EU = EU || this._getActivePostProcesses(XU._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const dU = this._scene.KV();
+         for (let HU = 0, sU = EU.length; HU < sU; HU++) {
+           const hU = EU[HU];
+           if (HU < sU - 1 ? hU._outputTexture = EU[HU + 1].activate(XU, pU?.texture) : (pU ? (dU.bindFramebuffer(pU, aU, void 0, void 0, cU), hU._outputTexture = pU) : (dU.restoreDefaultFramebuffer(), hU._outputTexture = null), dU._debugInsertMarker?.(`post process ${EU[HU].name} … [truncated]
+           const DU = hU.apply();
+           DU && (hU.onBeforeRenderObservable.notifyObservers(DU), this._prepareBuffers(), dU.bindBuffers(this._vertexBuffers, this._indexBuffer, DU), dU.drawElementsType(0, 0, 6), hU.onAfterRenderObservable.notifyObservers(DU))
```

#### 288. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5837-L5908` → after: `L28164-L28166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28164-L28166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28164-L28166) · [Before (L5837-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5837-L5908)

```diff
-       return Fm = mD, mD.default = mD, cD.registerProcessor(mD), aD.registerProcessor(mD), Fm
-     }
-     const Ym = Ic(function() {
-       if (Wm) return bm;
-       Wm = 1;
-       let DD = ec(),
-         ED = Gm(),
-         aD = lm(),
-         cD = qm(),
-         mD = hm(),
-         kD = Pm(),
-         TD = function() {
-           if (em) return Vm;
-           em = 1;
-           let DD = Gm(),
-             ED = Km(),
- ... (56 more removed lines; see GitHub link above)
+       dispose() {
+         const UU = this._vertexBuffers[EU.k.PositionKind];
+         UU && (UU.dispose(), this._vertexBuffers[EU.k.PositionKind] = null), this._indexBuffer && (this._scene.KV()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
```

#### 289. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5910-L5942` → after: `L28168-L28178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28168-L28178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28168-L28178) · [Before (L5910-L5942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5910-L5942)

```diff
-       return eD.plugin = function(DD, ED) {
-         let aD, cD = !1;
- 
-         function kD() {
-           console && console.warn && !cD && (cD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
- ... (17 more removed lines; see GitHub link above)
+     }
+   },
+   44631: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => vU
+     });
+     var EU = aU(44587),
+       cU = aU(44459);
+     const XU = [],
+       dU = [];
+     let HU = !1;
```

#### 290. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5944-L5952` → after: `L28180-L28181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28180-L28181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28180-L28181) · [Before (L5944-L5952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5944-L5952)

```diff
-     function pm(DD) {
-       const ED = [];
-       for (const aD in DD) {
-         const cD = DD[aD];
-         if ("string" !== typeof cD) continue;
-         const mD = Dk(aD);
-         ED.push(`${mD}: ${cD};`)
-       }
-       return ED.join(" ")
+     function sU(UU, pU) {
+       for (; UU.length < pU;) UU.push(void 0)
```

#### 291. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5960-L5961` → after: `L28184-L28185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28184-L28185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28184-L28185) · [Before (L5960-L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5960-L5961)

```diff
-       constructor() {
-         Tc(this, "parentElement", null), Tc(this, "parentNode", null), Tc(this, "ownerDocument"), Tc(this, "firstChild", null), Tc(this, "lastChild", null), Tc(this, "previousSibling", null), Tc(this, "nextSibling", null), Tc(this, "ELEMENT_NODE", 1), Tc(this, "TEXT_NODE", 3), Tc … [truncated]
+       set opaqueSortCompareFn(UU) {
+         this._opaqueSortCompareFn = UU || hU.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
```

#### 292. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5963-L5967` → after: `L28187-L28188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28187-L28188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28187-L28188) · [Before (L5963-L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5963-L5967)

```diff
-       get childNodes() {
-         const DD = [];
-         let ED = this.firstChild;
-         for (; ED;) DD.push(ED), ED = ED.nextSibling;
-         return DD
+       set alphaTestSortCompareFn(UU) {
+         this._alphaTestSortCompareFn = UU || hU.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
```

#### 293. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5969-L5977` → after: `L28190-L28191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28190-L28191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28190-L28191) · [Before (L5969-L5977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5969-L5977)

```diff
-       contains(DD) {
-         if (!(DD instanceof Ek)) return !1;
-         if (DD.ownerDocument !== this.ownerDocument) return !1;
-         if (DD === this) return !0;
-         for (; DD.parentNode;) {
-           if (DD.parentNode === this) return !0;
-           DD = DD.parentNode
-         }
-         return !1
+       set transparentSortCompareFn(UU) {
+         this._transparentSortCompareFn = UU || hU.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
```

#### 294. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5979-L5980` → after: `L28193-L28248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28193-L28248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28193-L28248) · [Before (L5979-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5979-L5980)

```diff
-       appendChild(DD) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+         this.index = UU, this._opaqueSubMeshes = new EU.e(256), this._transparentSubMeshes = new EU.e(256), this._alphaTestSubMeshes = new EU.e(256), this._depthOnlySubMeshes = new EU.e(256), this._particleSystems = new EU.e(256), this._spriteManagers = new EU.e(256), this._empty … [truncated]
+       }
+       render(UU, pU, aU, EU) {
+         let cU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+           dU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           HU = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
+           sU = arguments.length > 8 ? arguments[8] : void 0;
+         if (UU) return void UU(this._opaqueSubMeshes, this._alphaTestSubMeshes, this._transparentSubMeshes, this._depthOnlySubMeshes);
+         const hU = this._scene.KV();
+         cU && 0 !== this._depthOnlySubMeshes.length && (hU.setColorWrite(!1), this._renderAlphaTest(this._depthOnlySubMeshes), hU.setColorWrite(!0)), XU && 0 !== this._opaqueSubMeshes.length && this._renderOpaque(this._opaqueSubMeshes), dU && 0 !== this._alphaTestSubMeshes.length … [truncated]
+         const DU = hU.getStencilBuffer();
+ ... (40 more added lines; see GitHub link above)
```

#### 295. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5982-L5983` → after: `L28250-L28266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28250-L28266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28250-L28266) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5982-L5983)

```diff
-       insertBefore(DD, ED) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       static _DrawSorted(UU, pU, aU, EU) {
+         let cU;
+         const XU = UU[0].getMesh().CpU();
+         for (let dU = 0; dU < pU; dU++) {
+           if (cU = UU[dU], XU._activeMeshesFrozenButKeepClipping && !cU.isInFrustum(XU._frustumPlanes)) continue;
+           let pU = !1;
+           if (aU) {
+             const UU = cU.NpU();
+             if (UU && UU.needDepthPrePass && !EU) {
+               pU = !0;
+               const aU = UU.CpU().KV();
+               aU.setColorWrite(!1), aU.setAlphaMode(0), cU.render(!1), aU.setColorWrite(!0)
+             }
+           }
+           const HU = cU._renderingMesh;
+           !pU && HU._renderRunFollower(cU, aU) || cU.render(aU)
+ ... (1 more added lines; see GitHub link above)
```

#### 296. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5985-L5986` → after: `L28268-L28308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28268-L28308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28268-L28308) · [Before (L5985-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5985-L5986)

```diff
-       removeChild(DD) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       static _StableSort(UU, pU, aU) {
+         for (let EU = 0; EU < pU; EU += 16) {
+           const cU = Math.min(EU + 16, pU);
+           for (let pU = EU + 1; pU < cU; pU++) {
+             const cU = UU[pU];
+             let XU = EU,
+               dU = pU;
+             for (; XU < dU;) {
+               const pU = XU + dU >>> 1;
+               aU(cU, UU[pU]) < 0 ? dU = pU : XU = pU + 1
+             }
+             for (let aU = pU; aU > XU; aU--) UU[aU] = UU[aU - 1];
+             UU[XU] = cU
+           }
+         }
+         if (!(pU <= 16)) {
+ ... (25 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5988-L5989` → after: `L28310-L28311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28310-L28311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28310-L28311) · [Before (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       static defaultTransparentSortCompare(UU, pU) {
+         return UU._alphaIndex > pU._alphaIndex ? 1 : UU._alphaIndex < pU._alphaIndex ? -1 : hU.backToFrontSortCompare(UU, pU)
```

#### 298. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5991-L5995` → after: `L28313-L28314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28313-L28314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28313-L28314) · [Before (L5991-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5991-L5995)

```diff
-     }
-     class ak extends Ek {
-       constructor() {
-         for (var DD = arguments.length, ED = new Array(DD), aD = 0; aD < DD; aD++) ED[aD] = arguments[aD];
-         super(ED), Tc(this, "nodeType", 9), Tc(this, "nodeName", "#document"), Tc(this, "compatMode", "CSS1Compat"), Tc(this, "RRNodeType", Um.Document), Tc(this, "textContent", null), this.ownerDocument = this
+       static backToFrontSortCompare(UU, pU) {
+         return UU._distanceToCamera < pU._distanceToCamera ? 1 : UU._distanceToCamera > pU._distanceToCamera ? -1 : 0
```

#### 299. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L5997-L5998` → after: `L28316-L28317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28316-L28317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28316-L28317) · [Before (L5997-L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((DD => DD.RRNodeType === Um.Element && "HTML" === DD.tagName)) || null
+       static frontToBackSortCompare(UU, pU) {
+         return UU._distanceToCamera < pU._distanceToCamera ? -1 : UU._distanceToCamera > pU._distanceToCamera ? 1 : 0
```

#### 300. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6000-L6002` → after: `L28319-L28322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28319-L28322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28319-L28322) · [Before (L6000-L6002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6000-L6002)

```diff
-       get body() {
-         var DD;
-         return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Um.Element && "BODY" === DD.tagName))) || null
+       static PainterSortCompare(UU, pU) {
+         const aU = UU.getMesh(),
+           EU = pU.getMesh();
+         return aU.material && EU.material ? aU.material.uniqueId - EU.material.uniqueId : aU.uniqueId - EU.uniqueId
```

#### 301. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6004-L6006` → after: `L28324-L28325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28324-L28325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28324-L28325) · [Before (L6004-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6004-L6006)

```diff
-       get head() {
-         var DD;
-         return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Um.Element && "HEAD" === DD.tagName))) || null
+       prepare() {
+         this._opaqueSubMeshes.reset(), this._transparentSubMeshes.reset(), this._alphaTestSubMeshes.reset(), this._depthOnlySubMeshes.reset(), this._particleSystems.reset(), this.prepareSprites(), this._edgesRenderers.reset(), this._empty = !0
```

#### 302. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6008-L6009` → after: `L28327-L28328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28327-L28328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28327-L28328) · [Before (L6008-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       prepareSprites() {
+         this._spriteManagers.reset()
```

#### 303. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6011-L6012` → after: `L28330-L28331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28330-L28331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28330-L28331) · [Before (L6011-L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       dispose() {
+         this._opaqueSubMeshes.dispose(), this._transparentSubMeshes.dispose(), this._alphaTestSubMeshes.dispose(), this._depthOnlySubMeshes.dispose(), this._particleSystems.dispose(), this._spriteManagers.dispose(), this._edgesRenderers.dispose()
```

#### 304. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6014-L6018` → after: `L28333-L28334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28333-L28334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28333-L28334) · [Before (L6014-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6014-L6018)

```diff
-       appendChild(DD) {
-         const ED = DD.RRNodeType;
-         if ((ED === Um.Element || ED === Um.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === ED))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ED===Um.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const aD = uk(this, DD);
-         return aD.parentElement = null, aD
+       dispatch(UU, pU, aU) {
+         void 0 === pU && (pU = UU.getMesh()), void 0 === aU && (aU = UU.NpU()), null !== aU && void 0 !== aU && (aU.needAlphaBlendingForMesh(pU) ? this._transparentSubMeshes.push(UU) : aU.needAlphaTestingForMesh(pU) ? (aU.needDepthPrePass && !this.disableDepthPrePass && this._dep … [truncated]
```

#### 305. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6020-L6024` → after: `L28336-L28337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28336-L28337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28336-L28337) · [Before (L6020-L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6020-L6024)

```diff
-       insertBefore(DD, ED) {
-         const aD = DD.RRNodeType;
-         if ((aD === Um.Element || aD === Um.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === aD))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${aD===Um.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const cD = yk(this, DD, ED);
-         return cD.parentElement = null, cD
+       dispatchSprites(UU) {
+         this._spriteManagers.push(UU), this._empty = !1
```

#### 306. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6026-L6027` → after: `L28339-L28340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28339-L28340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28339-L28340) · [Before (L6026-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6026-L6027)

```diff
-       removeChild(DD) {
-         return Sk(this, DD)
+       dispatchParticles(UU) {
+         this._particleSystems.push(UU), this._empty = !1
```

#### 307. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6029-L6030` → after: `L28342-L28352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28342-L28352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28342-L28352) · [Before (L6029-L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       _renderParticles(UU) {
+         if (0 === this._particleSystems.length) return;
+         const pU = this._scene.activeCamera;
+         this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+         for (let aU = 0; aU < this._particleSystems.length; aU++) {
+           const EU = this._particleSystems.data[aU];
+           if (0 === (pU && pU.layerMask & EU.layerMask)) continue;
+           const cU = EU.emitter;
+           cU.position && UU && -1 === UU.indexOf(cU) || this._scene._activeParticles.addCount(EU.render(), !1)
+         }
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 308. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6032-L6037` → after: `L28354-L28360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28354-L28360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28354-L28360) · [Before (L6032-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6032-L6037)

```diff
-       close() {}
-       write(DD) {
-         let ED;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === DD ? ED = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === DD && (ED = "-//W3C//DTD HTML 4.0 Transitional//EN"), ED) {
-           const DD = this.createDocumentType("html", ED, "");
-           this.open(), this.appendChild(DD)
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const UU = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let pU = 0; pU < this._spriteManagers.length; pU++) {
+           const aU = this._spriteManagers.data[pU];
+           0 !== (UU && UU.layerMask & aU.layerMask) && aU.render()
```

#### 309. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6040-L6041` → after: `L28364-L28369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28364-L28369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28364-L28369) · [Before (L6040-L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6040-L6041)

```diff
-       createDocument(DD, ED, aD) {
-         return new ak
+     }
+     hU._ZeroVector = cU.t.Zero();
+     class DU {}
+     class vU {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
```

#### 310. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6043-L6045` → after: `L28371-L28373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28371-L28373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28371-L28373) · [Before (L6043-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6043-L6045)

```diff
-       createDocumentType(DD, ED, aD) {
-         const cD = new ck(DD, ED, aD);
-         return cD.ownerDocument = this, cD
+       set disableDepthPrePass(UU) {
+         this._disableDepthPrePass = UU;
+         for (const pU of this._renderingGroups) pU.disableDepthPrePass = UU
```

#### 311. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6047-L6049` → after: `L28375-L28376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28375-L28376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28375-L28376) · [Before (L6047-L6049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6047-L6049)

```diff
-       createElement(DD) {
-         const ED = new mk(DD);
-         return ED.ownerDocument = this, ED
+       get maintainStateBetweenFrames() {
+         return this._maintainStateBetweenFrames
```

#### 312. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6051-L6052` → after: `L28378-L28379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28378-L28379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28378-L28379) · [Before (L6051-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6051-L6052)

```diff
-       createElementNS(DD, ED) {
-         return this.createElement(ED)
+       set maintainStateBetweenFrames(UU) {
+         UU !== this._maintainStateBetweenFrames && (this._maintainStateBetweenFrames = UU, this._maintainStateBetweenFrames || this.restoreDispachedFlags())
```

#### 313. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6054-L6056` → after: `L28381-L28387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28381-L28387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28381-L28387) · [Before (L6054-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6054-L6056)

```diff
-       createTextNode(DD) {
-         const ED = new vk(DD);
-         return ED.ownerDocument = this, ED
+       restoreDispachedFlags() {
+         for (const UU of this._scene.meshes)
+           if (UU.TpU)
+             for (const pU of UU.TpU) pU._wasDispatched = !1;
+         if (this._scene.spriteManagers)
+           for (const UU of this._scene.spriteManagers) UU._wasDispatched = !1;
+         for (const UU of this._scene.particleSystems) UU._wasDispatched = !1
```

#### 314. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6058-L6060` → after: `L28389-L28441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28389-L28441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28389-L28441) · [Before (L6058-L6060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6058-L6060)

```diff
-       createComment(DD) {
-         const ED = new nk(DD);
-         return ED.ownerDocument = this, ED
+       constructor(UU) {
+         this._useSceneAutoClearSetup = !1, this._disableDepthPrePass = !1, this._renderingGroups = new Array, this._autoClearDepthStencil = {}, this._customOpaqueSortCompareFn = {}, this._customAlphaTestSortCompareFn = {}, this._customTransparentSortCompareFn = {}, this._renderin … [truncated]
+         for (let pU = vU.MIN_RENDERINGGROUPS; pU < vU.MAX_RENDERINGGROUPS; pU++) this._autoClearDepthStencil[pU] = {
+           autoClear: !0,
+           depth: !0,
+           stencil: !0
+         }
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(UU) {
+         const pU = UU || 0;
+         return this._prepareRenderingGroup(pU), this._renderingGroups[pU]
+       }
+       _clearDepthStencilBuffer() {
+ ... (37 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6062-L6064` → after: `L28443-L28448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28443-L28448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28443-L28448) · [Before (L6062-L6064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6062-L6064)

```diff
-       createCDATASection(DD) {
-         const ED = new sk(DD);
-         return ED.ownerDocument = this, ED
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+             const pU = this._renderingGroups[UU];
+             pU && pU.prepare()
+           }
```

#### 316. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6066-L6067` → after: `L28450-L28455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28450-L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28450-L28455) · [Before (L6066-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+             const pU = this._renderingGroups[UU];
+             pU && pU.prepareSprites()
+           }
```

#### 317. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6069-L6072` → after: `L28457-L28458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28457-L28458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28457-L28458) · [Before (L6069-L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6069-L6072)

```diff
-     }
-     class ck extends Ek {
-       constructor(DD, ED, aD) {
-         super(), Tc(this, "nodeType", 10), Tc(this, "RRNodeType", Um.DocumentType), Tc(this, "name"), Tc(this, "publicId"), Tc(this, "systemId"), Tc(this, "textContent", null), this.name = DD, this.publicId = ED, this.systemId = aD, this.nodeName = DD
+       dispose() {
+         this.freeRenderingGroups(), this._renderingGroups.length = 0, this._renderingGroupInfo = null
```

#### 318. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6074-L6075` → after: `L28460-L28464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28460-L28464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28460-L28464) · [Before (L6074-L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       freeRenderingGroups() {
+         for (let UU = vU.MIN_RENDERINGGROUPS; UU < vU.MAX_RENDERINGGROUPS; UU++) {
+           const pU = this._renderingGroups[UU];
+           pU && pU.dispose()
+         }
```

#### 319. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6077-L6080` → after: `L28466-L28467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28466-L28467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28466-L28467) · [Before (L6077-L6080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6077-L6080)

```diff
-     }
-     class mk extends Ek {
-       constructor(DD) {
-         super(), Tc(this, "nodeType", 1), Tc(this, "RRNodeType", Um.Element), Tc(this, "tagName"), Tc(this, "attributes", {}), Tc(this, "shadowRoot", null), Tc(this, "scrollLeft"), Tc(this, "scrollTop"), this.tagName = DD.toUpperCase(), this.nodeName = DD.toUpperCase()
+       _prepareRenderingGroup(UU) {
+         void 0 === this._renderingGroups[UU] && (this._renderingGroups[UU] = new hU(UU, this._scene, this._customOpaqueSortCompareFn[UU], this._customAlphaTestSortCompareFn[UU], this._customTransparentSortCompareFn[UU]), this._renderingGroups[UU].disableDepthPrePass = this._disab … [truncated]
```

#### 320. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6082-L6084` → after: `L28469-L28470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28469-L28470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28469-L28470) · [Before (L6082-L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6082-L6084)

```diff
-       get textContent() {
-         let DD = "";
-         return this.childNodes.forEach((ED => DD += ED.textContent)), DD
+       dispatchSprites(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchSprites(UU))
```

#### 321. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6086-L6087` → after: `L28472-L28473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28472-L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28472-L28473) · [Before (L6086-L6087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6086-L6087)

```diff
-       set textContent(DD) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(DD))
+       dispatchParticles(UU) {
+         this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(UU.renderingGroupId).dispatchParticles(UU))
```

#### 322. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6089-L6092` → after: `L28475-L28476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28475-L28476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28475-L28476) · [Before (L6089-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6089-L6092)

```diff
-       get classList() {
-         return new Ik(this.attributes.class, (DD => {
-           this.attributes.class = DD
-         }))
+       dispatch(UU, pU, aU) {
+         void 0 === pU && (pU = UU.getMesh()), this.maintainStateBetweenFrames && UU._wasDispatched || (UU._wasDispatched = !0, this.getRenderingGroup(pU.renderingGroupId).dispatch(UU, pU, aU))
```

#### 323. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6094-L6095` → after: `L28478-L28485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28478-L28485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28478-L28485) · [Before (L6094-L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         if (this._customOpaqueSortCompareFn[UU] = pU, this._customAlphaTestSortCompareFn[UU] = aU, this._customTransparentSortCompareFn[UU] = EU, this._renderingGroups[UU]) {
+           const pU = this._renderingGroups[UU];
+           pU.opaqueSortCompareFn = this._customOpaqueSortCompareFn[UU], pU.alphaTestSortCompareFn = this._customAlphaTestSortCompareFn[UU], pU.transparentSortCompareFn = this._customTransparentSortCompareFn[UU]
+         }
```

#### 324. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6097-L6098` → after: `L28487-L28494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28487-L28494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28487-L28494) · [Before (L6097-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[UU] = {
+           autoClear: pU,
+           depth: aU,
+           stencil: EU
+         }
```

#### 325. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6100-L6121` → after: `L28496-L28497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28496-L28497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28496-L28497) · [Before (L6100-L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6100-L6121)

```diff
-       get style() {
-         const DD = this.attributes.style ? function(DD) {
-             const ED = {},
-               aD = /:(.+)/;
-             return DD.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(DD) {
-               if (DD) {
-                 const cD = DD.split(aD);
-                 cD.length > 1 && (ED[Om(cD[0].trim())] = cD[1].trim())
-               }
-             })), ED
-           }(this.attributes.style) : {},
-           ED = /\B([A-Z])/g;
-         return DD.setProperty = (aD, cD, mD) => {
-           if (ED.test(aD)) return;
-           const kD = Om(aD);
-           cD ? DD[kD] = cD : delete DD[kD], "important" === mD && (DD[kD] += " !important"), this.attributes.style = pm(DD)
- ... (6 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(UU) {
+         return this._autoClearDepthStencil[UU]
```

#### 326. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6123-L6124` → after: `L28499-L28508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28499-L28508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28499-L28508) · [Before (L6123-L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6123-L6124)

```diff
-       getAttribute(DD) {
-         return void 0 === this.attributes[DD] ? null : this.attributes[DD]
+     }
+     vU.MAX_RENDERINGGROUPS = 4, vU.MIN_RENDERINGGROUPS = 0, vU.AUTOCLEAR = !0
+   },
+   44382: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => EU
+     });
+     class EU {
+       constructor(UU) {
+         this._supportBlendParametersPerTarget = UU, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
```

#### 327. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6126-L6127` → after: `L28510-L28511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28510-L28511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28510-L28511) · [Before (L6126-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6126-L6127)

```diff
-       setAttribute(DD, ED) {
-         this.attributes[DD] = ED
+       get isDirty() {
+         return this._isAlphaBlendDirty || this._isBlendFunctionParametersDirty || this._isBlendEquationParametersDirty
```

#### 328. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6129-L6130` → after: `L28513-L28514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28513-L28514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28513-L28514) · [Before (L6129-L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6129-L6130)

```diff
-       setAttributeNS(DD, ED, aD) {
-         this.setAttribute(ED, aD)
+       get alphaBlend() {
+         return this._numTargetEnabled > 0
```

#### 329. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6132-L6133` → after: `L28516-L28517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28516-L28517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28516-L28517) · [Before (L6132-L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6132-L6133)

```diff
-       removeAttribute(DD) {
-         delete this.attributes[DD]
+       set alphaBlend(UU) {
+         this.setAlphaBlend(UU)
```

#### 330. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6135-L6136` → after: `L28519-L28521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28519-L28521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28519-L28521) · [Before (L6135-L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6135-L6136)

```diff
-       appendChild(DD) {
-         return uk(this, DD)
+       setAlphaBlend(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this._alphaBlend[pU] !== UU && (UU ? this._numTargetEnabled++ : this._numTargetEnabled--, this._alphaBlend[pU] = UU, this._isAlphaBlendDirty = !0)
```

#### 331. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6138-L6139` → after: `L28523-L28524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28523-L28524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28523-L28524) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6138-L6139)

```diff
-       insertBefore(DD, ED) {
-         return yk(this, DD, ED)
+       setAlphaBlendConstants(UU, pU, aU, EU) {
+         this._blendConstants[0] === UU && this._blendConstants[1] === pU && this._blendConstants[2] === aU && this._blendConstants[3] === EU || (this._blendConstants[0] = UU, this._blendConstants[1] = pU, this._blendConstants[2] = aU, this._blendConstants[3] = EU, this._isBlendCo … [truncated]
```

#### 332. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6141-L6142` → after: `L28526-L28528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28526-L28528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28526-L28528) · [Before (L6141-L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6141-L6142)

```diff
-       removeChild(DD) {
-         return Sk(this, DD)
+       setAlphaBlendFunctionParameters(UU, pU, aU, EU) {
+         const cU = 4 * (arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0);
+         this._blendFunctionParameters[cU + 0] === UU && this._blendFunctionParameters[cU + 1] === pU && this._blendFunctionParameters[cU + 2] === aU && this._blendFunctionParameters[cU + 3] === EU || (this._blendFunctionParameters[cU + 0] = UU, this._blendFunctionParameters[cU +  … [truncated]
```

#### 333. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6144-L6146` → after: `L28530-L28532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28530-L28532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28530-L28532) · [Before (L6144-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6144-L6146)

```diff
-       attachShadow(DD) {
-         const ED = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = ED, ED
+       setAlphaEquationParameters(UU, pU) {
+         const aU = 2 * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0);
+         this._blendEquationParameters[aU + 0] === UU && this._blendEquationParameters[aU + 1] === pU || (this._blendEquationParameters[aU + 0] = UU, this._blendEquationParameters[aU + 1] = pU, this._isBlendEquationParametersDirty = !0)
```

#### 334. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6148-L6149` → after: `L28534-L28569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28534-L28569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28534-L28569) · [Before (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6148-L6149)

```diff
-       dispatchEvent(DD) {
-         return !0
+       reset() {
+         this._alphaBlend.fill(!1), this._numTargetEnabled = 0, this._blendFunctionParameters.fill(null), this._blendEquationParameters.fill(null), this._blendConstants[0] = null, this._blendConstants[1] = null, this._blendConstants[2] = null, this._blendConstants[3] = null, this. … [truncated]
+       }
+       apply(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._numTargets !== pU && (this._numTargets = pU, this._isAlphaBlendDirty = !0), this._blendDisabledTargetsMask !== aU && (this._blendDisabledTargetsMask = aU, this._isAlphaBlendDirty = !0), !this.isDirty) return;
+         if (this._isBlendConstantsDirty && (UU.blendColor(this._blendConstants[0], this._blendConstants[1], this._blendConstants[2], this._blendConstants[3]), this._isBlendConstantsDirty = !1), 1 === pU || !this._supportBlendParametersPerTarget) {
+           if (this._isAlphaBlendDirty) {
+             if (pU > 1 && 0 !== aU && this.alphaBlend) throw new Error("AlphaState: blending with integer MRT attachments requires per-target blend parameters");
+             this._alphaBlend[0] && 0 === (1 & aU) ? UU.enable(UU.BLEND) : UU.disable(UU.BLEND), this._isAlphaBlendDirty = !1
+           }
+           return this._isBlendFunctionParametersDirty && (UU.blendFuncSeparate(this._blendFunctionParameters[0], this._blendFunctionParameters[1], this._blendFunctionParameters[2], this._blendFunctionParameters[3]), this._isBlendFunctionParametersDirty = !1), void(this._isBlendEq … [truncated]
+         }
+         const EU = UU;
+         if (this._isAlphaBlendDirty) {
+ ... (20 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6151-L6154` → after: `L28571-L28637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28571-L28637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28571-L28637) · [Before (L6151-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6151-L6154)

```diff
-       toString() {
-         let DD = "";
-         for (const ED in this.attributes) DD += `${ED}="${this.attributes[ED]}" `;
-         return `${this.tagName} ${DD}`
+       setAlphaMode(UU, pU) {
+         let aU = 32774;
+         switch (UU) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, pU);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, pU);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, pU);
+             break;
+           case 6:
+ ... (51 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6157` → after: `L28640-L29062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R28640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L28640-L29062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L28640-L29062) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6157)

```diff
-     class kk extends mk {
+   },
+   44679: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => vU
+     });
+     var EU = aU(44491),
+       cU = aU(44459),
+       XU = aU(44496),
+       dU = aU(44295),
+       HU = aU(44300),
+       sU = aU(44350),
+       hU = aU(44509);
+     class DU {
+       constructor() {
+         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new dU.d, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       }
+ ... (407 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6159` → after: `L29064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29064) · [Before (L6159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6159)

```diff
-         super(...arguments), Tc(this, "currentTime"), Tc(this, "volume"), Tc(this, "paused"), Tc(this, "muted"), Tc(this, "playbackRate"), Tc(this, "loop")
+         this._count = 0, this._data = {}
```

#### 338. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6161-L6162` → after: `L29066-L29067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29066-L29067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29066-L29067) · [Before (L6161-L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6161-L6162)

```diff
-       attachShadow(DD) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       qUU(UU) {
+         this.clear(), UU.forEach(((UU, pU) => this.add(UU, pU)))
```

#### 339. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6164-L6165` → after: `L29069-L29071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29069-L29071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29069-L29071) · [Before (L6164-L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       get(UU) {
+         const pU = this._data[UU];
+         if (void 0 !== pU) return pU
```

#### 340. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6167-L6168` → after: `L29073-L29075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29073-L29075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29073-L29075) · [Before (L6167-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       getOrAddWithFactory(UU, pU) {
+         let aU = this.get(UU);
+         return void 0 !== aU || (aU = pU(UU), aU && this.add(UU, aU)), aU
```

#### 341. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6170-L6173` → after: `L29077-L29079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29077-L29079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29077-L29079) · [Before (L6170-L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6170-L6173)

```diff
-     }
-     class Tk extends mk {
-       constructor() {
-         super(...arguments), Tc(this, "tagName", "DIALOG"), Tc(this, "nodeName", "DIALOG")
+       getOrAdd(UU, pU) {
+         const aU = this.get(UU);
+         return void 0 !== aU ? aU : (this.add(UU, pU), pU)
```

#### 342. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6175-L6176` → after: `L29081-L29082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29081-L29082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29081-L29082) · [Before (L6175-L6176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       contains(UU) {
+         return void 0 !== this._data[UU]
```

#### 343. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6178-L6179` → after: `L29084-L29085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29084-L29085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29084-L29085) · [Before (L6178-L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       add(UU, pU) {
+         return void 0 === this._data[UU] && (this._data[UU] = pU, ++this._count, !0)
```

#### 344. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6181-L6182` → after: `L29087-L29088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29087-L29088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29087-L29088) · [Before (L6181-L6182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       set(UU, pU) {
+         return void 0 !== this._data[UU] && (this._data[UU] = pU, !0)
```

#### 345. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6184-L6185` → after: `L29090-L29092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29090-L29092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29090-L29092) · [Before (L6184-L6185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       getAndRemove(UU) {
+         const pU = this.get(UU);
+         return void 0 !== pU ? (delete this._data[UU], --this._count, pU) : null
```

#### 346. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6187-L6188` → after: `L29094-L29095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29094-L29095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29094-L29095) · [Before (L6187-L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       remove(UU) {
+         return !!this.contains(UU) && (delete this._data[UU], --this._count, !0)
```

#### 347. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6190-L6193` → after: `L29097-L29098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29097-L29098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29097-L29098) · [Before (L6190-L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6190-L6193)

```diff
-     }
-     class vk extends Ek {
-       constructor(DD) {
-         super(), Tc(this, "nodeType", 3), Tc(this, "nodeName", "#text"), Tc(this, "RRNodeType", Um.Text), Tc(this, "data"), this.data = DD
+       clear() {
+         this._data = {}, this._count = 0
```

#### 348. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6195-L6196` → after: `L29100-L29101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29100-L29101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29100-L29101) · [Before (L6195-L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       get count() {
+         return this._count
```

#### 349. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6198-L6199` → after: `L29103-L29106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29103-L29106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29103-L29106) · [Before (L6198-L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6198-L6199)

```diff
-       set textContent(DD) {
-         this.data = DD
+       forEach(UU) {
+         for (const pU in this._data) {
+           UU(pU, this._data[pU])
+         }
```

#### 350. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6201-L6202` → after: `L29108-L29113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29108-L29113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29108-L29113) · [Before (L6201-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       first(UU) {
+         for (const pU in this._data) {
+           const aU = UU(pU, this._data[pU]);
+           if (aU) return aU
+         }
+         return null
```

#### 351. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6205-L6207` → after: `L29116-L29123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29116-L29123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29116-L29123) · [Before (L6205-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6205-L6207)

```diff
-     class nk extends Ek {
-       constructor(DD) {
-         super(), Tc(this, "nodeType", 8), Tc(this, "nodeName", "#comment"), Tc(this, "RRNodeType", Um.Comment), Tc(this, "data"), this.data = DD
+     var hU = aU(44514),
+       DU = aU(44459),
+       vU = aU(44595),
+       AU = aU(44601),
+       nU = aU(44610);
+     class MU {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.source = UU, this.pointerX = pU, this.pointerY = aU, this.meshUnderPointer = EU, this.sourceEvent = cU, this.additionalData = XU
```

#### 352. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6209-L6210` → after: `L29125-L29127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29125-L29127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29125-L29127) · [Before (L6209-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       static CreateNew(UU, pU, aU) {
+         const EU = UU.CpU();
+         return new MU(UU, EU.pointerX, EU.pointerY, EU.meshUnderPointer || UU, pU, aU)
```

#### 353. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6212-L6213` → after: `L29129-L29130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29129-L29130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29129-L29130) · [Before (L6212-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6212-L6213)

```diff
-       set textContent(DD) {
-         this.data = DD
+       static CreateNewFromSprite(UU, pU, aU, EU) {
+         return new MU(UU, pU.pointerX, pU.pointerY, pU.meshUnderPointer, aU, EU)
```

#### 354. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6215-L6216` → after: `L29132-L29136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29132-L29136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29132-L29136) · [Before (L6215-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       static CreateNewFromScene(UU, pU) {
+         return new MU(null, UU.pointerX, UU.pointerY, UU.meshUnderPointer, pU)
+       }
+       static CreateNewFromPrimitive(UU, pU, aU, EU) {
+         return new MU(UU, pU.x, pU.y, null, aU, EU)
```

#### 355. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6219-L6221` → after: `L29139-L29149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29139-L29149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29139-L29149) · [Before (L6219-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6219-L6221)

```diff
-     class sk extends Ek {
-       constructor(DD) {
-         super(), Tc(this, "nodeName", "#cdata-section"), Tc(this, "nodeType", 4), Tc(this, "RRNodeType", Um.CDATA), Tc(this, "data"), this.data = DD
+     var KU = aU(44619),
+       VU = aU(44623),
+       bU = aU(44631),
+       CU = aU(44635),
+       rU = aU(44331),
+       TU = aU(44300),
+       fU = aU(44350),
+       WU = aU(44638);
+     class qU {
+       constructor() {
+         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
```

#### 356. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6223-L6224` → after: `L29151-L29154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29151-L29154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29151-L29154) · [Before (L6223-L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       static get HasTriggers() {
+         for (const UU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, UU)) return !0;
+         return !1
```

#### 357. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6226-L6227` → after: `L29156-L29161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29156-L29161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29156-L29161) · [Before (L6226-L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6226-L6227)

```diff
-       set textContent(DD) {
-         this.data = DD
+       static get HasPickTriggers() {
+         for (const UU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, UU)) {
+             const pU = parseInt(UU);
+             if (pU >= 1 && pU <= 7) return !0
+           } return !1
```

#### 358. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6229-L6230` → after: `L29163-L29167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29163-L29167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29163-L29167) · [Before (L6229-L6230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       static HasSpecificTrigger(UU) {
+         for (const pU in qU.Triggers)
+           if (Object.prototype.hasOwnProperty.call(qU.Triggers, pU)) {
+             if (parseInt(pU) === UU) return !0
+           } return !1
```

#### 359. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6234-L6541` → after: `L29195-L29204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29195-L29204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29195-L29204) · [Before (L6234-L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6234-L6541)

```diff
-       constructor(DD, ED) {
-         var aD = this;
-         if (Tc(this, "onChange"), Tc(this, "classes", []), Tc(this, "add", (function() {
-             for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
-             for (const mD of ED) {
-               const DD = String(mD);
-               aD.classes.indexOf(DD) >= 0 || aD.classes.push(DD)
-             }
-             aD.onChange && aD.onChange(aD.classes.join(" "))
-           })), Tc(this, "remove", (function() {
-             for (var DD = arguments.length, ED = new Array(DD), cD = 0; cD < DD; cD++) ED[cD] = arguments[cD];
-             aD.classes = aD.classes.filter((DD => -1 === ED.indexOf(DD))), aD.onChange && aD.onChange(aD.classes.join(" "))
-           })), DD) {
-           const ED = DD.trim().split(/\s+/);
-           this.classes.push(...ED)
-         }
- ... (292 more removed lines; see GitHub link above)
+       static CreateDeviceEvent(UU, pU, aU, EU, cU, XU, dU) {
+         switch (UU) {
+           case lU.Keyboard:
+             return this._CreateKeyboardEvent(aU, EU, cU, XU);
+           case lU.Mouse:
+             if (aU === RU.MouseWheelX || aU === RU.MouseWheelY || aU === RU.MouseWheelZ) return this._CreateWheelEvent(UU, pU, aU, EU, cU, XU);
+           case lU.Touch:
+             return this._CreatePointerEvent(UU, pU, aU, EU, cU, XU, dU);
+           default:
+             throw `Unable to generate event for device ${lU[UU]}`
```

#### 360. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6577-L6582` → after: `L29207-L29211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29207-L29211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29207-L29211) · [Before (L6577-L6582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6577-L6582)

```diff
-       createDocument(DD, ED, aD) {
-         return new Ak
-       }
-       createDocumentType(DD, ED, aD) {
-         const cD = new Pk(DD, ED, aD);
-         return cD.ownerDocument = this, cD
+       static _CreatePointerEvent(UU, pU, aU, EU, cU, XU, dU) {
+         const HU = this._CreateMouseEvent(UU, pU, aU, EU, cU, XU);
+         UU === lU.Mouse ? (HU.deviceType = lU.Mouse, HU.pointerId = 1, HU.pointerType = "mouse") : (HU.deviceType = lU.Touch, HU.pointerId = dU ?? pU, HU.pointerType = "touch");
+         let sU = 0;
+         return sU += cU.pollInput(UU, pU, RU.LeftClick), sU += 2 * cU.pollInput(UU, pU, RU.RightClick), sU += 4 * cU.pollInput(UU, pU, RU.MiddleClick), HU.buttons = sU, aU === RU.Move ? HU.type = "pointermove" : aU >= RU.LeftClick && aU <= RU.RightClick && (HU.type = 1 === EU ? " … [truncated]
```

#### 361. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6584-L6590` → after: `L29213-L29217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29213-L29217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29213-L29217) · [Before (L6584-L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6584-L6590)

```diff
-       createElement(DD) {
-         const ED = DD.toUpperCase();
-         let aD;
-         switch (ED) {
-           case "AUDIO":
-           case "VIDEO":
-             aD = new Gk(ED);
+       static _CreateWheelEvent(UU, pU, aU, EU, cU, XU) {
+         const dU = this._CreateMouseEvent(UU, pU, aU, EU, cU, XU);
+         switch (dU.pointerId = 1, dU.type = "wheel", dU.deltaMode = BU.c.DOM_DELTA_PIXEL, dU.deltaX = 0, dU.deltaY = 0, dU.deltaZ = 0, aU) {
+           case RU.MouseWheelX:
+             dU.deltaX = EU;
```

#### 362. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6592-L6593` → after: `L29219-L29220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29219-L29220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29219-L29220) · [Before (L6592-L6593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6592-L6593)

```diff
-           case "IFRAME":
-             aD = new Qk(ED, this.mirror);
+           case RU.MouseWheelY:
+             dU.deltaY = EU;
```

#### 363. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6595-L6605` → after: `L29222-L29223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29222-L29223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29222-L29223) · [Before (L6595-L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6595-L6605)

```diff
-           case "CANVAS":
-             aD = new Kk(ED);
-             break;
-           case "STYLE":
-             aD = new Hk(ED);
-             break;
-           case "DIALOG":
-             aD = new tk(ED);
-             break;
-           default:
-             aD = new Nk(ED)
+           case RU.MouseWheelZ:
+             dU.deltaZ = EU
```

#### 364. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6607-L6625` → after: `L29225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29225) · [Before (L6607-L6625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6607-L6625)

```diff
-         return aD.ownerDocument = this, aD
-       }
-       createComment(DD) {
-         const ED = new qk(DD);
-         return ED.ownerDocument = this, ED
-       }
-       createCDATASection(DD) {
-         const ED = new Bk(DD);
-         return ED.ownerDocument = this, ED
-       }
-       createTextNode(DD) {
-         const ED = new rk(DD);
-         return ED.ownerDocument = this, ED
-       }
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
- ... (3 more removed lines; see GitHub link above)
+         return dU
```

#### 365. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6627-L6631` → after: `L29227-L29249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29227-L29249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29227-L29249) · [Before (L6627-L6631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6627-L6631)

```diff
-     }
-     const Pk = ck;
-     class Nk extends mk {
-       constructor() {
-         super(...arguments), Tc(this, "inputData", null), Tc(this, "scrollData", null)
+       static _CreateMouseEvent(UU, pU, aU, EU, cU, XU) {
+         const dU = this._CreateEvent(XU),
+           HU = cU.pollInput(UU, pU, RU.Horizontal),
+           sU = cU.pollInput(UU, pU, RU.Vertical);
+         return XU ? (dU.movementX = 0, dU.movementY = 0, dU.offsetX = dU.movementX - XU.getBoundingClientRect().x, dU.offsetY = dU.movementY - XU.getBoundingClientRect().y) : (dU.movementX = cU.pollInput(UU, pU, 10), dU.movementY = cU.pollInput(UU, pU, 11), dU.offsetX = 0, dU.off … [truncated]
+       }
+       static _CreateKeyboardEvent(UU, pU, aU, EU) {
+         const cU = this._CreateEvent(EU);
+         return this._CheckNonCharacterKeys(cU, aU), cU.deviceType = lU.Keyboard, cU.deviceSlot = 0, cU.inputIndex = UU, cU.type = 1 === pU ? "keydown" : "keyup", cU.key = String.fromCharCode(UU), cU.keyCode = UU, cU
+       }
+       static _CheckNonCharacterKeys(UU, pU) {
+         const aU = pU.isDeviceAvailable(lU.Keyboard),
+           EU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 18),
+           cU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 17),
+           XU = aU && (1 === pU.pollInput(lU.Keyboard, 0, 91) || 1 === pU.pollInput(lU.Keyboard, 0, 92) || 1 === pU.pollInput(lU.Keyboard, 0, 93)),
+           dU = aU && 1 === pU.pollInput(lU.Keyboard, 0, 16);
+ ... (7 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6634-L6638` → after: `L29252-L29257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29252-L29257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29252-L29257) · [Before (L6634-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6634-L6638)

```diff
-     class Gk extends kk {}
-     class tk extends Tk {}
-     class Kk extends Nk {
-       constructor() {
-         super(...arguments), Tc(this, "rr_dataURL", null), Tc(this, "canvasMutations", [])
+     class YU {
+       constructor(UU, pU, aU) {
+         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(UU, pU, ((UU, pU, EU, cU) => {
+           const XU = uU.CreateDeviceEvent(UU, pU, EU, cU, this);
+           aU(UU, pU, XU)
+         })) : this._createDummyNativeInput()
```

#### 367. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6640-L6641` → after: `L29259-L29260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29259-L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29259-L29260) · [Before (L6640-L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       pollInput(UU, pU, aU) {
+         return this._nativeInput.pollInput(UU, pU, aU)
```

#### 368. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6643-L6646` → after: `L29262-L29263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29262-L29263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29262-L29263) · [Before (L6643-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6643-L6646)

```diff
-     }
-     class Hk extends Nk {
-       constructor() {
-         super(...arguments), Tc(this, "rules", [])
+       isDeviceAvailable(UU) {
+         return UU === lU.Mouse || UU === lU.Touch
```

#### 369. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6648-L6651` → after: `L29265-L29266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29265-L29266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29265-L29266) · [Before (L6648-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6648-L6651)

```diff
-     }
-     class Qk extends Nk {
-       constructor(DD, ED) {
-         super(DD), Tc(this, "contentDocument", new Ak), this.contentDocument.mirror = ED
+       dispose() {
+         this._nativeInput.dispose()
```

#### 370. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6653-L6680` → after: `L29268-L29272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29268-L29272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29268-L29272) · [Before (L6653-L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6653-L6680)

```diff
-     }
-     const rk = vk,
-       qk = nk,
-       Bk = sk;
- 
-     function Jk(DD, ED, aD, cD) {
-       let mD;
-       switch (DD.nodeType) {
-         case Ck.DOCUMENT_NODE:
-           cD && "IFRAME" === cD.nodeName ? mD = cD.contentDocument : (mD = ED, mD.compatMode = DD.compatMode);
-           break;
-         case Ck.DOCUMENT_TYPE_NODE: {
-           const aD = DD;
-           mD = ED.createDocumentType(aD.name, aD.publicId, aD.systemId);
-           break
-         }
- ... (12 more removed lines; see GitHub link above)
+       _createDummyNativeInput() {
+         return {
+           pollInput: () => 0,
+           isDeviceAvailable: () => !1,
+           dispose: () => {}
```

#### 371. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6719-L6731` → after: `L29278-L29281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29278-L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29278-L29281) · [Before (L6719-L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6719-L6731)

```diff
-       constructor() {
-         Tc(this, "idNodeMap", new Map), Tc(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(DD) {
-         var ED;
-         if (!DD) return -1;
-         return (null == (ED = this.getMeta(DD)) ? void 0 : ED.id) ?? -1
-       }
-       getNode(DD) {
-         return this.idNodeMap.get(DD) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       constructor(UU, pU, aU, cU) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = EU.g.IsSafari(), this._usingMacOs = (0, rU.i)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = UU => {}, this._keyboardUpEvent = UU => {}, this._k … [truncated]
+           this._enableEvents()
+         })
```

#### 372. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6733-L6734` → after: `L29283-L29309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29283-L29309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29283-L29309) · [Before (L6733-L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6733-L6734)

```diff
-       getMeta(DD) {
-         return this.nodeMetaMap.get(DD) || null
+       pollInput(UU, pU, aU) {
+         const cU = this._inputs[UU][pU];
+         if (!cU) throw `Unable to find device ${lU[UU]}`;
+         UU >= lU.DualShock && UU <= lU.DualSense && this._updateDevice(UU, pU, aU);
+         const XU = cU[aU];
+         if (void 0 === XU) throw `Unable to find input ${aU} for device ${lU[UU]} in slot ${pU}`;
+         return aU === RU.Move && EU.g.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), XU
+       }
+       isDeviceAvailable(UU) {
+         return void 0 !== this._inputs[UU]
+       }
+       dispose() {
+         this._onDeviceConnected = () => {}, this._onDeviceDisconnected = () => {}, this._onInputChanged = () => {}, delete this._engine._onEngineViewChanged, this._elementToAttachTo && this._disableEvents()
+       }
+       _enableEvents() {
+         const UU = this?._engine.getInputElement();
+ ... (11 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6736-L6738` → after: `L29311-L29312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29311-L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29311-L29312) · [Before (L6736-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6736-L6738)

```diff
-       removeNodeFromMap(DD) {
-         const ED = this.getId(DD);
-         this.idNodeMap.delete(ED), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
```

#### 374. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6740-L6741` → after: `L29314-L29319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29314-L29319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29314-L29319) · [Before (L6740-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6740-L6741)

```diff
-       has(DD) {
-         return this.idNodeMap.has(DD)
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const UU = navigator.getGamepads();
+           for (const pU of UU) pU && this._addGamePad(pU)
+         }
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(lU.Mouse, 0, 0, 0)
```

#### 375. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6743-L6744` → after: `L29321-L29324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29321-L29324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29321-L29324) · [Before (L6743-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6743-L6744)

```diff
-       hasNode(DD) {
-         return this.nodeMetaMap.has(DD)
+       _addGamePad(UU) {
+         const pU = this._getGamepadDeviceType(UU.id),
+           aU = UU.index;
+         this._gamepads = this._gamepads || new Array(UU.index + 1), this._registerDevice(pU, aU, UU.buttons.length + UU.axes.length), this._gamepads[aU] = pU
```

#### 376. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6746-L6748` → after: `L29326-L29329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29326-L29329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29326-L29329) · [Before (L6746-L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6746-L6748)

```diff
-       add(DD, ED) {
-         const aD = ED.id;
-         this.idNodeMap.set(aD, DD), this.nodeMetaMap.set(DD, ED)
+       _addPointerDevice(UU, pU, aU, EU) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(UU, pU, NU);
+         const cU = this._inputs[UU][pU];
+         cU[0] = aU, cU[1] = EU
```

#### 377. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6750-L6754` → after: `L29331-L29335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29331-L29335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29331-L29335) · [Before (L6750-L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6750-L6754)

```diff
-       replace(DD, ED) {
-         const aD = this.getNode(DD);
-         if (aD) {
-           const DD = this.nodeMetaMap.get(aD);
-           DD && this.nodeMetaMap.set(ED, DD)
+       _registerDevice(UU, pU, aU) {
+         if (void 0 === pU) throw `Unable to register device ${lU[UU]} to undefined slot.`;
+         if (this._inputs[UU] || (this._inputs[UU] = {}), !this._inputs[UU][pU]) {
+           const EU = new Array(aU);
+           EU.fill(0), this._inputs[UU][pU] = EU, this._onDeviceConnected(UU, pU)
```

#### 378. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6758-L6759` → after: `L29338-L29339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29338-L29339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29338-L29339) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       _unregisterDevice(UU, pU) {
+         this._inputs[UU][pU] && (delete this._inputs[UU][pU], this._onDeviceDisconnected(UU, pU))
```

#### 379. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6761-L6776` → after: `L29341-L29486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29341-L29486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29341-L29486) · [Before (L6761-L6776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6761-L6776)

```diff
-     }
- 
-     function Lk(DD, ED) {
-       switch (DD.RRNodeType) {
-         case Um.Document:
-           return {
-             id: ED, type: DD.RRNodeType, childNodes: []
-           };
-         case Um.DocumentType: {
-           const aD = DD;
-           return {
-             id: ED,
-             type: DD.RRNodeType,
-             name: aD.name,
-             publicId: aD.publicId,
-             systemId: aD.systemId
+       _handleKeyActions() {
+         this._keyboardDownEvent = UU => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lU.Keyboard, 0, 255));
+           const pU = this._inputs[lU.Keyboard][0];
+           if (pU) {
+             pU[UU.keyCode] = 1;
+             const aU = UU;
+             aU.inputIndex = UU.keyCode, this._usingMacOs && UU.metaKey && "Meta" !== UU.key && (this._metaKeys.includes(UU.keyCode) || this._metaKeys.push(UU.keyCode)), this._onInputChanged(lU.Keyboard, 0, aU)
+           }
+         }, this._keyboardUpEvent = UU => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(lU.Keyboard, 0, 255));
+           const pU = this._inputs[lU.Keyboard][0];
+           if (pU) {
+             pU[UU.keyCode] = 0;
+             const aU = UU;
+             if (aU.inputIndex = UU.keyCode, this._usingMacOs && "Meta" === UU.key && this._metaKeys.length > 0) {
+ ... (130 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6778-L6790` → after: `L29488-L29495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29488-L29495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29488-L29495) · [Before (L6778-L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6778-L6790)

```diff
-         }
-         case Um.Element:
-           return {
-             id: ED, type: DD.RRNodeType, tagName: DD.tagName.toLowerCase(), attributes: {}, childNodes: []
-           };
-         case Um.Text:
-         case Um.Comment:
-           return {
-             id: ED, type: DD.RRNodeType, textContent: DD.textContent || ""
-           };
-         case Um.CDATA:
-           return {
-             id: ED, type: DD.RRNodeType, textContent: ""
+         }, this._pointerWheelEvent = UU => {
+           const pU = lU.Mouse;
+           this._inputs[pU] || (this._inputs[pU] = []), this._inputs[pU][0] || (this._pointerActive = !0, this._registerDevice(pU, 0, NU));
+           const aU = this._inputs[pU][0];
+           if (aU) {
+             aU[RU.MouseWheelX] = UU.deltaX || 0, aU[RU.MouseWheelY] = UU.deltaY || UU.wheelDelta || 0, aU[RU.MouseWheelZ] = UU.deltaZ || 0;
+             const EU = UU;
+             void 0 === UU.pointerId && (UU.pointerId = this._mouseId), 0 !== aU[RU.MouseWheelX] && (EU.inputIndex = RU.MouseWheelX, this._onInputChanged(pU, 0, EU)), 0 !== aU[RU.MouseWheelY] && (EU.inputIndex = RU.MouseWheelY, this._onInputChanged(pU, 0, EU)), 0 !== aU[RU.MouseWh … [truncated]
```

#### 381. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6793-L6869` → after: `L29508-L29515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29508-L29515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29508-L29515) · [Before (L6793-L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6793-L6869)

```diff
-     }
-     const xk = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       ik = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       zk = {},
-       fk = {};
- 
- ... (61 more removed lines; see GitHub link above)
+       _handleGamepadActions() {
+         this._gamepadConnectedEvent = UU => {
+           this._addGamePad(UU.gamepad)
+         }, this._gamepadDisconnectedEvent = UU => {
+           if (this._gamepads) {
+             const pU = this._getGamepadDeviceType(UU.gamepad.id),
+               aU = UU.gamepad.index;
+             this._unregisterDevice(pU, aU), delete this._gamepads[aU]
```

#### 382. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6871-L6872` → after: `L29517-L29523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29517-L29523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29517-L29523) · [Before (L6871-L6872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6871-L6872)

```diff
-         })), DD[ED] = mD, () => {
-           DD[ED] = cD
+         }, window.addEventListener("gamepadconnected", this._gamepadConnectedEvent), window.addEventListener("gamepaddisconnected", this._gamepadDisconnectedEvent)
+       }
+       _updateDevice(UU, pU, aU) {
+         const EU = navigator.getGamepads()[pU];
+         if (EU && UU === this._gamepads[pU]) {
+           const cU = this._inputs[UU][pU];
+           aU >= EU.buttons.length ? cU[aU] = EU.axes[aU - EU.buttons.length].valueOf() : cU[aU] = EU.buttons[aU].value
```

#### 383. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6877-L6951` → after: `L29526-L29527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29526-L29527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29526-L29527) · [Before (L6877-L6951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6877-L6951)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (Zk = () => (new Date).getTime());
-     const dk = {
-       ownerDocument: function(DD) {
-         return Yk("Node", DD, "ownerDocument")
-       },
-       childNodes: function(DD) {
-         return Yk("Node", DD, "childNodes")
-       },
-       parentNode: function(DD) {
-         return Yk("Node", DD, "parentNode")
-       },
-       parentElement: function(DD) {
-         return Yk("Node", DD, "parentElement")
-       },
-       textContent: function(DD) {
- ... (59 more removed lines; see GitHub link above)
+       _getGamepadDeviceType(UU) {
+         return -1 !== UU.indexOf("054c") ? -1 !== UU.indexOf("0ce6") ? lU.DualSense : lU.DualShock : -1 !== UU.indexOf("Xbox One") || -1 !== UU.search("Xbox 360") || -1 !== UU.search("xinput") || -1 !== UU.indexOf("045e") && -1 === UU.indexOf("Surface Dock") ? lU.Xbox : -1 !== UU … [truncated]
```

#### 384. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6953-L6967` → after: `L29529-L29531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29529-L29531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29529-L29531) · [Before (L6953-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6953-L6967)

```diff
-     };
- 
-     function cT(DD, ED) {
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         cD = null,
-         mD = 0;
-       return function() {
-         for (var kD = arguments.length, TD = new Array(kD), vD = 0; vD < kD; vD++) TD[vD] = arguments[vD];
-         const nD = Date.now();
-         mD || !1 !== aD.leading || (mD = nD);
-         const sD = ED - (nD - mD),
-           ID = this;
-         sD <= 0 || sD > ED ? (cD && (clearTimeout(cD), cD = null), mD = nD, DD.apply(ID, TD)) : cD || !1 === aD.trailing || (cD = setTimeout((() => {
-           mD = !1 === aD.leading ? 0 : Date.now(), cD = null, DD.apply(ID, TD)
-         }), sD))
+       _getPointerType(UU) {
+         let pU = lU.Mouse;
+         return ("touch" === UU.pointerType || "pen" === UU.pointerType || UU.touches) && (pU = lU.Touch), pU
```

#### 385. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6970-L6988` → after: `L29534-L29537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29534-L29537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29534-L29537) · [Before (L6970-L6988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6970-L6988)

```diff
- 
-     function mT(DD, ED, aD, cD) {
-       let mD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const kD = mD.Object.getOwnPropertyDescriptor(DD, ED);
-       return mD.Object.defineProperty(DD, ED, cD ? aD : {
-         set(DD) {
-           setTimeout((() => {
-             aD.set.call(this, DD)
-           }), 0), kD && kD.set && kD.set.call(this, DD)
-         }
-       }), () => mT(DD, ED, kD || {}, !0)
-     }
- 
-     function kT(DD) {
-       var ED, aD, cD, mD;
-       const kD = DD.document;
- ... (3 more removed lines; see GitHub link above)
+     class GU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = pU, this.deviceSlot = aU, this.onInputChangedObservable = new dU.d, this._deviceInputSystem = UU
```

#### 386. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6990-L7017` → after: `L29539-L29540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29539-L29540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29539-L29540) · [Before (L6990-L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L6990-L7017)

```diff
-     }
- 
-     function TT() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function vT() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
-     }
- 
-     function nT(DD) {
-       if (!DD) return null;
-       return DD.nodeType === DD.ELEMENT_NODE ? DD : dk.parentElement(DD)
-     }
- 
-     function sT(DD, ED, aD, cD) {
- ... (12 more removed lines; see GitHub link above)
+       getInput(UU) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, UU)
```

#### 387. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7046-L7070` → after: `L29543-L29551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29543-L29551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29543-L29551) · [Before (L7046-L7070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7046-L7070)

```diff
- 
-     function FT(DD) {
-       const ED = {},
-         aD = (DD, aD) => {
-           const cD = {
-             value: DD,
-             parent: aD,
-             children: []
-           };
-           return ED[DD.node.id] = cD, cD
-         },
-         cD = [];
-       for (const mD of DD) {
-         const {
-           nextId: DD,
-           parentId: kD
- ... (9 more removed lines; see GitHub link above)
+     class SU {
+       constructor(UU) {
+         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = UU => {
+           for (let pU = 0; pU < this._devices.length; pU++) {
+             const aU = this._devices[pU];
+             for (const EU in aU) {
+               const aU = +EU;
+               UU._addDevice(new GU(this._deviceInputSystem, pU, aU))
+             }
```

#### 388. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7072-L7075` → after: `L29553-L29575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29553-L29575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29553-L29575) · [Before (L7072-L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7072-L7075)

```diff
-         } else if (kD in ED) {
-           const DD = ED[kD];
-           DD.children.push(aD(mD, DD))
-         } else cD.push(aD(mD, null))
+           this._registeredManagers.push(UU)
+         }, this.unregisterManager = UU => {
+           const pU = this._registeredManagers.indexOf(UU);
+           pU > -1 && this._registeredManagers.splice(pU, 1)
+         };
+         const pU = Object.keys(lU).length / 2;
+         this._devices = new Array(pU);
+         const aU = (UU, pU) => {
+             this._devices[UU] || (this._devices[UU] = new Array), this._devices[UU][pU] || (this._devices[UU][pU] = pU);
+             for (const aU of this._registeredManagers) {
+               const EU = new GU(this._deviceInputSystem, UU, pU);
+               aU._addDevice(EU)
+             }
+           },
+           EU = (UU, pU) => {
+             this._devices[UU]?.[pU] && delete this._devices[UU][pU];
+ ... (7 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7077-L7109` → after: `L29577-L29578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29577-L29578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29577-L29578) · [Before (L7077-L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7077-L7109)

```diff
-       return cD
-     }
- 
-     function jT(DD, ED) {
-       ED(DD.value);
-       for (let aD = DD.children.length - 1; aD >= 0; aD--) jT(DD.children[aD], ED)
-     }
- 
-     function VT(DD, ED) {
-       return Boolean("IFRAME" === DD.nodeName && ED.getMeta(DD))
-     }
- 
-     function eT(DD, ED) {
-       return Boolean("LINK" === DD.nodeName && DD.nodeType === DD.ELEMENT_NODE && DD.getAttribute && "stylesheet" === DD.getAttribute("rel") && ED.getMeta(DD))
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       dispose() {
+         this._deviceInputSystem.dispose()
```

#### 390. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7112-L7127` → after: `L29581-L29587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29581-L29587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29581-L29587) · [Before (L7112-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7112-L7127)

```diff
- 
-     function WT(DD) {
-       return !!DD && (DD instanceof Ek && "shadowRoot" in DD ? Boolean(DD.shadowRoot) : Boolean(dk.shadowRoot(DD)))
-     }
- 
-     function wT(DD, ED) {
-       const aD = null == DD ? void 0 : DD[ED[0]];
-       return aD ? 1 === ED.length ? aD : wT(aD.cssRules, ED.slice(1)) : null
-     }
- 
-     function MT(DD) {
-       const ED = [...DD],
-         aD = ED.pop();
-       return {
-         positions: ED,
-         index: aD
+     class iU {
+       getDeviceSource(UU, pU) {
+         if (void 0 === pU) {
+           if (void 0 === this._firstDevice[UU]) return null;
+           pU = this._firstDevice[UU]
+         }
+         return this._devices[UU] && void 0 !== this._devices[UU][pU] ? this._devices[UU][pU] : null
```

#### 391. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7129-L7136` → after: `L29589-L29636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29589-L29636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29589-L29636) · [Before (L7129-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7129-L7136)

```diff
-     }
- 
-     function AT(DD) {
-       const ED = new Set,
-         aD = [];
-       for (let cD = DD.length; cD--;) {
-         const mD = DD[cD];
-         ED.has(mD.id) || (aD.push(mD), ED.add(mD.id))
+       getDeviceSources(UU) {
+         return this._devices[UU] ? this._devices[UU].filter((UU => !!UU)) : []
+       }
+       constructor(UU) {
+         const pU = Object.keys(lU).length / 2;
+         this._devices = new Array(pU), this._firstDevice = new Array(pU), this._engine = UU, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new SU(UU)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new dU.d((UU => {
+           for (const pU of this._devices)
+             if (pU)
+               for (const aU of pU) aU && this.onDeviceConnectedObservable.notifyObserver(UU, aU)
+         })), this.onDeviceDisconnectedObservable = new dU.d, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = UU.rpU.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+         this.onDeviceConnectedObservable.clear(), this.onDeviceDisconnectedObservable.clear(), this._engine._deviceSourceManager && (this._engine._deviceSourceManager.unregisterManager(this), --this._engine._deviceSourceManager._refCount < 1 && (this._engine._deviceSourceManager. … [truncated]
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 392. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7140-L7142` → after: `L29639-L29640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29639-L29640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29639-L29640) · [Before (L7140-L7142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7140-L7142)

```diff
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (aT = new Proxy(aT, {
-       get: (DD, ED, aD) => ("map" === ED && console.error(ET), Reflect.get(DD, ED, aD))
-     }));
+     class jU {}
+     jU._IsPickingAvailable = !1;
```

#### 393. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7145` → after: `L29643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29643) · [Before (L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7145)

```diff
-         kD(this, "id", 1), kD(this, "styleIDMap", new WeakMap), kD(this, "idStyleMap", new Map)
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
```

#### 394. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7147-L7148` → after: `L29645-L29646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29645-L29646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29645-L29646) · [Before (L7147-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7147-L7148)

```diff
-       getId(DD) {
-         return this.styleIDMap.get(DD) ?? -1
+       get singleClick() {
+         return this._singleClick
```

#### 395. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7150-L7151` → after: `L29648-L29649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29648-L29649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29648-L29649) · [Before (L7150-L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7150-L7151)

```diff
-       has(DD) {
-         return this.styleIDMap.has(DD)
+       get OH() {
+         return this._doubleClick
```

#### 396. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7153-L7156` → after: `L29651-L29652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29651-L29652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29651-L29652) · [Before (L7153-L7156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7153-L7156)

```diff
-       add(DD, ED) {
-         if (this.has(DD)) return this.getId(DD);
-         let aD;
-         return aD = void 0 === ED ? this.id++ : ED, this.styleIDMap.set(DD, aD), this.idStyleMap.set(aD, DD), aD
+       get hasSwiped() {
+         return this._hasSwiped
```

#### 397. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7158-L7159` → after: `L29654-L29655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29654-L29655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29654-L29655) · [Before (L7158-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7158-L7159)

```diff
-       getStyle(DD) {
-         return this.idStyleMap.get(DD) || null
+       get ignore() {
+         return this._ignore
```

#### 398. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7161-L7162` → after: `L29657-L29658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29657-L29658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29657-L29658) · [Before (L7161-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+       set singleClick(UU) {
+         this._singleClick = UU
```

#### 399. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7164-L7165` → after: `L29660-L29667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29660-L29667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29660-L29667) · [Before (L7164-L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       set OH(UU) {
+         this._doubleClick = UU
+       }
+       set hasSwiped(UU) {
+         this._hasSwiped = UU
+       }
+       set ignore(UU) {
+         this._ignore = UU
```

#### 400. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7203-L7422` → after: `L29671-L29672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29671-L29672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29671-L29672) · [Before (L7203-L7422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7203-L7422)

```diff
-       constructor() {
-         kD(this, "frozen", !1), kD(this, "locked", !1), kD(this, "texts", []), kD(this, "attributes", []), kD(this, "attributeMap", new WeakMap), kD(this, "removes", []), kD(this, "mapRemoves", []), kD(this, "movedMap", {}), kD(this, "addedSet", new Set), kD(this, "movedSet", new … [truncated]
-           DD.forEach(this.processMutation), this.emit()
-         })), kD(this, "emit", (() => {
-           if (this.frozen || this.locked) return;
-           const DD = [],
-             ED = new Set;
-           for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
-           for (const uD of this.movedSet) {
-             const DD = dk.parentNode(uD);
-             this.removesSubTreeCache.has(DD) && !this.movedSet.has(DD) || this.addedSet.add(uD)
-           }
-           let aD = null,
-             cD = null,
-             mD = -1,
-             kD = null,
- ... (204 more removed lines; see GitHub link above)
+       constructor(UU) {
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
```

#### 401. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7424-L7427` → after: `L29674-L29675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29674-L29675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29674-L29675) · [Before (L7424-L7427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7424-L7427)

```diff
-       init(DD) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
-           this[ED] = DD[ED]
-         }))
+       get meshUnderPointer() {
+         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
```

#### 402. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7429-L7430` → after: `L29677-L29678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29677-L29678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29677-L29678) · [Before (L7429-L7430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7429-L7430)

```diff
-       freeze() {
-         this.frozen = !0, this.canvasManager.freeze()
+       getMeshUnderPointerByPointerId(UU) {
+         return this._meshUnderPointerId[UU] || null
```

#### 403. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7432-L7433` → after: `L29680-L29681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29680-L29681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29680-L29681) · [Before (L7432-L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7432-L7433)

```diff
-       unfreeze() {
-         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
+       get unTranslatedPointer() {
+         return new DU.q(this._unTranslatedPointerX, this._unTranslatedPointerY)
```

#### 404. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7435-L7436` → after: `L29683-L29684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29683-L29684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29683-L29684) · [Before (L7435-L7436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7435-L7436)

```diff
-       isFrozen() {
-         return this.frozen
+       get pointerX() {
+         return this._pointerX
```

#### 405. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7438-L7439` → after: `L29686-L29687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29686-L29687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29686-L29687) · [Before (L7438-L7439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7438-L7439)

```diff
-       lock() {
-         this.locked = !0, this.canvasManager.lock()
+       set pointerX(UU) {
+         this._pointerX = UU
```

#### 406. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7441-L7442` → after: `L29689-L29690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29689-L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29689-L29690) · [Before (L7441-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7441-L7442)

```diff
-       unlock() {
-         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       get pointerY() {
+         return this._pointerY
```

#### 407. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7444-L7445` → after: `L29692-L29693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29692-L29693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29692-L29693) · [Before (L7444-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       set pointerY(UU) {
+         this._pointerY = UU
```

#### 408. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7447-L7471` → after: `L29695-L29707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29695-L29707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29695-L29707) · [Before (L7447-L7471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7447-L7471)

```diff
-     }
- 
-     function xT(DD, ED) {
-       DD.delete(ED), dk.childNodes(ED).forEach((ED => xT(DD, ED)))
-     }
- 
-     function iT(DD, ED) {
-       return 0 !== DD.size && zT(DD, ED)
-     }
- 
-     function zT(DD, ED) {
-       if (DD.has(ED)) return !0;
-       const aD = dk.parentNode(ED);
-       return !!aD && zT(DD, aD)
-     }
-     let fT;
- ... (9 more removed lines; see GitHub link above)
+       _updatePointerPosition(UU) {
+         const pU = this._scene.KV().getInputElementClientRect();
+         pU && (this._pointerX = UU.clientX - pU.left, this._pointerY = UU.clientY - pU.top, this._unTranslatedPointerX = this._pointerX, this._unTranslatedPointerY = this._pointerY)
+       }
+       _processPointerMove(UU, pU) {
+         const aU = this._scene,
+           EU = aU.KV(),
+           cU = EU.getInputElement();
+         cU && (cU.tabIndex = EU.canvasTabIndex, aU.doNotHandleCursors || (cU.style.cursor = aU.defaultCursor)), this._setCursorAndPointerOverMesh(UU, pU, aU);
+         for (const HU of aU._pointerMoveStage) {
+           UU = UU || this._pickMove(pU);
+           const aU = !!UU?.pickedMesh;
+           UU = HU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, aU, cU)
```

#### 409. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7473-L7523` → after: `L29709-L29776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29709-L29776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29709-L29776) · [Before (L7473-L7523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7473-L7523)

```diff
-       },
-       hT = [];
- 
-     function YT(DD) {
-       try {
-         if ("composedPath" in DD) {
-           const ED = DD.composedPath();
-           if (ED.length) return ED[0]
-         } else if ("path" in DD && DD.path.length) return DD.path[0]
-       } catch {}
-       return DD && DD.target
-     }
- 
-     function UT(DD, ED) {
-       const aD = new LT;
-       hT.push(aD), aD.init(DD);
- ... (35 more removed lines; see GitHub link above)
+         const XU = pU.inputIndex >= RU.MouseWheelX && pU.inputIndex <= RU.MouseWheelZ ? WU.e.POINTERWHEEL : WU.e.POINTERMOVE;
+         let dU;
+         aU.onPointerMove && (UU = UU || this._pickMove(pU), aU.onPointerMove(pU, UU, XU)), UU ? (dU = new WU.j(XU, pU, UU), this._setRayOnPointerInfo(UU, pU)) : (dU = new WU.j(XU, pU, null, this), this._movePointerInfo = dU), aU.onPointerObservable.hasObservers() && aU.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(UU, pU) {
+         const aU = this._scene;
+         UU && jU._IsPickingAvailable && (UU.ray || (UU.ray = aU.createPickingRay(pU.offsetX, pU.offsetY, DU.e.Identity(), aU.activeCamera)))
+       }
+       _addCameraPointerObserver(UU, pU) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(UU, pU)
+       }
+       _removeCameraPointerObserver(UU) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(UU)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (52 more added lines; see GitHub link above)
```

#### 410. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7525-L7526` → after: `L29778-L29779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29778-L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29778-L29779) · [Before (L7525-L7526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7525-L7526)

```diff
-               case "touch":
-                 vD = qT.Touch;
+               case 1:
+                 EU.processTrigger(4, new MU(UU.pickedMesh, aU.pointerX, aU.pointerY, UU.pickedMesh, pU, UU));
```

#### 411. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7528-L7529` → after: `L29781-L29782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29781-L29782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29781-L29782) · [Before (L7528-L7529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7528-L7529)

```diff
-               case "pen":
-                 vD = qT.Pen
+               case 2:
+                 EU.processTrigger(3, new MU(UU.pickedMesh, aU.pointerX, aU.pointerY, UU.pickedMesh, pU, UU))
```

#### 412. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7531-L7547` → after: `L29784-L29830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29784-L29830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29784-L29830) · [Before (L7531-L7547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7531-L7547)

```diff
-             vD === qT.Touch ? rT[DD] === rT.MouseDown ? nD = "TouchStart" : rT[DD] === rT.MouseUp && (nD = "TouchEnd") : qT.Pen
-           } else ST(aD) && (vD = qT.Touch);
-           null !== vD ? (sD = vD, (nD.startsWith("Touch") && vD === qT.Touch || nD.startsWith("Mouse") && vD === qT.Mouse) && (vD = null)) : rT[DD] === rT.Click && (vD = sD, sD = null);
-           const ID = ST(aD) ? aD.changedTouches[0] : aD;
-           if (!ID) return;
-           const uD = cD.getId(TD),
-             {
-               clientX: yD,
-               clientY: SD
-             } = ID;
-           lT(ED)({
-             type: rT[nD],
-             id: uD,
-             x: yD,
-             y: SD,
-             ...null !== vD && {
- ... (1 more removed lines; see GitHub link above)
+             EU.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const UU = aU.mM(this._unTranslatedPointerX, this._unTranslatedPointerY, (UU => UU.jB && UU.isVisible && UU.isReady() && UU.actionManager && UU.actionManager.hasSpecificTrigger(8) && UU === this._pickedDownMesh), !1, aU.cameraToUseForPointers);
+               UU?.pickedMesh && EU && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > QU.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, EU.processTrigger(8, MU.CreateNew(UU.pickedMesh, pU)))
+             }), QU.LongPressDelay)
+           }
+         } else
+           for (const XU of aU._pointerDownStage) UU = XU.action(this._unTranslatedPointerX, this._unTranslatedPointerY, UU, pU, !1);
+         let EU;
+         const cU = WU.e.POINTERDOWN;
+         UU ? (aU.onPointerDown && aU.onPointerDown(pU, UU, cU), EU = new WU.j(cU, pU, UU), this._setRayOnPointerInfo(UU, pU)) : EU = new WU.j(cU, pU, null, this), aU.onPointerObservable.hasObservers() && aU.onPointerObservable.notifyObservers(EU, cU)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(UU, pU, aU) {
+         const EU = new PointerEvent("pointerup", pU);
+ ... (31 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7549-L7605` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29832) · [Before (L7549-L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7549-L7605)

```diff
-           })
-         })(DD);
-         if (window.PointerEvent) switch (rT[DD]) {
-           case rT.MouseDown:
-           case rT.MouseUp:
-             TD = TD.replace("mouse", "pointer");
-             break;
-           case rT.TouchStart:
-           case rT.TouchEnd:
-             return
-         }
-         nD.push(DT(TD, vD, aD))
-       })), lT((() => {
-         nD.forEach((DD => DD()))
-       }))
-     }
- ... (41 more removed lines; see GitHub link above)
+           }
```

#### 414. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7607-L7641` → after: `L29834-L29850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29834-L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29834-L29850) · [Before (L7607-L7641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7607-L7641)

```diff
-         return aD
-       }(DD, [])
-     }
- 
-     function Dv(DD, ED, aD) {
-       let cD, mD;
-       return DD ? (DD.ownerNode ? cD = ED.getId(DD.ownerNode) : mD = aD.getId(DD), {
-         styleId: mD,
-         id: cD
-       }) : {}
-     }
- 
-     function Ev(DD, ED) {
-       let {
-         mirror: aD,
-         stylesheetManager: cD
- ... (19 more removed lines; see GitHub link above)
+       }
+       isPointerCaptured() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[UU]
+       }
+       attachControl() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const cU = this._scene,
+           XU = cU.KV();
+         EU || (EU = XU.getInputElement()), this._alreadyAttached && this.detachControl(), EU && (this._alreadyAttachedTo = EU), this._deviceSourceManager = new iU(XU), this._initActionManager = UU => {
+           if (!this._meshPickProceed) {
+             const pU = cU.skipPointerUpPicking || 0 === cU._registeredActions && !this._checkForPicking() && !cU.onPointerUp ? null : cU.mM(this._unTranslatedPointerX, this._unTranslatedPointerY, cU.pointerUpPredicate, cU.pointerUpFastCheck, cU.cameraToUseForPointers, cU.pointerU … [truncated]
+             this._currentPickResult = pU, pU && (UU = pU.hit && pU.pickedMesh ? pU.pickedMesh._getActionManagerForTrigger() : null), this._meshPickProceed = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7643-L7811` → after: `L29852-L29857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29852-L29857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29852-L29857) · [Before (L7643-L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7643-L7811)

```diff
-         }
-       }), lT((() => {
-         Object.defineProperty(ED, "adoptedStyleSheets", {
-           configurable: sD.configurable,
-           enumerable: sD.enumerable,
-           get: sD.get,
-           set: sD.set
-         })
-       }))) : () => {}
-     }
- 
-     function av(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const aD = DD.doc.defaultView;
-       if (!aD) return () => {};
-       let cD;
- ... (153 more removed lines; see GitHub link above)
+         }, this._delayedSimpleClick = (UU, pU, aU) => {
+           if ((Date.now() - this._previousStartingPointerTime > QU.DoubleClickDelay && !this._doubleClickOccured || UU !== this._previousButtonPressed) && (this._doubleClickOccured = !1, pU.singleClick = !0, pU.ignore = !1, this._delayedClicks[UU])) {
+             const pU = this._delayedClicks[UU].evt,
+               aU = WU.e.POINTERTAP,
+               EU = new WU.j(aU, pU, this._currentPickResult);
+             cU.onPointerObservable.hasObservers() && cU.onPointerObservable.hasSpecificMask(aU) && cU.onPointerObservable.notifyObservers(EU, aU), this._delayedClicks[UU] = null
```

#### 416. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7813-L7822` → after: `L29859-L29880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29859-L29880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29859-L29880) · [Before (L7813-L7822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7813-L7822)

```diff
- 
-           function SD(DD, aD) {
-             const mD = OT.get(DD);
-             if (!mD || mD.text !== aD.text || mD.isChecked !== aD.isChecked) {
-               OT.set(DD, aD);
-               const mD = cD.getId(DD);
-               lT(ED)({
-                 ...aD,
-                 id: mD
-               })
+         }, this._initClickEvent = (UU, pU, aU, EU) => {
+           const cU = new eU;
+           this._currentPickResult = null;
+           let XU = null,
+             dU = UU.hasSpecificMask(WU.e.POINTERPICK) || pU.hasSpecificMask(WU.e.POINTERPICK) || UU.hasSpecificMask(WU.e.POINTERTAP) || pU.hasSpecificMask(WU.e.POINTERTAP) || UU.hasSpecificMask(WU.e.POINTERDOUBLETAP) || pU.hasSpecificMask(WU.e.POINTERDOUBLETAP);
+           !dU && qU && (XU = this._initActionManager(XU, cU), XU && (dU = XU.hasPickTriggers));
+           let HU = !1;
+           if (dU = dU && !this._isMultiTouchGesture, dU) {
+             const dU = aU.button;
+             if (cU.hasSwiped = this._isPointerSwiping(), !cU.hasSwiped) {
+               let sU = !QU.ExclusiveDoubleClickMode;
+               if (sU || (sU = !UU.hasSpecificMask(WU.e.POINTERDOUBLETAP) && !pU.hasSpecificMask(WU.e.POINTERDOUBLETAP), sU && !qU.HasSpecificTrigger(6) && (XU = this._initActionManager(XU, cU), XU && (sU = !XU.hasSpecificTrigger(6)))), sU)(Date.now() - this._previousStartingPoint … [truncated]
+               else {
+                 const UU = {
+                   evt: aU,
+                   clickInfo: cU,
+ ... (6 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7825-L7844` → after: `L29883-L29918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29883-L29918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29883-L29918) · [Before (L7825-L7844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7825-L7844)

```diff
-           const CD = ("last" === ID.input ? ["change"] : ["input", "change"]).map((DD => DT(DD, lT(yD), aD))),
-             FD = aD.defaultView;
-           if (!FD) return () => {
-             CD.forEach((DD => DD()))
-           };
-           const jD = FD.Object.getOwnPropertyDescriptor(FD.HTMLInputElement.prototype, "value"),
-             VD = [
-               [FD.HTMLInputElement.prototype, "value"],
-               [FD.HTMLInputElement.prototype, "checked"],
-               [FD.HTMLSelectElement.prototype, "value"],
-               [FD.HTMLTextAreaElement.prototype, "value"],
-               [FD.HTMLSelectElement.prototype, "selectedIndex"],
-               [FD.HTMLOptionElement.prototype, "selected"]
-             ];
-           return jD && jD.set && CD.push(...VD.map((DD => mT(DD[0], DD[1], {
-             set() {
- ... (4 more removed lines; see GitHub link above)
+           HU || EU(cU, this._currentPickResult)
+         }, this._onPointerMove = UU => {
+           if (this._updatePointerPosition(UU), this._latestPointerMoveEvents.set(UU.pointerId, {
+               event: UU,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > QU.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > QU.DragMovementThreshold), XU.isPointerLo … [truncated]
+           if (!cU.cameraToUseForPointers && !cU.activeCamera) return;
+           if (cU.skipPointerMovePicking) return void this._processPointerMove(new nU.b, UU);
+           this._ensurePointerMovePredicate();
+           const pU = cU._registeredActions > 0 || cU.constantlyUpdateMeshUnderPointer ? this._pickMove(UU) : null;
+           this._processPointerMove(pU, UU)
+         }, this._onPointerDown = UU => {
+           const pU = this._activePointerIds.indexOf(-1);
+ ... (20 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L7846-L8086` → after: `L29920-L29926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29920-L29926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29920-L29926) · [Before (L7846-L8086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L7846-L8086)

```diff
-           }, !1, FD)))), lT((() => {
-             CD.forEach((DD => DD()))
-           }))
-         }(DD),
-         ID = function(DD) {
-           let {
-             mediaInteractionCb: ED,
-             blockClass: aD,
-             blockSelector: cD,
-             mirror: mD,
-             sampling: kD,
-             doc: TD
-           } = DD;
-           const vD = lT((DD => cT(lT((kD => {
-               const TD = YT(kD);
-               if (!TD || sT(TD, aD, cD, !0)) return;
- ... (225 more removed lines; see GitHub link above)
+             this._pointerCaptures[UU.pointerId] ? (0 === UU.buttons && (this._pointerCaptures[UU.pointerId] = !1), (cU.cameraToUseForPointers || cU.activeCamera) && (cU.pointerUpPredicate || (cU.pointerUpPredicate = UU => UU.jB && UU.isVisible && UU.isReady() && UU.isEnabled() && … [truncated]
+           })))
+         }, this._onKeyDown = UU => {
+           const pU = zU.d.KEYDOWN;
+           if (cU.onPreKeyboardObservable.hasObservers()) {
+             const aU = new zU.g(pU, UU);
+             if (cU.onPreKeyboardObservable.notifyObservers(aU, pU), aU.skipOnKeyboardObservable) return
```

#### 419. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8088-L8156` → after: `L29928-L29980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29928-L29980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29928-L29980) · [Before (L8088-L8156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8088-L8156)

```diff
-         }));
-         return mD.push((() => {
-           cD.FontFace = TD
-         })), mD.push(vD), lT((() => {
-           mD.forEach((DD => DD()))
-         }))
-       }(DD)));
-       const FD = function(DD) {
-           const {
-             doc: ED,
-             mirror: aD,
-             blockClass: cD,
-             blockSelector: mD,
-             selectionCb: kD
-           } = DD;
-           let TD = !0;
- ... (53 more removed lines; see GitHub link above)
+           if (cU.onKeyboardObservable.hasObservers()) {
+             const aU = new zU.j(pU, UU);
+             cU.onKeyboardObservable.notifyObservers(aU, pU)
+           }
+           cU.actionManager && cU.actionManager.processTrigger(14, MU.CreateNewFromScene(cU, UU))
+         }, this._onKeyUp = UU => {
+           const pU = zU.d.KEYUP;
+           if (cU.onPreKeyboardObservable.hasObservers()) {
+             const aU = new zU.g(pU, UU);
+             if (cU.onPreKeyboardObservable.notifyObservers(aU, pU), aU.skipOnKeyboardObservable) return
+           }
+           if (cU.onKeyboardObservable.hasObservers()) {
+             const aU = new zU.j(pU, UU);
+             cU.onKeyboardObservable.notifyObservers(aU, pU)
+           }
+           cU.actionManager && cU.actionManager.processTrigger(15, MU.CreateNewFromScene(cU, UU))
+ ... (37 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8158-L8160` → after: `L29982-L29990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29982-L29990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29982-L29990) · [Before (L8158-L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8158-L8160)

```diff
- 
-     function cv(DD) {
-       return "undefined" !== typeof window[DD]
+     QU.DragMovementThreshold = 10, QU.LongPressDelay = 500, QU.DoubleClickDelay = 300, QU.ExclusiveDoubleClickMode = !1;
+     var tU = aU(44428),
+       JU = aU(44517),
+       yU = aU(44654);
+     class kU {
+       static get UniqueId() {
+         const UU = this._UniqueIdCounter;
+         return this._UniqueIdCounter++, UU
+       }
```

#### 421. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8162-L8164` → after: `L29992-L29999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R29992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L29992-L29999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L29992-L29999) · [Before (L8162-L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8162-L8164)

```diff
- 
-     function mv(DD) {
-       return Boolean("undefined" !== typeof window[DD] && window[DD].prototype && "insertRule" in window[DD].prototype && "deleteRule" in window[DD].prototype)
+     kU._UniqueIdCounter = 1;
+     var oU = aU(44523),
+       gU = aU(44665),
+       mU = aU(44468);
+     class wU {
+       constructor() {
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       }
```

#### 422. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8167-L8168` → after: `L30010-L30237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30010-L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30010-L30237) · [Before (L8167-L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8167-L8168)

```diff
-       constructor(DD) {
-         kD(this, "iframeIdToRemoteIdMap", new WeakMap), kD(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = DD
+       static DefaultMaterialFactory(UU) {
+         throw (0, fU.g)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, fU.g)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(UU) {
+         UU !== this._clearColor && (this._clearColor = UU, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+       get performancePriority() {
+ ... (212 more added lines; see GitHub link above)
```

#### 423. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8170-L8174` → after: `L30239-L30242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30239-L30242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30239-L30242) · [Before (L8170-L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8170-L8174)

```diff
-       getId(DD, ED, aD, cD) {
-         const mD = aD || this.getIdToRemoteIdMap(DD),
-           kD = cD || this.getRemoteIdToIdMap(DD);
-         let TD = mD.get(ED);
-         return TD || (TD = this.generateIdFn(), mD.set(ED, TD), kD.set(TD, ED)), TD
+       set activeCameras(UU) {
+         this._unObserveActiveCameras && (this._unObserveActiveCameras(), this._unObserveActiveCameras = null), UU && (this._unObserveActiveCameras = (0, mU.h)(UU, (() => {
+           this.onActiveCamerasChanged.notifyObservers(this)
+         }))), this._activeCameras = UU
```

#### 424. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8176-L8179` → after: `L30244-L30245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30244-L30245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30244-L30245) · [Before (L8176-L8179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8176-L8179)

```diff
-       getIds(DD, ED) {
-         const aD = this.getIdToRemoteIdMap(DD),
-           cD = this.getRemoteIdToIdMap(DD);
-         return ED.map((ED => this.getId(DD, ED, aD, cD)))
+       get activeCamera() {
+         return this._activeCamera
```

#### 425. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8181-L8185` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30247-L30248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30247-L30248) · [Before (L8181-L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8181-L8185)

```diff
-       getRemoteId(DD, ED, aD) {
-         const cD = aD || this.getRemoteIdToIdMap(DD);
-         if ("number" !== typeof ED) return ED;
-         const mD = cD.get(ED);
-         return mD || -1
+       set activeCamera(UU) {
+         UU !== this._activeCamera && (this._activeCamera = UU, this.onActiveCameraChanged.notifyObservers(this))
```

#### 426. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8187-L8189` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30250-L30251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30250-L30251) · [Before (L8187-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8187-L8189)

```diff
-       getRemoteIds(DD, ED) {
-         const aD = this.getRemoteIdToIdMap(DD);
-         return ED.map((ED => this.getRemoteId(DD, ED, aD)))
+       get _hasDefaultMaterial() {
+         return da.DefaultMaterialFactory !== da._OriginalDefaultMaterialFactory
```

#### 427. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8191-L8193` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30253-L30254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30253-L30254) · [Before (L8191-L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8191-L8193)

```diff
-       reset(DD) {
-         if (!DD) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(DD), this.iframeRemoteIdToIdMap.delete(DD)
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = da.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 428. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8195-L8197` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30256-L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30256-L30257) · [Before (L8195-L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(DD) {
-         let ED = this.iframeIdToRemoteIdMap.get(DD);
-         return ED || (ED = new Map, this.iframeIdToRemoteIdMap.set(DD, ED)), ED
+       set defaultMaterial(UU) {
+         this._defaultMaterial = UU
```

#### 429. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8199-L8201` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30259-L30260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30259-L30260) · [Before (L8199-L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(DD) {
-         let ED = this.iframeRemoteIdToIdMap.get(DD);
-         return ED || (ED = new Map, this.iframeRemoteIdToIdMap.set(DD, ED)), ED
+       set texturesEnabled(UU) {
+         this._texturesEnabled !== UU && (this._texturesEnabled = UU, this.markAllMaterialsAsDirty(1))
```

#### 430. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8203-L8206` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30262-L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30262-L30263) · [Before (L8203-L8206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8203-L8206)

```diff
-     }
-     class Tv {
-       constructor(DD) {
-         kD(this, "iframes", new WeakMap), kD(this, "crossOriginIframeMap", new WeakMap), kD(this, "crossOriginIframeMirror", new kv(hD)), kD(this, "crossOriginIframeStyleMirror"), kD(this, "crossOriginIframeRootIdMap", new WeakMap), kD(this, "mirror"), kD(this, "mutationCb"), kD( … [truncated]
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 431. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8208-L8209` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30265-L30266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30265-L30266) · [Before (L8208-L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8208-L8209)

```diff
-       addIframe(DD) {
-         this.iframes.set(DD, !0), DD.contentWindow && this.crossOriginIframeMap.set(DD.contentWindow, DD)
+       get frameGraph() {
+         return this._frameGraph
```

#### 432. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8211-L8212` → after: `L30268-L30270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30268-L30270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30268-L30270) · [Before (L8211-L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8211-L8212)

```diff
-       addLoadListener(DD) {
-         this.loadListener = DD
+       set frameGraph(UU) {
+         if (this._frameGraph) return this._frameGraph = UU, void(UU || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = UU, UU && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 433. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8214-L8235` → after: `L30272-L30273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30272-L30273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30272-L30273) · [Before (L8214-L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8214-L8235)

```diff
-       attachIframe(DD, ED) {
-         var aD, cD;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(DD),
-             nextId: null,
-             node: ED
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (aD = DD.contentWindow) || aD.addEventListener("message", this.handleMessage.bind(this))), null == (cD = this.loadListener) || cD.call(this, DD), DD.contentDocument && DD.contentDocument.adoptedStyleSheets && DD.contentDocumen … [truncated]
-       }
-       handleMessage(DD) {
-         const ED = DD;
- ... (6 more removed lines; see GitHub link above)
+       set skeletonsEnabled(UU) {
+         this._skeletonsEnabled !== UU && (this._skeletonsEnabled = UU, this.markAllMaterialsAsDirty(8))
```

#### 434. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8237-L8311` → after: `L30275-L30276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30275-L30276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30275-L30276) · [Before (L8237-L8311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(DD, ED) {
-         var aD;
-         switch (ED.type) {
-           case HT.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(DD), this.crossOriginIframeStyleMirror.reset(DD), this.replaceIdOnNode(ED.data.node, DD);
-             const aD = ED.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(DD, aD), this.patchRootIdOnNode(ED.data.node, aD), {
-               timestamp: ED.timestamp,
-               type: HT.IncrementalSnapshot,
-               data: {
-                 source: QT.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(DD),
-                   nextId: null,
-                   node: ED.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 435. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8313-L8315` → after: `L30278-L30279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30278-L30279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30278-L30279) · [Before (L8313-L8315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8313-L8315)

```diff
-       replace(DD, ED, aD, cD) {
-         for (const mD of cD)(Array.isArray(ED[mD]) || "number" === typeof ED[mD]) && (Array.isArray(ED[mD]) ? ED[mD] = DD.getIds(aD, ED[mD]) : ED[mD] = DD.getId(aD, ED[mD]));
-         return ED
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = da.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 436. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8317-L8318` → after: `L30281-L30282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30281-L30282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30281-L30282) · [Before (L8317-L8318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8317-L8318)

```diff
-       replaceIds(DD, ED, aD) {
-         return this.replace(this.crossOriginIframeMirror, DD, ED, aD)
+       get renderingManager() {
+         return this._renderingManager
```

#### 437. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8320-L8321` → after: `L30284-L30285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30284-L30285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30284-L30285) · [Before (L8320-L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8320-L8321)

```diff
-       replaceStyleIds(DD, ED, aD) {
-         return this.replace(this.crossOriginIframeStyleMirror, DD, ED, aD)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 438. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8323-L8326` → after: `L30287-L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30287-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30287-L30291) · [Before (L8323-L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8323-L8326)

```diff
-       replaceIdOnNode(DD, ED) {
-         this.replaceIds(DD, ED, ["id", "rootId"]), "childNodes" in DD && DD.childNodes.forEach((DD => {
-           this.replaceIdOnNode(DD, ED)
-         }))
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const UU of this._transientComponents) UU.register();
+           this._transientComponents.length = 0
+         }
```

#### 439. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8328-L8331` → after: `L30293-L30296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30293-L30296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30293-L30296) · [Before (L8328-L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8328-L8331)

```diff
-       patchRootIdOnNode(DD, ED) {
-         DD.type === XT.Document || DD.rootId || (DD.rootId = ED), "childNodes" in DD && DD.childNodes.forEach((DD => {
-           this.patchRootIdOnNode(DD, ED)
-         }))
+       _addComponent(UU) {
+         this._components.push(UU), this._transientComponents.push(UU);
+         const pU = UU;
+         pU.addFromContainer && pU.serialize && this._serializableComponents.push(pU)
```

#### 440. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8333-L8362` → after: `L30298-L30301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30298-L30301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30298-L30301) · [Before (L8333-L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8333-L8362)

```diff
-     }
-     class vv {
-       constructor(DD) {
-         kD(this, "shadowDoms", new WeakSet), kD(this, "mutationCb"), kD(this, "scrollCb"), kD(this, "bypassOptions"), kD(this, "mirror"), kD(this, "restoreHandlers", []), this.mutationCb = DD.mutationCb, this.scrollCb = DD.scrollCb, this.bypassOptions = DD.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(DD, ED) {
-         if (!MD(DD)) return;
-         if (this.shadowDoms.has(DD)) return;
-         this.shadowDoms.add(DD);
-         const [aD] = UT({
-           ...this.bypassOptions,
-           doc: ED,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       _getComponent(UU) {
+         for (const pU of this._components)
+           if (pU.name === UU) return pU;
+         return null
```

#### 441. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8364-L8365` → after: `L30303-L30304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30303-L30304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30303-L30304) · [Before (L8364-L8365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8364-L8365)

```diff
-       observeAttachShadow(DD) {
-         DD.contentWindow && DD.contentDocument && this.patchAttachShadow(DD.contentWindow.Element, DD.contentDocument)
+       get uniqueId() {
+         return this._uniqueId
```

#### 442. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8367-L8375` → after: `L30306-L30323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30306-L30323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30306-L30323) · [Before (L8367-L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8367-L8375)

```diff
-       patchAttachShadow(DD, ED) {
-         const aD = this;
-         this.restoreHandlers.push(Ok(DD.prototype, "attachShadow", (function(DD) {
-           return function(cD) {
-             const mD = DD.call(this, cD),
-               kD = dk.shadowRoot(this);
-             return kD && KT(this) && aD.addShadowRoot(kD, ED), mD
-           }
-         })))
+       constructor(UU, pU) {
+         this._inputManager = new QU(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new JU.h(.2, .2, .3, 1), this.onClearColorChangedObservable = new dU.d, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new dU.d, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const aU = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...pU
+ ... (2 more added lines; see GitHub link above)
```

#### 443. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8377-L8382` → after: `L30325-L30326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30325-L30326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30325-L30326) · [Before (L8377-L8382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((DD => {
-           try {
-             DD()
-           } catch (ED) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       getClassName() {
+         return "Scene"
```

#### 444. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8384-L8404` → after: `L30328-L30329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30328-L30329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30328-L30329) · [Before (L8384-L8404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8384-L8404)

```diff
-     }
-     for (var nv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", sv = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Iv = 0; Iv < 64; Iv++) sv[nv.charCodeAt(Iv)] = Iv;
-     const uv = new Map;
-     const yv = (DD, ED, aD) => {
-       if (!DD || !Fv(DD, ED) && "object" !== typeof DD) return;
-       const cD = function(DD, ED) {
-         let aD = uv.get(DD);
-         return aD || (aD = new Map, uv.set(DD, aD)), aD.has(ED) || aD.set(ED, []), aD.get(ED)
-       }(aD, DD.constructor.name);
-       let mD = cD.indexOf(DD);
-       return -1 === mD && (mD = cD.length, cD.push(DD)), mD
-     };
- 
-     function Sv(DD, ED, aD) {
-       if (DD instanceof Array) return DD.map((DD => Sv(DD, ED, aD)));
-       if (null === DD) return DD;
- ... (5 more removed lines; see GitHub link above)
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 445. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8406-L8416` → after: `L30331-L30332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30331-L30332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30331-L30332) · [Before (L8406-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8406-L8416)

```diff
-       if (DD instanceof ArrayBuffer) {
-         return {
-           rr_type: DD.constructor.name,
-           base64: function(DD) {
-             var ED, aD = new Uint8Array(DD),
-               cD = aD.length,
-               mD = "";
-             for (ED = 0; ED < cD; ED += 3) mD += nv[aD[ED] >> 2], mD += nv[(3 & aD[ED]) << 4 | aD[ED + 1] >> 4], mD += nv[(15 & aD[ED + 1]) << 2 | aD[ED + 2] >> 6], mD += nv[63 & aD[ED + 2]];
-             return cD % 3 === 2 ? mD = mD.substring(0, mD.length - 1) + "=" : cD % 3 === 1 && (mD = mD.substring(0, mD.length - 2) + "=="), mD
-           }(DD)
-         }
+       _getDefaultSubMeshCandidates(UU) {
+         return this._defaultSubMeshCandidates.data = UU.TpU, this._defaultSubMeshCandidates.length = UU.TpU.length, this._defaultSubMeshCandidates
```

#### 446. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8418-L8422` → after: `L30334-L30335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30334-L30335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30334-L30335) · [Before (L8418-L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8418-L8422)

```diff
-       if (DD instanceof DataView) {
-         return {
-           rr_type: DD.constructor.name,
-           args: [Sv(DD.buffer, ED, aD), DD.byteOffset, DD.byteLength]
-         }
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = UU => this._getDefaultSubMeshCandidates(UU), this.getIntersectingSubMeshCandidates = (UU, pU) => this._getDefaultSubMeshCandidates(UU), this.getCollidingSubMeshCandida … [truncated]
```

#### 447. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8424-L8432` → after: `L30337-L30338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30337-L30338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30337-L30338) · [Before (L8424-L8432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8424-L8432)

```diff
-       if (DD instanceof HTMLImageElement) {
-         const ED = DD.constructor.name,
-           {
-             src: aD
-           } = DD;
-         return {
-           rr_type: ED,
-           src: aD
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 448. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8434-L8438` → after: `L30340-L30341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30340-L30341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30340-L30341) · [Before (L8434-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8434-L8438)

```diff
-       if (DD instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: DD.toDataURL()
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 449. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8440-L8444` → after: `L30343-L30344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30343-L30344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30343-L30344) · [Before (L8440-L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8440-L8444)

```diff
-       if (DD instanceof ImageData) {
-         return {
-           rr_type: DD.constructor.name,
-           args: [Sv(DD.data, ED, aD), DD.width, DD.height]
-         }
+       set pointerX(UU) {
+         this._inputManager.pointerX = UU
```

#### 450. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8446-L8450` → after: `L30346-L30347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30346-L30347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30346-L30347) · [Before (L8446-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8446-L8450)

```diff
-       if (Fv(DD, ED) || "object" === typeof DD) {
-         return {
-           rr_type: DD.constructor.name,
-           index: yv(DD, ED, aD)
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 451. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8452-L8483` → after: `L30349-L30350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30349-L30350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30349-L30350) · [Before (L8452-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8452-L8483)

```diff
-       return DD
-     }
-     const Cv = (DD, ED, aD) => DD.map((DD => Sv(DD, ED, aD))),
-       Fv = (DD, ED) => {
-         const aD = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((DD => "function" ===  … [truncated]
-         return Boolean(aD.find((aD => DD instanceof ED[aD])))
-       };
- 
-     function jv(DD, ED, aD, cD) {
-       const mD = [];
-       try {
-         const kD = Ok(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
-           return function(mD) {
-             for (var kD = arguments.length, TD = new Array(kD > 1 ? kD - 1 : 0), vD = 1; vD < kD; vD++) TD[vD - 1] = arguments[vD];
-             if (!sT(this, ED, aD, !0)) {
-               const DD = function(DD) {
- ... (16 more removed lines; see GitHub link above)
+       set pointerY(UU) {
+         this._inputManager.pointerY = UU
```

#### 452. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8485-L8486` → after: `L30352-L30353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30352-L30353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30352-L30353) · [Before (L8485-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8485-L8486)

```diff
-       return () => {
-         mD.forEach((DD => DD()))
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 453. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8488-L8548` → after: `L30355-L30356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30355-L30356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30355-L30356) · [Before (L8488-L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8488-L8548)

```diff
-     }
- 
-     function Vv(DD, ED, aD, cD, mD, kD) {
-       const TD = [],
-         vD = Object.getOwnPropertyNames(DD);
-       for (const nD of vD)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(nD)) try {
-           if ("function" !== typeof DD[nD]) continue;
-           const vD = Ok(DD, nD, (function(DD) {
-             return function() {
-               for (var TD = arguments.length, vD = new Array(TD), sD = 0; sD < TD; sD++) vD[sD] = arguments[sD];
-               const ID = DD.apply(this, vD);
-               if (yv(ID, kD, this), "tagName" in this.canvas && !sT(this.canvas, cD, mD, !0)) {
-                 const DD = Cv(vD, kD, this),
-                   cD = {
-                     type: ED,
- ... (45 more removed lines; see GitHub link above)
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 454. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8550-L8569` → after: `L30358-L30359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30358-L30359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30358-L30359) · [Before (L8550-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8550-L8569)

```diff
-     }
-     class wv {
-       constructor(DD) {
-         kD(this, "pendingCanvasMutations", new Map), kD(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), kD(this, "mirror"), kD(this, "mutationCb"), kD(this, "resetObservers"), kD(this, "frozen", !1), kD(this, "locked", !1), kD(this, "processMutation", ((DD, ED) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(DD) || this.pendingCanvasMutations.set(DD, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: ED = "all",
-           win: aD,
-           blockClass: cD,
-           blockSelector: mD,
-           recordCanvas: TD,
-           dataURLOptions: vD
- ... (4 more removed lines; see GitHub link above)
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 455. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8571-L8572` → after: `L30361-L30363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30361-L30363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30361-L30363) · [Before (L8571-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       isCachedMaterialInvalid(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== pU || this._cachedMaterial !== UU || this._cachedVisibility !== aU
```

#### 456. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8574-L8575` → after: `L30365-L30366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30365-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30365-L30366) · [Before (L8574-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       KV() {
+         return this._engine
```

#### 457. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8577-L8578` → after: `L30368-L30369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30368-L30369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30368-L30369) · [Before (L8577-L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 458. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8580-L8581` → after: `L30371-L30372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30371-L30372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30371-L30372) · [Before (L8580-L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 459. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8583-L8584` → after: `L30374-L30375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30374-L30375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30374-L30375) · [Before (L8583-L8584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 460. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8586-L8652` → after: `L30377-L30378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30377-L30378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30377-L30378) · [Before (L8586-L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(DD, ED, aD, cD, mD) {
-         const kD = jv(ED, aD, cD, !0),
-           TD = new Map,
-           vD = new Wv;
-         vD.onmessage = DD => {
-           const {
-             id: ED
-           } = DD.data;
-           if (TD.set(ED, !1), !("base64" in DD.data)) return;
-           const {
-             base64: aD,
-             type: cD,
-             width: mD,
-             height: kD
-           } = DD.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 461. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8654-L8701` → after: `L30380-L30381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30380-L30381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30380-L30381) · [Before (L8654-L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(DD, ED, aD) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const cD = jv(DD, ED, aD, !1),
-           mD = function(DD, ED, aD, cD) {
-             const mD = [],
-               kD = Object.getOwnPropertyNames(ED.CanvasRenderingContext2D.prototype);
-             for (const TD of kD) try {
-               if ("function" !== typeof ED.CanvasRenderingContext2D.prototype[TD]) continue;
-               const kD = Ok(ED.CanvasRenderingContext2D.prototype, TD, (function(mD) {
-                 return function() {
-                   for (var kD = arguments.length, vD = new Array(kD), nD = 0; nD < kD; nD++) vD[nD] = arguments[nD];
-                   return sT(this.canvas, aD, cD, !0) || setTimeout((() => {
-                     const aD = Cv(vD, ED, this);
-                     DD(this.canvas, {
-                       type: BT["2D"],
-                       property: TD,
- ... (32 more removed lines; see GitHub link above)
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 462. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8703-L8704` → after: `L30383-L30384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30383-L30384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30383-L30384) · [Before (L8703-L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 463. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8706-L8736` → after: `L30386-L30387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30386-L30387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30386-L30387) · [Before (L8706-L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const DD = ED => {
-           this.rafStamps.latestId = ED, requestAnimationFrame(DD)
-         };
-         requestAnimationFrame(DD)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((DD, ED) => {
-           const aD = this.mirror.getId(ED);
-           this.flushPendingCanvasMutationFor(ED, aD)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(DD, ED) {
-         if (this.frozen || this.locked) return;
-         const aD = this.pendingCanvasMutations.get(DD);
-         if (!aD || -1 === ED) return;
- ... (15 more removed lines; see GitHub link above)
+       getActiveBones() {
+         return this._activeBones.current
```

#### 464. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8738-L8752` → after: `L30389-L30390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30389-L30390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30389-L30390) · [Before (L8738-L8752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8738-L8752)

```diff
-     }
-     class Mv {
-       constructor(DD) {
-         kD(this, "trackedLinkElements", new WeakSet), kD(this, "mutationCb"), kD(this, "adoptedStyleSheetCb"), kD(this, "styleMirror", new PT), this.mutationCb = DD.mutationCb, this.adoptedStyleSheetCb = DD.adoptedStyleSheetCb
-       }
-       attachLinkElement(DD, ED) {
-         "_cssText" in ED.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: ED.id,
-             attributes: ED.attributes
-           }]
-         }), this.trackLinkElement(DD)
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 465. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8754-L8755` → after: `L30392-L30393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30392-L30393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30392-L30393) · [Before (L8754-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8754-L8755)

```diff
-       trackLinkElement(DD) {
-         this.trackedLinkElements.has(DD) || (this.trackedLinkElements.add(DD), this.trackStylesheetInLinkElement(DD))
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 466. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8757-L8774` → after: `L30395-L30396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30395-L30396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30395-L30396) · [Before (L8757-L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8757-L8774)

```diff
-       adoptStyleSheets(DD, ED) {
-         if (0 === DD.length) return;
-         const aD = {
-             id: ED,
-             styleIds: []
-           },
-           cD = [];
-         for (const mD of DD) {
-           let DD;
-           this.styleMirror.has(mD) ? DD = this.styleMirror.getId(mD) : (DD = this.styleMirror.add(mD), cD.push({
-             styleId: DD,
-             rules: Array.from(mD.rules || CSSRule, ((DD, ED) => ({
-               rule: PD(DD, mD.href),
-               index: ED
-             })))
-           })), aD.styleIds.push(DD)
- ... (2 more removed lines; see GitHub link above)
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 467. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8776-L8777` → after: `L30398-L30399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30398-L30399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30398-L30399) · [Before (L8776-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       getRenderId() {
+         return this._renderId
```

#### 468. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8779-L8783` → after: `L30401-L30402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30401-L30402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30401-L30402) · [Before (L8779-L8783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(DD) {}
-     }
-     class Av {
-       constructor() {
-         kD(this, "nodeMap", new WeakMap), kD(this, "active", !1)
+       getFrameId() {
+         return this._frameId
```

#### 469. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8785-L8787` → after: `L30404-L30405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R30404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L30404-L30405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/342.js#L30404-L30405) · [Before (L8785-L8787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/342.js#L8785-L8787)

```diff
-       inOtherBuffer(DD, ED) {
-         const aD = this.nodeMap.get(DD);
-         return aD && Array.from(aD).some((DD => DD !== ED))
+       incrementRenderId() {
+         this._renderId++
```
