# Changed — Bundle Modifications Report (Part 114 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `114 / 182` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 113](part-113.md) · [Part 115 →](part-115.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (595 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 339. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6232-L6248` → after: `L4495-L4665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4495-L4665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4495-L4665) · [Before (L6232-L6248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6232-L6248)

```diff
-     }
-     class Rk {
-       constructor(hh, bh) {
-         var Bh = this;
-         if (Ox(this, "onChange"), Ox(this, "classes", []), Ox(this, "add", (function() {
-             for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
-             for (const Vh of bh) {
-               const hh = String(Vh);
-               Bh.classes.indexOf(hh) >= 0 || Bh.classes.push(hh)
-             }
-             Bh.onChange && Bh.onChange(Bh.classes.join(" "))
-           })), Ox(this, "remove", (function() {
-             for (var hh = arguments.length, bh = new Array(hh), xh = 0; xh < hh; xh++) bh[xh] = arguments[xh];
-             Bh.classes = Bh.classes.filter((hh => -1 === bh.indexOf(hh))), Bh.onChange && Bh.onChange(Bh.classes.join(" "))
-           })), hh) {
-           const bh = hh.trim().split(/\s+/);
- ... (1 more removed lines; see GitHub link above)
+       get performanceMonitor() {
+         return this._performanceMonitor
+       }
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         Jm(), (0, Am.c)(), super(mm, xm, Qm, am), this._performanceMonitor = new gm, this._drawCalls = new um.e, mm && (this._features.supportRenderPasses = !0)
+       }
+       _initGLContext() {
+         super._initGLContext(), this._rescalePostProcess = null
+       }
+       _sharedInit(mm) {
+         super._sharedInit(mm),
+           function(mm, xm, Qm) {
+             mm._onCanvasFocus = () => {
+               mm.onCanvasFocusObservable.notifyObservers(mm)
+             }, mm._onCanvasBlur = () => {
+ ... (155 more added lines; see GitHub link above)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6250` → after: `L4667-L4750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4667-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4667-L4750) · [Before (L6250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6250)

```diff
-         this.onChange = bh
+       }
+       wrapWebGLTexture(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+           Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
+         const nm = new ym.e(mm, this._gl),
+           gm = new am.c(this, 15, !0);
+         return gm._hardwareTexture = nm, gm.baseWidth = Xm, gm.baseHeight = Om, gm.width = Xm, gm.height = Om, gm.isReady = !0, gm.useMipMaps = xm, this.updateTextureSamplingMode(Qm, gm), gm
+       }
+       updateWrappedWebGLTexture(mm, xm) {
+         if (15 !== mm.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
+         for (const am of this._renderTargetWrapperCache)
+           if (am.textures?.includes(mm)) {
+             if (am.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
+             if (am._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
+ ... (68 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6254-L6312` → after: `L4803-L4814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4803-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4803-L4814) · [Before (L6254-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6254-L6312)

```diff
-     function nk(hh, bh) {
-       return bh.parentNode && bh.parentNode.removeChild(bh), hh.lastChild ? (hh.lastChild.nextSibling = bh, bh.previousSibling = hh.lastChild) : (hh.firstChild = bh, bh.previousSibling = null), hh.lastChild = bh, bh.nextSibling = null, bh.parentNode = hh, bh.parentElement = hh, b … [truncated]
-     }
- 
-     function Wk(hh, bh, Bh) {
-       if (!Bh) return nk(hh, bh);
-       if (Bh.parentNode !== hh) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
-       return bh === Bh || (bh.parentNode && bh.parentNode.removeChild(bh), bh.previousSibling = Bh.previousSibling, Bh.previousSibling = bh, bh.nextSibling = Bh, bh.previousSibling ? bh.previousSibling.nextSibling = bh : hh.firstChild = bh, bh.parentElement = hh, bh.parentNode =  … [truncated]
-     }
- 
-     function Tk(hh, bh) {
-       if (bh.parentNode !== hh) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
-       return bh.previousSibling ? bh.previousSibling.nextSibling = bh.nextSibling : hh.firstChild = bh.nextSibling, bh.nextSibling ? bh.nextSibling.previousSibling = bh.previousSibling : hh.lastChild = bh.previousSibling, bh.previousSibling = null, bh.nextSibling = null, bh.paren … [truncated]
-     }
-     var Hk = (hh => (hh[hh.PLACEHOLDER = 0] = "PLACEHOLDER", hh[hh.ELEMENT_NODE = 1] = "ELEMENT_NODE", hh[hh.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", hh[hh.TEXT_NODE = 3] = "TEXT_NODE", hh[hh.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", hh[hh.ENTITY_REFERENCE_NODE = 5] = "ENTIT … [truncated]
-     const tk = {
- ... (43 more removed lines; see GitHub link above)
+       function xm(mm) {
+         return function(xm, Qm, Xm, Om, nm, gm, Ym, cm) {
+           let Km = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             ym = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
+           const em = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Fm = mm ? 10 : 11,
+             bm = new am.c(this, Fm);
+           bm.baseWidth = Qm, bm.baseHeight = Xm, bm.baseDepth = Om, bm.width = Qm, bm.height = Xm, bm.depth = Om, bm.format = nm, bm.type = ym, bm.generateMipMaps = gm, bm.samplingMode = cm, mm ? bm.is3D = !0 : bm.is2DArray = !0, this._doNotHandleContextLost || (bm._bufferView =  … [truncated]
+           const Vm = this._getSamplingParameters(cm, gm);
+           return this._gl.texParameteri(em, this._gl.TEXTURE_MAG_FILTER, Vm.mag), this._gl.texParameteri(em, this._gl.TEXTURE_MIN_FILTER, Vm.min), gm && this._gl.generateMipmap(em), this._bindTextureDirectly(em, null), this._internalTexturesCache.push(bm), bm
+         }
+       }
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6314-L6340` → after: `L4816-L4908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4816-L4908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4816-L4908) · [Before (L6314-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6314-L6340)

```diff
-     function Kk(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bh.mirror || bh.ownerDocument.mirror;
-       hh = function(hh, bh, Bh, xh) {
-           var Vh;
-           Bh.afterAppend && !Xk && (Xk = new WeakSet, setTimeout((() => {
-             Xk = null
-           }), 0));
-           if (!lk(hh, bh)) {
-             const kh = wk(bh, Bh.mirror, xh);
-             null == (Vh = hh.parentNode) || Vh.replaceChild(kh, hh), hh = kh
-           }
-           switch (bh.RRNodeType) {
-             case PV.Document:
-               if (!Ck(hh, bh, Bh.mirror, xh)) {
-                 const Vh = xh.getMeta(bh);
-                 Vh && (Bh.mirror.removeNodeFromMap(hh), hh.close(), hh.open(), Bh.mirror.add(hh, Vh), null == Xk || Xk.add(hh))
- ... (11 more removed lines; see GitHub link above)
+       function Qm(mm) {
+         return function(xm, Qm, am, Xm) {
+           let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+             nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const gm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             Ym = this._getWebGLTextureType(nm),
+             cm = this._getInternalFormat(am),
+             Km = this._getRGBABufferInternalSizedFormat(nm, am);
+           this._bindTextureDirectly(gm, xm, !0), this._unpackFlipY(void 0 === Xm || !!Xm), this._doNotHandleContextLost || (xm._bufferView = Qm, xm.format = am, xm.invertY = Xm, xm._compression = Om), xm.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Om && … [truncated]
+         }
+       }
+       Tm || (Tm = !0, Om.ThinEngine.prototype.updateRawTexture = function(mm, xm, Qm, am) {
+         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           nm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (!mm) return;
+ ... (77 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6343-L6385` → after: `L4911-L5143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4911-L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4911-L5143) · [Before (L6343-L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6343-L6385)

```diff
-               kh.shadowRoot && (Vh.shadowRoot || Vh.attachShadow({
-                   mode: "open"
-                 }), mk(Vh.shadowRoot, kh.shadowRoot, Bh, xh)),
-                 function(hh, bh, Bh) {
-                   const xh = hh.attributes,
-                     Vh = bh.attributes;
-                   for (const Oh in Vh) {
-                     const xh = Vh[Oh],
-                       vh = Bh.getMeta(bh);
-                     if ((null == vh ? void 0 : vh.isSVG) && tk[Oh]) hh.setAttributeNS(tk[Oh], Oh, xh);
-                     else if ("CANVAS" === bh.tagName && "rr_dataURL" === Oh) {
-                       const bh = document.createElement("img");
-                       bh.src = xh, bh.onload = () => {
-                         const Bh = hh.getContext("2d");
-                         Bh && Bh.drawImage(bh, 0, 0, bh.width, bh.height)
-                       }
- ... (27 more removed lines; see GitHub link above)
+               this._bindTextureDirectly(Fm.TEXTURE_CUBE_MAP, null)
+             } else this.updateRawCubeTexture(bm, nm, Xm, Om, em);
+             bm.isReady = !0, Qm?.removePendingData(bm), bm.onLoadedObservable.notifyObservers(bm), bm.onLoadedObservable.clear(), cm && cm()
+           };
+         return this._loadFile(xm, (mm => {
+           Dm(mm).catch((mm => {
+             Vm(void 0, mm)
+           }))
+         }), void 0, Qm?.offlineProvider, !0, Vm), bm
+       }, Om.ThinEngine.prototype.createRawTexture2DArray = xm(!1), Om.ThinEngine.prototype.createRawTexture3D = xm(!0), Om.ThinEngine.prototype.updateRawTexture2DArray = Qm(!1), Om.ThinEngine.prototype.updateRawTexture3D = Qm(!0))
+     }();
+     var rm = Qm(43782);
+     let dm = !1;
+     dm || (dm = !0, Om.ThinEngine.prototype._readTexturePixelsSync = function(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
+         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+ ... (217 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6387-L6432` → after: `L5145-L5170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5145-L5170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5145-L5170) · [Before (L6387-L6432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6387-L6432)

```diff
-             case PV.Element: {
-               const xh = hh,
-                 kh = bh;
-               switch (kh.scrollData && Bh.applyScroll(kh.scrollData, !0), kh.inputData && Bh.applyInput(kh.inputData), kh.tagName) {
-                 case "AUDIO":
-                 case "VIDEO": {
-                   const bh = hh,
-                     Bh = kh;
-                   void 0 !== Bh.paused && (Bh.paused ? bh.pause() : bh.play()), void 0 !== Bh.muted && (bh.muted = Bh.muted), void 0 !== Bh.volume && (bh.volume = Bh.volume), void 0 !== Bh.currentTime && (bh.currentTime = Bh.currentTime), void 0 !== Bh.playbackRate && (bh.playbac … [truncated]
-                   break
-                 }
-                 case "CANVAS": {
-                   const Vh = bh;
-                   if (null !== Vh.rr_dataURL) {
-                     const hh = document.createElement("img");
-                     hh.onload = () => {
- ... (30 more removed lines; see GitHub link above)
+             const bm = {
+                 samplingModes: nm,
+                 generateMipMaps: xm[0].generateMipMaps,
+                 generateDepthBuffer: this._generateDepthBuffer,
+                 generateStencilBuffer: this._generateStencilBuffer,
+                 generateDepthTexture: Qm,
+                 depthTextureFormat: Xm,
+                 types: gm,
+                 formats: Ym,
+                 textureCount: am,
+                 targetTypes: cm,
+                 faceIndex: Km,
+                 layerIndex: ym,
+                 layerCounts: em,
+                 label: this.label
+               },
+ ... (10 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6491-L6496` → after: `L5174-L5182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5174-L5182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5174-L5182) · [Before (L6491-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6491-L6496)

```diff
-           const bh = wk(Hh, Bh.mirror, xh);
-           "#document" === hh.nodeName && Wh && (bh.nodeType === bh.DOCUMENT_TYPE_NODE && Wh.nodeType === Wh.DOCUMENT_TYPE_NODE || bh.nodeType === bh.ELEMENT_NODE && Wh.nodeType === Wh.ELEMENT_NODE) && (hh.removeChild(Wh), Bh.mirror.removeNodeFromMap(Wh), Wh = Vh[++Zh]);
-           try {
-             hh.insertBefore(bh, Wh || null)
-           } catch (Kh) {
-             console.warn(Kh)
+           const xm = {};
+           if (xm.generateDepthBuffer = this._generateDepthBuffer, xm.generateMipMaps = this.texture?.generateMipMaps ?? !1, xm.generateStencilBuffer = this._generateStencilBuffer, xm.samplingMode = this.texture?.samplingMode, xm.type = this.texture?.type, xm.format = this.texture … [truncated]
+           else {
+             const Qm = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             mm = this._engine.createRenderTargetTexture(Qm, xm)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6499` → after: `L5186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5186) · [Before (L6499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6499)

```diff
-         Hh = kh[++nh]
+         return mm
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6501-L6518` → after: `L5188-L5200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5188-L5200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5188-L5200) · [Before (L6501-L6518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6501-L6518)

```diff
-       if (Zh > Rh) {
-         const bh = kh[oh + 1];
-         let Vh = null;
-         for (bh && (Vh = Bh.mirror.getNode(xh.getId(bh))); nh <= oh; ++nh) {
-           const bh = wk(kh[nh], Bh.mirror, xh);
-           try {
-             hh.insertBefore(bh, Vh)
-           } catch (Kh) {
-             console.warn(Kh)
-           }
-         }
-       } else if (nh > oh)
-         for (; Zh <= Rh; Zh++) {
-           const bh = Vh[Zh];
-           if (bh && bh.parentNode === hh) try {
-             hh.removeChild(bh), Bh.mirror.removeNodeFromMap(bh)
- ... (2 more removed lines; see GitHub link above)
+       _swapRenderTargetWrapper(mm) {
+         if (this._textures && mm._textures)
+           for (let xm = 0; xm < this._textures.length; ++xm) this._textures[xm]._swapAndDie(mm._textures[xm], !1), mm._textures[xm].isReady = !0;
+         this._depthStencilTexture && mm._depthStencilTexture && (this._depthStencilTexture._swapAndDie(mm._depthStencilTexture), mm._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const mm = this._cloneRenderTargetWrapper();
+         if (mm) {
+           if (this._depthStencilTexture) {
+             const xm = this._depthStencilTexture.samplingMode,
+               Qm = this._depthStencilTexture.format,
+               am = 2 === xm || 3 === xm || 11 === xm;
+             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, am, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qm, this._depthStencilTextureLabel)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6521-L6523` → after: `L5204-L5212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5204-L5212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5204-L5212) · [Before (L6521-L6523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6521-L6523)

```diff
-       let fh = hh.firstChild,
-         Xh = bh.firstChild;
-       for (; null !== fh && null !== Xh;) Kk(fh, Xh, Bh, xh), fh = fh.nextSibling, Xh = Xh.nextSibling
+       }
+       releaseTextures() {
+         if (this._textures)
+           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       }
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6525-L6541` → after: `L5214-L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5214-L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5214-L5223) · [Before (L6525-L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6525-L6541)

```diff
- 
-     function wk(hh, bh, Bh) {
-       const xh = Bh.getId(hh),
-         Vh = Bh.getMeta(hh);
-       let kh = null;
-       if (xh > -1 && (kh = bh.getNode(xh)), null !== kh && lk(kh, hh)) return kh;
-       switch (hh.RRNodeType) {
-         case PV.Document:
-           kh = new Document;
-           break;
-         case PV.DocumentType:
-           kh = document.implementation.createDocumentType(hh.name, hh.publicId, hh.systemId);
-           break;
-         case PV.Element: {
-           let bh = hh.tagName.toLowerCase();
-           bh = fk[bh] || bh, kh = Vh && "isSVG" in Vh && (null == Vh ? void 0 : Vh.isSVG) ? document.createElementNS(tk.svg, bh) : document.createElement(hh.tagName);
- ... (1 more removed lines; see GitHub link above)
+     class hm extends fm {
+       setDepthStencilTexture(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(mm, xm), !mm) return;
+         const Qm = this._engine,
+           am = this._context,
+           Xm = mm._hardwareTexture;
+         if (Xm && mm._autoMSAAManagement && this._MSAAFramebuffer) {
+           const xm = Qm._currentFramebuffer;
+           Qm._bindUnboundFramebuffer(this._MSAAFramebuffer), am.framebufferRenderbuffer(am.FRAMEBUFFER, (0, Gm.c)(mm.format) ? am.DEPTH_STENCIL_ATTACHMENT : am.DEPTH_ATTACHMENT, am.RENDERBUFFER, Xm.getMSAARenderBuffer()), Qm._bindUnboundFramebuffer(xm)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6552-L6558` → after: `L5226-L5316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5226-L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5226-L5316) · [Before (L6552-L6558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6552-L6558)

```diff
-       Vh && bh.add(kh, {
-         ...Vh
-       });
-       try {
-         null == Xk || Xk.add(kh)
-       } catch (Oh) {}
-       return kh
+       constructor(mm, xm, Qm, am, Xm) {
+         super(mm, xm, Qm, am), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Xm
+       }
+       _cloneRenderTargetWrapper() {
+         let mm;
+         return this._colorTextureArray && this._depthStencilTextureArray ? (mm = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), mm.texture.isReady = !0) : mm = super._cloneRenderTargetWrapper(), mm
+       }
+       _swapRenderTargetWrapper(mm) {
+         super._swapRenderTargetWrapper(mm), mm._framebuffer = this._framebuffer, mm._depthStencilBuffer = this._depthStencilBuffer, mm._MSAAFramebuffer = this._MSAAFramebuffer, mm._colorTextureArray = this._colorTextureArray, mm._depthStencilTextureArray = this._depthStencilTextu … [truncated]
+       }
+       createDepthStencilTexture() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+ ... (75 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6562` → after: `L5616-L5618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5616-L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5616-L5618) · [Before (L6562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6562)

```diff
-       return hh.nodeType === bh.nodeType && (hh.nodeType !== hh.ELEMENT_NODE || hh.tagName.toUpperCase() === bh.tagName)
+       (function(mm) {
+         return zm.delete(mm)
+       })(mm) && Km.c.Warn(`Extension with the name '${mm}' already exists`), zm.set(mm, xm)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6565-L6568` → after: `L5621-L5624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5621-L5624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5621-L5624) · [Before (L6565-L6568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6565-L6568)

```diff
-     function Ck(hh, bh, Bh, xh) {
-       const Vh = Bh.getId(hh),
-         kh = xh.getId(bh);
-       return -1 !== Vh && Vh === kh && lk(hh, bh)
+     function Cm(mm, xm) {
+       "image/ktx" !== xm && "image/ktx2" !== xm || (mm = ".ktx"), zm.has(mm) || (mm.endsWith(".ies") && Lm(".ies", (async () => await Qm.e(378).then((() => Qm(55511))).then((mm => new mm._IESTextureLoader)))), mm.endsWith(".dds") && Lm(".dds", (async () => await Qm.e(376).then((( … [truncated]
+       const am = zm.get(mm);
+       return am ? Promise.resolve(am(xm)) : null
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6570-L6572` → after: `L5626-L5703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5626-L5703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5626-L5703) · [Before (L6570-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6570-L6572)

```diff
-     class ik extends bk {
-       constructor(hh) {
-         super(), Ox(this, "UNSERIALIZED_STARTING_ID", -2), Ox(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ox(this, "mirror", new sk), Ox(this, "scrollData", null), hh && (this.mirror = hh)
+     let Rm = !1;
+     Rm || (Rm = !0, em.d.GetCompatibleTextureLoader = Cm);
+     let Hm = !1;
+     Hm || (Hm = !0, Om.ThinEngine.prototype.enableScissor = function(mm, xm, Qm, am) {
+       const Xm = this._gl;
+       Xm.enable(Xm.SCISSOR_TEST), Xm.scissor(mm, xm, Qm, am)
+     }, Om.ThinEngine.prototype.disableScissor = function() {
+       const mm = this._gl;
+       mm.disable(mm.SCISSOR_TEST)
+     })
+   },
+   43742: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(43736);
+ ... (62 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6574-L6575` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5705-L5706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5705-L5706) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6574-L6575)

```diff
-       get unserializedId() {
-         return this._unserializedId--
+       get isAsync() {
+         return this.isParallelCompiled
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6577-L6578` → after: `L5708-L5709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5708-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5708-L5709) · [Before (L6577-L6578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6577-L6578)

```diff
-       createDocument(hh, bh, Bh) {
-         return new ik
+       get isReady() {
+         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6580-L6582` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5711-L5712) · [Before (L6580-L6582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6580-L6582)

```diff
-       createDocumentType(hh, bh, Bh) {
-         const xh = new Yk(hh, bh, Bh);
-         return xh.ownerDocument = this, xh
+       _handlesSpectorRebuildCallback(mm) {
+         mm && this.program && mm(this.program)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6584-L6585` → after: `L5714-L5720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5714-L5720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5714-L5720) · [Before (L6584-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6584-L6585)

```diff
-       createElement(hh) {
-         const bh = hh.toUpperCase();
+       setEngine(mm) {
+         this.engine = mm
+       }
+       _fillEffectInformation(mm, xm, Qm, am, Xm, Om, nm, gm) {
+         const Ym = this.engine;
+         if (Ym.supportsUniformBuffers)
+           for (const Km in xm) mm.bindUniformBlock(Km, xm[Km]);
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6587-L6605` → after: `L5722-L5747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5722-L5747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5722-L5747) · [Before (L6587-L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6587-L6605)

```diff
-         switch (bh) {
-           case "AUDIO":
-           case "VIDEO":
-             Bh = new Lk(bh);
-             break;
-           case "IFRAME":
-             Bh = new Jk(bh, this.mirror);
-             break;
-           case "CANVAS":
-             Bh = new dk(bh);
-             break;
-           case "STYLE":
-             Bh = new Ik(bh);
-             break;
-           case "DIALOG":
-             Bh = new pk(bh);
- ... (3 more removed lines; see GitHub link above)
+         for (this.engine.getUniforms(this, Qm).forEach(((mm, xm) => {
+             am[Qm[xm]] = mm
+           })), this._uniforms = am, cm = 0; cm < Xm.length; cm++) {
+           null == mm.getUniform(Xm[cm]) && (Xm.splice(cm, 1), cm--)
+         }
+         Xm.forEach(((mm, xm) => {
+           Om[mm] = xm
+         }));
+         for (const Km of Ym.getAttributes(this, nm)) gm.push(Km)
+       }
+       dispose() {
+         this._uniforms = {}, this._isDisposed = !0
+       }
+       _cacheMatrix(mm, xm) {
+         const Qm = this._valueCache[mm],
+           am = xm.updateFlag;
+ ... (10 more added lines; see GitHub link above)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6607` → after: `L5749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5749) · [Before (L6607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6607)

```diff
-         return Bh.ownerDocument = this, Bh
+         return void 0 === Om && (Om = this._matrixValueCache[mm] = new Float32Array(16)), Om.set(Xm), this._valueCache[mm] = am, !0
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6609-L6611` → after: `L5751-L5755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5751-L5755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5751-L5755) · [Before (L6609-L6611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6609-L6611)

```diff
-       createComment(hh) {
-         const bh = new ak(hh);
-         return bh.ownerDocument = this, bh
+       _cacheFloat2(mm, xm, Qm) {
+         let am = this._valueCache[mm];
+         if (!am || 2 !== am.length) return am = [xm, Qm], this._valueCache[mm] = am, !0;
+         let Xm = !1;
+         return am[0] !== xm && (am[0] = xm, Xm = !0), am[1] !== Qm && (am[1] = Qm, Xm = !0), Xm
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6613-L6615` → after: `L5757-L5761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5757-L5761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5757-L5761) · [Before (L6613-L6615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6613-L6615)

```diff
-       createCDATASection(hh) {
-         const bh = new Nk(hh);
-         return bh.ownerDocument = this, bh
+       _cacheFloat3(mm, xm, Qm, am) {
+         let Xm = this._valueCache[mm];
+         if (!Xm || 3 !== Xm.length) return Xm = [xm, Qm, am], this._valueCache[mm] = Xm, !0;
+         let Om = !1;
+         return Xm[0] !== xm && (Xm[0] = xm, Om = !0), Xm[1] !== Qm && (Xm[1] = Qm, Om = !0), Xm[2] !== am && (Xm[2] = am, Om = !0), Om
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6617-L6619` → after: `L5763-L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5763-L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5763-L5767) · [Before (L6617-L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6617-L6619)

```diff
-       createTextNode(hh) {
-         const bh = new Sk(hh);
-         return bh.ownerDocument = this, bh
+       _cacheFloat4(mm, xm, Qm, am, Xm) {
+         let Om = this._valueCache[mm];
+         if (!Om || 4 !== Om.length) return Om = [xm, Qm, am, Xm], this._valueCache[mm] = Om, !0;
+         let nm = !1;
+         return Om[0] !== xm && (Om[0] = xm, nm = !0), Om[1] !== Qm && (Om[1] = Qm, nm = !0), Om[2] !== am && (Om[2] = am, nm = !0), Om[3] !== Xm && (Om[3] = Xm, nm = !0), nm
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6621-L6622` → after: `L5769-L5771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5769-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5769-L5771) · [Before (L6621-L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6621-L6622)

```diff
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
+       setInt(mm, xm) {
+         const Qm = this._valueCache[mm];
+         void 0 !== Qm && Qm === xm || this.engine.setInt(this._uniforms[mm], xm) && (this._valueCache[mm] = xm)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6624-L6625` → after: `L5773-L5774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5773-L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5773-L5774) · [Before (L6624-L6625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6624-L6625)

```diff
-       open() {
-         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
+       setInt2(mm, xm, Qm) {
+         this._cacheFloat2(mm, xm, Qm) && (this.engine.setInt2(this._uniforms[mm], xm, Qm) || (this._valueCache[mm] = null))
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6627-L6631` → after: `L5776-L5777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5776-L5777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5776-L5777) · [Before (L6627-L6631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6627-L6631)

```diff
-     }
-     const Yk = Bk;
-     class Qk extends xk {
-       constructor() {
-         super(...arguments), Ox(this, "inputData", null), Ox(this, "scrollData", null)
+       setInt3(mm, xm, Qm, am) {
+         this._cacheFloat3(mm, xm, Qm, am) && (this.engine.setInt3(this._uniforms[mm], xm, Qm, am) || (this._valueCache[mm] = null))
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6633-L6638` → after: `L5779-L5780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5779-L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5779-L5780) · [Before (L6633-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6633-L6638)

```diff
-     }
-     class Lk extends Vk {}
-     class pk extends kk {}
-     class dk extends Qk {
-       constructor() {
-         super(...arguments), Ox(this, "rr_dataURL", null), Ox(this, "canvasMutations", [])
+       setInt4(mm, xm, Qm, am, Xm) {
+         this._cacheFloat4(mm, xm, Qm, am, Xm) && (this.engine.setInt4(this._uniforms[mm], xm, Qm, am, Xm) || (this._valueCache[mm] = null))
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6640-L6641` → after: `L5782-L5783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5782-L5783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5782-L5783) · [Before (L6640-L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       setIntArray(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setIntArray(this._uniforms[mm], xm)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6643-L6646` → after: `L5785-L5786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5785-L5786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5785-L5786) · [Before (L6643-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6643-L6646)

```diff
-     }
-     class Ik extends Qk {
-       constructor() {
-         super(...arguments), Ox(this, "rules", [])
+       setIntArray2(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setIntArray2(this._uniforms[mm], xm)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6648-L6651` → after: `L5788-L5789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5788-L5789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5788-L5789) · [Before (L6648-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6648-L6651)

```diff
-     }
-     class Jk extends Qk {
-       constructor(hh, bh) {
-         super(hh), Ox(this, "contentDocument", new ik), this.contentDocument.mirror = bh
+       setIntArray3(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setIntArray3(this._uniforms[mm], xm)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6653-L6697` → after: `L5791-L5792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5791-L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5791-L5792) · [Before (L6653-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6653-L6697)

```diff
-     }
-     const Sk = Ok,
-       ak = vk,
-       Nk = Zk;
- 
-     function gk(hh, bh, Bh, xh) {
-       let Vh;
-       switch (hh.nodeType) {
-         case Hk.DOCUMENT_NODE:
-           xh && "IFRAME" === xh.nodeName ? Vh = xh.contentDocument : (Vh = bh, Vh.compatMode = hh.compatMode);
-           break;
-         case Hk.DOCUMENT_TYPE_NODE: {
-           const Bh = hh;
-           Vh = bh.createDocumentType(Bh.name, Bh.publicId, Bh.systemId);
-           break
-         }
- ... (29 more removed lines; see GitHub link above)
+       setIntArray4(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setIntArray4(this._uniforms[mm], xm)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6699-L6720` → after: `L5794-L5796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5794-L5796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5794-L5796) · [Before (L6699-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6699-L6720)

```diff
-       var kh;
-       let Oh = Bh.getMeta(hh);
-       return bh instanceof ik && (Oh || (Oh = qk(Vh, bh.unserializedId), Bh.add(hh, Oh)), bh.mirror.add(Vh, {
-         ...Oh
-       })), Vh
-     }
- 
-     function Fk(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Rx,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new ik;
-       return function hh(xh, Vh) {
-         const kh = gk(xh, Bh, bh, Vh);
-         if (null !== kh)
-           if ("IFRAME" !== (null == Vh ? void 0 : Vh.nodeName) && xh.nodeType !== Hk.DOCUMENT_FRAGMENT_NODE && (null == Vh || Vh.appendChild(kh), kh.parentNode = Vh, kh.parentElement = Vh), "IFRAME" === xh.nodeName) {
-             const bh = xh.contentDocument;
-             bh && hh(bh, kh)
- ... (6 more removed lines; see GitHub link above)
+       setUInt(mm, xm) {
+         const Qm = this._valueCache[mm];
+         void 0 !== Qm && Qm === xm || this.engine.setUInt(this._uniforms[mm], xm) && (this._valueCache[mm] = xm)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6722-L6725` → after: `L5798-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5798-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5798-L5799) · [Before (L6722-L6725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6722-L6725)

```diff
-       getId(hh) {
-         var bh;
-         if (!hh) return -1;
-         return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
+       setUInt2(mm, xm, Qm) {
+         this._cacheFloat2(mm, xm, Qm) && (this.engine.setUInt2(this._uniforms[mm], xm, Qm) || (this._valueCache[mm] = null))
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6727-L6728` → after: `L5801-L5802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5801-L5802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5801-L5802) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6727-L6728)

```diff
-       getNode(hh) {
-         return this.idNodeMap.get(hh) || null
+       setUInt3(mm, xm, Qm, am) {
+         this._cacheFloat3(mm, xm, Qm, am) && (this.engine.setUInt3(this._uniforms[mm], xm, Qm, am) || (this._valueCache[mm] = null))
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6730-L6731` → after: `L5804-L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5804-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5804-L5805) · [Before (L6730-L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6730-L6731)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       setUInt4(mm, xm, Qm, am, Xm) {
+         this._cacheFloat4(mm, xm, Qm, am, Xm) && (this.engine.setUInt4(this._uniforms[mm], xm, Qm, am, Xm) || (this._valueCache[mm] = null))
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6733-L6734` → after: `L5807-L5808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5807-L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5807-L5808) · [Before (L6733-L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6733-L6734)

```diff
-       getMeta(hh) {
-         return this.nodeMetaMap.get(hh) || null
+       setUIntArray(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setUIntArray(this._uniforms[mm], xm)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6736-L6738` → after: `L5810-L5811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5810-L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5810-L5811) · [Before (L6736-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6736-L6738)

```diff
-       removeNodeFromMap(hh) {
-         const bh = this.getId(hh);
-         this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
+       setUIntArray2(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setUIntArray2(this._uniforms[mm], xm)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6740-L6741` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5813-L5814) · [Before (L6740-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6740-L6741)

```diff
-       has(hh) {
-         return this.idNodeMap.has(hh)
+       setUIntArray3(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setUIntArray3(this._uniforms[mm], xm)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6743-L6744` → after: `L5816-L5817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5816-L5817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5816-L5817) · [Before (L6743-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6743-L6744)

```diff
-       hasNode(hh) {
-         return this.nodeMetaMap.has(hh)
+       setUIntArray4(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setUIntArray4(this._uniforms[mm], xm)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6746-L6748` → after: `L5819-L5820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5819-L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5819-L5820) · [Before (L6746-L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6746-L6748)

```diff
-       add(hh, bh) {
-         const Bh = bh.id;
-         this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
+       setArray(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setArray(this._uniforms[mm], xm)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6750-L6756` → after: `L5822-L5823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5822-L5823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5822-L5823) · [Before (L6750-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6750-L6756)

```diff
-       replace(hh, bh) {
-         const Bh = this.getNode(hh);
-         if (Bh) {
-           const hh = this.nodeMetaMap.get(Bh);
-           hh && this.nodeMetaMap.set(bh, hh)
-         }
-         this.idNodeMap.set(hh, bh)
+       setArray2(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setArray2(this._uniforms[mm], xm)
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6758-L6759` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5825-L5826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5825-L5826) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       setArray3(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setArray3(this._uniforms[mm], xm)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6761-L6791` → after: `L5828-L5829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5828-L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5828-L5829) · [Before (L6761-L6791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6761-L6791)

```diff
-     }
- 
-     function qk(hh, bh) {
-       switch (hh.RRNodeType) {
-         case PV.Document:
-           return {
-             id: bh, type: hh.RRNodeType, childNodes: []
-           };
-         case PV.DocumentType: {
-           const Bh = hh;
-           return {
-             id: bh,
-             type: hh.RRNodeType,
-             name: Bh.name,
-             publicId: Bh.publicId,
-             systemId: Bh.systemId
- ... (15 more removed lines; see GitHub link above)
+       setArray4(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setArray4(this._uniforms[mm], xm)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6793-L6834` → after: `L5831-L5832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5831-L5832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5831-L5832) · [Before (L6793-L6834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6793-L6834)

```diff
-     }
-     const zk = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       ck = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       Dk = {},
-       jk = {};
- 
- ... (26 more removed lines; see GitHub link above)
+       setMatrices(mm, xm) {
+         xm && (this._valueCache[mm] = null, this.engine.setMatrices(this._uniforms[mm], xm))
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6836-L6875` → after: `L5834-L5835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5834-L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5834-L5835) · [Before (L6836-L6875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6836-L6875)

```diff
-     }
-     const Gk = {};
- 
-     function yk(hh, bh, Bh) {
-       var xh, Vh;
-       const kh = null == (xh = Gk[hh]) ? void 0 : xh[Bh];
-       if (kh) return kh.call(bh);
-       const Oh = ek(hh),
-         vh = null == (Vh = Object.getOwnPropertyDescriptor(Oh, Bh)) ? void 0 : Vh.get;
-       return vh ? ((Gk[hh] || (Gk[hh] = {}))[Bh] = vh, vh.call(bh)) : bh[Bh]
-     }
-     const Pk = {};
- 
-     function rk(hh, bh, Bh) {
-       const xh = `${hh}.${String(Bh)}`;
-       if (Pk[xh]) return Pk[xh].bind(bh);
- ... (24 more removed lines; see GitHub link above)
+       setMatrix(mm, xm) {
+         this._cacheMatrix(mm, xm) && (this.engine.setMatrices(this._uniforms[mm], xm.bxm()) || (this._valueCache[mm] = null))
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6877-L6951` → after: `L5837-L5838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5837-L5838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5837-L5838) · [Before (L6877-L6951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6877-L6951)

```diff
-     }
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (Ak = () => (new Date).getTime());
-     const Ek = {
-       ownerDocument: function(hh) {
-         return yk("Node", hh, "ownerDocument")
-       },
-       childNodes: function(hh) {
-         return yk("Node", hh, "childNodes")
-       },
-       parentNode: function(hh) {
-         return yk("Node", hh, "parentNode")
-       },
-       parentElement: function(hh) {
-         return yk("Node", hh, "parentElement")
-       },
-       textContent: function(hh) {
- ... (59 more removed lines; see GitHub link above)
+       setMatrix3x3(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setMatrix3x3(this._uniforms[mm], xm)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6953-L6967` → after: `L5840-L5881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5840-L5881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5840-L5881) · [Before (L6953-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6953-L6967)

```diff
-     };
- 
-     function BO(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         xh = null,
-         Vh = 0;
-       return function() {
-         for (var kh = arguments.length, Oh = new Array(kh), vh = 0; vh < kh; vh++) Oh[vh] = arguments[vh];
-         const Zh = Date.now();
-         Vh || !1 !== Bh.leading || (Vh = Zh);
-         const Rh = bh - (Zh - Vh),
-           nh = this;
-         Rh <= 0 || Rh > bh ? (xh && (clearTimeout(xh), xh = null), Vh = Zh, hh.apply(nh, Oh)) : xh || !1 === Bh.trailing || (xh = setTimeout((() => {
-           Vh = !1 === Bh.leading ? 0 : Date.now(), xh = null, hh.apply(nh, Oh)
-         }), Rh))
+       setMatrix2x2(mm, xm) {
+         this._valueCache[mm] = null, this.engine.setMatrix2x2(this._uniforms[mm], xm)
+       }
+       setFloat(mm, xm) {
+         const Qm = this._valueCache[mm];
+         void 0 !== Qm && Qm === xm || this.engine.setFloat(this._uniforms[mm], xm) && (this._valueCache[mm] = xm)
+       }
+       setVector2(mm, xm) {
+         this._cacheFloat2(mm, xm.x, xm.y) && (this.engine.setFloat2(this._uniforms[mm], xm.x, xm.y) || (this._valueCache[mm] = null))
+       }
+       setFloat2(mm, xm, Qm) {
+         this._cacheFloat2(mm, xm, Qm) && (this.engine.setFloat2(this._uniforms[mm], xm, Qm) || (this._valueCache[mm] = null))
+       }
+       setVector3(mm, xm) {
+         this._cacheFloat3(mm, xm.x, xm.y, xm.z) && (this.engine.setFloat3(this._uniforms[mm], xm.x, xm.y, xm.z) || (this._valueCache[mm] = null))
+       }
+ ... (26 more added lines; see GitHub link above)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6970-L6981` → after: `L5884-L5889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5884-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5884-L5889) · [Before (L6970-L6981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6970-L6981)

```diff
- 
-     function xO(hh, bh, Bh, xh) {
-       let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const kh = Vh.Object.getOwnPropertyDescriptor(hh, bh);
-       return Vh.Object.defineProperty(hh, bh, xh ? Bh : {
-         set(hh) {
-           setTimeout((() => {
-             Bh.set.call(this, hh)
-           }), 0), kh && kh.set && kh.set.call(this, hh)
-         }
-       }), () => xO(hh, bh, kh || {}, !0)
-     }
+     var Xm = Qm(43782);
+     const Om = new WeakMap,
+       nm = {
+         _webGLVersion: 2,
+         cachedPipelines: {}
+       };
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6984-L6988` → after: `L5892-L5900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5892-L5900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5892-L5900) · [Before (L6984-L6988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6984-L6988)

```diff
-       var bh, Bh, xh, Vh;
-       const kh = hh.document;
-       return {
-         left: kh.scrollingElement ? kh.scrollingElement.scrollLeft : void 0 !== hh.pageXOffset ? hh.pageXOffset : kh.documentElement.scrollLeft || (null == kh ? void 0 : kh.body) && (null == (bh = Ek.parentElement(kh.body)) ? void 0 : bh.scrollLeft) || (null == (Bh = null == kh ? … [truncated]
-         top: kh.scrollingElement ? kh.scrollingElement.scrollTop : void 0 !== hh.pageYOffset ? hh.pageYOffset : (null == kh ? void 0 : kh.documentElement.scrollTop) || (null == kh ? void 0 : kh.body) && (null == (xh = Ek.parentElement(kh.body)) ? void 0 : xh.scrollTop) || (null = … [truncated]
+       let xm = Om.get(mm);
+       if (!xm) {
+         if (!mm) return nm;
+         xm = {
+           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
+           _context: mm,
+           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
+           cachedPipelines: {}
+         }, Om.set(mm, xm)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6990-L6997` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5902) · [Before (L6990-L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6990-L6997)

```diff
-     }
- 
-     function kO() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function OO() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+       return xm
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7001-L7002` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5906) · [Before (L7001-L7002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7001-L7002)

```diff
-       if (!hh) return null;
-       return hh.nodeType === hh.ELEMENT_NODE ? hh : Ek.parentElement(hh)
+       Om.delete(mm)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7005-L7006` → after: `L5909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5909) · [Before (L7005-L7006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7005-L7006)

```diff
-     function ZO(hh, bh, Bh, xh) {
-       if (!hh) return !1;
+     function cm(mm, xm, Qm, am, Xm, Om) {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7008-L7019` → after: `L5911-L5912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5911-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5911-L5912) · [Before (L7008-L7019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7008-L7019)

```diff
-       if (!Vh) return !1;
-       try {
-         if ("string" === typeof bh) {
-           if (Vh.classList.contains(bh)) return !0;
-           if (xh && null !== Vh.closest("." + bh)) return !0
-         } else if (xb(Vh, bh, xh)) return !0
-       } catch (kh) {}
-       if (Bh) {
-         if (Vh.matches(Bh)) return !0;
-         if (xh && null !== Vh.closest(Bh)) return !0
-       }
-       return !1
+       Om || (Om = nm._createShaderProgramInjection ?? em);
+       return Om(mm, um(xm, "vertex", am, nm._contextWasLost), um(Qm, "fragment", am, nm._contextWasLost), am, Xm, nm.validateShaderPrograms)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7022-L7027` → after: `L5915-L5921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5915-L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5915-L5921) · [Before (L7022-L7027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7022-L7027)

```diff
-     function RO(hh, bh) {
-       return -1 !== bh.getId(hh)
-     }
- 
-     function nO(hh, bh, Bh) {
-       return !("TITLE" !== hh.tagName || !Bh.headTitleMutations) || -2 === bh.getId(hh)
+     function Km(mm, xm, Qm, am, Xm) {
+       let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         nm = arguments.length > 6 ? arguments[6] : void 0;
+       const Ym = gm(Xm);
+       nm || (nm = Ym._createShaderProgramInjection ?? em);
+       const cm = Ym._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
+       return nm(mm, Dm(xm, "vertex", am, cm, Xm, Ym._contextWasLost), Dm(Qm, "fragment", am, cm, Xm, Ym._contextWasLost), Xm, Om, Ym.validateShaderPrograms)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7031-L7035` → after: `L5925-L5927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5925-L5927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5925-L5927) · [Before (L7031-L7035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7031-L7035)

```diff
-       if (lh(hh)) return !1;
-       const Bh = bh.getId(hh);
-       if (!bh.has(Bh)) return !0;
-       const xh = Ek.parentNode(hh);
-       return (!xh || xh.nodeType !== hh.DOCUMENT_NODE) && (!xh || oO(xh, bh))
+       const Qm = new am,
+         Xm = gm(mm);
+       return Xm.parallelShaderCompile && !Xm.disableParallelShaderCompile && (Qm.isParallelCompiled = !0), Qm.context = Xm._context, Qm
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7038-L7039` → after: `L5930-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5930-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5930-L5934) · [Before (L7038-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7038-L7039)

```diff
-     function WO(hh) {
-       return Boolean(hh.changedTouches)
+     function em(mm, xm, Qm, am) {
+       let Xm = arguments.length > 5 ? arguments[5] : void 0;
+       const Om = am.createProgram();
+       if (mm.program = Om, !Om) throw new Error("Unable to create program");
+       return am.attachShader(Om, xm), am.attachShader(Om, Qm), am.linkProgram(Om), mm.context = am, mm.vertexShader = xm, mm.fragmentShader = Qm, mm.isParallelCompiled || bm(mm, am, Xm), Om
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7042-L7044` → after: `L5937-L5941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5937-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5937-L5941) · [Before (L7042-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7042-L7044)

```diff
-     function TO() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in hh && !hh.NodeList.prototype.forEach && (hh.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in hh && !hh.DOMTokenList.prototype.forEach && (hh.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+     function Fm(mm, xm, Qm) {
+       const am = mm;
+       if (am._isDisposed) return !1;
+       const Xm = gm(xm);
+       return !!(Xm && Xm.parallelShaderCompile && Xm.parallelShaderCompile.COMPLETION_STATUS_KHR && am.program && xm.getProgramParameter(am.program, Xm.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (bm(am, xm, Qm), !0)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7047-L7075` → after: `L5944-L5959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5944-L5959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5944-L5959) · [Before (L7047-L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7047-L7075)

```diff
-     function HO(hh) {
-       const bh = {},
-         Bh = (hh, Bh) => {
-           const xh = {
-             value: hh,
-             parent: Bh,
-             children: []
-           };
-           return bh[hh.node.id] = xh, xh
-         },
-         xh = [];
-       for (const Vh of hh) {
-         const {
-           nextId: hh,
-           parentId: kh
-         } = Vh;
- ... (13 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
+       const am = mm.context,
+         Xm = mm.vertexShader,
+         Om = mm.fragmentShader,
+         nm = mm.program;
+       if (!am.getProgramParameter(nm, am.LINK_STATUS)) {
+         if (!xm.getShaderParameter(Xm, xm.COMPILE_STATUS)) {
+           const Qm = xm.getShaderInfoLog(Xm);
+           if (Qm) throw mm.vertexCompilationError = Qm, new Error("VERTEX SHADER " + Qm)
+         }
+         if (!xm.getShaderParameter(Om, xm.COMPILE_STATUS)) {
+           const Qm = xm.getShaderInfoLog(Om);
+           if (Qm) throw mm.fragmentCompilationError = Qm, new Error("FRAGMENT SHADER " + Qm)
+         }
+         const Qm = am.getProgramInfoLog(nm);
+         if (Qm) throw mm.programLinkError = Qm, new Error(Qm)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7077-L7082` → after: `L5961-L5968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5961-L5968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5961-L5968) · [Before (L7077-L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7077-L7082)

```diff
-       return xh
-     }
- 
-     function tO(hh, bh) {
-       bh(hh.value);
-       for (let Bh = hh.children.length - 1; Bh >= 0; Bh--) tO(hh.children[Bh], bh)
+       if (Qm) {
+         am.validateProgram(nm);
+         if (!am.getProgramParameter(nm, am.VALIDATE_STATUS)) {
+           const xm = am.getProgramInfoLog(nm);
+           if (xm) throw mm.programValidationError = xm, new Error(xm)
+         }
+       }
+       am.deleteShader(Xm), am.deleteShader(Om), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7085-L7086` → after: `L5971-L5978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5971-L5978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5971-L5978) · [Before (L7085-L7086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7085-L7086)

```diff
-     function fO(hh, bh) {
-       return Boolean("IFRAME" === hh.nodeName && bh.getMeta(hh))
+     function Vm(mm, xm, Qm, am, Xm, Om, nm, Ym, ym) {
+       let em = arguments.length > 10 ? arguments[10] : void 0,
+         Fm = arguments.length > 11 ? arguments[11] : void 0,
+         bm = arguments.length > 12 ? arguments[12] : void 0;
+       const Vm = gm(mm.context);
+       Fm || (Fm = Vm.createRawShaderProgramInjection ?? cm), bm || (bm = Vm.createShaderProgramInjection ?? Km);
+       const Dm = mm;
+       Dm.program = am ? Fm(Dm, xm, Qm, Dm.context, ym) : bm(Dm, xm, Qm, Ym, Dm.context, ym), Dm.program.__SPECTOR_rebuildProgram = nm, em()
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7089-L7090` → after: `L5981-L5982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5981-L5982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5981-L5982) · [Before (L7089-L7090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7089-L7090)

```diff
-     function XO(hh, bh) {
-       return Boolean("LINK" === hh.nodeName && hh.nodeType === hh.ELEMENT_NODE && hh.getAttribute && "stylesheet" === hh.getAttribute("rel") && bh.getMeta(hh))
+     function Dm(mm, xm, Qm, am, Om, nm) {
+       return um((0, Xm.e)(mm, Qm, am), xm, Om, nm)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7093-L7109` → after: `L5985-L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5985-L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5985-L5991) · [Before (L7093-L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7093-L7109)

```diff
-     function KO(hh, bh) {
-       var Bh, xh;
-       const Vh = null == (xh = null == (Bh = hh.ownerDocument) ? void 0 : Bh.defaultView) ? void 0 : xh.frameElement;
-       if (!Vh || Vh === bh) return {
-         x: 0,
-         y: 0,
-         relativeScale: 1,
-         absoluteScale: 1
-       };
-       const kh = Vh.getBoundingClientRect(),
-         Oh = KO(Vh, bh),
-         vh = kh.height / Vh.clientHeight;
-       return {
-         x: kh.x * Oh.relativeScale + Oh.x,
-         y: kh.y * Oh.relativeScale + Oh.y,
-         relativeScale: vh,
- ... (1 more removed lines; see GitHub link above)
+     function um(mm, xm, Qm, am) {
+       const Xm = Qm.createShader("vertex" === xm ? Qm.VERTEX_SHADER : Qm.FRAGMENT_SHADER);
+       if (!Xm) {
+         let mm, Xm = Qm.NO_ERROR;
+         for (;
+           (mm = Qm.getError()) !== Qm.NO_ERROR;) Xm = mm;
+         throw new Error(`Something went wrong while creating a gl ${xm} shader object. gl error=${Xm}, gl isContextLost=${Qm.isContextLost()}, _contextWasLost=${am}`)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7111-L7114` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5993) · [Before (L7111-L7114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7111-L7114)

```diff
-     }
- 
-     function mO(hh) {
-       return !!hh && (hh instanceof hk && "shadowRoot" in hh ? Boolean(hh.shadowRoot) : Boolean(Ek.shadowRoot(hh)))
+       return Qm.shaderSource(Xm, mm), Qm.compileShader(Xm), Xm
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7118-L7119` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L5997) · [Before (L7118-L7119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7118-L7119)

```diff
-       const Bh = null == hh ? void 0 : hh[bh[0]];
-       return Bh ? 1 === bh.length ? Bh : wO(Bh.cssRules, bh.slice(1)) : null
+       xm.useProgram(mm)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7122-L7127` → after: `L6000-L6005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6000-L6005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6000-L6005) · [Before (L7122-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7122-L7127)

```diff
-     function lO(hh) {
-       const bh = [...hh],
-         Bh = bh.pop();
-       return {
-         positions: bh,
-         index: Bh
+     function tm(mm, xm) {
+       const Qm = mm;
+       if (!Qm.isParallelCompiled) return void xm(mm);
+       const am = Qm.onCompiled;
+       Qm.onCompiled = () => {
+         am?.(), xm(mm)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7130-L7136` → after: `L6008-L6028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6008-L6028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6008-L6028) · [Before (L7130-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7130-L7136)

```diff
- 
-     function CO(hh) {
-       const bh = new Set,
-         Bh = [];
-       for (let xh = hh.length; xh--;) {
-         const Vh = hh[xh];
-         bh.has(Vh.id) || (Bh.push(Vh), bh.add(Vh.id))
+   },
+   43745: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       ThinEngine: () => Am
+     });
+     var am = Qm(43753),
+       Xm = Qm(43776),
+       Om = Qm(43796),
+       nm = Qm(43822),
+       gm = Qm(43756),
+       Ym = Qm(43769);
+     class cm {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       postProcessor(mm, xm, Qm, am, Xm) {
+ ... (5 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7140-L7142` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6031) · [Before (L7140-L7142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7140-L7142)

```diff
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (bO = new Proxy(bO, {
-       get: (hh, bh, Bh) => ("map" === bh && console.error(hO), Reflect.get(hh, bh, Bh))
-     }));
+     const Km = /(flat\s)?\s*varying\s*.*/;
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7145` → after: `L6034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6034) · [Before (L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7145)

```diff
-         kh(this, "id", 1), kh(this, "styleIDMap", new WeakMap), kh(this, "idStyleMap", new Map)
+         this.shaderLanguage = 0
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7147-L7148` → after: `L6036-L6037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6036-L6037) · [Before (L7147-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7147-L7148)

```diff
-       getId(hh) {
-         return this.styleIDMap.get(hh) ?? -1
+       attributeProcessor(mm) {
+         return mm.replace("attribute", "in")
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7150-L7151` → after: `L6039-L6040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6039-L6040) · [Before (L7150-L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7150-L7151)

```diff
-       has(hh) {
-         return this.styleIDMap.has(hh)
+       varyingCheck(mm, xm) {
+         return Km.test(mm)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7153-L7156` → after: `L6042-L6043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6042-L6043) · [Before (L7153-L7156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7153-L7156)

```diff
-       add(hh, bh) {
-         if (this.has(hh)) return this.getId(hh);
-         let Bh;
-         return Bh = void 0 === bh ? this.id++ : bh, this.styleIDMap.set(hh, Bh), this.idStyleMap.set(Bh, hh), Bh
+       varyingProcessor(mm, xm) {
+         return mm.replace("varying", xm ? "in" : "out")
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7158-L7159` → after: `L6045-L6056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6045-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6045-L6056) · [Before (L7158-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7158-L7159)

```diff
-       getStyle(hh) {
-         return this.idStyleMap.get(hh) || null
+       postProcessor(mm, xm, Qm) {
+         const am = -1 !== mm.search(/#extension.+GL_EXT_draw_buffers.+require/);
+         if (mm = (mm = mm.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Qm) {
+           const Qm = -1 !== mm.search(/layout *\(location *= *0\) *out/g),
+             Xm = -1 !== xm.indexOf("#define DUAL_SOURCE_BLENDING"),
+             Om = Xm ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
+           Xm && (mm = "#extension GL_EXT_blend_func_extended : require\n" + mm), mm = (mm = (mm = (mm = (mm = (mm = (mm = mm.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
+         } else {
+           xm.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (mm = "invariant gl_Position;\n" + mm);
+           if (-1 !== xm.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + mm
+         }
+         return mm
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7161-L7162` → after: `L6058-L6091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6058-L6091) · [Before (L7161-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
+     }
+     var em = Qm(43826),
+       Fm = Qm(43837),
+       bm = Qm(43844),
+       Vm = Qm(43734),
+       Dm = Qm(43782),
+       um = Qm(43761),
+       Pm = Qm(43846),
+       tm = Qm(43820);
+     class Jm {}
+     class Am extends Om.d {
+       get name() {
+         return this._name
+       }
+       set name(mm) {
+         this._name = mm
+ ... (18 more added lines; see GitHub link above)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7164-L7165` → after: `L6093-L6094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6093-L6094) · [Before (L7164-L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       snapshotRenderingReset() {
+         this.snapshotRendering = !1
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7167-L7234` → after: `L6096-L6126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6096-L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6096-L6126) · [Before (L7167-L7234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7167-L7234)

```diff
-     }
- 
-     function YO(hh) {
-       var bh;
-       let Bh = null;
-       return "getRootNode" in hh && (null == (bh = Ek.getRootNode(hh)) ? void 0 : bh.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Ek.host(Ek.getRootNode(hh)) && (Bh = Ek.host(Ek.getRootNode(hh))), Bh
-     }
- 
-     function QO(hh) {
-       let bh, Bh = hh;
-       for (; bh = YO(Bh);) Bh = bh;
-       return Bh
-     }
- 
-     function LO(hh) {
-       const bh = Ek.ownerDocument(hh);
- ... (52 more removed lines; see GitHub link above)
+       constructor(mm, xm, Qm, am) {
+         if (Qm = Qm || {}, super(xm ?? Qm.antialias, Qm, am), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
+         let Om;
+         if (mm.getContext) {
+           if (Om = mm, void 0 === Qm.preserveDrawingBuffer && (Qm.preserveDrawingBuffer = !1), void 0 === Qm.xrCompatible && (Qm.xrCompatible = !1), navigator && navigator.userAgent) {
+             this._setupMobileChecks();
+             const mm = navigator.userAgent;
+             for (const xm of Am.ExceptionList) {
+               const am = xm.key,
+                 Xm = xm.targets;
+               if (new RegExp(am).test(mm)) {
+                 if (xm.capture && xm.captureConstraint) {
+                   const Qm = xm.capture,
+                     am = xm.captureConstraint,
+                     Xm = new RegExp(Qm).exec(mm);
+                   if (Xm && Xm.length > 0) {
+ ... (15 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7292-L7389` → after: `L6131-L6147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6131-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6131-L6147) · [Before (L7292-L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7292-L7389)

```diff
-           const nh = {
-             texts: this.texts.map((hh => {
-               const bh = hh.node,
-                 Bh = Ek.parentNode(bh);
-               return Bh && "TEXTAREA" === Bh.tagName && this.genTextAreaValueMutation(Bh), {
-                 id: this.mirror.getId(bh),
-                 value: hh.value
-               }
-             })).filter((hh => !bh.has(hh.id))).filter((hh => this.mirror.has(hh.id))),
-             attributes: this.attributes.map((hh => {
-               const {
-                 attributes: bh
-               } = hh;
-               if ("string" === typeof bh.style) {
-                 const Bh = JSON.stringify(hh.styleDiff),
-                   xh = JSON.stringify(hh._unchangedStyles);
- ... (82 more removed lines; see GitHub link above)
+           if (this._doNotHandleContextLost ? this._onContextLost = () => {
+               (0, Xm.A)(this._gl)
+             } : (this._onContextLost = mm => {
+               mm.preventDefault(), this._contextWasLost = !0, (0, Xm.A)(this._gl), gm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
+             }, this._onContextRestored = () => {
+               this._restoreEngineAfterContextLost((() => this._initGLContext()))
+             }, Om.addEventListener("webglcontextrestored", this._onContextRestored, !1), Qm.powerPreference = Qm.powerPreference || "high-performance"), Om.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Qm.xrCompatible = !1), !Qm.disableWebG … [truncated]
+             this._gl = Om.getContext("webgl2", Qm) || Om.getContext("experimental-webgl2", Qm), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
+           } catch (Km) {}
+           if (!this._gl) {
+             if (!Om) throw new Error("The provided canvas is null or undefined.");
+             try {
+               this._gl = Om.getContext("webgl", Qm) || Om.getContext("experimental-webgl", Qm)
+             } catch (Km) {
+               throw new Error("WebGL not supported", {
+                 cause: Km
+ ... (1 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7410-L7442` → after: `L6150-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6150-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6150-L6168) · [Before (L7410-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7410-L7442)

```diff
-         })), kh(this, "genAdds", ((hh, bh) => {
-           if (!this.processedNodeManager.inOtherBuffer(hh, this) && !this.addedSet.has(hh) && !this.movedSet.has(hh)) {
-             if (this.mirror.hasNode(hh)) {
-               if (nO(hh, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(hh);
-               let Bh = null;
-               bh && this.mirror.hasNode(bh) && (Bh = this.mirror.getId(bh)), Bh && -1 !== Bh && (this.movedMap[sO(this.mirror.getId(hh), Bh)] = !0)
-             } else this.addedSet.add(hh), this.droppedSet.delete(hh);
-             ZO(hh, this.blockClass, this.blockSelector, !1) || (Ek.childNodes(hh).forEach((hh => this.genAdds(hh))), mO(hh) && Ek.childNodes(Ek.shadowRoot(hh)).forEach((bh => {
-               this.processedNodeManager.add(bh, this), this.genAdds(bh, hh)
-             })))
-           }
-         }))
-       }
-       init(hh) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
- ... (17 more removed lines; see GitHub link above)
+           if (!this._gl) throw new Error("WebGL not supported")
+         } else {
+           this._gl = mm, Om = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
+           const xm = this._gl.getContextAttributes();
+           xm && (Qm.stencil = xm.stencil)
+         }
+         this._sharedInit(Om), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Qm.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Qm.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
+         for (let Xm = 0; Xm < this._caps.maxVertexAttribs; Xm++) this._currentBufferPointers[Xm] = new Jm;
+         this._shaderProcessor = this.webGLVersion > 1 ? new ym : new cm;
+         const nm = `Babylon.js v${Am.Version}`;
+         gm.c.Log(nm + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", nm);
+         const Ym = (0, Xm.D)(this._gl);
+         Ym.validateShaderPrograms = this.validateShaderPrograms, Ym.parallelShaderCompile = this._caps.parallelShaderCompile
+       }
+       _clearEmptyResources() {
+         this._dummyFramebuffer = null, super._clearEmptyResources()
+ ... (3 more added lines; see GitHub link above)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7444-L7445` → after: `L6170-L28088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6170-L28088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L6170-L28088) · [Before (L7444-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
+       areAllEffectsReady() {
+         for (const mm in this._compiledEffects) {
+           if (!this._compiledEffects[mm].isReady()) return !1
+         }
+         return !0
+       }
+       _initGLContext() {
+         this._caps = {
+           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
+           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
+           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
+           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
+           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
+           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
+           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
+           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
+ ... (21903 more added lines; see GitHub link above)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7450` → after: `L28103-L29036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR28103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L28103-L29036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L28103-L29036) · [Before (L7450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7450)

```diff
-       hh.delete(bh), Ek.childNodes(bh).forEach((bh => zO(hh, bh)))
+       for (; mm.length < xm;) mm.push(void 0)
+     }
+     class cm {
+       set opaqueSortCompareFn(mm) {
+         this._opaqueSortCompareFn = mm || cm.PainterSortCompare, this._renderOpaque = this._renderOpaqueSorted
+       }
+       set alphaTestSortCompareFn(mm) {
+         this._alphaTestSortCompareFn = mm || cm.PainterSortCompare, this._renderAlphaTest = this._renderAlphaTestSorted
+       }
+       set transparentSortCompareFn(mm) {
+         this._transparentSortCompareFn = mm || cm.defaultTransparentSortCompare, this._renderTransparent = this._renderTransparentSorted
+       }
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+           Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+ ... (918 more added lines; see GitHub link above)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7452-L7454` → after: `L29038-L29059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29038-L29059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29038-L29059) · [Before (L7452-L7454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7452-L7454)

```diff
- 
-     function cO(hh, bh) {
-       return 0 !== hh.size && DO(hh, bh)
+     var cm = Qm(43942),
+       Km = Qm(43874),
+       ym = Qm(44017),
+       em = Qm(44022),
+       Fm = Qm(44030);
+     class bm {
+       constructor(mm, xm, Qm, am, Xm, Om) {
+         this.source = mm, this.pointerX = xm, this.pointerY = Qm, this.meshUnderPointer = am, this.sourceEvent = Xm, this.additionalData = Om
+       }
+       static CreateNew(mm, xm, Qm) {
+         const am = mm.Vxm();
+         return new bm(mm, am.pointerX, am.pointerY, am.meshUnderPointer || mm, xm, Qm)
+       }
+       static CreateNewFromSprite(mm, xm, Qm, am) {
+         return new bm(mm, xm.pointerX, xm.pointerY, xm.meshUnderPointer, Qm, am)
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7456-L7460` → after: `L29061-L29090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29061-L29090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29061-L29090) · [Before (L7456-L7460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7456-L7460)

```diff
- 
-     function DO(hh, bh) {
-       if (hh.has(bh)) return !0;
-       const Bh = Ek.parentNode(bh);
-       return !!Bh && DO(hh, Bh)
+     var Vm = Qm(44039),
+       Dm = Qm(44047),
+       um = Qm(44053),
+       Pm = Qm(44060),
+       tm = Qm(43769),
+       Jm = Qm(43742),
+       Am = Qm(43785),
+       Zm = Qm(44062);
+     class km {
+       constructor() {
+         this.hoverCursor = "", this.actions = [], this.isRecursive = !1, this.disposeWhenUnowned = !0
+       }
+       static get HasTriggers() {
+         for (const mm in km.Triggers)
+           if (Object.prototype.hasOwnProperty.call(km.Triggers, mm)) return !0;
+         return !1
+ ... (14 more added lines; see GitHub link above)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7462-L7471` → after: `L29092-L29126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29092-L29126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29092-L29126) · [Before (L7462-L7471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7462-L7471)

```diff
-     let jO;
-     const eO = hh => {
-         if (!jO) return hh;
-         return function() {
-           try {
-             return hh(...arguments)
-           } catch (bh) {
-             if (jO && !0 === jO(bh)) return;
-             throw bh
-           }
+     km.Triggers = {};
+     var om, Sm, Tm, rm, dm, sm, Gm, fm = Qm(44070);
+     ! function(mm) {
+       mm[mm.Generic = 0] = "Generic", mm[mm.Keyboard = 1] = "Keyboard", mm[mm.Mouse = 2] = "Mouse", mm[mm.Touch = 3] = "Touch", mm[mm.DualShock = 4] = "DualShock", mm[mm.Xbox = 5] = "Xbox", mm[mm.Switch = 6] = "Switch", mm[mm.DualSense = 7] = "DualSense"
+     }(om || (om = {})),
+     function(mm) {
+       mm[mm.Horizontal = 0] = "Horizontal", mm[mm.Vertical = 1] = "Vertical", mm[mm.LeftClick = 2] = "LeftClick", mm[mm.MiddleClick = 3] = "MiddleClick", mm[mm.RightClick = 4] = "RightClick", mm[mm.BrowserBack = 5] = "BrowserBack", mm[mm.BrowserForward = 6] = "BrowserForward", mm … [truncated]
+     }(Sm || (Sm = {})),
+     function(mm) {
+       mm[mm.Horizontal = 0] = "Horizontal", mm[mm.Vertical = 1] = "Vertical", mm[mm.LeftClick = 2] = "LeftClick", mm[mm.MiddleClick = 3] = "MiddleClick", mm[mm.RightClick = 4] = "RightClick", mm[mm.BrowserBack = 5] = "BrowserBack", mm[mm.BrowserForward = 6] = "BrowserForward", mm … [truncated]
+     }(Tm || (Tm = {})),
+     function(mm) {
+       mm[mm.Cross = 0] = "Cross", mm[mm.Circle = 1] = "Circle", mm[mm.Square = 2] = "Square", mm[mm.Triangle = 3] = "Triangle", mm[mm.L1 = 4] = "L1", mm[mm.R1 = 5] = "R1", mm[mm.L2 = 6] = "L2", mm[mm.R2 = 7] = "R2", mm[mm.Share = 8] = "Share", mm[mm.Options = 9] = "Options", mm[m … [truncated]
+     }(rm || (rm = {})),
+     function(mm) {
+       mm[mm.Cross = 0] = "Cross", mm[mm.Circle = 1] = "Circle", mm[mm.Square = 2] = "Square", mm[mm.Triangle = 3] = "Triangle", mm[mm.L1 = 4] = "L1", mm[mm.R1 = 5] = "R1", mm[mm.L2 = 6] = "L2", mm[mm.R2 = 7] = "R2", mm[mm.Create = 8] = "Create", mm[mm.Options = 9] = "Options", mm … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7473-L7483` → after: `L29128-L29172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29128-L29172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29128-L29172) · [Before (L7473-L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7473-L7483)

```diff
-       },
-       GO = [];
- 
-     function yO(hh) {
-       try {
-         if ("composedPath" in hh) {
-           const bh = hh.composedPath();
-           if (bh.length) return bh[0]
-         } else if ("path" in hh && hh.path.length) return hh.path[0]
-       } catch {}
-       return hh && hh.target
+       }
+       static _CreatePointerEvent(mm, xm, Qm, am, Xm, Om, nm) {
+         const gm = this._CreateMouseEvent(mm, xm, Qm, am, Xm, Om);
+         mm === om.Mouse ? (gm.deviceType = om.Mouse, gm.pointerId = 1, gm.pointerType = "mouse") : (gm.deviceType = om.Touch, gm.pointerId = nm ?? xm, gm.pointerType = "touch");
+         let Ym = 0;
+         return Ym += Xm.pollInput(mm, xm, Sm.LeftClick), Ym += 2 * Xm.pollInput(mm, xm, Sm.RightClick), Ym += 4 * Xm.pollInput(mm, xm, Sm.MiddleClick), gm.buttons = Ym, Qm === Sm.Move ? gm.type = "pointermove" : Qm >= Sm.LeftClick && Qm <= Sm.RightClick && (gm.type = 1 === am ? " … [truncated]
+       }
+       static _CreateWheelEvent(mm, xm, Qm, am, Xm, Om) {
+         const nm = this._CreateMouseEvent(mm, xm, Qm, am, Xm, Om);
+         switch (nm.pointerId = 1, nm.type = "wheel", nm.deltaMode = hm.d.DOM_DELTA_PIXEL, nm.deltaX = 0, nm.deltaY = 0, nm.deltaZ = 0, Qm) {
+           case Sm.MouseWheelX:
+             nm.deltaX = am;
+             break;
+           case Sm.MouseWheelY:
+             nm.deltaY = am;
+             break;
+ ... (29 more added lines; see GitHub link above)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7485-L7497` → after: `L29174-L29196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29174-L29196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29174-L29196) · [Before (L7485-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7485-L7497)

```diff
- 
-     function PO(hh, bh) {
-       const Bh = new qO;
-       GO.push(Bh), Bh.init(hh);
-       const [xh, Vh] = Uk(), kh = new xh(eO(Bh.processMutations.bind(Bh)));
-       return kh.observe(bh, {
-         attributes: !0,
-         attributeOldValue: !0,
-         characterData: !0,
-         characterDataOldValue: !0,
-         childList: !0,
-         subtree: !0
-       }), [kh, Vh]
+     class Nm {
+       constructor(mm, xm, Qm) {
+         this._nativeInput = _native.DeviceInputSystem ? new _native.DeviceInputSystem(mm, xm, ((mm, xm, am, Xm) => {
+           const Om = Um.CreateDeviceEvent(mm, xm, am, Xm, this);
+           Qm(mm, xm, Om)
+         })) : this._createDummyNativeInput()
+       }
+       pollInput(mm, xm, Qm) {
+         return this._nativeInput.pollInput(mm, xm, Qm)
+       }
+       isDeviceAvailable(mm) {
+         return mm === om.Mouse || mm === om.Touch
+       }
+       dispose() {
+         this._nativeInput.dispose()
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7499-L7529` → after: `L29198-L29283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29198-L29283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29198-L29283) · [Before (L7499-L7529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7499-L7529)

```diff
- 
-     function rO(hh) {
-       let {
-         mouseInteractionCb: bh,
-         doc: Bh,
-         mirror: xh,
-         blockClass: Vh,
-         blockSelector: kh,
-         sampling: Oh
-       } = hh;
-       if (!1 === Oh.mouseInteraction) return () => {};
-       const vh = !0 === Oh.mouseInteraction || void 0 === Oh.mouseInteraction ? {} : Oh.mouseInteraction,
-         Zh = [];
-       let Rh = null;
-       return Object.keys(JO).filter((hh => Number.isNaN(Number(hh)) && !hh.endsWith("_Departed") && !1 !== vh[hh])).forEach((hh => {
-         let Oh = dh(hh);
- ... (15 more removed lines; see GitHub link above)
+     const wm = Object.keys(Sm).length / 2;
+     class Im {
+       constructor(mm, xm, Qm, Xm) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = am.f.IsSafari(), this._usingMacOs = (0, tm.l)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = mm => {}, this._keyboardUpEvent = mm => {}, this._k … [truncated]
+           this._enableEvents()
+         })
+       }
+       pollInput(mm, xm, Qm) {
+         const Xm = this._inputs[mm][xm];
+         if (!Xm) throw `Unable to find device ${om[mm]}`;
+         mm >= om.DualShock && mm <= om.DualSense && this._updateDevice(mm, xm, Qm);
+         const Om = Xm[Qm];
+         if (void 0 === Om) throw `Unable to find input ${Qm} for device ${om[mm]} in slot ${xm}`;
+         return Qm === Sm.Move && am.f.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Om
+       }
+       isDeviceAvailable(mm) {
+ ... (70 more added lines; see GitHub link above)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7531-L7547` → after: `L29285-L29383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29285-L29383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29285-L29383) · [Before (L7531-L7547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7531-L7547)

```diff
-             vh === SO.Touch ? JO[hh] === JO.MouseDown ? Zh = "TouchStart" : JO[hh] === JO.MouseUp && (Zh = "TouchEnd") : SO.Pen
-           } else WO(Bh) && (vh = SO.Touch);
-           null !== vh ? (Rh = vh, (Zh.startsWith("Touch") && vh === SO.Touch || Zh.startsWith("Mouse") && vh === SO.Mouse) && (vh = null)) : JO[hh] === JO.Click && (vh = Rh, Rh = null);
-           const nh = WO(Bh) ? Bh.changedTouches[0] : Bh;
-           if (!nh) return;
-           const oh = xh.getId(Oh),
-             {
-               clientX: Wh,
-               clientY: Th
-             } = nh;
-           eO(bh)({
-             type: JO[Zh],
-             id: oh,
-             x: Wh,
-             y: Th,
-             ...null !== vh && {
- ... (1 more removed lines; see GitHub link above)
+             this._onInputChanged(om.Keyboard, 0, Qm)
+           }
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const mm = this._inputs[om.Keyboard][0];
+             for (let xm = 0; xm < mm.length; xm++)
+               if (0 !== mm[xm]) {
+                 mm[xm] = 0;
+                 const Qm = Um.CreateDeviceEvent(om.Keyboard, 0, xm, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(om.Keyboard, 0, Qm)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
+           }
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, tm.l)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+ ... (83 more added lines; see GitHub link above)
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7549-L7558` → after: `L29385-L29445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29385-L29445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29385-L29445) · [Before (L7549-L7558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7549-L7558)

```diff
-           })
-         })(hh);
-         if (window.PointerEvent) switch (JO[hh]) {
-           case JO.MouseDown:
-           case JO.MouseUp:
-             Oh = Oh.replace("mouse", "pointer");
-             break;
-           case JO.TouchStart:
-           case JO.TouchEnd:
-             return
+           });
+           this._elementToAttachTo.addEventListener("test", xm, Qm), this._elementToAttachTo.removeEventListener("test", xm, Qm)
+         } catch (Qm) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(om.Mouse)) {
+             const mm = this._inputs[om.Mouse][0];
+             this._mouseId >= 0 && this._elementToAttachTo.hasPointerCapture?.(this._mouseId) && this._elementToAttachTo.releasePointerCapture(this._mouseId);
+             for (let xm = Sm.LeftClick; xm <= Sm.BrowserForward; xm++)
+               if (1 === mm[xm]) {
+                 mm[xm] = 0;
+                 const Qm = Um.CreateDeviceEvent(om.Mouse, 0, xm, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(om.Mouse, 0, Qm)
+               }
+           }
+           if (this.isDeviceAvailable(om.Touch)) {
+             const mm = this._inputs[om.Touch];
+ ... (45 more added lines; see GitHub link above)
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7560-L7563` → after: `L29447-L29454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29447-L29454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29447-L29454) · [Before (L7560-L7563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7560-L7563)

```diff
-         Zh.push(uk(Oh, vh, Bh))
-       })), eO((() => {
-         Zh.forEach((hh => hh()))
-       }))
+       }
+       _getGamepadDeviceType(mm) {
+         return -1 !== mm.indexOf("054c") ? -1 !== mm.indexOf("0ce6") ? om.DualSense : om.DualShock : -1 !== mm.indexOf("Xbox One") || -1 !== mm.search("Xbox 360") || -1 !== mm.search("xinput") || -1 !== mm.indexOf("045e") && -1 === mm.indexOf("Surface Dock") ? om.Xbox : -1 !== mm … [truncated]
+       }
+       _getPointerType(mm) {
+         let xm = om.Mouse;
+         return ("touch" === mm.pointerType || "pen" === mm.pointerType || mm.touches) && (xm = om.Touch), xm
+       }
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7565-L7592` → after: `L29456-L29501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29456-L29501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29456-L29501) · [Before (L7565-L7592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7565-L7592)

```diff
- 
-     function UO(hh) {
-       let {
-         scrollCb: bh,
-         doc: Bh,
-         mirror: xh,
-         blockClass: Vh,
-         blockSelector: kh,
-         sampling: Oh
-       } = hh;
-       const vh = eO(BO(eO((hh => {
-         const Oh = yO(hh);
-         if (!Oh || ZO(Oh, Vh, kh, !0)) return;
-         const vh = xh.getId(Oh);
-         if (Oh === Bh && Bh.defaultView) {
-           const hh = VO(Bh.defaultView);
- ... (12 more removed lines; see GitHub link above)
+     class Em {
+       constructor(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.deviceType = xm, this.deviceSlot = Qm, this.onInputChangedObservable = new nm.b, this._deviceInputSystem = mm
+       }
+       getInput(mm) {
+         return this._deviceInputSystem.pollInput(this.deviceType, this.deviceSlot, mm)
+       }
+     }
+     class Bm {
+       constructor(mm) {
+         this._registeredManagers = new Array, this._refCount = 0, this.registerManager = mm => {
+           for (let xm = 0; xm < this._devices.length; xm++) {
+             const Qm = this._devices[xm];
+             for (const am in Qm) {
+               const Qm = +am;
+ ... (30 more added lines; see GitHub link above)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7594-L7601` → after: `L29503-L29507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29503-L29507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29503-L29507) · [Before (L7594-L7601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7594-L7601)

```diff
-     const AO = ["INPUT", "TEXTAREA", "SELECT"],
-       MO = new WeakMap;
- 
-     function EO(hh) {
-       return function hh(bh, Bh) {
-         if (Bv("CSSGroupingRule") && bh.parentRule instanceof CSSGroupingRule || Bv("CSSMediaRule") && bh.parentRule instanceof CSSMediaRule || Bv("CSSSupportsRule") && bh.parentRule instanceof CSSSupportsRule || Bv("CSSConditionRule") && bh.parentRule instanceof CSSConditionRule … [truncated]
-           const xh = Array.from(bh.parentRule.cssRules).indexOf(bh);
-           return Bh.unshift(xh), hh(bh.parentRule, Bh)
+     class pm {
+       getDeviceSource(mm, xm) {
+         if (void 0 === xm) {
+           if (void 0 === this._firstDevice[mm]) return null;
+           xm = this._firstDevice[mm]
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7603-L7605` → after: `L29509-L29557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29509-L29557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29509-L29557) · [Before (L7603-L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7603-L7605)

```diff
-         if (bh.parentStyleSheet) {
-           const hh = Array.from(bh.parentStyleSheet.cssRules).indexOf(bh);
-           Bh.unshift(hh)
+         return this._devices[mm] && void 0 !== this._devices[mm][xm] ? this._devices[mm][xm] : null
+       }
+       getDeviceSources(mm) {
+         return this._devices[mm] ? this._devices[mm].filter((mm => !!mm)) : []
+       }
+       constructor(mm) {
+         const xm = Object.keys(om).length / 2;
+         this._devices = new Array(xm), this._firstDevice = new Array(xm), this._engine = mm, this._engine._deviceSourceManager || (this._engine._deviceSourceManager = new Bm(mm)), this._engine._deviceSourceManager._refCount++, this.onDeviceConnectedObservable = new nm.b((mm => {
+           for (const xm of this._devices)
+             if (xm)
+               for (const Qm of xm) Qm && this.onDeviceConnectedObservable.notifyObserver(mm, Qm)
+         })), this.onDeviceDisconnectedObservable = new nm.b, this._engine._deviceSourceManager.registerManager(this), this._onDisposeObserver = mm.Dxm.add((() => {
+           this.dispose()
+         }))
+       }
+       dispose() {
+ ... (33 more added lines; see GitHub link above)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7607-L7616` → after: `L29559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29559) · [Before (L7607-L7616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7607-L7616)

```diff
-         return Bh
-       }(hh, [])
-     }
- 
-     function uO(hh, bh, Bh) {
-       let xh, Vh;
-       return hh ? (hh.ownerNode ? xh = bh.getId(hh.ownerNode) : Vh = Bh.getId(hh), {
-         styleId: Vh,
-         id: xh
-       }) : {}
+       }
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7618-L7651` → after: `L29561-L29590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29561-L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29561-L29590) · [Before (L7618-L7651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7618-L7651)

```diff
- 
-     function hv(hh, bh) {
-       let {
-         mirror: Bh,
-         stylesheetManager: xh
-       } = hh;
-       var Vh, kh, Oh;
-       let vh = null;
-       vh = "#document" === bh.nodeName ? Bh.getId(bh) : Bh.getId(Ek.host(bh));
-       const Zh = "#document" === bh.nodeName ? null == (Vh = bh.defaultView) ? void 0 : Vh.Document : null == (Oh = null == (kh = bh.ownerDocument) ? void 0 : kh.defaultView) ? void 0 : Oh.ShadowRoot,
-         Rh = (null == Zh ? void 0 : Zh.prototype) ? Object.getOwnPropertyDescriptor(null == Zh ? void 0 : Zh.prototype, "adoptedStyleSheets") : void 0;
-       return null !== vh && -1 !== vh && Zh && Rh ? (Object.defineProperty(bh, "adoptedStyleSheets", {
-         configurable: Rh.configurable,
-         enumerable: Rh.enumerable,
-         get() {
-           var hh;
- ... (18 more removed lines; see GitHub link above)
+     class lm {}
+     lm._IsPickingAvailable = !1;
+     class Mm {
+       constructor() {
+         this._singleClick = !1, this._doubleClick = !1, this._hasSwiped = !1, this._ignore = !1
+       }
+       get singleClick() {
+         return this._singleClick
+       }
+       get TY() {
+         return this._doubleClick
+       }
+       get hasSwiped() {
+         return this._hasSwiped
+       }
+       get ignore() {
+ ... (14 more added lines; see GitHub link above)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7653-L7700` → after: `L29592-L29629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29592-L29629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29592-L29629) · [Before (L7653-L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7653-L7700)

```diff
- 
-     function bv(hh) {
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Bh = hh.doc.defaultView;
-       if (!Bh) return () => {};
-       let xh;
-       ! function(hh, bh) {
-         const {
-           mutationCb: Bh,
-           mousemoveCb: xh,
-           mouseInteractionCb: Vh,
-           scrollCb: kh,
-           viewportResizeCb: Oh,
-           inputCb: vh,
-           mediaInteractionCb: Zh,
-           styleSheetRuleCb: Rh,
- ... (32 more removed lines; see GitHub link above)
+     class im {
+       constructor(mm) {
+         this._alreadyAttached = !1, this._meshPickProceed = !1, this._currentPickResult = null, this._previousPickResult = null, this._activePointerIds = new Array, this._activePointerIdsCount = 0, this._doubleClickOccured = !1, this._isSwiping = !1, this._swipeButtonPressed = -1 … [truncated]
+       }
+       get meshUnderPointer() {
+         return this._movePointerInfo && (this._movePointerInfo._generatePickInfo(), this._movePointerInfo = null), this._pointerOverMesh
+       }
+       getMeshUnderPointerByPointerId(mm) {
+         return this._meshUnderPointerId[mm] || null
+       }
+       get unTranslatedPointer() {
+         return new Km.m(this._unTranslatedPointerX, this._unTranslatedPointerY)
+       }
+       get pointerX() {
+         return this._pointerX
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7702-L7811` → after: `L29631-L29678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29631-L29678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29631-L29678) · [Before (L7702-L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7702-L7811)

```diff
-       }(hh, bh);
-       let Vh = () => {};
-       hh.recordDOM && ([xh, Vh] = PO(hh, hh.doc));
-       const kh = function(hh) {
-           let {
-             mousemoveCb: bh,
-             sampling: Bh,
-             doc: xh,
-             mirror: Vh
-           } = hh;
-           if (!1 === Bh.mousemove) return () => {};
-           const kh = "number" === typeof Bh.mousemove ? Bh.mousemove : 50,
-             Oh = "number" === typeof Bh.mousemoveCallback ? Bh.mousemoveCallback : 500;
-           let vh, Zh = [];
-           const Rh = BO(eO((hh => {
-               const Bh = Date.now() - vh;
- ... (94 more removed lines; see GitHub link above)
+         const Om = xm.inputIndex >= Sm.MouseWheelX && xm.inputIndex <= Sm.MouseWheelZ ? Zm.b.POINTERWHEEL : Zm.b.POINTERMOVE;
+         let nm;
+         Qm.onPointerMove && (mm = mm || this._pickMove(xm), Qm.onPointerMove(xm, mm, Om)), mm ? (nm = new Zm.f(Om, xm, mm), this._setRayOnPointerInfo(mm, xm)) : (nm = new Zm.f(Om, xm, null, this), this._movePointerInfo = nm), Qm.onPointerObservable.hasObservers() && Qm.onPointerO … [truncated]
+       }
+       _setRayOnPointerInfo(mm, xm) {
+         const Qm = this._scene;
+         mm && lm._IsPickingAvailable && (mm.ray || (mm.ray = Qm.createPickingRay(xm.offsetX, xm.offsetY, Km.b.Identity(), Qm.activeCamera)))
+       }
+       _addCameraPointerObserver(mm, xm) {
+         return this._cameraObserverCount++, this._scene.onPointerObservable.add(mm, xm)
+       }
+       _removeCameraPointerObserver(mm) {
+         return this._cameraObserverCount--, this._scene.onPointerObservable.remove(mm)
+       }
+       _checkForPicking() {
+         return !!(this._scene.onPointerObservable.observers.length > this._cameraObserverCount || this._scene.onPointerPick)
+ ... (32 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7813-L7822` → after: `L29680-L29704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29680-L29704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29680-L29704) · [Before (L7813-L7822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7813-L7822)

```diff
- 
-           function Th(hh, Bh) {
-             const Vh = MO.get(hh);
-             if (!Vh || Vh.text !== Bh.text || Vh.isChecked !== Bh.isChecked) {
-               MO.set(hh, Bh);
-               const Vh = xh.getId(hh);
-               eO(bh)({
-                 ...Bh,
-                 id: Vh
-               })
+         } else this.setPointerOverMesh(null, xm.pointerId, mm, xm)
+       }
+       simulatePointerMove(mm, xm) {
+         const Qm = new PointerEvent("pointermove", xm);
+         Qm.inputIndex = Sm.Move, this._checkPrePointerObservable(mm, Qm, Zm.b.POINTERMOVE) || this._processPointerMove(mm, Qm)
+       }
+       simulatePointerDown(mm, xm) {
+         const Qm = new PointerEvent("pointerdown", xm);
+         Qm.inputIndex = Qm.button + 2, this._checkPrePointerObservable(mm, Qm, Zm.b.POINTERDOWN) || this._processPointerDown(mm, Qm)
+       }
+       _processPointerDown(mm, xm) {
+         const Qm = this._scene;
+         if (mm?.pickedMesh) {
+           this._pickedDownMesh = mm.pickedMesh;
+           const am = mm.pickedMesh._getActionManagerForTrigger();
+           if (am) {
+ ... (9 more added lines; see GitHub link above)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7825-L8086` → after: `L29711-L29732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29711-L29732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29711-L29732) · [Before (L7825-L8086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L7825-L8086)

```diff
-           const Hh = ("last" === nh.input ? ["change"] : ["input", "change"]).map((hh => uk(hh, eO(Wh), Bh))),
-             th = Bh.defaultView;
-           if (!th) return () => {
-             Hh.forEach((hh => hh()))
-           };
-           const fh = th.Object.getOwnPropertyDescriptor(th.HTMLInputElement.prototype, "value"),
-             Xh = [
-               [th.HTMLInputElement.prototype, "value"],
-               [th.HTMLInputElement.prototype, "checked"],
-               [th.HTMLSelectElement.prototype, "value"],
-               [th.HTMLTextAreaElement.prototype, "value"],
-               [th.HTMLSelectElement.prototype, "selectedIndex"],
-               [th.HTMLOptionElement.prototype, "selected"]
-             ];
-           return fh && fh.set && Hh.push(...Xh.map((hh => xO(hh[0], hh[1], {
-             set() {
- ... (246 more removed lines; see GitHub link above)
+         } else
+           for (const Om of Qm._pointerDownStage) mm = Om.action(this._unTranslatedPointerX, this._unTranslatedPointerY, mm, xm, !1);
+         let am;
+         const Xm = Zm.b.POINTERDOWN;
+         mm ? (Qm.onPointerDown && Qm.onPointerDown(xm, mm, Xm), am = new Zm.f(Xm, xm, mm), this._setRayOnPointerInfo(mm, xm)) : am = new Zm.f(Xm, xm, null, this), Qm.onPointerObservable.hasObservers() && Qm.onPointerObservable.notifyObservers(am, Xm)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(mm, xm, Qm) {
+         const am = new PointerEvent("pointerup", xm);
+         am.inputIndex = Sm.Move;
+         const Xm = new Mm;
+         Qm ? Xm.TY = !0 : Xm.singleClick = !0, this._checkPrePointerObservable(mm, am, Zm.b.POINTERUP) || this._processPointerUp(mm, am, Xm)
+       }
+       _processPointerUp(mm, xm, Qm) {
+ ... (6 more added lines; see GitHub link above)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8088-L8123` → after: `L29734-L29752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29734-L29752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29734-L29752) · [Before (L8088-L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8088-L8123)

```diff
-         }));
-         return Vh.push((() => {
-           xh.FontFace = Oh
-         })), Vh.push(vh), eO((() => {
-           Vh.forEach((hh => hh()))
-         }))
-       }(hh)));
-       const th = function(hh) {
-           const {
-             doc: bh,
-             mirror: Bh,
-             blockClass: xh,
-             blockSelector: Vh,
-             selectionCb: kh
-           } = hh;
-           let Oh = !0;
- ... (20 more removed lines; see GitHub link above)
+           const Xm = mm.pickedMesh._getActionManagerForTrigger();
+           if (Xm && !Qm.ignore) {
+             Xm.processTrigger(7, bm.CreateNew(mm.pickedMesh, xm, mm)), !Qm.hasSwiped && Qm.singleClick && Xm.processTrigger(1, bm.CreateNew(mm.pickedMesh, xm, mm));
+             const am = mm.pickedMesh._getActionManagerForTrigger(6);
+             Qm.TY && am && am.processTrigger(6, bm.CreateNew(mm.pickedMesh, xm, mm))
+           }
+         } else if (!Qm.ignore)
+           for (const Xm of am._pointerUpStage) mm = Xm.action(this._unTranslatedPointerX, this._unTranslatedPointerY, mm, xm, Qm.TY);
+         if (this._pickedDownMesh && this._pickedDownMesh !== this._pickedUpMesh) {
+           const mm = this._pickedDownMesh._getActionManagerForTrigger(16);
+           mm && mm.processTrigger(16, bm.CreateNew(this._pickedDownMesh, xm))
+         }
+         if (!Qm.ignore) {
+           const Xm = new Zm.f(Zm.b.POINTERUP, xm, mm);
+           if (this._setRayOnPointerInfo(mm, xm), am.onPointerObservable.notifyObservers(Xm, Zm.b.POINTERUP), am.onPointerUp && am.onPointerUp(xm, mm, Zm.b.POINTERUP), !Qm.hasSwiped && !this._skipPointerTap && !this._isMultiTouchGesture) {
+             let Xm = 0;
+ ... (3 more added lines; see GitHub link above)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8125-L8146` → after: `L29754-L29799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29754-L29799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29754-L29799) · [Before (L8125-L8146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8125-L8146)

```diff
-             kh({
-               eW: vh
-             })
-           }));
-           return vh(), uk("selectionchange", vh)
-         }(hh),
-         fh = function(hh) {
-           let {
-             doc: bh,
-             customElementCb: Bh
-           } = hh;
-           const xh = bh.defaultView;
-           return xh && xh.customElements ? Mk(xh.customElements, "define", (function(hh) {
-             return function(bh, xh, Vh) {
-               try {
-                 Bh({
- ... (6 more removed lines; see GitHub link above)
+           }
+         }
+       }
+       isPointerCaptured() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[mm]
+       }
+       attachControl() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Xm = this._scene,
+           Om = Xm.mD();
+         am || (am = Om.getInputElement()), this._alreadyAttached && this.detachControl(), am && (this._alreadyAttachedTo = am), this._deviceSourceManager = new pm(Om), this._initActionManager = mm => {
+           if (!this._meshPickProceed) {
+ ... (30 more added lines; see GitHub link above)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8148` → after: `L29801-L29802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29801-L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29801-L29802) · [Before (L8148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8148)

```diff
-               return hh.apply(this, [bh, xh, Vh])
+               let cm = mm.hasSpecificMask(Zm.b.POINTERDOUBLETAP) || xm.hasSpecificMask(Zm.b.POINTERDOUBLETAP);
+               !cm && km.HasSpecificTrigger(6) && (Om = this._initActionManager(Om, Xm), Om && (cm = Om.hasSpecificTrigger(6))), cm && (nm === this._previousButtonPressed && Date.now() - this._previousStartingPointerTime < im.DoubleClickDelay && !this._doubleClickOccured ? (Xm.has … [truncated]
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8150-L8156` → after: `L29804-L29902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29804-L29902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29804-L29902) · [Before (L8150-L8156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8150-L8156)

```diff
-           })) : () => {}
-         }(hh),
-         Xh = [];
-       for (const Kh of hh.plugins) Xh.push(Kh.observer(Kh.callback, Bh, Kh.options));
-       return eO((() => {
-         GO.forEach((hh => hh.reset())), null == xh || xh.disconnect(), Vh(), kh(), Oh(), vh(), Zh(), Rh(), nh(), oh(), Wh(), Th(), Hh(), th(), fh(), Xh.forEach((hh => hh()))
-       }))
+           }
+           gm || am(Xm, this._currentPickResult)
+         }, this._onPointerMove = mm => {
+           if (this._updatePointerPosition(mm), this._latestPointerMoveEvents.set(mm.pointerId, {
+               event: mm,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > im.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > im.DragMovementThreshold), Om.isPointerLo … [truncated]
+           if (!Xm.cameraToUseForPointers && !Xm.activeCamera) return;
+           if (Xm.skipPointerMovePicking) return void this._processPointerMove(new Fm.d, mm);
+           this._ensurePointerMovePredicate();
+           const xm = Xm._registeredActions > 0 || Xm.constantlyUpdateMeshUnderPointer ? this._pickMove(mm) : null;
+           this._processPointerMove(xm, mm)
+         }, this._onPointerDown = mm => {
+ ... (83 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8158-L8160` → after: `L29904-L29912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29904-L29912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29904-L29912) · [Before (L8158-L8160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8158-L8160)

```diff
- 
-     function Bv(hh) {
-       return "undefined" !== typeof window[hh]
+     im.DragMovementThreshold = 10, im.LongPressDelay = 500, im.DoubleClickDelay = 300, im.ExclusiveDoubleClickMode = !1;
+     var Wm = Qm(43855),
+       jm = Qm(43950),
+       qm = Qm(44087);
+     class zm {
+       static get UniqueId() {
+         const mm = this._UniqueIdCounter;
+         return this._UniqueIdCounter++, mm
+       }
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8162-L8164` → after: `L29914-L29921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29914-L29921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29914-L29921) · [Before (L8162-L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8162-L8164)

```diff
- 
-     function xv(hh) {
-       return Boolean("undefined" !== typeof window[hh] && window[hh].prototype && "insertRule" in window[hh].prototype && "deleteRule" in window[hh].prototype)
+     zm._UniqueIdCounter = 1;
+     var Lm = Qm(43958),
+       Cm = Qm(44101),
+       Rm = Qm(43888);
+     class Hm {
+       constructor() {
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
+       }
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8167-L8168` → after: `L29932-L30167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR29932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L29932-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L29932-L30167) · [Before (L8167-L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8167-L8168)

```diff
-       constructor(hh) {
-         kh(this, "iframeIdToRemoteIdMap", new WeakMap), kh(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = hh
+       static DefaultMaterialFactory(mm) {
+         throw (0, Am.j)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, Am.j)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+         return this._clearColor
+       }
+       set clearColor(mm) {
+         mm !== this._clearColor && (this._clearColor = mm, this.onClearColorChangedObservable.notifyObservers(this._clearColor))
+       }
+       get imageProcessingConfiguration() {
+         return this._imageProcessingConfiguration
+       }
+       get performancePriority() {
+ ... (220 more added lines; see GitHub link above)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8170-L8174` → after: `L30169-L30170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30169-L30170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30169-L30170) · [Before (L8170-L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8170-L8174)

```diff
-       getId(hh, bh, Bh, xh) {
-         const Vh = Bh || this.getIdToRemoteIdMap(hh),
-           kh = xh || this.getRemoteIdToIdMap(hh);
-         let Oh = Vh.get(bh);
-         return Oh || (Oh = this.generateIdFn(), Vh.set(bh, Oh), kh.set(Oh, bh)), Oh
+       set activeCamera(mm) {
+         mm !== this._activeCamera && (this._activeCamera = mm, this.onActiveCameraChanged.notifyObservers(this))
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8176-L8179` → after: `L30172-L30173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30172-L30173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30172-L30173) · [Before (L8176-L8179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8176-L8179)

```diff
-       getIds(hh, bh) {
-         const Bh = this.getIdToRemoteIdMap(hh),
-           xh = this.getRemoteIdToIdMap(hh);
-         return bh.map((bh => this.getId(hh, bh, Bh, xh)))
+       get _hasDefaultMaterial() {
+         return nQ.DefaultMaterialFactory !== nQ._OriginalDefaultMaterialFactory
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8181-L8185` → after: `L30175-L30176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30175-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30175-L30176) · [Before (L8181-L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8181-L8185)

```diff
-       getRemoteId(hh, bh, Bh) {
-         const xh = Bh || this.getRemoteIdToIdMap(hh);
-         if ("number" !== typeof bh) return bh;
-         const Vh = xh.get(bh);
-         return Vh || -1
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = nQ.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8187-L8189` → after: `L30178-L30179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30178-L30179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30178-L30179) · [Before (L8187-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8187-L8189)

```diff
-       getRemoteIds(hh, bh) {
-         const Bh = this.getRemoteIdToIdMap(hh);
-         return bh.map((bh => this.getRemoteId(hh, bh, Bh)))
+       set defaultMaterial(mm) {
+         this._defaultMaterial = mm
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8191-L8193` → after: `L30181-L30182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30181-L30182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30181-L30182) · [Before (L8191-L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8191-L8193)

```diff
-       reset(hh) {
-         if (!hh) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(hh), this.iframeRemoteIdToIdMap.delete(hh)
+       set texturesEnabled(mm) {
+         this._texturesEnabled !== mm && (this._texturesEnabled = mm, this.markAllMaterialsAsDirty(1))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8195-L8197` → after: `L30184-L30185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30184-L30185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30184-L30185) · [Before (L8195-L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(hh) {
-         let bh = this.iframeIdToRemoteIdMap.get(hh);
-         return bh || (bh = new Map, this.iframeIdToRemoteIdMap.set(hh, bh)), bh
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8199-L8201` → after: `L30187-L30188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30187-L30188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30187-L30188) · [Before (L8199-L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(hh) {
-         let bh = this.iframeRemoteIdToIdMap.get(hh);
-         return bh || (bh = new Map, this.iframeRemoteIdToIdMap.set(hh, bh)), bh
+       get frameGraph() {
+         return this._frameGraph
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8203-L8206` → after: `L30190-L30192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30190-L30192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30190-L30192) · [Before (L8203-L8206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8203-L8206)

```diff
-     }
-     class kv {
-       constructor(hh) {
-         kh(this, "iframes", new WeakMap), kh(this, "crossOriginIframeMap", new WeakMap), kh(this, "crossOriginIframeMirror", new Vv(yh)), kh(this, "crossOriginIframeStyleMirror"), kh(this, "crossOriginIframeRootIdMap", new WeakMap), kh(this, "mirror"), kh(this, "mutationCb"), kh( … [truncated]
+       set frameGraph(mm) {
+         if (this._frameGraph) return this._frameGraph = mm, void(mm || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = mm, mm && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8208-L8209` → after: `L30194-L30195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30194-L30195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30194-L30195) · [Before (L8208-L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8208-L8209)

```diff
-       addIframe(hh) {
-         this.iframes.set(hh, !0), hh.contentWindow && this.crossOriginIframeMap.set(hh.contentWindow, hh)
+       set skeletonsEnabled(mm) {
+         this._skeletonsEnabled !== mm && (this._skeletonsEnabled = mm, this.markAllMaterialsAsDirty(8))
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8211-L8212` → after: `L30197-L30198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30197-L30198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30197-L30198) · [Before (L8211-L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8211-L8212)

```diff
-       addLoadListener(hh) {
-         this.loadListener = hh
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8214-L8235` → after: `L30200-L30201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30200-L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30200-L30201) · [Before (L8214-L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8214-L8235)

```diff
-       attachIframe(hh, bh) {
-         var Bh, xh;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(hh),
-             nextId: null,
-             node: bh
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (Bh = hh.contentWindow) || Bh.addEventListener("message", this.handleMessage.bind(this))), null == (xh = this.loadListener) || xh.call(this, hh), hh.contentDocument && hh.contentDocument.adoptedStyleSheets && hh.contentDocumen … [truncated]
-       }
-       handleMessage(hh) {
-         const bh = hh;
- ... (6 more removed lines; see GitHub link above)
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = nQ.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8237-L8311` → after: `L30203-L30204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30203-L30204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30203-L30204) · [Before (L8237-L8311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(hh, bh) {
-         var Bh;
-         switch (bh.type) {
-           case dO.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(hh), this.crossOriginIframeStyleMirror.reset(hh), this.replaceIdOnNode(bh.data.node, hh);
-             const Bh = bh.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(hh, Bh), this.patchRootIdOnNode(bh.data.node, Bh), {
-               timestamp: bh.timestamp,
-               type: dO.IncrementalSnapshot,
-               data: {
-                 source: IO.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(hh),
-                   nextId: null,
-                   node: bh.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8313-L8315` → after: `L30206-L30207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30206-L30207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30206-L30207) · [Before (L8313-L8315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8313-L8315)

```diff
-       replace(hh, bh, Bh, xh) {
-         for (const Vh of xh)(Array.isArray(bh[Vh]) || "number" === typeof bh[Vh]) && (Array.isArray(bh[Vh]) ? bh[Vh] = hh.getIds(Bh, bh[Vh]) : bh[Vh] = hh.getId(Bh, bh[Vh]));
-         return bh
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8317-L8318` → after: `L30209-L30213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30209-L30213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30209-L30213) · [Before (L8317-L8318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8317-L8318)

```diff
-       replaceIds(hh, bh, Bh) {
-         return this.replace(this.crossOriginIframeMirror, hh, bh, Bh)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const mm of this._transientComponents) mm.register();
+           this._transientComponents.length = 0
+         }
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8320-L8321` → after: `L30215-L30218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30215-L30218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30215-L30218) · [Before (L8320-L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8320-L8321)

```diff
-       replaceStyleIds(hh, bh, Bh) {
-         return this.replace(this.crossOriginIframeStyleMirror, hh, bh, Bh)
+       _addComponent(mm) {
+         this._components.push(mm), this._transientComponents.push(mm);
+         const xm = mm;
+         xm.addFromContainer && xm.serialize && this._serializableComponents.push(xm)
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8323-L8326` → after: `L30220-L30223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30220-L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30220-L30223) · [Before (L8323-L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8323-L8326)

```diff
-       replaceIdOnNode(hh, bh) {
-         this.replaceIds(hh, bh, ["id", "rootId"]), "childNodes" in hh && hh.childNodes.forEach((hh => {
-           this.replaceIdOnNode(hh, bh)
-         }))
+       _getComponent(mm) {
+         for (const xm of this._components)
+           if (xm.name === mm) return xm;
+         return null
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8328-L8331` → after: `L30225-L30226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30225-L30226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30225-L30226) · [Before (L8328-L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8328-L8331)

```diff
-       patchRootIdOnNode(hh, bh) {
-         hh.type === FO.Document || hh.rootId || (hh.rootId = bh), "childNodes" in hh && hh.childNodes.forEach((hh => {
-           this.patchRootIdOnNode(hh, bh)
-         }))
+       get uniqueId() {
+         return this._uniqueId
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8333-L8362` → after: `L30228-L30245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30228-L30245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30228-L30245) · [Before (L8333-L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8333-L8362)

```diff
-     }
-     class Ov {
-       constructor(hh) {
-         kh(this, "shadowDoms", new WeakSet), kh(this, "mutationCb"), kh(this, "scrollCb"), kh(this, "bypassOptions"), kh(this, "mirror"), kh(this, "restoreHandlers", []), this.mutationCb = hh.mutationCb, this.scrollCb = hh.scrollCb, this.bypassOptions = hh.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(hh, bh) {
-         if (!Ch(hh)) return;
-         if (this.shadowDoms.has(hh)) return;
-         this.shadowDoms.add(hh);
-         const [Bh] = PO({
-           ...this.bypassOptions,
-           doc: bh,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       constructor(mm, xm) {
+         this._inputManager = new im(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new jm.i(.2, .2, .3, 1), this.onClearColorChangedObservable = new nm.b, … [truncated]
+           data: [],
+           length: 0
+         }, this._defaultSubMeshCandidates = {
+           data: [],
+           length: 0
+         }, this.onReadyTimeoutObservable = new nm.b, this.onReadyTimeoutDuration = 12e4, this._timeoutChecksStartTime = 0, this._floatingOriginScene = void 0, this._preventFreeActiveMeshesAndRenderingGroups = !1, this._activeMeshesFrozen = !1, this._activeMeshesFrozenButKeepClipp … [truncated]
+         const Qm = {
+           useGeometryUniqueIdsMap: !0,
+           useMaterialMeshMap: !0,
+           useClonedMeshMap: !0,
+           virtual: !1,
+           defaultCameraLayerMask: 268435455,
+           defaultRenderableLayerMask: 268435455,
+           ...xm
+ ... (2 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8364-L8365` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30247-L30248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30247-L30248) · [Before (L8364-L8365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8364-L8365)

```diff
-       observeAttachShadow(hh) {
-         hh.contentWindow && hh.contentDocument && this.patchAttachShadow(hh.contentWindow.Element, hh.contentDocument)
+       getClassName() {
+         return "Scene"
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8367-L8375` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30250-L30251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30250-L30251) · [Before (L8367-L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8367-L8375)

```diff
-       patchAttachShadow(hh, bh) {
-         const Bh = this;
-         this.restoreHandlers.push(Mk(hh.prototype, "attachShadow", (function(hh) {
-           return function(xh) {
-             const Vh = hh.call(this, xh),
-               kh = Ek.shadowRoot(this);
-             return kh && pO(this) && Bh.addShadowRoot(kh, bh), Vh
-           }
-         })))
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8377-L8382` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30253-L30254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30253-L30254) · [Before (L8377-L8382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((hh => {
-           try {
-             hh()
-           } catch (bh) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       _getDefaultSubMeshCandidates(mm) {
+         return this._defaultSubMeshCandidates.data = mm.uxm, this._defaultSubMeshCandidates.length = mm.uxm.length, this._defaultSubMeshCandidates
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8384-L8404` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30256-L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30256-L30257) · [Before (L8384-L8404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8384-L8404)

```diff
-     }
-     for (var vv = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Zv = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Rv = 0; Rv < 64; Rv++) Zv[vv.charCodeAt(Rv)] = Rv;
-     const nv = new Map;
-     const ov = (hh, bh, Bh) => {
-       if (!hh || !Hv(hh, bh) && "object" !== typeof hh) return;
-       const xh = function(hh, bh) {
-         let Bh = nv.get(hh);
-         return Bh || (Bh = new Map, nv.set(hh, Bh)), Bh.has(bh) || Bh.set(bh, []), Bh.get(bh)
-       }(Bh, hh.constructor.name);
-       let Vh = xh.indexOf(hh);
-       return -1 === Vh && (Vh = xh.length, xh.push(hh)), Vh
-     };
- 
-     function Wv(hh, bh, Bh) {
-       if (hh instanceof Array) return hh.map((hh => Wv(hh, bh, Bh)));
-       if (null === hh) return hh;
- ... (5 more removed lines; see GitHub link above)
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = mm => this._getDefaultSubMeshCandidates(mm), this.getIntersectingSubMeshCandidates = (mm, xm) => this._getDefaultSubMeshCandidates(mm), this.getCollidingSubMeshCandida … [truncated]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8406-L8416` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30259-L30260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30259-L30260) · [Before (L8406-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8406-L8416)

```diff
-       if (hh instanceof ArrayBuffer) {
-         return {
-           rr_type: hh.constructor.name,
-           base64: function(hh) {
-             var bh, Bh = new Uint8Array(hh),
-               xh = Bh.length,
-               Vh = "";
-             for (bh = 0; bh < xh; bh += 3) Vh += vv[Bh[bh] >> 2], Vh += vv[(3 & Bh[bh]) << 4 | Bh[bh + 1] >> 4], Vh += vv[(15 & Bh[bh + 1]) << 2 | Bh[bh + 2] >> 6], Vh += vv[63 & Bh[bh + 2]];
-             return xh % 3 === 2 ? Vh = Vh.substring(0, Vh.length - 1) + "=" : xh % 3 === 1 && (Vh = Vh.substring(0, Vh.length - 2) + "=="), Vh
-           }(hh)
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8418-L8422` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30262-L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30262-L30263) · [Before (L8418-L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8418-L8422)

```diff
-       if (hh instanceof DataView) {
-         return {
-           rr_type: hh.constructor.name,
-           args: [Wv(hh.buffer, bh, Bh), hh.byteOffset, hh.byteLength]
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8424-L8432` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30265-L30266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30265-L30266) · [Before (L8424-L8432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8424-L8432)

```diff
-       if (hh instanceof HTMLImageElement) {
-         const bh = hh.constructor.name,
-           {
-             src: Bh
-           } = hh;
-         return {
-           rr_type: bh,
-           src: Bh
-         }
+       set pointerX(mm) {
+         this._inputManager.pointerX = mm
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8434-L8438` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30268-L30269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30268-L30269) · [Before (L8434-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8434-L8438)

```diff
-       if (hh instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: hh.toDataURL()
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8440-L8444` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30271-L30272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30271-L30272) · [Before (L8440-L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8440-L8444)

```diff
-       if (hh instanceof ImageData) {
-         return {
-           rr_type: hh.constructor.name,
-           args: [Wv(hh.data, bh, Bh), hh.width, hh.height]
-         }
+       set pointerY(mm) {
+         this._inputManager.pointerY = mm
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8446-L8450` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30274-L30275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30274-L30275) · [Before (L8446-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8446-L8450)

```diff
-       if (Hv(hh, bh) || "object" === typeof hh) {
-         return {
-           rr_type: hh.constructor.name,
-           index: ov(hh, bh, Bh)
-         }
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8452-L8483` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30277-L30278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30277-L30278) · [Before (L8452-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8452-L8483)

```diff
-       return hh
-     }
-     const Tv = (hh, bh, Bh) => hh.map((hh => Wv(hh, bh, Bh))),
-       Hv = (hh, bh) => {
-         const Bh = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((hh => "function" ===  … [truncated]
-         return Boolean(Bh.find((Bh => hh instanceof bh[Bh])))
-       };
- 
-     function tv(hh, bh, Bh, xh) {
-       const Vh = [];
-       try {
-         const kh = Mk(hh.HTMLCanvasElement.prototype, "getContext", (function(hh) {
-           return function(Vh) {
-             for (var kh = arguments.length, Oh = new Array(kh > 1 ? kh - 1 : 0), vh = 1; vh < kh; vh++) Oh[vh - 1] = arguments[vh];
-             if (!ZO(this, bh, Bh, !0)) {
-               const hh = function(hh) {
- ... (16 more removed lines; see GitHub link above)
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8485-L8486` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30280-L30281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30280-L30281) · [Before (L8485-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8485-L8486)

```diff
-       return () => {
-         Vh.forEach((hh => hh()))
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8488-L8548` → after: `L30283-L30285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30283-L30285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30283-L30285) · [Before (L8488-L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8488-L8548)

```diff
-     }
- 
-     function fv(hh, bh, Bh, xh, Vh, kh) {
-       const Oh = [],
-         vh = Object.getOwnPropertyNames(hh);
-       for (const Zh of vh)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Zh)) try {
-           if ("function" !== typeof hh[Zh]) continue;
-           const vh = Mk(hh, Zh, (function(hh) {
-             return function() {
-               for (var Oh = arguments.length, vh = new Array(Oh), Rh = 0; Rh < Oh; Rh++) vh[Rh] = arguments[Rh];
-               const nh = hh.apply(this, vh);
-               if (ov(nh, kh, this), "tagName" in this.canvas && !ZO(this.canvas, xh, Vh, !0)) {
-                 const hh = Tv(vh, kh, this),
-                   xh = {
-                     type: bh,
- ... (45 more removed lines; see GitHub link above)
+       isCachedMaterialInvalid(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== xm || this._cachedMaterial !== mm || this._cachedVisibility !== Qm
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8550-L8569` → after: `L30287-L30288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30287-L30288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30287-L30288) · [Before (L8550-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8550-L8569)

```diff
-     }
-     class wv {
-       constructor(hh) {
-         kh(this, "pendingCanvasMutations", new Map), kh(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), kh(this, "mirror"), kh(this, "mutationCb"), kh(this, "resetObservers"), kh(this, "frozen", !1), kh(this, "locked", !1), kh(this, "processMutation", ((hh, bh) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(hh) || this.pendingCanvasMutations.set(hh, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: bh = "all",
-           win: Bh,
-           blockClass: xh,
-           blockSelector: Vh,
-           recordCanvas: Oh,
-           dataURLOptions: vh
- ... (4 more removed lines; see GitHub link above)
+       mD() {
+         return this._engine
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8571-L8572` → after: `L30290-L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30290-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30290-L30291) · [Before (L8571-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8574-L8575` → after: `L30293-L30294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30293-L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30293-L30294) · [Before (L8574-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8577-L8578` → after: `L30296-L30297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30296-L30297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30296-L30297) · [Before (L8577-L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8580-L8581` → after: `L30299-L30300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30299-L30300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30299-L30300) · [Before (L8580-L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8583-L8584` → after: `L30302-L30303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30302-L30303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30302-L30303) · [Before (L8583-L8584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8586-L8652` → after: `L30305-L30306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30305-L30306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30305-L30306) · [Before (L8586-L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(hh, bh, Bh, xh, Vh) {
-         const kh = tv(bh, Bh, xh, !0),
-           Oh = new Map,
-           vh = new mv;
-         vh.onmessage = hh => {
-           const {
-             id: bh
-           } = hh.data;
-           if (Oh.set(bh, !1), !("base64" in hh.data)) return;
-           const {
-             base64: Bh,
-             type: xh,
-             width: Vh,
-             height: kh
-           } = hh.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8654-L8701` → after: `L30308-L30309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30308-L30309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30308-L30309) · [Before (L8654-L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(hh, bh, Bh) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const xh = tv(hh, bh, Bh, !1),
-           Vh = function(hh, bh, Bh, xh) {
-             const Vh = [],
-               kh = Object.getOwnPropertyNames(bh.CanvasRenderingContext2D.prototype);
-             for (const Oh of kh) try {
-               if ("function" !== typeof bh.CanvasRenderingContext2D.prototype[Oh]) continue;
-               const kh = Mk(bh.CanvasRenderingContext2D.prototype, Oh, (function(Vh) {
-                 return function() {
-                   for (var kh = arguments.length, vh = new Array(kh), Zh = 0; Zh < kh; Zh++) vh[Zh] = arguments[Zh];
-                   return ZO(this.canvas, Bh, xh, !0) || setTimeout((() => {
-                     const Bh = Tv(vh, bh, this);
-                     hh(this.canvas, {
-                       type: aO["2D"],
-                       property: Oh,
- ... (32 more removed lines; see GitHub link above)
+       getActiveBones() {
+         return this._activeBones.current
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8703-L8704` → after: `L30311-L30312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30311-L30312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30311-L30312) · [Before (L8703-L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8706-L8736` → after: `L30314-L30315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30314-L30315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30314-L30315) · [Before (L8706-L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const hh = bh => {
-           this.rafStamps.latestId = bh, requestAnimationFrame(hh)
-         };
-         requestAnimationFrame(hh)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((hh, bh) => {
-           const Bh = this.mirror.getId(bh);
-           this.flushPendingCanvasMutationFor(bh, Bh)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(hh, bh) {
-         if (this.frozen || this.locked) return;
-         const Bh = this.pendingCanvasMutations.get(hh);
-         if (!Bh || -1 === bh) return;
- ... (15 more removed lines; see GitHub link above)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8738-L8752` → after: `L30317-L30318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30317-L30318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30317-L30318) · [Before (L8738-L8752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8738-L8752)

```diff
-     }
-     class lv {
-       constructor(hh) {
-         kh(this, "trackedLinkElements", new WeakSet), kh(this, "mutationCb"), kh(this, "adoptedStyleSheetCb"), kh(this, "styleMirror", new iO), this.mutationCb = hh.mutationCb, this.adoptedStyleSheetCb = hh.adoptedStyleSheetCb
-       }
-       attachLinkElement(hh, bh) {
-         "_cssText" in bh.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: bh.id,
-             attributes: bh.attributes
-           }]
-         }), this.trackLinkElement(hh)
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8754-L8755` → after: `L30320-L30321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30320-L30321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30320-L30321) · [Before (L8754-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8754-L8755)

```diff
-       trackLinkElement(hh) {
-         this.trackedLinkElements.has(hh) || (this.trackedLinkElements.add(hh), this.trackStylesheetInLinkElement(hh))
+       getRenderId() {
+         return this._renderId
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8757-L8774` → after: `L30323-L30324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30323-L30324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30323-L30324) · [Before (L8757-L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8757-L8774)

```diff
-       adoptStyleSheets(hh, bh) {
-         if (0 === hh.length) return;
-         const Bh = {
-             id: bh,
-             styleIds: []
-           },
-           xh = [];
-         for (const Vh of hh) {
-           let hh;
-           this.styleMirror.has(Vh) ? hh = this.styleMirror.getId(Vh) : (hh = this.styleMirror.add(Vh), xh.push({
-             styleId: hh,
-             rules: Array.from(Vh.rules || CSSRule, ((hh, bh) => ({
-               rule: Yh(hh, Vh.href),
-               index: bh
-             })))
-           })), Bh.styleIds.push(hh)
- ... (2 more removed lines; see GitHub link above)
+       getFrameId() {
+         return this._frameId
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8776-L8777` → after: `L30326-L30327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30326-L30327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30326-L30327) · [Before (L8776-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       incrementRenderId() {
+         this._renderId++
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8779-L8783` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30329-L30330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30329-L30330) · [Before (L8779-L8783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(hh) {}
-     }
-     class Cv {
-       constructor() {
-         kh(this, "nodeMap", new WeakMap), kh(this, "active", !1)
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8785-L8787` → after: `L30332-L30333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30332-L30333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30332-L30333) · [Before (L8785-L8787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8785-L8787)

```diff
-       inOtherBuffer(hh, bh) {
-         const Bh = this.nodeMap.get(hh);
-         return Bh && Array.from(Bh).some((hh => hh !== bh))
+       simulatePointerMove(mm, xm) {
+         return this._inputManager.simulatePointerMove(mm, xm), this
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8789-L8792` → after: `L30335-L30336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30335-L30336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30335-L30336) · [Before (L8789-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8789-L8792)

```diff
-       add(hh, bh) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(hh, (this.nodeMap.get(hh) || new Set).add(bh))
+       simulatePointerDown(mm, xm) {
+         return this._inputManager.simulatePointerDown(mm, xm), this
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8794-L8800` → after: `L30338-L30339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30338-L30339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30338-L30339) · [Before (L8794-L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let iv, Yv, Qv, Lv = !1;
-     try {
-       if (2 !== Array.from([1], (hh => 2 * hh))[0]) {
-         const hh = document.createElement("iframe");
-         document.body.appendChild(hh), Array.from = (null == (xh = hh.contentWindow) ? void 0 : xh.Array.from) || Array.from, document.body.removeChild(hh)
+       simulatePointerUp(mm, xm, Qm) {
+         return this._inputManager.simulatePointerUp(mm, xm, Qm), this
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8802-L8916` → after: `L30341-L30366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30341-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30341-L30366) · [Before (L8802-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8802-L8916)

```diff
-     } catch (WZ) {
-       console.debug("Unable to override Array.from", WZ)
-     }
-     const pv = Lh();
- 
-     function dv() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: bh,
-         checkoutEveryNms: Bh,
-         checkoutEveryNth: xh,
-         blockClass: Vh = "rr-block",
-         blockSelector: kh = null,
-         ignoreClass: Oh = "rr-ignore",
-         ignoreSelector: vh = null,
-         maskTextClass: Zh = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       isPointerCaptured() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._inputManager.isPointerCaptured(mm)
+       }
+       attachControl() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         this._inputManager.attachControl(mm, xm, Qm)
+       }
+       detachControl() {
+         this._inputManager.detachControl()
+       }
+       isReady() {
+         let mm, xm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._isDisposed) return !1;
+ ... (10 more added lines; see GitHub link above)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8918-L8923` → after: `L30368-L30370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30368-L30370) · [Before (L8918-L8923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8918-L8923)

```diff
-         }),
-         eh = hh => iv({
-           type: dO.IncrementalSnapshot,
-           data: {
-             source: IO.CanvasMutation,
-             ...hh
+           const Om = am.hasThinInstances || "InstancedMesh" === am.getClassName() || "InstancedLinesMesh" === am.getClassName() || Qm.getCaps().instancedArrays && am.instances.length > 0;
+           for (let mm = 0, xm = this._isReadyForMeshStage; mm < xm.length; mm++) {
+             xm[mm].action(am, Om) || (Xm = !1)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8925-L9222` → after: `L30372-L30383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30372-L30383) · [Before (L8925-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L8925-L9222)

```diff
-         }),
-         Gh = new lv({
-           mutationCb: Dh,
-           adoptedStyleSheetCb: hh => iv({
-             type: dO.IncrementalSnapshot,
-             data: {
-               source: IO.AdoptedStyleSheet,
-               ...hh
-             }
-           })
-         }),
-         yh = new kv({
-           mirror: pv,
-           mutationCb: Dh,
-           stylesheetManager: Gh,
-           recordCrossOriginIframes: ih,
- ... (282 more removed lines; see GitHub link above)
+           if (!xm) continue;
+           const nm = am.material || this.defaultMaterial;
+           if (nm)
+             if (nm._storeEffectOnSubMeshes)
+               for (const mm of am.uxm) {
+                 const xm = mm.fxm();
+                 xm && xm.hasRenderTargetTextures && null != xm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(xm) && (this._processedMaterials.push(xm), this._materialsRenderTargets.concatWithNoDuplicate(xm.getRenderTargetTextures()))
+               } else nm.hasRenderTargetTextures && null != nm.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(nm) && (this._processedMaterials.push(nm), this._materialsRenderTargets.concatWithNoDuplicate(nm.getRenderTargetTextures()))
+         }
+         if (xm) {
+           for (mm = 0; mm < this._materialsRenderTargets.length; ++mm) {
+             this._materialsRenderTargets.data[mm].isReadyForRendering() || (Xm = !1)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9224` → after: `L30385-L30420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30385-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30385-L30420) · [Before (L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9224)

```diff
-         }));
+           for (mm = 0; mm < this.customRenderTargets.length; ++mm) {
+             this.customRenderTargets[mm].isReadyForRendering() || (Xm = !1)
+           }
+         }
+         for (mm = 0; mm < this.geometries.length; mm++) {
+           2 === this.geometries[mm].delayLoadState && (Xm = !1)
+         }
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Om of this.activeCameras) Om.isReady(!0) || (Xm = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Xm = !1));
+         for (const Om of this.particleSystems) Om.isReady() || (Xm = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Om of this.proceduralTextures) Om.isReady() || (Xm = !1);
+         if (this.layers)
+           for (const Om of this.layers) Om.isReady() || (Xm = !1);
+         if (this.effectLayers)
+ ... (20 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9226` → after: `L30422-L30424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30422-L30424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30422-L30424) · [Before (L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9226)

```diff
-           Yv(), hh.push(bh(document)), Lv = !0
+           mm(), setTimeout((() => {
+             this.unregisterBeforeRender(xm)
+           }))
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9228-L9248` → after: `L30426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30426) · [Before (L9228-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? Bh() : (hh.push(uk("DOMContentLoaded", (() => {
-           iv({
-             type: dO.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === Yh && Bh()
-         }))), hh.push(uk("load", (() => {
-           iv({
-             type: dO.Load,
-             data: {}
-           }), "load" === Yh && Bh()
-         }), window))), () => {
-           hh.forEach((hh => {
-             try {
-               hh()
-             } catch (bh) {
-               String(bh).toLowerCase().includes("cross-origin") || console.warn(bh)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(xm)
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9250-L9268` → after: `L30428-L30483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30428-L30483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30428-L30483) · [Before (L9250-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9250-L9268)

```diff
-     }
- 
-     function Iv() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in bh.documentElement.style && !0 !== hh.__forceSmoothScrollPolyfill__) return;
-       const Bh = hh.HTMLElement || hh.Element,
-         xh = {
-           scroll: hh.scroll || hh.scrollTo,
-           scrollBy: hh.scrollBy,
-           elementScroll: Bh.prototype.scroll || vh,
-           scrollIntoView: Bh.prototype.scrollIntoView
-         },
-         Vh = hh.performance && hh.performance.now ? hh.performance.now.bind(hh.performance) : Date.now;
-       const kh = (Oh = hh.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Oh) ? 1 : 0);
-       var Oh;
- ... (3 more removed lines; see GitHub link above)
+       executeOnceBeforeRender(mm, xm) {
+         void 0 !== xm ? setTimeout((() => {
+           this._executeOnceBeforeRender(mm)
+         }), xm) : this._executeOnceBeforeRender(mm)
+       }
+       addPendingData(mm) {
+         this._pendingData.push(mm)
+       }
+       removePendingData(mm) {
+         const xm = this.isLoading,
+           Qm = this._pendingData.indexOf(mm); - 1 !== Qm && this._pendingData.splice(Qm, 1), xm && !this.isLoading && this.onDataLoadedObservable.notifyObservers(this)
+       }
+       getWaitingItemsCount() {
+         return this._pendingData.length
+       }
+       get isLoading() {
+ ... (40 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9270-L9274` → after: `L30485-L30486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30485-L30486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30485-L30486) · [Before (L9270-L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9270-L9274)

```diff
- 
-       function Zh(hh) {
-         if (null === hh || "object" !== typeof hh || void 0 === hh.behavior || "auto" === hh.behavior || "instant" === hh.behavior) return !0;
-         if ("object" === typeof hh && "smooth" === hh.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + hh.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       getProjectionMatrix() {
+         return this._projectionMatrix
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9276-L9278` → after: `L30488-L30489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30488-L30489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30488-L30489) · [Before (L9276-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9276-L9278)

```diff
- 
-       function Rh(hh, bh) {
-         return "Y" === bh ? hh.clientHeight + kh < hh.scrollHeight : "X" === bh ? hh.clientWidth + kh < hh.scrollWidth : void 0
+       getInverseProjectionMatrix() {
+         return this._inverseProjectionMatrix
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9280-L9283` → after: `L30491-L30492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30491-L30492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30491-L30492) · [Before (L9280-L9283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9280-L9283)

```diff
- 
-       function nh(bh, Bh) {
-         const xh = hh.getComputedStyle(bh, null)["overflow" + Bh];
-         return "auto" === xh || "scroll" === xh
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9285-L9289` → after: `L30494-L30495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30494-L30495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30494-L30495) · [Before (L9285-L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9285-L9289)

```diff
- 
-       function oh(hh) {
-         const bh = Rh(hh, "Y") && nh(hh, "Y"),
-           Bh = Rh(hh, "X") && nh(hh, "X");
-         return bh || Bh
+       setTransformMatrix(mm, xm, Qm, am) {
+         this._multiviewSceneUboIsActive = !!(Qm && am && this._multiviewSceneUbo), this._viewUpdateFlag === mm.updateFlag && this._projectionUpdateFlag === xm.updateFlag || (this._viewUpdateFlag = mm.updateFlag, this._projectionUpdateFlag = xm.updateFlag, this._viewMatrix = mm, t … [truncated]
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9291-L9295` → after: `L30497-L30498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30497-L30498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30497-L30498) · [Before (L9291-L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9291-L9295)

```diff
- 
-       function Wh(bh) {
-         let Bh, xh, kh, Oh = (Vh() - bh.startTime) / 468;
-         var vh;
-         Oh = Oh > 1 ? 1 : Oh, vh = Oh, Bh = .5 * (1 - Math.cos(Math.PI * vh)), xh = bh.startX + (bh.x - bh.startX) * Bh, kh = bh.startY + (bh.y - bh.startY) * Bh, bh.method.call(bh.scrollable, xh, kh), xh === bh.x && kh === bh.y || hh.requestAnimationFrame(Wh.bind(hh, bh))
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9297-L9309` → after: `L30500-L30503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30500-L30503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30500-L30503) · [Before (L9297-L9309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9297-L9309)

```diff
- 
-       function Th(Bh, kh, Oh) {
-         let Zh, Rh, nh, oh;
-         const Th = Vh();
-         Bh === bh.body ? (Zh = hh, Rh = hh.scrollX || hh.pageXOffset, nh = hh.scrollY || hh.pageYOffset, oh = xh.scroll) : (Zh = Bh, Rh = Bh.scrollLeft, nh = Bh.scrollTop, oh = vh), Wh({
-           scrollable: Zh,
-           method: oh,
-           startTime: Th,
-           startX: Rh,
-           startY: nh,
-           x: kh,
-           y: Oh
-         })
+       createSceneUniformBuffer(mm, xm) {
+         const Qm = "boolean" === typeof xm ? xm : xm?.trackUBOsInFrame,
+           am = new em.c(this._engine, void 0, !1, mm ?? "xx", void 0, Qm);
+         return am.addUniform("viewProjection", 16), am.addUniform("view", 16), am.addUniform("projection", 16), am.addUniform("vEyePosition", 4), am.addUniform("inverseProjection", 16), am
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9311-L9346` → after: `L30505-L30506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30505-L30506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30505-L30506) · [Before (L9311-L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9311-L9346)

```diff
-       hh.scroll = hh.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== Zh(arguments[0]) ? Th.call(hh, bh.body, void 0 !== arguments[0].left ? ~~arguments[0].left : hh.scrollX || hh.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : hh.scrollY || hh.pageYOffset) : xh.scroll.call(hh, void 0 !== a … [truncated]
-       }, hh.scrollBy = function() {
-         void 0 !== arguments[0] && (Zh(arguments[0]) ? xh.scrollBy.call(hh, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Th.ca … [truncated]
-       }, Bh.prototype.scroll = Bh.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === Zh(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void xh.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const hh = arguments[0].left,
-           bh = arguments[0].top;
-         Th.call(this, this, "undefined" === typeof hh ? this.scrollLeft : ~~hh, "undefined" === typeof bh ? this.scrollTop : ~~bh)
-       }, Bh.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== Zh(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       setSceneUniformBuffer(mm) {
+         this._sceneUbo = mm, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9348-L9355` → after: `L30508-L30523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30508-L30523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30508-L30523) · [Before (L9348-L9355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9348-L9355)

```diff
-     }
-     dv.addCustomEvent = (hh, bh) => {
-       if (!Lv) throw new Error("please add custom event after start recording");
-       iv({
-         type: dO.Custom,
-         data: {
-           tag: hh,
-           payload: bh
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
+       }
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : Km.n.ZeroReadOnly
+       }
+       getUniqueId() {
+         return zm.UniqueId
+       }
+       addMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(mm), mm._resyncLightSources(), mm.parent || mm._addToSceneRootNodes(), Xm.b.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(mm)
+           })), xm)) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.addMesh(mm)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9370-L9375` → after: `L30526-L30545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30526-L30545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30526-L30545) · [Before (L9370-L9375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9370-L9375)

```diff
-       addAction(hh) {
-         const bh = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= hh.delay) this.actions.push(hh);
-         else {
-           const bh = this.findActionIndex(hh);
-           this.actions.splice(bh, 0, hh)
+       removeMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = this.meshes.indexOf(mm);
+         if (-1 !== Qm && (this.meshes.splice(Qm, 1), mm.parent || mm._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(mm), this.onMeshRemovedObservable.notifyObservers(mm), xm) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.removeMesh(mm)
+         }
+         return Qm
+       }
+       addTransformNode(mm) {
+         this._blockEntityCollection || mm.Vxm() === this && -1 !== mm._indexInSceneTransformNodesArray || (mm._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(mm), mm.parent || mm._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
+       }
+       removeTransformNode(mm) {
+         const xm = mm._indexInSceneTransformNodesArray;
+         if (-1 !== xm) {
+           if (xm !== this.transformNodes.length - 1) {
+ ... (4 more added lines; see GitHub link above)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9377` → after: `L30547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30547) · [Before (L9377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9377)

```diff
-         bh && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+         return this.onTransformNodeRemovedObservable.notifyObservers(mm), xm
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9379-L9380` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30549-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30549-L30551) · [Before (L9379-L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       removeSkeleton(mm) {
+         const xm = this.skeletons.indexOf(mm);
+         return -1 !== xm && (this.skeletons.splice(xm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), xm
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9382-L9383` → after: `L30553-L30555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30553-L30555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30553-L30555) · [Before (L9382-L9383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       removeMorphTargetManager(mm) {
+         const xm = this.morphTargetManagers.indexOf(mm);
+         return -1 !== xm && this.morphTargetManagers.splice(xm, 1), xm
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9385-L9390` → after: `L30557-L30561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30557-L30561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30557-L30561) · [Before (L9385-L9390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9385-L9390)

```diff
-       rafCheck() {
-         const hh = performance.now();
-         for (this.timeOffset += (hh - this.lastTimestamp) * this.speed, this.lastTimestamp = hh; this.actions.length;) {
-           const hh = this.actions[0];
-           if (!(this.timeOffset >= hh.delay)) break;
-           this.actions.shift(), hh.doAction()
+       removeLight(mm) {
+         const xm = this.lights.indexOf(mm);
+         if (-1 !== xm) {
+           for (const xm of this.meshes) xm._removeLightSource(mm, !1);
+           this.lights.splice(xm, 1), this.sortLightsByPriority(), mm.parent || mm._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(mm)
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9392` → after: `L30563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30563) · [Before (L9392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9392)

```diff
-         this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
+         return xm
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9394-L9395` → after: `L30565-L30570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30565-L30570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30565-L30570) · [Before (L9394-L9395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9394-L9395)

```diff
-       clear() {
-         this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
+       removeCamera(mm) {
+         const xm = this.cameras.indexOf(mm);
+         if (-1 !== xm && (this.cameras.splice(xm, 1), mm.parent || mm._removeFromSceneRootNodes()), this.activeCameras) {
+           const xm = this.activeCameras.indexOf(mm); - 1 !== xm && this.activeCameras.splice(xm, 1)
+         }
+         return this.activeCamera === mm && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(mm), xm
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9397-L9398` → after: `L30572-L30574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30572-L30574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30572-L30574) · [Before (L9397-L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9397-L9398)

```diff
-       setSpeed(hh) {
-         this.speed = hh
+       removeParticleSystem(mm) {
+         const xm = this.particleSystems.indexOf(mm);
+         return -1 !== xm && (this.particleSystems.splice(xm, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(mm), xm
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9400-L9401` → after: `L30576-L30578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30576-L30578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30576-L30578) · [Before (L9400-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       removeAnimation(mm) {
+         const xm = this.animations.indexOf(mm);
+         return -1 !== xm && this.animations.splice(xm, 1), xm
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9403-L9411` → after: `L30580-L30594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30580-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30580-L30594) · [Before (L9403-L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9403-L9411)

```diff
-       findActionIndex(hh) {
-         let bh = 0,
-           Bh = this.actions.length - 1;
-         for (; bh <= Bh;) {
-           const xh = Math.floor((bh + Bh) / 2);
-           if (this.actions[xh].delay < hh.delay) bh = xh + 1;
-           else {
-             if (!(this.actions[xh].delay > hh.delay)) return xh + 1;
-             Bh = xh - 1
+       stopAnimation(mm, xm, Qm) {}
+       removeAnimationGroup(mm) {
+         const xm = this.animationGroups.indexOf(mm);
+         return -1 !== xm && this.animationGroups.splice(xm, 1), this.onAnimationGroupRemovedObservable.notifyObservers(mm), xm
+       }
+       removeMultiMaterial(mm) {
+         const xm = this.multiMaterials.indexOf(mm);
+         return -1 !== xm && this.multiMaterials.splice(xm, 1), this.onMultiMaterialRemovedObservable.notifyObservers(mm), xm
+       }
+       removeMaterial(mm) {
+         const xm = mm._indexInSceneMaterialArray;
+         if (-1 !== xm && xm < this.materials.length) {
+           if (xm !== this.materials.length - 1) {
+             const mm = this.materials[this.materials.length - 1];
+             this.materials[xm] = mm, mm._indexInSceneMaterialArray = xm
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9414` → after: `L30598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30598) · [Before (L9414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9414)

```diff
-         return bh
+         return this.onMaterialRemovedObservable.notifyObservers(mm), xm
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9416-L9422` → after: `L30600-L30602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30600-L30602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30600-L30602) · [Before (L9416-L9422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9416-L9422)

```diff
-     }
- 
-     function Sv(hh, bh) {
-       if (hh.type === dO.IncrementalSnapshot && hh.data.source === IO.MouseMove && hh.data.positions && hh.data.positions.length) {
-         const Bh = hh.data.positions[0].timeOffset,
-           xh = hh.timestamp + Bh;
-         return hh.delay = xh - bh, xh - bh
+       removeActionManager(mm) {
+         const xm = this.actionManagers.indexOf(mm);
+         return -1 !== xm && this.actionManagers.splice(xm, 1), xm
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9424-L9443` → after: `L30604-L30630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30604-L30630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30604-L30630) · [Before (L9424-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9424-L9443)

```diff
-       return hh.delay = hh.timestamp - bh, hh.delay
-     }
- 
-     function av(hh, bh) {
-       var Bh = "function" == typeof Symbol && hh[Symbol.iterator];
-       if (!Bh) return hh;
-       var xh, Vh, kh = Bh.call(hh),
-         Oh = [];
-       try {
-         for (;
-           (void 0 === bh || bh-- > 0) && !(xh = kh.next()).done;) Oh.push(xh.value)
-       } catch (vh) {
-         Vh = {
-           error: vh
-         }
-       } finally {
- ... (4 more removed lines; see GitHub link above)
+       removeTexture(mm) {
+         const xm = this.textures.indexOf(mm);
+         return -1 !== xm && this.textures.splice(xm, 1), this.onTextureRemovedObservable.notifyObservers(mm), xm
+       }
+       removeFrameGraph(mm) {
+         const xm = this.frameGraphs.indexOf(mm);
+         return -1 !== xm && this.frameGraphs.splice(xm, 1), this.onFrameGraphRemovedObservable.notifyObservers(mm), xm
+       }
+       removeObjectRenderer(mm) {
+         const xm = this.objectRenderers.indexOf(mm);
+         return -1 !== xm && this.objectRenderers.splice(xm, 1), this.onObjectRendererRemovedObservable.notifyObservers(mm), xm
+       }
+       removePostProcess(mm) {
+         const xm = this.postProcesses.indexOf(mm);
+         return -1 !== xm && this.postProcesses.splice(xm, 1), this.onPostProcessRemovedObservable.notifyObservers(mm), xm
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9446-L9461` → after: `L30633-L30634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30633-L30634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30633-L30634) · [Before (L9446-L9461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9446-L9461)

```diff
-       return Oh
-     }
-     var Nv, gv;
-     (gv = Nv || (Nv = {}))[gv.NotStarted = 0] = "NotStarted", gv[gv.Running = 1] = "Running", gv[gv.Stopped = 2] = "Stopped";
-     var Fv = {
-       type: "xstate.init"
-     };
- 
-     function sv(hh) {
-       return void 0 === hh ? [] : [].concat(hh)
-     }
- 
-     function qv(hh) {
-       return {
-         type: "xstate.assign",
-         assignment: hh
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(Cm.c.CompareLightsPriority)
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9463-L9476` → after: `L30636-L30639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30636-L30639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30636-L30639) · [Before (L9463-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9463-L9476)

```diff
-     }
- 
-     function zv(hh, bh) {
-       return "string" == typeof(hh = "string" == typeof hh && bh && bh[hh] ? bh[hh] : hh) ? {
-         type: hh
-       } : "function" == typeof hh ? {
-         type: hh.name,
-         exec: hh
-       } : hh
-     }
- 
-     function cv(hh) {
-       return function(bh) {
-         return hh === bh
+       addCamera(mm) {
+         this._blockEntityCollection || (this.cameras.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(mm)
+         })), mm.parent || mm._addToSceneRootNodes())
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9478-L9492` → after: `L30641-L30644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30641-L30644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30641-L30644) · [Before (L9478-L9492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9478-L9492)

```diff
-     }
- 
-     function Dv(hh) {
-       return "string" == typeof hh ? {
-         type: hh
-       } : hh
-     }
- 
-     function jv(hh, bh) {
-       return {
-         value: hh,
-         context: bh,
-         actions: [],
-         changed: !1,
-         matches: cv(hh)
+       addSkeleton(mm) {
+         this._blockEntityCollection || (this.skeletons.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(mm)
+         })))
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9494-L9505` → after: `L30646-L30721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30646-L30721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30646-L30721) · [Before (L9494-L9505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9494-L9505)

```diff
-     }
- 
-     function ev(hh, bh, Bh) {
-       var xh = bh,
-         Vh = !1;
-       return [hh.filter((function(hh) {
-         if ("xstate.assign" === hh.type) {
-           Vh = !0;
-           var bh = Object.assign({}, xh);
-           return "function" == typeof hh.assignment ? bh = hh.assignment(xh, Bh) : Object.keys(hh.assignment).forEach((function(Vh) {
-             bh[Vh] = "function" == typeof hh.assignment[Vh] ? hh.assignment[Vh](xh, Bh) : hh.assignment[Vh]
-           })), xh = bh, !1
+       addParticleSystem(mm) {
+         this._blockEntityCollection || (this.particleSystems.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewParticleSystemAddedObservable.notifyObservers(mm)
+         })))
+       }
+       addAnimation(mm) {
+         this._blockEntityCollection || this.animations.push(mm)
+       }
+       addAnimationGroup(mm) {
+         this._blockEntityCollection || (this.animationGroups.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewAnimationGroupAddedObservable.notifyObservers(mm)
+         })))
+       }
+       addMultiMaterial(mm) {
+         this._blockEntityCollection || (this.multiMaterials.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewMultiMaterialAddedObservable.notifyObservers(mm)
+ ... (60 more added lines; see GitHub link above)
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9507-L9719` → after: `L30723-L30726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30723-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30723-L30726) · [Before (L9507-L9719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9507-L9719)

```diff
-         return !0
-       })), xh, Vh]
-     }
- 
-     function Gv(hh, bh) {
-       void 0 === bh && (bh = {});
-       var Bh = av(ev(sv(hh.states[hh.initial].entry).map((function(hh) {
-           return zv(hh, bh.actions)
-         })), hh.context, Fv), 2),
-         xh = Bh[0],
-         Vh = Bh[1],
-         kh = {
-           config: hh,
-           _options: bh,
-           initialState: {
-             value: hh.initial,
- ... (197 more removed lines; see GitHub link above)
+         if (mm)
+           for (let Qm = 0; Qm < this.multiMaterials.length; Qm++) {
+             const mm = this.multiMaterials[Qm];
+             if (xm(mm)) return mm
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9722-L9870` → after: `L30786-L30792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30786-L30792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30786-L30792) · [Before (L9722-L9870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9722-L9870)

```diff
-       }, {
-         actions: {
-           castEvent: qv({
-             lastPlayedEvent: (hh, bh) => "CAST_EVENT" === bh.type ? bh.payload.event : hh.lastPlayedEvent
-           }),
-           recordTimeOffset: qv(((hh, bh) => {
-             let Bh = hh.timeOffset;
-             return "payload" in bh && "timeOffset" in bh.payload && (Bh = bh.payload.timeOffset), {
-               ...hh,
-               timeOffset: Bh,
-               baselineTime: hh.events[0].timestamp + Bh
-             }
-           })),
-           play(hh) {
-             var bh;
-             const {
- ... (133 more removed lines; see GitHub link above)
+         return null
+       }
+       getBoneByName(mm) {
+         for (let xm = 0; xm < this.skeletons.length; xm++) {
+           const Qm = this.skeletons[xm];
+           for (let xm = 0; xm < Qm.bones.length; xm++)
+             if (Qm.bones[xm].name === mm) return Qm.bones[xm]
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9872` → after: `L30794-L30809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30794-L30809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30794-L30809) · [Before (L9872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9872)

```diff
-         return xh
+         return null
+       }
+       getLightByName(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].name === mm) return this.lights[xm];
+         return null
+       }
+       getLightById(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].id === mm) return this.lights[xm];
+         return null
+       }
+       getLightByUniqueId(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].uniqueId === mm) return this.lights[xm];
+         return null
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9874-L9906` → after: `L30811-L30814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30811-L30814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30811-L30814) · [Before (L9874-L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9874-L9906)

```diff
-     }
-     const Ev = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function uv(hh) {
-       let {
-         mutation: bh,
-         target: Bh,
-         type: xh,
-         imageMap: Vh,
-         errorHandler: kh
-       } = hh;
-       try {
-         const hh = function(hh, bh) {
-           try {
-             return bh === aO.WebGL ? hh.getContext("webgl") || hh.getContext("experimental-webgl") : hh.getContext("webgl2")
-           } catch (Bh) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getParticleSystemById(mm) {
+         for (let xm = 0; xm < this.particleSystems.length; xm++)
+           if (this.particleSystems[xm].id === mm) return this.particleSystems[xm];
+         return null
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9908-L9932` → after: `L30816-L30847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30816-L30847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30816-L30847) · [Before (L9908-L9932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9908-L9932)

```diff
-     }
-     async function hZ(hh) {
-       let {
-         event: bh,
-         mutation: Bh,
-         target: xh,
-         imageMap: Vh,
-         canvasEventMap: kh,
-         errorHandler: Oh
-       } = hh;
-       try {
-         const hh = kh.get(bh) || Bh,
-           vh = "commands" in hh ? hh.commands : [hh];
-         if ([aO.WebGL, aO.WebGL2].includes(Bh.type)) {
-           for (let hh = 0; hh < vh.length; hh++) {
-             const bh = vh[hh];
- ... (9 more removed lines; see GitHub link above)
+       getGeometryById(mm) {
+         for (let xm = 0; xm < this.geometries.length; xm++)
+           if (this.geometries[xm].id === mm) return this.geometries[xm];
+         return null
+       }
+       _getGeometryByUniqueId(mm) {
+         if (this._geometriesByUniqueId) {
+           const xm = this._geometriesByUniqueId[mm];
+           if (void 0 !== xm) return this.geometries[xm]
+         } else
+           for (let xm = 0; xm < this.geometries.length; xm++)
+             if (this.geometries[xm].uniqueId === mm) return this.geometries[xm];
+         return null
+       }
+       getFrameGraphByName(mm) {
+         for (let xm = 0; xm < this.frameGraphs.length; xm++)
+ ... (16 more added lines; see GitHub link above)
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9934-L9963` → after: `L30849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30849) · [Before (L9934-L9963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9934-L9963)

```diff
-         await async function(hh) {
-           let {
-             event: bh,
-             mutations: Bh,
-             target: xh,
-             imageMap: Vh,
-             errorHandler: kh
-           } = hh;
-           const Oh = xh.getContext("2d");
-           if (!Oh) return void kh(Bh[0], new Error("Canvas context is null"));
-           const vh = Bh.map((async hh => Promise.all(hh.args.map(Mv(Vh, Oh)))));
-           (await Promise.all(vh)).forEach(((hh, xh) => {
-             const vh = Bh[xh];
-             try {
-               if (vh.setter) return void(Oh[vh.property] = vh.args[0]);
-               const Bh = Oh[vh.property];
- ... (14 more removed lines; see GitHub link above)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[mm.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(mm), !0
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9965-L9969` → after: `L30851-L30861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30851-L30861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30851-L30861) · [Before (L9965-L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9965-L9969)

```diff
-     }
-     class bZ {
-       constructor(hh) {
-         kh(this, "mediaMap", new Map), kh(this, "warn"), kh(this, "service"), kh(this, "speedService"), kh(this, "emitter"), kh(this, "getCurrentTime"), kh(this, "metadataCallbackMap", new Map), this.warn = hh.warn, this.service = hh.service, this.speedService = hh.speedService,  … [truncated]
-           this.syncAllMediaElements()
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(mm) {
+         for (let xm = 0; xm < this.meshes.length; xm++)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         return null
+       }
+       getMeshesById(mm) {
+         return this.meshes.filter((function(xm) {
+           return xm.id === mm
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9972-L9977` → after: `L30864-L30876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30864-L30876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30864-L30876) · [Before (L9972-L9977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9972-L9977)

```diff
-       syncAllMediaElements() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           pause: !1
-         };
-         this.mediaMap.forEach(((bh, Bh) => {
-           this.syncTargetWithState(Bh), hh.pause && Bh.pause()
+       getTransformNodeById(mm) {
+         for (let xm = 0; xm < this.transformNodes.length; xm++)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         return null
+       }
+       getTransformNodeByUniqueId(mm) {
+         for (let xm = 0; xm < this.transformNodes.length; xm++)
+           if (this.transformNodes[xm].uniqueId === mm) return this.transformNodes[xm];
+         return null
+       }
+       getTransformNodesById(mm) {
+         return this.transformNodes.filter((function(xm) {
+           return xm.id === mm
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9980-L9981` → after: `L30879-L30882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30879-L30882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30879-L30882) · [Before (L9980-L9981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9980-L9981)

```diff
-       start() {
-         this.syncAllMediaElements()
+       getMeshByUniqueId(mm) {
+         for (let xm = 0; xm < this.meshes.length; xm++)
+           if (this.meshes[xm].uniqueId === mm) return this.meshes[xm];
+         return null
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9983-L9986` → after: `L30884-L30887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30884-L30887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30884-L30887) · [Before (L9983-L9986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9983-L9986)

```diff
-       pause() {
-         this.syncAllMediaElements({
-           pause: !0
-         })
+       getLastMeshById(mm) {
+         for (let xm = this.meshes.length - 1; xm >= 0; xm--)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         return null
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9988-L10016` → after: `L30889-L30892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30889-L30892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30889-L30892) · [Before (L9988-L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L9988-L10016)

```diff
-       seekTo(hh) {
-         let {
-           time: bh,
-           target: Bh,
-           mediaState: xh
-         } = hh;
-         if (xh.isPlaying) {
-           const hh = (bh - xh.lastInteractionTimeOffset) / 1e3 * xh.playbackRate,
-             Vh = "duration" in Bh && Bh.duration;
-           if (Number.isNaN(Vh)) return void this.waitForMetadata(Bh);
-           let kh = xh.currentTimeAtLastInteraction + hh;
-           Bh.loop && !1 !== Vh && (kh %= Vh), Bh.currentTime = kh
-         } else Bh.pause(), Bh.currentTime = xh.currentTimeAtLastInteraction
-       }
-       waitForMetadata(hh) {
-         if (this.metadataCallbackMap.has(hh)) return;
- ... (13 more removed lines; see GitHub link above)
+       getLastTransformNodeById(mm) {
+         for (let xm = this.transformNodes.length - 1; xm >= 0; xm--)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         return null
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10018-L10040` → after: `L30894-L30907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30894-L30907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30894-L30907) · [Before (L10018-L10040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10018-L10040)

```diff
-       getMediaStateFromMutation(hh) {
-         let {
-           target: bh,
-           timeOffset: Bh,
-           mutation: xh
-         } = hh;
-         const Vh = this.mediaMap.get(bh),
-           {
-             type: kh,
-             playbackRate: Oh,
-             currentTime: vh,
-             muted: Zh,
-             volume: Rh,
-             loop: nh
-           } = xh;
-         return {
- ... (7 more removed lines; see GitHub link above)
+       getLastEntryById(mm) {
+         let xm;
+         for (xm = this.meshes.length - 1; xm >= 0; xm--)
+           if (this.meshes[xm].id === mm) return this.meshes[xm];
+         for (xm = this.transformNodes.length - 1; xm >= 0; xm--)
+           if (this.transformNodes[xm].id === mm) return this.transformNodes[xm];
+         for (xm = this.cameras.length - 1; xm >= 0; xm--)
+           if (this.cameras[xm].id === mm) return this.cameras[xm];
+         for (xm = this.lights.length - 1; xm >= 0; xm--)
+           if (this.lights[xm].id === mm) return this.lights[xm];
+         for (xm = this.skeletons.length - 1; xm >= 0; xm--) {
+           const Qm = this.skeletons[xm];
+           for (let xm = Qm.bones.length - 1; xm >= 0; xm--)
+             if (Qm.bones[xm].id === mm) return Qm.bones[xm]
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10043-L10059` → after: `L30911-L30976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30911-L30976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30911-L30976) · [Before (L10043-L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10043-L10059)

```diff
-       syncTargetWithState(hh) {
-         const bh = this.mediaMap.get(hh);
-         if (!bh) return;
-         const {
-           muted: Bh,
-           loop: xh,
-           volume: Vh,
-           isPlaying: kh
-         } = bh, Oh = this.service.state.matches("paused"), vh = bh.playbackRate * this.speedService.state.context.timer.speed;
-         try {
-           this.seekTo({
-             time: this.getCurrentTime(),
-             target: hh,
-             mediaState: bh
-           }), hh.volume !== Vh && (hh.volume = Vh), hh.muted = Bh, hh.loop = xh, hh.playbackRate !== vh && (hh.playbackRate = vh), kh && !Oh ? hh.play() : hh.pause()
-         } catch (Zh) {
- ... (1 more removed lines; see GitHub link above)
+       getNodeById(mm) {
+         const xm = this.getMeshById(mm);
+         if (xm) return xm;
+         const Qm = this.getTransformNodeById(mm);
+         if (Qm) return Qm;
+         const am = this.getLightById(mm);
+         if (am) return am;
+         const Xm = this.getCameraById(mm);
+         if (Xm) return Xm;
+         const Om = this.getBoneById(mm);
+         return Om || null
+       }
+       getNodeByName(mm) {
+         const xm = this.getMeshByName(mm);
+         if (xm) return xm;
+         const Qm = this.getTransformNodeByName(mm);
+ ... (50 more added lines; see GitHub link above)
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10062-L10100` → after: `L30980-L30988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30980-L30988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30980-L30988) · [Before (L10062-L10100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10062-L10100)

```diff
-       addMediaElements(hh, bh, Bh) {
-         if (!["AUDIO", "VIDEO"].includes(hh.nodeName)) return;
-         const xh = hh,
-           Vh = Bh.getMeta(xh);
-         if (!Vh || !("attributes" in Vh)) return;
-         const kh = this.service.state.matches("paused"),
-           Oh = Vh.attributes;
-         let vh = !1;
-         vh = Oh.rr_mediaState ? "played" === Oh.rr_mediaState : null !== xh.getAttribute("autoplay"), vh && kh && xh.pause();
-         let Zh = 1;
-         "number" === typeof Oh.rr_mediaPlaybackRate && (Zh = Oh.rr_mediaPlaybackRate);
-         let Rh = !1;
-         Rh = "boolean" === typeof Oh.rr_mediaMuted ? Oh.rr_mediaMuted : null !== xh.getAttribute("muted");
-         let nh = !1;
-         nh = "boolean" === typeof Oh.rr_mediaLoop ? Oh.rr_mediaLoop : null !== xh.getAttribute("loop");
-         let oh = 1;
- ... (23 more removed lines; see GitHub link above)
+       getMorphTargetByName(mm) {
+         for (let xm = 0; xm < this.morphTargetManagers.length; ++xm) {
+           const Qm = this.morphTargetManagers[xm];
+           for (let xm = 0; xm < Qm.numTargets; ++xm) {
+             const am = Qm.getTarget(xm);
+             if (am.name === mm) return am
+           }
+         }
+         return null
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10102-L10103` → after: `L30990-L30995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30990-L30995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30990-L30995) · [Before (L10102-L10103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10102-L10103)

```diff
-       isSupportedMediaElement(hh) {
-         return ["AUDIO", "VIDEO"].includes(hh.nodeName)
+       getPostProcessByName(mm) {
+         for (let xm = 0; xm < this.postProcesses.length; ++xm) {
+           const Qm = this.postProcesses[xm];
+           if (Qm.name === mm) return Qm
+         }
+         return null
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10105-L10106` → after: `L30997-L30998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR30997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L30997-L30998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L30997-L30998) · [Before (L10105-L10106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10105-L10106)

```diff
-       reset() {
-         this.mediaMap.clear()
+       isActiveMesh(mm) {
+         return -1 !== this._activeMeshes.indexOf(mm)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10108-L10143` → after: `L31000-L31018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31000-L31018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31000-L31018) · [Before (L10108-L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10108-L10143)

```diff
-     }
- 
-     function BZ(hh, bh) {
-       if ("DIALOG" !== hh.nodeName || hh instanceof hk) return;
-       const Bh = hh,
-         xh = Bh.open,
-         Vh = xh && Bh.matches("dialog:modal"),
-         kh = Bh.getAttribute("rr_open_mode"),
-         Oh = "string" === typeof(null == bh ? void 0 : bh.attributes.open) || "string" === typeof Bh.getAttribute("open"),
-         vh = "modal" === kh;
-       xh && !(Vh && "non-modal" === kh || !Vh && vh) || (Bh.isConnected ? (xh && Bh.close(), Oh && (vh ? Bh.showModal() : Bh.show())) : console.warn("dialog is not attached to the dom", Bh))
-     }
- 
-     function xZ(hh, bh) {
-       if ("DIALOG" !== hh.nodeName || hh instanceof hk) return;
-       const Bh = hh;
- ... (20 more removed lines; see GitHub link above)
+       get uid() {
+         return this._uid || (this._uid = am.f.RandomId()), this._uid
+       }
+       addExternalData(mm, xm) {
+         return this._externalData || (this._externalData = new Ym), this._externalData.add(mm, xm)
+       }
+       getExternalData(mm) {
+         return this._externalData ? this._externalData.get(mm) : null
+       }
+       getOrAddExternalDataWithFactory(mm, xm) {
+         return this._externalData || (this._externalData = new Ym), this._externalData.getOrAddWithFactory(mm, xm)
+       }
+       removeExternalData(mm) {
+         return this._externalData.remove(mm)
+       }
+       _evaluateSubMesh(mm, xm, Qm, am) {
+ ... (3 more added lines; see GitHub link above)
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10146-L10221` → after: `L31023-L31078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31023-L31078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31023-L31078) · [Before (L10146-L10221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10146-L10221)

```diff
-       },
-       kZ = "[replayer]",
-       OZ = {
-         duration: 500,
-         lineCap: "round",
-         lineWidth: 3,
-         strokeStyle: "red"
-       };
- 
-     function vZ(hh) {
-       return hh.type == dO.IncrementalSnapshot && (hh.data.source == IO.TouchMove || hh.data.source == IO.MouseInteraction && hh.data.type == JO.TouchStart)
-     }
-     class ZZ {
-       constructor(hh, bh) {
-         var Bh = this;
-         if (kh(this, "wrapper"), kh(this, "iframe"), kh(this, "UNSAFE_replayCanvas", !1), kh(this, "service"), kh(this, "speedService"), kh(this, "config"), kh(this, "usingVirtualDom", !1), kh(this, "virtualDom", new ik), kh(this, "mouse"), kh(this, "mouseTail", null), kh(this, " … [truncated]
- ... (60 more removed lines; see GitHub link above)
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(mm) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== mm && (mm && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = mm)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let mm = 0; mm < this.activeCameras.length; mm++) {
+             const xm = this.activeCameras[mm];
+             xm && xm._activeMeshes && xm._activeMeshes.dispose()
+           }
+ ... (40 more added lines; see GitHub link above)
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10223-L10240` → after: `L31080-L31139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31080-L31139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31080-L31139) · [Before (L10223-L10240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10223-L10240)

```diff
-             return () => {
-               bh && bh();
-               for (const bh of Bh.config.plugins || []) bh.handler && bh.handler(hh, xh, {
-                 replayer: Bh
-               });
-               Bh.service.send({
-                 type: "CAST_EVENT",
-                 payload: {
-                   event: hh
-                 }
-               });
-               const Vh = Bh.service.state.context.events.length - 1;
-               if (!Bh.config.liveMode && hh === Bh.service.state.context.events[Vh]) {
-                 const bh = () => {
-                   Vh < Bh.service.state.context.events.length - 1 || (Bh.backToNormal(), Bh.service.send("END"), Bh.emitter.emit(gO.Finish))
-                 };
- ... (2 more removed lines; see GitHub link above)
+           })), this
+         }
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Om, this._skipEvaluateActiveMeshesCompletely = mm, am)
+               for (let mm = 0; mm < this._activeMeshes.length; mm++) this._activeMeshes.data[mm]._freeze();
+             xm && xm()
+           } else Qm && Qm("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let mm = 0; mm < this.meshes.length; mm++) {
+           const xm = this.meshes[mm];
+           xm._internalAbstractMeshDataInfo && (xm._internalAbstractMeshDataInfo._isActive = !1)
+         }
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+ ... (44 more added lines; see GitHub link above)
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10242` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31141) · [Before (L10242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10242)

```diff
-               Bh.emitter.emit(gO.EventCast, hh)
+               xm._activate(this._renderId, !1) && (xm.isAnInstance ? xm._internalAbstractMeshDataInfo._actAsRegularMesh && (gm = xm) : gm._internalAbstractMeshDataInfo._onlyForInstances = !1, gm._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(xm, gm)), xm._postActi … [truncated]
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10244-L10291` → after: `L31143-L31221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31143-L31221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31143-L31221) · [Before (L10244-L10291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10244-L10291)

```diff
-           })), !(null == bh ? void 0 : bh.liveMode) && hh.length < 2) throw new Error("Replayer need at least 2 events.");
-         const xh = {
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
+           for (let mm = 0; mm < this.particleSystems.length; mm++) {
+             const xm = this.particleSystems[mm];
+             if (!xm.isStarted() || !xm.emitter) continue;
+             const Qm = xm.emitter;
+             Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate(), this._renderingManager.dispatchParticles(xm))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
+         }
+       }
+       _prepareSkeleton(mm) {
+         this._skeletonsEnabled && mm.skeleton && (this._activeSkeletons.pushNoDuplicate(mm.skeleton) && (mm.skeleton.prepare(), this._activeBones.addCount(mm.skeleton.bones.length, !1)), mm.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(mm) && this.frameG … [truncated]
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10299-L10305` → after: `L31224-L31279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31224-L31279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31224-L31279) · [Before (L10299-L10305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10299-L10305)

```diff
-             if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
-               for (const hh in this.legacy_missingNodeRetryMap) try {
-                 const bh = this.legacy_missingNodeRetryMap[hh],
-                   xh = wk(bh.node, this.mirror, this.virtualDom.mirror);
-                 Kk(xh, bh.node, Bh, this.virtualDom.mirror), bh.node = xh
-               } catch (bh) {
-                 this.warn(bh)
+             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length), am.f.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+           if (this._cameraDrawRenderTargetStage.length > 0) {
+             const xm = this.getBoundingBoxRenderer?.();
+             xm && !mm && (mm = xm.renderList.length > 0 ? xm.renderList.data.slice() : [], mm.length = xm.renderList.length);
+             for (let mm = 0, Qm = this._cameraDrawRenderTargetStage; mm < Qm.length; mm++) {
+               Om = Qm[mm].action(this.activeCamera) || Om
+             }
+             xm && mm && (xm.renderList.data = mm, xm.renderList.length = mm.length)
+           }
+           this._intermediateRendering = !1
+         }
+         Om && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || mm._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let am = 0, gm = this._beforeCameraDrawStage; am < gm.length; am++) {
+           gm[am].action(this.activeCamera)
+         }
+ ... (40 more added lines; see GitHub link above)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10307-L10311` → after: `L31281-L31308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31281-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31281-L31308) · [Before (L10307-L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10307-L10311)

```diff
-             this.constructedStyleMutations.forEach((hh => {
-               this.applyStyleSheetMutation(hh)
-             })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((hh => {
-               this.applyAdoptedStyleSheet(hh)
-             })), this.adoptedStyleSheets = []
+             }
+         }
+       }
+       _advancePhysicsEngineStep(mm) {}
+       _animate(mm) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let mm = Math.max(nQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), nQ.MaxDeltaTime)) + this._timeAccumulator;
+           const xm = this._engine.getTimeStep(),
+             Qm = 1e3 / xm / 1e3;
+           let am = 0;
+           const Xm = this._engine.getLockstepMaxSteps();
+           let Om = Math.floor(mm / xm);
+           for (Om = Math.min(Om, Xm); mm > 0 && am < Om;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = xm * Qm, this._animate(xm), this.onAfterAnimationsObservable.notifyObservers(this), this.wxm && this._advancePhysicsEngineStep(xm), this.onAfterStep … [truncated]
+           this._timeAccumulator = mm < 0 ? 0 : mm
+         } else {
+ ... (12 more added lines; see GitHub link above)
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10313-L10315` → after: `L31310-L31337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31310-L31337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31310-L31337) · [Before (L10313-L10315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10313-L10315)

```diff
-           if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove(" … [truncated]
-             const [hh, bh] = this.lastMouseDownEvent;
-             hh.dispatchEvent(bh)
+       }
+       resetDrawCache(mm) {
+         if (this.meshes)
+           for (const xm of this.meshes) xm.resetDrawCache(mm)
+       }
+       _renderWithFrameGraph() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           xm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.activeCamera = null, this.activeCameras = null, mm)
+           for (const Qm of this.cameras)
+             if (Qm.update(), 0 !== Qm.cameraRigMode)
+               for (let mm = 0; mm < Qm._rigCameras.length; mm++) Qm._rigCameras[mm].update();
+         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
+         try {
+           this._renderWithFrameGraphAfterBeforeRender(xm)
+         } finally {
+ ... (12 more added lines; see GitHub link above)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10317-L10355` → after: `L31339-L31353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31339-L31353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31339-L31353) · [Before (L10317-L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10317-L10355)

```diff
-           this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
-         })), this.emitter.on(gO.PlayBack, (() => {
-           this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
-         }));
-         const Vh = new Jv([], {
-           speed: this.config.speed
-         });
-         this.service = rv({
-           events: hh.map((hh => bh && bh.unpackFn ? bh.unpackFn(hh) : hh)).sort(((hh, bh) => hh.timestamp - bh.timestamp)),
-           timer: Vh,
-           timeOffset: 0,
-           baselineTime: 0,
-           lastPlayedEvent: null
-         }, {
-           getCastFn: this.getCastFn,
-           applyEventsSynchronously: this.applyEventsSynchronously,
- ... (23 more removed lines; see GitHub link above)
+           am.f.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+         }
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Qm = 0, am = this._beforeClearStage; Qm < am.length; Qm++) {
+           am[Qm].action()
+         }
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const xm = this.getActiveMeshCandidates(),
+             Qm = xm.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let mm = 0; mm < Qm; mm++) {
+                 const Qm = xm.data[mm];
+                 Qm._internalAbstractMeshDataInfo._wasActiveLastFrame && Qm.computeWorldMatrix()
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10357-L10367` → after: `L31355-L31370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31355-L31370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31355-L31370) · [Before (L10357-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10357-L10367)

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
+               const mm = this._activeParticleSystems.length;
+               for (let xm = 0; xm < mm; xm++) this._activeParticleSystems.data[xm].animate()
+             }
+           } else {
+             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+             for (let am = 0; am < Qm; am++) {
+               const Qm = xm.data[am];
+               Qm._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Qm.isBlocked || (this._totalVertices.addCount(Qm.getTotalVertices(), !1), Qm.isReady() && Qm.isEnabled() && !Qm.Vy.hasAZeroComponent && (Qm.computeWorldMatrix(mm), Qm.actionManager && Qm.actionManager.hasSpe … [truncated]
+             }
+             if (this.particlesEnabled)
+               for (let mm = 0; mm < this.particleSystems.length; mm++) {
+                 const xm = this.particleSystems[mm];
+                 if (!xm.isStarted() || !xm.emitter) continue;
+                 const Qm = xm.emitter;
+                 Qm.position && !Qm.isEnabled() || (this._activeParticleSystems.push(xm), xm.animate())
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10371-L10380` → after: `L31424-L31488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31424-L31488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31424-L31488) · [Before (L10371-L10380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10371-L10380)

```diff
-         }, {
-           actions: {
-             setSpeed: (hh, bh) => {
-               "payload" in bh && hh.timer.setSpeed(bh.payload.speed)
-             },
-             recordSpeed: qv({
-               normalSpeed: hh => hh.timer.speed
-             }),
-             restoreSpeed: hh => {
-               hh.timer.setSpeed(hh.normalSpeed)
+           this._engine.currentRenderPassId = mm?.renderPassId ?? 0, this.activeCamera = mm, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
+           for (let xm = 0, Qm = this._beforeClearStage; xm < Qm.length; xm++) {
+             Qm[xm].action()
+           }
+           this._clearFrameBuffer(this.activeCamera);
+           for (let xm = 0, Qm = this._gatherRenderTargetsStage; xm < Qm.length; xm++) {
+             Qm[xm].action(this._renderTargets)
+           }
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let xm = 0; xm < this.activeCameras.length; xm++) this._processSubCameras(this.activeCameras[xm], xm > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+ ... (49 more added lines; see GitHub link above)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10408-L10411` → after: `L31493-L31513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31493-L31513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31493-L31513) · [Before (L10408-L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10408-L10411)

```diff
-         vh && setTimeout((() => {
-           var hh;
-           this.firstFullSnapshot || (this.firstFullSnapshot = vh, this.rebuildFullSnapshot(vh), null == (hh = this.iframe.contentWindow) || hh.scrollTo(vh.data.initialOffset))
-         }), 1), this.service.state.context.events.find(vZ) && this.mouse.classList.add("touch-device")
+         am = this._engine._virtualScenes.indexOf(this), am > -1 && this._engine._virtualScenes.splice(am, 1), this._engine.wipeCaches(!0), this.Dxm.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.cle … [truncated]
+       }
+       _disposeList(mm, xm) {
+         const Qm = mm.slice(0);
+         xm = xm ?? (mm => mm.dispose());
+         for (const am of Qm) xm(am);
+         mm.length = 0
+       }
+       get Pxm() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let mm = 0; mm < this.meshes.length; mm++) {
+           const xm = this.meshes[mm].geometry;
+           xm && xm.clearCachedData()
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10413-L10414` → after: `L31515-L31533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31515-L31533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31515-L31533) · [Before (L10413-L10414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10413-L10414)

```diff
-       get timer() {
-         return this.service.state.context.timer
+       getWorldExtends(mm) {
+         const xm = new Km.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Qm = new Km.n(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         mm = mm || (() => !0);
+         const am = this.meshes.filter(mm);
+         for (const Xm of am) {
+           if (Xm.computeWorldMatrix(!0), !Xm.uxm || 0 === Xm.uxm.length || Xm.infiniteDistance) continue;
+           const mm = Xm.getBoundingInfo(),
+             am = mm.boundingBox.minimumWorld,
+             Om = mm.boundingBox.maximumWorld;
+           Km.n.CheckExtends(am, xm, Qm), Km.n.CheckExtends(Om, xm, Qm)
+         }
+         return xm.x === Number.MAX_VALUE ? {
+           min: Km.n.Zero(),
+           max: Km.n.Zero()
+         } : {
+ ... (3 more added lines; see GitHub link above)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10416-L10417` → after: `L31535-L31536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31535-L31536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31535-L31536) · [Before (L10416-L10417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10416-L10417)

```diff
-       on(hh, bh) {
-         return this.emitter.on(hh, bh), this
+       createPickingRay(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10419-L10420` → after: `L31538-L31539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31538-L31539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31538-L31539) · [Before (L10419-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10419-L10420)

```diff
-       off(hh, bh) {
-         return this.emitter.off(hh, bh), this
+       createPickingRayToRef(mm, xm, Qm, am, Xm) {
+         throw (0, Am.j)("Ray")
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10422-L10430` → after: `L31541-L31542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31541-L31542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31541-L31542) · [Before (L10422-L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10422-L10430)

```diff
-       setConfig(hh) {
-         Object.keys(hh).forEach((bh => {
-           hh[bh], this.config[bh] = hh[bh]
-         })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof hh.speed && this.speedService.send({
-           type: "SET_SPEED",
-           payload: {
-             speed: hh.speed
-           }
-         }), "undefined" !== typeof hh.mouseTail && (!1 === hh.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail … [truncated]
+       createPickingRayInCameraSpace(mm, xm, Qm) {
+         throw (0, Am.j)("Ray")
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10432-L10439` → after: `L31544-L31545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31544-L31545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31544-L31545) · [Before (L10432-L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10432-L10439)

```diff
-       getMetaData() {
-         const hh = this.service.state.context.events[0],
-           bh = this.service.state.context.events[this.service.state.context.events.length - 1];
-         return {
-           startTime: hh.timestamp,
-           endTime: bh.timestamp,
-           totalTime: bh.timestamp - hh.timestamp
-         }
+       createPickingRayInCameraSpaceToRef(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10441-L10442` → after: `L31547-L31549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31547-L31549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31547-L31549) · [Before (L10441-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10441-L10442)

```diff
-       getCurrentTime() {
-         return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
+       wF(mm, xm, Qm, am, Xm, Om) {
+         const nm = (0, Am.j)("Ray", !0);
+         return nm && xQ.c.Warn(nm), new Fm.d
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10444-L10449` → after: `L31551-L31553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31551-L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31551-L31553) · [Before (L10444-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10444-L10449)

```diff
-       getTimeOffset() {
-         const {
-           baselineTime: hh,
-           events: bh
-         } = this.service.state.context;
-         return hh - bh[0].timestamp
+       pickWithBoundingInfo(mm, xm, Qm, am, Xm) {
+         const Om = (0, Am.j)("Ray", !0);
+         return Om && xQ.c.Warn(Om), new Fm.d
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10451-L10452` → after: `L31555-L31556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31555-L31556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31555-L31556) · [Before (L10451-L10452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10451-L10452)

```diff
-       getMirror() {
-         return this.mirror
+       pickWithRay(mm, xm, Qm, am) {
+         throw (0, Am.j)("Ray")
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10454-L10464` → after: `L31558-L31559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31558-L31559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31558-L31559) · [Before (L10454-L10464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10454-L10464)

```diff
-       play() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         var bh, Bh;
-         this.service.state.matches("paused") || this.service.send({
-           type: "PAUSE"
-         }), this.service.send({
-           type: "PLAY",
-           payload: {
-             timeOffset: hh
-           }
-         }), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.remove("rrweb-paused"), this.emitter.emit(gO.Start)
+       multiPick(mm, xm, Qm, am, Xm) {
+         throw (0, Am.j)("Ray")
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10466-L10472` → after: `L31561-L31562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31561-L31562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31561-L31562) · [Before (L10466-L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10466-L10472)

```diff
-       pause(hh) {
-         var bh, Bh;
-         void 0 === hh && this.service.state.matches("playing") && this.service.send({
-           type: "PAUSE"
-         }), "number" === typeof hh && (this.play(hh), this.service.send({
-           type: "PAUSE"
-         })), null == (Bh = null == (bh = this.iframe.contentDocument) ? void 0 : bh.getElementsByTagName("html")[0]) || Bh.classList.add("rrweb-paused"), this.emitter.emit(gO.Pause)
+       multiPickWithRay(mm, xm, Qm) {
+         throw (0, Am.j)("Ray")
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10474-L10476` → after: `L31564-L31565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31564-L31565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31564-L31565) · [Before (L10474-L10476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10474-L10476)

```diff
-       resume() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(hh), this.emitter.emit(gO.Resume)
+       setPointerOverMesh(mm, xm, Qm) {
+         this._inputManager.setPointerOverMesh(mm, xm, Qm)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10478-L10479` → after: `L31567-L31568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31567-L31568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31567-L31568) · [Before (L10478-L10479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10478-L10479)

```diff
-       destroy() {
-         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gO.Destroy)
+       getPointerOverMesh() {
+         return this._inputManager.getPointerOverMesh()
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10481-L10487` → after: `L31570-L31577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31570-L31577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31570-L31577) · [Before (L10481-L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10481-L10487)

```diff
-       startLive(hh) {
-         this.service.send({
-           type: "TO_LIVE",
-           payload: {
-             baselineTime: hh
-           }
-         })
+       _rebuildGeometries() {
+         for (const mm of this.geometries) mm._rebuild();
+         for (const mm of this.meshes) mm._rebuild();
+         this.postProcessManager && this.postProcessManager._rebuild();
+         for (const mm of this._components) mm.rebuild();
+         for (const mm of this.particleSystems) mm.rebuild();
+         if (this.spriteManagers)
+           for (const mm of this.spriteManagers) mm.rebuild()
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10489-L10496` → after: `L31579-L31581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31579-L31581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31579-L31581) · [Before (L10489-L10496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10489-L10496)

```diff
-       addEvent(hh) {
-         const bh = this.config.unpackFn ? this.config.unpackFn(hh) : hh;
-         vZ(bh) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
-           type: "ADD_EVENT",
-           payload: {
-             event: bh
-           }
-         })))
+       _rebuildTextures() {
+         for (const mm of this.textures) mm._rebuild(!0);
+         this.markAllMaterialsAsDirty(1)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10498-L10499` → after: `L31583-L31590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31583-L31590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31583-L31590) · [Before (L10498-L10499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10498-L10499)

```diff
-       enableInteract() {
-         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
+       _getByTags(mm, xm, Qm) {
+         if (void 0 === xm) return mm;
+         const am = [];
+         for (const Xm in mm) {
+           const Om = mm[Xm];
+           cm.b && cm.b.MatchesQuery(Om, xm) && (!Qm || Qm(Om)) && am.push(Om)
+         }
+         return am
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10501-L10502` → after: `L31592-L31593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31592-L31593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31592-L31593) · [Before (L10501-L10502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10501-L10502)

```diff
-       disableInteract() {
-         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
+       getMeshesByTags(mm, xm) {
+         return this._getByTags(this.meshes, mm, xm)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10504-L10505` → after: `L31595-L31596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31595-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31595-L31596) · [Before (L10504-L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10504-L10505)

```diff
-       resetCache() {
-         this.cache = MB()
+       getCamerasByTags(mm, xm) {
+         return this._getByTags(this.cameras, mm, xm)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10507-L10555` → after: `L31598-L31599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31598-L31599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31598-L31599) · [Before (L10507-L10555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10507-L10555)

```diff
-       setupDom() {
-         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
-           var bh;
-           if (!hh.root.isConnected) throw new Error(EB);
-           const Bh = hh.root.ownerDocument.createElement("iframe");
-           for (const [Vh, kh] of Object.entries(hh.iframeAttributes || {})) "sandbox" !== Vh && Bh.setAttribute(Vh, kh);
-           Bh.setAttribute("sandbox", "allow-same-origin"), hh.root.appendChild(Bh);
-           const xh = Bh.contentDocument;
-           if (!xh || !Bh.contentWindow) throw null == (bh = Bh.parentNode) || bh.removeChild(Bh), new Error(EB);
-           return uB.add(xh), Bh
-         }({
-           root: this.wrapper
-         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Iv(this.iframe.contentWindow, this.iframe.contentDocument), TO(this.iframe.contentWindow))
-       }
-       rebuildFullSnapshot(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (33 more removed lines; see GitHub link above)
+       getLightsByTags(mm, xm) {
+         return this._getByTags(this.lights, mm, xm)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10557-L10575` → after: `L31601-L31602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31601-L31602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31601-L31602) · [Before (L10557-L10575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10557-L10575)

```diff
-       insertStyleRules(hh, bh) {
-         var Bh;
-         const xh = (Vh = this.config.blockClass, [`.${Vh} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
-         var Vh;
-         if (this.config.pauseAnimation && xh.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), xh.length)
-           if (this.usingVirtualDom) {
-             const Bh = this.virtualDom.createElement("style");
-             this.virtualDom.mirror.add(Bh, qk(Bh, this.virtualDom.unserializedId)), hh.insertBefore(Bh, bh), Bh.rules.push({
-               source: IO.StyleSheetRule,
-               adds: xh.map(((hh, bh) => ({
-                 rule: hh,
-                 index: bh
-               })))
-             })
-           } else {
-             const Vh = document.createElement("style");
- ... (3 more removed lines; see GitHub link above)
+       getMaterialByTags(mm, xm) {
+         return this._getByTags(this.materials, mm, xm).concat(this._getByTags(this.multiMaterials, mm, xm))
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10577-L10619` → after: `L31604-L31605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31604-L31605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31604-L31605) · [Before (L10577-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10577-L10619)

```diff
-       attachDocumentToIframe(hh, bh) {
-         const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
-           xh = [],
-           Vh = new Set,
-           kh = (hh, kh) => {
-             "DIALOG" === hh.nodeName && Vh.add(hh), this.collectIframeAndAttachDocument(xh, hh);
-             const Oh = Bh.getMeta(hh);
-             if ((null == Oh ? void 0 : Oh.type) === FO.Element && "HTML" === (null == Oh ? void 0 : Oh.tagName.toUpperCase())) {
-               const {
-                 documentElement: hh,
-                 head: Bh
-               } = bh.contentDocument;
-               this.insertStyleRules(hh, Bh)
-             }
-             if (!this.usingVirtualDom)
-               for (const bh of this.config.plugins || []) bh.onBuild && bh.onBuild(hh, {
- ... (27 more removed lines; see GitHub link above)
+       getTransformNodesByTags(mm, xm) {
+         return this._getByTags(this.transformNodes, mm, xm)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10621-L10653` → after: `L31607-L31611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31607-L31611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31607-L31611) · [Before (L10621-L10653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10621-L10653)

```diff
-       waitForStylesheetLoad() {
-         var hh;
-         const bh = null == (hh = this.iframe.contentDocument) ? void 0 : hh.head;
-         if (bh) {
-           const hh = new Set;
-           let Bh, xh = this.service.state;
-           const Vh = () => {
-             xh = this.service.state
-           };
-           this.emitter.on(gO.Start, Vh), this.emitter.on(gO.Pause, Vh);
-           const kh = () => {
-             this.emitter.off(gO.Start, Vh), this.emitter.off(gO.Pause, Vh)
-           };
-           bh.querySelectorAll('link[rel="stylesheet"]').forEach((bh => {
-             bh.sheet || (hh.add(bh), bh.addEventListener("load", (() => {
-               hh.delete(bh), 0 === hh.size && -1 !== Bh && (xh.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gO.LoadStylesheetEnd), Bh && clearTimeout(Bh), kh())
- ... (17 more removed lines; see GitHub link above)
+       setRenderingOrder(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(mm, xm, Qm, am)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10655-L10661` → after: `L31613-L31616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31613-L31616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31613-L31616) · [Before (L10655-L10661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10655-L10661)

```diff
-       preloadImages(hh, bh) {
-         if ("drawImage" === hh.property && "string" === typeof hh.args[0] && !this.imageMap.has(bh)) {
-           const hh = document.createElement("canvas"),
-             bh = hh.getContext("2d"),
-             Bh = null == bh ? void 0 : bh.createImageData(hh.width, hh.height);
-           null == bh || bh.putImageData(Bh, 0, 0)
-         }
+       setRenderingAutoClearDepthStencil(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(mm, xm, Qm, am)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10663-L10687` → after: `L31618-L31619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31618-L31619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31618-L31619) · [Before (L10663-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10663-L10687)

```diff
-       async deserializeAndPreloadCanvasEvents(hh, bh) {
-         if (!this.canvasEventMap.has(bh)) {
-           const Bh = {
-             isUnchanged: !0
-           };
-           if ("commands" in hh) {
-             const xh = await Promise.all(hh.commands.map((async hh => {
-               const bh = await Promise.all(hh.args.map(Mv(this.imageMap, null, Bh)));
-               return {
-                 ...hh,
-                 args: bh
-               }
-             })));
-             !1 === Bh.isUnchanged && this.canvasEventMap.set(bh, {
-               ...hh,
-               commands: xh
- ... (9 more removed lines; see GitHub link above)
+       getAutoClearDepthStencilSetup(mm) {
+         return this._renderingManager.getAutoClearDepthStencilSetup(mm)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10689-L10833` → after: `L31621-L31656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31621-L31656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31621-L31656) · [Before (L10689-L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10689-L10833)

```diff
-       applyIncremental(hh, bh) {
-         var Bh, xh, Vh;
-         const {
-           data: kh
-         } = hh;
-         switch (kh.source) {
-           case IO.Mutation:
-             try {
-               this.applyMutation(kh, bh)
-             } catch (Oh) {
-               this.warn(`Exception in mutation ${Oh.message||Oh}`, kh)
-             }
-             break;
-           case IO.Drag:
-           case IO.TouchMove:
-           case IO.MouseMove:
- ... (129 more removed lines; see GitHub link above)
+       _forceBlockMaterialDirtyMechanism(mm) {
+         this._blockMaterialDirtyMechanism = mm
+       }
+       get blockMaterialDirtyMechanism() {
+         return this._blockMaterialDirtyMechanism
+       }
+       set blockMaterialDirtyMechanism(mm) {
+         this._blockMaterialDirtyMechanism !== mm && (this._blockMaterialDirtyMechanism = mm, mm || this.markAllMaterialsAsDirty(127))
+       }
+       markAllMaterialsAsDirty(mm, xm) {
+         if (!this._blockMaterialDirtyMechanism)
+           for (const Qm of this.materials) xm && !xm(Qm) || Qm.markAsDirty(mm)
+       }
+       _loadFile(mm, xm, Qm, am, Xm, Om, nm) {
+         const gm = (0, Lm.m)(mm, xm, Qm, am ? this.offlineProvider : void 0, Xm, Om, nm);
+         return this._activeRequests.push(gm), gm.onCompleteObservable.add((mm => {
+ ... (20 more added lines; see GitHub link above)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10835-L10849` → after: `L31658-L31661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31658-L31661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31658-L31661) · [Before (L10835-L10849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10835-L10849)

```diff
-               const hh = new FontFace(kh.family, kh.buffer ? new Uint8Array(JSON.parse(kh.fontSource)) : kh.fontSource, kh.descriptors);
-               null == (Vh = this.iframe.contentDocument) || Vh.fonts.add(hh)
-             } catch (Oh) {
-               this.warn(Oh)
-             }
-             break;
-           case IO.Selection:
-             if (bh) {
-               this.lastSelectionData = kh;
-               break
-             }
-             this.applySelection(kh);
-             break;
-           case IO.AdoptedStyleSheet:
-             this.usingVirtualDom ? this.adoptedStyleSheets.push(kh) : this.applyAdoptedStyleSheet(kh)
+               await Om
+             } catch {}
+             this._delayedFileRequests?.delete(am)
+           })(), this._delayedFileRequests.set(am, Xm)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L10852-L11020` → after: `L31665-L31669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31665-L31669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31665-L31669) · [Before (L10852-L11020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L10852-L11020)

```diff
-       applyMutation(hh, bh) {
-         if (this.config.useVirtualDom && !this.usingVirtualDom && bh && (this.usingVirtualDom = !0, Fk(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
-           for (const Zh in this.legacy_missingNodeRetryMap) try {
-             const hh = this.legacy_missingNodeRetryMap[Zh],
-               bh = gk(hh.node, this.virtualDom, this.mirror);
-             bh && (hh.node = bh)
-           } catch (vh) {
-             this.warn(vh)
-           }
-         const Bh = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
-         hh.removes = hh.removes.filter((bh => !!Bh.getNode(bh.id) || (this.warnNodeNotFound(hh, bh.id), !1))), hh.removes.forEach((bh => {
-           var xh;
-           const Vh = Bh.getNode(bh.id);
-           if (!Vh) return;
-           let kh = Bh.getNode(bh.parentId);
-           if (!kh) return this.warnNodeNotFound(hh, bh.parentId);
- ... (153 more removed lines; see GitHub link above)
+       _requestFile(mm, xm, Qm, am, Xm, Om, nm) {
+         const gm = (0, Lm.x)(mm, xm, Qm, am ? this.offlineProvider : void 0, Xm, Om, nm);
+         return this._activeRequests.push(gm), gm.onCompleteObservable.add((mm => {
+           this._activeRequests.splice(this._activeRequests.indexOf(mm), 1)
+         })), gm
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11022-L11043` → after: `L31671-L31678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31671-L31678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31671-L31678) · [Before (L11022-L11043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11022-L11043)

```diff
-       applyScroll(hh, bh) {
-         var Bh, xh;
-         const Vh = this.mirror.getNode(hh.id);
-         if (!Vh) return this.debugNodeNotFound(hh, hh.id);
-         const kh = this.mirror.getMeta(Vh);
-         if (Vh === this.iframe.contentDocument) null == (Bh = this.iframe.contentWindow) || Bh.scrollTo({
-           top: hh.y,
-           left: hh.x,
-           behavior: bh ? "auto" : "smooth"
-         });
-         else if ((null == kh ? void 0 : kh.type) === FO.Document) null == (xh = Vh.defaultView) || xh.scrollTo({
-           top: hh.y,
-           left: hh.x,
-           behavior: bh ? "auto" : "smooth"
-         });
-         else try {
- ... (6 more removed lines; see GitHub link above)
+       async _requestFileAsync(mm, xm, Qm, am, Xm) {
+         return await new Promise(((Om, nm) => {
+           this._requestFile(mm, (mm => {
+             Om(mm)
+           }), xm, Qm, am, (mm => {
+             nm(mm)
+           }), Xm)
+         }))
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11045-L11050` → after: `L31680-L31684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31680-L31684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31680-L31684) · [Before (L11045-L11050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11045-L11050)

```diff
-       applyInput(hh) {
-         const bh = this.mirror.getNode(hh.id);
-         if (!bh) return this.debugNodeNotFound(hh, hh.id);
-         try {
-           bh.checked = hh.isChecked, bh.value = hh.text
-         } catch (Bh) {}
+       _readFile(mm, xm, Qm, am, Xm) {
+         const Om = (0, Lm.t)(mm, xm, Qm, am, Xm);
+         return this._activeRequests.push(Om), Om.onCompleteObservable.add((mm => {
+           this._activeRequests.splice(this._activeRequests.indexOf(mm), 1)
+         })), Om
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11052-L11076` → after: `L31686-L31691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31686-L31691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31686-L31691) · [Before (L11052-L11076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11052-L11076)

```diff
-       applySelection(hh) {
-         try {
-           const bh = new Set,
-             Bh = hh.eW.map((hh => {
-               let {
-                 start: Bh,
-                 startOffset: xh,
-                 end: Vh,
-                 endOffset: kh
-               } = hh;
-               const Oh = this.mirror.getNode(Bh),
-                 vh = this.mirror.getNode(Vh);
-               if (!Oh || !vh) return;
-               const Zh = new Range;
-               Zh.setStart(Oh, xh), Zh.setEnd(vh, kh);
-               const Rh = Oh.ownerDocument,
- ... (9 more removed lines; see GitHub link above)
+       async _readFileAsync(mm, xm, Qm) {
+         return await new Promise(((am, Xm) => {
+           this._readFile(mm, (mm => {
+             am(mm)
+           }), xm, Qm, (mm => {
+             Xm(mm)
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11078` → after: `L31693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31693) · [Before (L11078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11078)

```diff
-         } catch (bh) {}
+         }))
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11080-L11122` → after: `L31695-L31696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31695-L31696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31695-L31696) · [Before (L11080-L11122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11080-L11122)

```diff
-       applyStyleSheetMutation(hh) {
-         var bh;
-         let Bh = null;
-         hh.styleId ? Bh = this.styleMirror.getStyle(hh.styleId) : hh.id && (Bh = (null == (bh = this.mirror.getNode(hh.id)) ? void 0 : bh.sheet) || null), Bh && (hh.source === IO.StyleSheetRule ? this.applyStyleSheetRule(hh, Bh) : hh.source === IO.StyleDeclaration && this.applySt … [truncated]
-       }
-       applyStyleSheetRule(hh, bh) {
-         var Bh, xh, Vh, kh;
-         if (null == (Bh = hh.adds) || Bh.forEach((hh => {
-             let {
-               rule: Bh,
-               index: xh
-             } = hh;
-             try {
-               if (Array.isArray(xh)) {
-                 const {
-                   positions: hh,
- ... (27 more removed lines; see GitHub link above)
+       getPerfCollector() {
+         throw (0, Am.j)("performanceViewerSceneExtension")
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11124-L11132` → after: `L31698-L31699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31698-L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31698-L31699) · [Before (L11124-L11132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11124-L11132)

```diff
-       applyStyleDeclaration(hh, bh) {
-         if (hh.set) {
-           const Bh = wO(bh.rules, hh.index);
-           (null == Bh ? void 0 : Bh.style) && Bh.style.setProperty(hh.set.property, hh.set.value, hh.set.priority)
-         }
-         if (hh.remove) {
-           const Bh = wO(bh.rules, hh.index);
-           (null == Bh ? void 0 : Bh.style) && Bh.style.removeProperty(hh.remove.property)
-         }
+       setActiveCameraByID(mm) {
+         return this.setActiveCameraById(mm)
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11134-L11154` → after: `L31701-L31702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31701-L31702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31701-L31702) · [Before (L11134-L11154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11134-L11154)

```diff
-       applyAdoptedStyleSheet(hh) {
-         var bh;
-         const Bh = this.mirror.getNode(hh.id);
-         if (!Bh) return;
-         null == (bh = hh.styles) || bh.forEach((hh => {
-           var bh;
-           let xh = null,
-             Vh = null;
-           if (mO(Bh) ? Vh = (null == (bh = Bh.ownerDocument) ? void 0 : bh.defaultView) || null : "#document" === Bh.nodeName && (Vh = Bh.defaultView), Vh) try {
-             xh = new Vh.CSSStyleSheet, this.styleMirror.add(xh, hh.styleId), this.applyStyleSheetRule({
-               source: IO.StyleSheetRule,
-               adds: hh.rules
-             }, xh)
-           } catch (kh) {}
-         }));
-         let xh = 0;
- ... (5 more removed lines; see GitHub link above)
+       getMaterialByID(mm) {
+         return this.getMaterialById(mm)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11156-L11201` → after: `L31704-L31705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31704-L31705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31704-L31705) · [Before (L11156-L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11156-L11201)

```diff
-       legacy_resolveMissingNode(hh, bh, Bh, xh) {
-         const {
-           previousId: Vh,
-           nextId: kh
-         } = xh, Oh = Vh && hh[Vh], vh = kh && hh[kh];
-         if (Oh) {
-           const {
-             node: xh,
-             mutation: Vh
-           } = Oh;
-           bh.insertBefore(xh, Bh), delete hh[Vh.node.id], delete this.legacy_missingNodeRetryMap[Vh.node.id], (Vh.previousId || Vh.nextId) && this.legacy_resolveMissingNode(hh, bh, xh, Vh)
-         }
-         if (vh) {
-           const {
-             node: xh,
-             mutation: Vh
- ... (30 more removed lines; see GitHub link above)
+       getLastMaterialByID(mm) {
+         return this.getLastMaterialById(mm)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11203-L11209` → after: `L31707-L31708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31707-L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31707-L31708) · [Before (L11203-L11209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11203-L11209)

```diff
-       hoverElements(hh) {
-         var bh;
-         null == (bh = this.lastHoveredRootNode || this.iframe.contentDocument) || bh.querySelectorAll(".\\:hover").forEach((hh => {
-           hh.classList.remove(":hover")
-         })), this.lastHoveredRootNode = hh.getRootNode();
-         let Bh = hh;
-         for (; Bh;) Bh.classList && Bh.classList.add(":hover"), Bh = Bh.parentElement
+       getTextureByUniqueID(mm) {
+         return this.getTextureByUniqueId(mm)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11211-L11212` → after: `L31710-L31711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31710-L31711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31710-L31711) · [Before (L11211-L11212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11211-L11212)

```diff
-       isUserInteraction(hh) {
-         return hh.type === dO.IncrementalSnapshot && (hh.data.source > IO.Mutation && hh.data.source <= IO.Input)
+       getCameraByID(mm) {
+         return this.getCameraById(mm)
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11214-L11219` → after: `L31713-L31714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31713-L31714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31713-L31714) · [Before (L11214-L11219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11214-L11219)

```diff
-       backToNormal() {
-         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
-           type: "BACK_TO_NORMAL"
-         }), this.emitter.emit(gO.SkipEnd, {
-           speed: this.speedService.state.context.normalSpeed
-         }))
+       getCameraByUniqueID(mm) {
+         return this.getCameraByUniqueId(mm)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11221-L11222` → after: `L31716-L31717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31716-L31717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31716-L31717) · [Before (L11221-L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11221-L11222)

```diff
-       warnNodeNotFound(hh, bh) {
-         this.warn(`Node with id '${bh}' not found. `, hh)
+       getBoneByID(mm) {
+         return this.getBoneById(mm)
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11224-L11225` → after: `L31719-L31720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31719-L31720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31719-L31720) · [Before (L11224-L11225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11224-L11225)

```diff
-       warnCanvasMutationFailed(hh, bh) {
-         this.warn("Has error on canvas update", bh, "canvas mutation:", hh)
+       getLightByID(mm) {
+         return this.getLightById(mm)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11227-L11228` → after: `L31722-L31723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31722-L31723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31722-L31723) · [Before (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11227-L11228)

```diff
-       debugNodeNotFound(hh, bh) {
-         this.debug(`Node with id '${bh}' not found. `, hh)
+       getLightByUniqueID(mm) {
+         return this.getLightByUniqueId(mm)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11230-L11234` → after: `L31725-L31726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31725-L31726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31725-L31726) · [Before (L11230-L11234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11230-L11234)

```diff
-       warn() {
-         if (this.config.showWarning) {
-           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-           this.config.logger.warn(kZ, ...bh)
-         }
+       getParticleSystemByID(mm) {
+         return this.getParticleSystemById(mm)
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11236-L11239` → after: `L31728-L31786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31728-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31728-L31786) · [Before (L11236-L11239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11236-L11239)

```diff
-       debug() {
-         if (this.config.showDebug) {
-           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-           this.config.logger.log(kZ, ...bh)
+       getGeometryByID(mm) {
+         return this.getGeometryById(mm)
+       }
+       getMeshByID(mm) {
+         return this.getMeshById(mm)
+       }
+       getMeshByUniqueID(mm) {
+         return this.getMeshByUniqueId(mm)
+       }
+       getLastMeshByID(mm) {
+         return this.getLastMeshById(mm)
+       }
+       getMeshesByID(mm) {
+         return this.getMeshesById(mm)
+       }
+       getTransformNodeByID(mm) {
+ ... (43 more added lines; see GitHub link above)
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L11243-L11249` → after: `L31852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR31852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L31852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L31852) · [Before (L11243-L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L11243-L11249)

```diff
-     const {
-       addCustomEvent: RZ
-     } = dv, {
-       freezePage: nZ
-     } = dv, {
-       takeFullSnapshot: oZ
-     } = dv
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/341.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/341.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/341.js#L4)

```diff
-   44324: (hh, bh, Bh) => {
+   44276: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/341.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/341.js#L6)

```diff
-       PRESET_SOURCES: () => xh
+       default: () => EQ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L9-L15` → after: `L1150-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1150-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/341.js#L1150-L1161) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/341.js#L9-L15)

```diff
-       low: {
-         "clouds.wgsl": "// Clouds: a layer of pixelated clouds as blocks, high above the camera,\n// drifting.\n\n#ifdef CLOUDS\n// Each cloud texel's density minus CLOUD_THRESHOLD, so cloud is above 0. The\n// engine bakes it once into a repeating tile, which bloxdCloudTexel rea … [truncated]
-         "common.wgsl": "// Helpers the light and water share.\n\nconst BLOCK_TEXELS = 8.0;        // Texels along a block's texture.\n\n// Relative luminance (apparent brightness).\nfn luma(colour: vec3f) -> f32 {\n    return dot(colour, vec3f(0.2126, 0.7152, 0.0722));\n}\n\n// T … [truncated]
-         "light.wgsl": "// Light and colour for terrain and models, which water builds on. We\n// re-weight and tint the game's light, add shadows, then grade the colour.\n\n// ---- Shadows\n\n#ifdef SHADOWS\n// How much of the sun or moon reaches the fragment past what's in its w … [truncated]
-         "pack.json": '{ "apiVersion": 5, "name": "Low Preset", "author": "Bloxd" }\n',
-         "pack.wgsl": "// Low: shade under cover, and deep water with bright crests, without\n// reflections, glints or foam. Ice is lit like other blocks, and there are no\n// clouds.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n// #define SHADOW … [truncated]
-         "water.wgsl": "// Water: one deep colour, turning towards CREST_TINT on the crests of a\n// swell, a cross swell and chop, which each move their own way. One read of\n// the engine's noise bends the swells, shifts them in patches and makes the\n// chop, so no crest runs s … [truncated]
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
+         }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L17-L26` → after: `L1163-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1163-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/341.js#L1163-L1167) · [Before (L17-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/341.js#L17-L26)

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
+       wx = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/341.js` (Changed code · before: `L28-L37` → after: `L1169-L2614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07bR1169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c662c0ed2c173a7ef050b9377c76d6605ac48c9feedf84725f14016205d4f07b) · [After (L1169-L2614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/341.js#L1169-L2614) · [Before (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/341.js#L28-L37)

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
+       Ix = "(min-width: 0px)",
+       Ex = "(not (min-width: 0px))",
+       Bx = /@media\b[^{;]*/gi,
+       px = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       lx = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       Mx = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function ix(mm) {
+       const xm = mm.attributes,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.rel,
+         am = null === xm || void 0 === xm ? void 0 : xm.href;
+       return "link" === mm.tagName && "string" === typeof Qm && Qm.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof am ? am : null
+     }
+ 
+     function Wx(mm) {
+       const xm = new Map;
+ ... (1430 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/342.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/342.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/342.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/342.js#L1)

```diff
- /*! For license information please see vzkonn.342.dd6406d1.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.342.c4914fc2.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L5-L24` → after: `L5-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L5-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L10) · [Before (L5-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/342.js#L5-L24)

```diff
-   44332: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       FirebaseError: () => xh.e,
-       SDK_VERSION: () => xh.h,
-       _DEFAULT_ENTRY_NAME: () => xh.l,
-       _addComponent: () => xh.p,
-       _addOrOverwriteComponent: () => xh.t,
-       _apps: () => xh.w,
-       _clearComponents: () => xh.x,
-       _components: () => xh.B,
-       _getProvider: () => xh.D,
-       _registerComponent: () => xh.G,
-       _removeServiceInstance: () => xh.H,
-       deleteApp: () => xh.K,
-       getApp: () => xh.P,
-       getApps: () => xh.N,
- ... (4 more removed lines; see GitHub link above)
+   44278: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => dn,
+       e: () => sn,
+       g: () => Gn,
+       h: () => KY
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/342.js` (Changed code · before: `L26-L27` → after: `L12-L11249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9d4d173c8b4971a27d1a35670a7f74ac2e2fceb714648b5809b0923f72d10ab1) · [After (L12-L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/342.js#L12-L11249) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/342.js#L26-L27)

```diff
-     var xh = Bh(44341);
-     (0, xh.W)("firebase", "9.23.0", "app")
+     var am, Xm = Object.defineProperty,
+       Om = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? Xm(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
+       nm = Object.defineProperty,
+       gm = (mm, xm, Qm) => ((mm, xm, Qm) => xm in mm ? nm(mm, xm, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Qm
+       }) : mm[xm] = Qm)(mm, "symbol" !== typeof xm ? xm + "" : xm, Qm),
+       Ym = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(Ym || {});
+     const cm = {
+ ... (11222 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 1. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L5-L30` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/343.js#L4-L6) · [Before (L5-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/343.js#L5-L30)

```diff
-   44351: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => Sh,
-       D: () => Lh,
-       F: () => Jh,
-       H: () => oh,
-       L: () => nh,
-       O: () => Wh,
-       P: () => ch,
-       R: () => Hh,
-       T: () => fh,
-       V: () => Qh,
-       Z: () => Kh,
-       b: () => Th,
-       bb: () => mh,
-       db: () => th,
- ... (10 more removed lines; see GitHub link above)
+   44308: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       PRESET_SOURCES: () => am
```
