# Changed — Bundle Modifications Report (Part 027 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `27 / 87` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1979` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L126) · [Before (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1979)

```diff
-               isNaN(gV) && (gV = 0), isNaN(YV) && (YV = 0), isNaN(wV) && (wV = 0), 0 === VV.type && (gV /= 255, YV /= 255, wV /= 255), VV.gammaSpace && (gV = Math.pow((0, iV.d)(gV), fV.g), YV = Math.pow((0, iV.d)(YV), fV.g), wV = Math.pow((0, iV.d)(wV), fV.g));
+               isNaN(zi) && (zi = 0), isNaN(Yi) && (Yi = 0), isNaN(di) && (di = 0), 0 === ii.type && (zi /= 255, Yi /= 255, di /= 255), ii.gammaSpace && (zi = Math.pow((0, Ri.d)(zi), mi.i), Yi = Math.pow((0, Ri.d)(Yi), mi.i), di = Math.pow((0, Ri.d)(di), mi.i));
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1988` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L135) · [Before (L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1988)

```diff
-               const OV = new KV.c(gV, YV, wV);
+               const Oi = new li.b(zi, Yi, di);
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1995` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L142) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1995)

```diff
-         return kV.scaleInPlace(LV), kV.convertIncidentRadianceToIrradiance(), kV.convertIrradianceToLambertianRadiance(), lV.h.FromHarmonics(kV)
+         return ei.scaleInPlace(Di), ei.convertIncidentRadianceToIrradiance(), ei.convertIrradianceToLambertianRadiance(), Wi.g.FromHarmonics(ei)
```

#### 9. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L1998` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L145) · [Before (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L1998)

```diff
-     IV._FileFaces = [new yV("right", new kV.q(1, 0, 0), new kV.q(0, 0, -1), new kV.q(0, -1, 0)), new yV("left", new kV.q(-1, 0, 0), new kV.q(0, 0, 1), new kV.q(0, -1, 0)), new yV("up", new kV.q(0, 1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, 1)), new yV("down", new kV.q(0, -1, 0), ne … [truncated]
+     Ii._FileFaces = [new Gi("right", new ei.p(1, 0, 0), new ei.p(0, 0, -1), new ei.p(0, -1, 0)), new Gi("left", new ei.p(-1, 0, 0), new ei.p(0, 0, 1), new ei.p(0, -1, 0)), new Gi("up", new ei.p(0, 1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, 1)), new Gi("down", new ei.p(0, -1, 0), ne … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2000-L2008` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L147-L149) · [Before (L2000-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2000-L2008)

```diff
-   54883: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       Dispose: () => YV,
-       DumpData: () => gV,
-       DumpDataAsync: () => eV,
-       DumpFramebuffer: () => RV,
-       DumpTools: () => wV,
-       EncodeImageAsync: () => jV,
-       RegisterDumpTools: () => OV
+   55161: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       DDSTools: () => Zi
```

#### 11. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2010-L2048` → after: `L151-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L151-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L151-L190) · [Before (L2010-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2010-L2048)

```diff
-     var kV = FV(43514),
-       iV = FV(54876),
-       lV = FV(43599),
-       fV = FV(43487),
-       KV = FV(43321),
-       yV = FV(43335),
-       IV = FV(43568),
-       dV = FV(43523);
-     let XV = null;
-     async function MV() {
-       return XV || (XV = async function() {
-         const VV = KV.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         VV instanceof OffscreenCanvas && yV.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: GV
-         } = await Promise.resolve().then((() => FV(43328)));
- ... (23 more removed lines; see GitHub link above)
+     var ei = Ui(43429),
+       Ri = Ui(43288),
+       Wi = Ui(55166),
+       mi = Ui(43527);
+     const li = 131072,
+       Gi = 131072;
+ 
+     function Ii(ii) {
+       return ii.charCodeAt(0) + (ii.charCodeAt(1) << 8) + (ii.charCodeAt(2) << 16) + (ii.charCodeAt(3) << 24)
+     }
+     const vi = Ii("DXT1"),
+       Si = Ii("DXT3"),
+       Pi = Ii("DXT5"),
+       Di = Ii("DX10");
+     class Zi {
+       static GetDDSInfo(ii) {
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2050-L2054` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L192-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L192-L211) · [Before (L2050-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2050-L2054)

```diff
-           canvas: VV,
-           dumpEngine: {
-             engine: kV,
-             renderer: lV,
-             wrapper: IV
+           width: ui[4],
+           height: ui[3],
+           mipmapCount: ei,
+           isFourCC: 4 === (4 & ui[20]),
+           isRGB: 64 === (64 & ui[20]),
+           isLuminance: (ui[20] & Gi) === Gi,
+           isCube: 512 === (512 & ui[28]),
+           isCompressed: Ri === vi || Ri === Si || Ri === Pi,
+           dxgiFormat: Wi,
+           textureType: mi
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
+         const li = new Float32Array(ei),
+           Gi = new Uint16Array(Ri, Ui);
+         let Ii = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2057-L2072` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L227-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L227-L239) · [Before (L2057-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2057-L2072)

```diff
-       }()), await XV
-     }
-     let LV = (() => {
-       var VV;
-       let GV, FV = [];
-       return VV = class {
-         static async EncodeImageAsync(VV, GV, FV, kV, iV, fV) {
-           const KV = await MV(),
-             yV = KV.dumpEngine;
-           yV.engine.setSize(GV, FV, !0);
-           const IV = yV.engine.createRawTexture(VV, GV, FV, 5, !1, !iV, 1);
-           return yV.renderer.setViewport(), yV.renderer.applyEffectWrapper(yV.wrapper), yV.wrapper.effect._bindTexture("textureSampler", IV), yV.renderer.draw(), IV.dispose(), await new Promise(((VV, GV) => {
-             lV.f.ToBlob(KV.canvas, (FV => {
-               FV ? VV(FV) : GV(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), kV, fV)
-           }))
+         return new Uint16Array(Ri, Ui, ei)
+       }
+       static _GetFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
+         if (Zi.StoreLODInAlphaChannel) {
+           const mi = new Float32Array(ei),
+             li = new Float32Array(Ri, Ui);
+           let Gi = 0;
+           for (let Ui = 0; Ui < ui; Ui++)
+             for (let ui = 0; ui < ii; ui++) {
+               const ei = 4 * (ui + Ui * ii);
+               mi[Gi] = li[ei], mi[Gi + 1] = li[ei + 1], mi[Gi + 2] = li[ei + 2], mi[Gi + 3] = Wi, Gi += 4
+             }
+           return mi
```

#### 14. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2074-L2113` → after: `L241-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L241-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L241-L359) · [Before (L2074-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2074-L2113)

```diff
-       }, (() => {
-         const iV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         GV = [dV.f], (0, kV.k)(VV, null, GV, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: VV => "EncodeImageAsync" in VV,
-             get: VV => VV.EncodeImageAsync
-           },
-           metadata: iV
-         }, null, FV), iV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
- ... (24 more removed lines; see GitHub link above)
+         return new Float32Array(Ri, Ui, ei)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(ii, ui, Ui, ei, Ri, Wi) {
+         const li = new Uint16Array(ei),
+           Gi = new Float32Array(Ri, Ui);
+         let Ii = 0;
+         for (let vi = 0; vi < ui; vi++)
+           for (let ui = 0; ui < ii; ui++) li[Ii] = (0, mi.f)(Gi[Ii]), li[Ii + 1] = (0, mi.f)(Gi[Ii + 1]), li[Ii + 2] = (0, mi.f)(Gi[Ii + 2]), Zi.StoreLODInAlphaChannel ? li[Ii + 3] = (0, mi.f)(Wi) : li[Ii + 3] = (0, mi.f)(Gi[Ii + 3]), Ii += 4;
+         return li
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(ii, ui, Ui, Ri, Wi, mi) {
+         const li = new Uint8Array(Ri),
+           Gi = new Float32Array(Wi, Ui);
+         let Ii = 0;
+         for (let vi = 0; vi < ui; vi++)
+           for (let ui = 0; ui < ii; ui++) {
+ ... (103 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2115` → after: `L361-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L361-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/369.js#L361-L426) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/369.js#L2115)

```diff
-         FV = VV
+         var Ei;
+         const fi = Zi._ExtractLongWordOrder(di[23]),
+           Ni = Zi._ExtractLongWordOrder(di[24]),
+           yi = Zi._ExtractLongWordOrder(di[25]),
+           Ki = Zi._ExtractLongWordOrder(di[26]);
+         Hi && (ji = ii._getRGBABufferInternalSizedFormat(ei.textureType)), gi = 1, di[2] & li && !1 !== mi && (gi = Math.max(1, di[7]));
+         const ci = Xi || 0,
+           oi = ii.getCaps();
+         for (let Ri = ci; Ri < Gi; Ri++) {
+           for (Oi = di[4], ti = di[3], ri = 0; ri < gi; ++ri) {
+             if (-1 === Ii || Ii === ri) {
+               const Wi = -1 === Ii ? ri : 0;
+               if (!ei.isCompressed && ei.isFourCC) {
+                 ui.format = 5, ki = Oi * ti * 4;
+                 let ei = null;
+                 if (ii._badOS || ii._badDesktopOS || !oi.textureHalfFloat && !oi.textureFloat) 128 === Vi ? (ei = Zi._GetFloatAsUIntRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, Ui.buffer, Wi), zi && 0 == Wi && zi.push(Zi._GetFloatRGBAArrayBuffer(Oi, ti, Ui.byteOffset + Ti, ki, … [truncated]
+ ... (50 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L2)

```diff
- export const ids = [370];
+ export const ids = [369, 370];
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L4)

```diff
-   54845: (VV, GV, FV) => {
+   55178: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L6)

```diff
-       _IESTextureLoader: () => KV
+       _DDSTextureLoader: () => Wi
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L8-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L8-L195) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L8)

```diff
-     var kV = FV(43487);
+     var ei = Ui(43405),
+       Ri = Ui(55161);
+     class Wi {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(ii, ui, Ui, Wi) {
+         const mi = ui.FX();
+         let li, Gi = !1,
+           Ii = 1e3;
+         if (Array.isArray(ii))
+           for (let ei = 0; ei < ii.length; ei++) {
+             const Ui = ii[ei];
+             li = Ri.DDSTools.GetDDSInfo(Ui), ui.width = li.width, ui.height = li.height, Gi = (li.isRGB || li.isLuminance || li.mipmapCount > 1) && ui.generateMipMaps, mi._unpackFlipY(li.isCompressed), Ri.DDSTools.UploadDDSLevels(mi, ui, Ui, li, Gi, 6, -1, ei), li.isFourCC || 1 ! … [truncated]
+           } else {
+             const Wi = ii;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L198) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L11)

```diff
-       return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
+       return ii.charCodeAt(0) + (ii.charCodeAt(1) << 8) + (ii.charCodeAt(2) << 16) + (ii.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L200-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L200-L465) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L13-L17)

```diff
- 
-     function lV(VV, GV, FV) {
-       for (; FV.length !== GV;) {
-         const GV = iV(VV.lines[VV.index++]);
-         FV.push(...GV)
+     const vi = Ii("DXT1"),
+       Si = Ii("DXT3"),
+       Pi = Ii("DXT5"),
+       Di = Ii("DX10");
+     class Zi {
+       static GetDDSInfo(ii) {
+         const ui = new Int32Array(ii.buffer, ii.byteOffset, 31),
+           Ui = new Int32Array(ii.buffer, ii.byteOffset, 35);
+         let ei = 1;
+         ui[2] & li && (ei = Math.max(1, ui[7]));
+         const Ri = ui[21],
+           Wi = Ri === Di ? Ui[32] : 0;
+         let mi = 0;
+         switch (Ri) {
+           case 113:
+             mi = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/370.js#L468) · [Before (L20-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/370.js#L20-L101)

```diff
- 
-     function fV(VV, GV, FV) {
-       let iV = 0,
-         lV = 0,
-         fV = 0,
-         KV = 0,
-         yV = 0,
-         IV = 0;
-       for (let kV = 0; kV < VV.numberOfHorizontalAngles - 1; kV++)
-         if (FV < VV.horizontalAngles[kV + 1] || kV === VV.numberOfHorizontalAngles - 2) {
-           lV = kV, fV = VV.horizontalAngles[kV], KV = VV.horizontalAngles[kV + 1];
-           break
-         } for (let kV = 0; kV < VV.numberOfVerticalAngles - 1; kV++)
-         if (GV < VV.verticalAngles[kV + 1] || kV === VV.numberOfVerticalAngles - 2) {
-           iV = kV, yV = VV.verticalAngles[kV], IV = VV.verticalAngles[kV + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     Zi.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L4)

```diff
-   54858: (VV, GV, FV) => {
+   55197: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L6)

```diff
-       _BasisTextureLoader: () => YV
+       _ENVTextureLoader: () => uu
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L11` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L8-L553) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L8-L11)

```diff
-     var kV, iV = FV(43599),
-       lV = FV(43335),
-       fV = FV(54860),
-       KV = FV(43315);
+     var ei = Ui(43375),
+       Ri = Ui(43414),
+       Wi = Ui(43429),
+       mi = Ui(43405),
+       li = Ui(43258),
+       Gi = Ui(43453),
+       Ii = (Ui(43543), Ui(43458)),
+       vi = Ui(43575),
+       Si = Ui(43262),
+       Pi = Ui(43282),
+       Di = Ui(43462),
+       Zi = Ui(43477),
+       Xi = Ui(43444),
+       Qi = Ui(43334),
+       zi = Ui(55202);
+     let Yi = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L14-L43` → after: `L556-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L556-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L556-L759) · [Before (L14-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L14-L43)

```diff
-       const VV = 0,
-         GV = 1,
-         FV = 2,
-         kV = 3,
-         iV = 6,
-         lV = 8,
-         fV = 9,
-         KV = 10,
-         yV = 14;
-       let IV = null;
- 
-       function dV(VV, GV, FV, kV, iV) {
-         const lV = VV.getImageTranscodedSizeInBytes(GV, FV, kV);
-         let fV = new Uint8Array(lV);
-         if (!VV.transcodeImage(fV, GV, FV, kV, 1, 0)) return null;
-         if (iV) {
- ... (14 more removed lines; see GitHub link above)
+       di || (di = !0, Qi.e.prototype.setTextureFromPostProcess = function(ii, ui, Ui) {
+         let ei = null;
+         ui && (ui._forcedOutputTexture ? ei = ui._forcedOutputTexture : ui._textures.data[ui._currentRenderTextureInd] && (ei = ui._textures.data[ui._currentRenderTextureInd])), this._bindTexture(ii, ei?.texture ?? null, Ui)
+       }, Qi.e.prototype.setTextureFromPostProcessOutput = function(ii, ui, Ui) {
+         this._bindTexture(ii, ui?._outputTexture?.texture ?? null, Ui)
+       }, Pi.d.prototype.setTextureFromPostProcess = function(ii, ui) {
+         this._engine.setTextureFromPostProcess(this._samplers[ii], ui, ii)
+       }, Pi.d.prototype.setTextureFromPostProcessOutput = function(ii, ui) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[ii], ui, ii)
+       }, (0, Xi.e)("BABYLON.PostProcess", Yi))
+     }
+     var Oi = Ui(43288),
+       ti = Ui(55189),
+       Ti = Ui(43601),
+       qi = Ui(43587),
+       gi = Ui(43616),
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L45-L46` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L761-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L761-L782) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L45-L46)

```diff
-             return lV
-           }(fV, 0, VV.getImageWidth(GV, FV) + 3 & -4, VV.getImageHeight(GV, FV) + 3 & -4)
+             } else if (!ui.isReady(!0)) {
+               Ui = !1;
+               continue
+             }
+             let ei = ui._edgesRenderer,
+               Ri = ui.hasThinInstances;
+             if (ui.isAnInstance) {
+               const ii = ui.sourceMesh;
+               ii.edgesShareWithInstances && ii._edgesRenderer?.isEnabled && (ei = ii._edgesRenderer, Ri = !0)
+             } else ui.hasInstances && ui.edgesShareWithInstances && (Ri = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && ei?.isEnabled && (ei.isReady(Ri) || (Ui = !1))
+           }
+           if (this.renderParticles && ii.particlesEnabled) {
+             const ui = this.particleSystemList || ii.particleSystems;
+             for (const ii of ui) ii.isReady() || (Ui = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L48` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L784) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L48)

```diff
-         return fV
+         return this._engine.currentRenderPassId = ui, Ui
```

#### 7. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L50-L85` → after: `L786-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L786-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L786-L820) · [Before (L50-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L50-L85)

```diff
-       onmessage = XV => {
-         if ("init" === XV.data.action) {
-           if (XV.data.url) try {
-             importScripts(XV.data.url)
-           } catch (MV) {
-             postMessage({
-               action: "error",
-               error: MV
-             })
-           }
-           IV || (IV = BASIS({
-             wasmBinary: XV.data.wasmBinary
-           })), null !== IV && IV.then((VV => {
-             BASIS = VV, VV.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (20 more removed lines; see GitHub link above)
+       _prepareRenderingManager() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Ui = this._scene;
+         let ei, Ri, Wi = null;
+         const mi = this.renderList ? this.renderList : Ui.frameGraph ? Ui.meshes : Ui.getActiveMeshes().data,
+           li = this.renderList || Ui.frameGraph ? mi.length : Ui.getActiveMeshes().length;
+         if (this.getCustomRenderList && (Wi = this.getCustomRenderList(ii, mi, li)), Wi) ei = Wi.length, Ri = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !ui && !this._engine.isWebGPU) return mi;
+           this._defaultRenderListPrepared = !0, Wi = mi, ei = li, Ri = !this.renderList || this.forceLayerMaskCheck
+         }
+         const Gi = Ui.activeCamera,
+           Ii = this.cameraForLOD ?? Gi,
+           vi = Ui.getBoundingBoxRenderer?.();
+         if (Ui._activeMeshesFrozen && this._isFrozen) {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L87-L91` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L822-L824) · [Before (L87-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L87-L91)

```diff
-                 kV.push(GV)
-               }
-               return {
-                 hasAlpha: GV,
-                 images: kV
+               } else if (!ei.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 9. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L93-L114` → after: `L826-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L826-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L826-L838) · [Before (L93-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L93-L114)

```diff
-             }(LV);
-           let RV = XV.data.ignoreSupportedFormats ? null : function(IV, dV) {
-               let XV = null;
-               IV.supportedCompressionFormats && (XV = IV.supportedCompressionFormats.astc ? KV : IV.supportedCompressionFormats.bc7 ? iV : IV.supportedCompressionFormats.s3tc ? dV.hasAlpha ? kV : FV : IV.supportedCompressionFormats.pvrtc ? dV.hasAlpha ? fV : lV : IV.supportedComp … [truncated]
-               return XV
-             }(XV.data.config, jV),
-             eV = !1;
-           null === RV && (eV = !0, RV = jV.hasAlpha ? kV : FV);
-           let gV = !0;
-           LV.startTranscoding() || (gV = !1);
-           const YV = [];
-           for (let VV = 0; VV < jV.images.length && gV; VV++) {
-             const GV = jV.images[VV];
-             if (void 0 === IV.loadSingleImage || IV.loadSingleImage === VV) {
-               let FV = GV.levels.length;
-               !1 === IV.loadMipmapLevels && (FV = 1);
- ... (6 more removed lines; see GitHub link above)
+               let Wi, mi;
+               if (Ii) {
+                 const ii = ei._internalAbstractMeshDataInfo._currentLOD.get(Ii);
+                 ii && ii[1] === ui ? Wi = ii[0] : (Wi = Ui.customLODSelector ? Ui.customLODSelector(ei, Ii) : ei.getLOD(Ii), ii ? (ii[0] = Wi, ii[1] = ui) : ei._internalAbstractMeshDataInfo._currentLOD.set(Ii, [Wi, ui]))
+               } else Wi = ei;
+               if (!Wi) continue;
+               if (Wi !== ei && 0 !== Wi.billboardMode && Wi.computeWorldMatrix(), Wi._preActivateForIntermediateRendering(ii), mi = !(!Ri || !Gi) && 0 === (ei.layerMask & Gi.layerMask), ei.isEnabled() && ei.isVisible && ei.Mui && !mi) {
+                 if (this._activeMeshes.push(ei), Wi._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Wi !== ei && Wi._activate(ii, !0), this.enableBoundingBoxRendering && vi && vi._preActiveMesh(ei), ei._activate(ii, !0) && ei.Mui.length) {
+                   ei.isAnInstance ? ei._internalAbstractMeshDataInfo._actAsRegularMesh && (Wi = ei) : Wi._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Wi._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Ui._prepareSkeleton(Wi);
+                   for (let ii = 0; ii < Wi.Mui.length; ii++) {
+                     const ui = Wi.Mui[ii];
+                     this.enableBoundingBoxRendering && vi && vi._evaluateSubMesh(ei, ui), this._renderingManager.dispatch(ui, Wi)
+                   }
```

#### 10. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L116` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L840) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L116)

```diff
-                 FV.transcodedPixels = iV, YV.push(FV.transcodedPixels.buffer)
+                 ei._postActivate()
```

#### 11. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L133-L180` → after: `L862-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L862-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L862-L1240) · [Before (L133-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L133-L180)

```diff
-     }! function(VV) {
-       VV[VV.cTFETC1 = 0] = "cTFETC1", VV[VV.cTFETC2 = 1] = "cTFETC2", VV[VV.cTFBC1 = 2] = "cTFBC1", VV[VV.cTFBC3 = 3] = "cTFBC3", VV[VV.cTFBC4 = 4] = "cTFBC4", VV[VV.cTFBC5 = 5] = "cTFBC5", VV[VV.cTFBC7 = 6] = "cTFBC7", VV[VV.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", VV[VV.cTFPVR … [truncated]
-     }(kV || (kV = {}));
-     const IV = {
-       JSModuleURL: `${iV.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${iV.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let dV = null,
-       XV = null,
-       MV = 0;
-     const LV = async () => (dV || (dV = new Promise(((VV, GV) => {
-       XV ? VV(XV) : iV.f.LoadFileAsync(iV.f.GetBabylonScriptURL(IV.WasmModuleURL)).then((FV => {
-         if ("function" !== typeof URL) return GV("Basis transcoder requires an environment with a URL constructor");
-         const kV = URL.createObjectURL(new Blob([`(${yV})()`], {
-           type: "application/javascript"
-         }));
- ... (32 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(ii, ui, Ui, ei)
+       }
+       setRenderingAutoClearDepthStencil(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(ii, ui, Ui, ei), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const ii = new ni(this.name, this._scene, this.options);
+ ... (363 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L183-L191` → after: `L1507-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1507-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1507-L1579) · [Before (L183-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L183-L191)

```diff
-     }, RV = (VV, GV) => {
-       let FV = GV._gl?.TEXTURE_2D;
-       VV.isCube && (FV = GV._gl?.TEXTURE_CUBE_MAP), GV._bindTextureDirectly(FV, VV, !0)
-     }, eV = (VV, GV) => {
-       const FV = VV.JR();
-       for (let iV = 0; iV < GV.fileInfo.images.length; iV++) {
-         const yV = GV.fileInfo.images[iV].levels[0];
-         if (VV._invertVScale = VV.invertY, -1 === GV.format || GV.format === kV.cTFRGB565)
-           if (VV.type = 10, VV.format = 4, !FV._features.basisNeedsPOT || Math.log2(yV.width) % 1 === 0 && Math.log2(yV.height) % 1 === 0) VV._invertVScale = !VV.invertY, VV.width = yV.width + 3 & -4, VV.height = yV.height + 3 & -4, VV.samplingMode = 2, RV(VV, FV), FV._uploadData … [truncated]
+     }
+     async function Ji(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ci;
+       const ei = ii.FX();
+       ii.format = 5, ii.type = 0, ii.generateMipMaps = !0, ii._cachedAnisotropicFilteringLevel = null, ei.updateTextureSamplingMode(3, ii), await Bi(ii, ui, !0, Ui), ii.isReady = !0
+     }
+     async function wi(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ci,
+         Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Wi = ii.FX(),
+         mi = new li.d(Wi, 5),
+         Ii = new Gi.c(Wi, mi);
+       ii._irradianceTexture = Ii, Ii._dominantDirection = Ri, mi.isCube = !0, mi.format = 5, mi.type = 0, mi.generateMipMaps = !0, mi._cachedAnisotropicFilteringLevel = null, mi.generateMipMaps = !0, mi.width = Ui, mi.height = Ui, Wi.updateTextureSamplingMode(3, mi), await Bi(mi, … [truncated]
+     }
+     async function Bi(ii, ui, Ri) {
+       let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ci;
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L193-L195` → after: `L1581-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1581-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1581-L1589) · [Before (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L193-L195)

```diff
-             const GV = new KV.d(FV, 2);
-             VV._invertVScale = VV.invertY, GV.type = 10, GV.format = 4, GV.width = yV.width + 3 & -4, GV.height = yV.height + 3 & -4, RV(GV, FV), FV._uploadDataToTextureDirectly(GV, new Uint16Array(yV.transcodedPixels.buffer), iV, 0, 4, !0), FV._rescaleTexture(GV, VV, FV.scenes[0 … [truncated]
-               FV._releaseTexture(GV), RV(VV, FV)
+             const ui = new Image;
+             ui.src = Gi, Ii = new Promise(((Ri, Wi) => {
+               ui.onload = () => {
+                 bi(ui, vi, Si, Di, Gi, ei, Ui, Pi, Xi, Zi, ii).then((() => Ri())).catch((ii => {
+                   Wi(ii)
+                 }))
+               }, ui.onerror = ii => {
+                 Wi(ii)
+               }
```

#### 14. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L198-L206` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1592) · [Before (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L198-L206)

```diff
-         else {
-           VV.width = yV.width, VV.height = yV.height, VV.generateMipMaps = GV.fileInfo.images[iV].levels.length > 1;
-           const kV = gV.GetInternalFormatFromBasisFormat(GV.format, FV);
-           VV.format = kV, RV(VV, FV);
-           const KV = GV.fileInfo.images[iV].levels;
-           for (let GV = 0; GV < KV.length; GV++) {
-             const lV = KV[GV];
-             FV._uploadCompressedDataToTextureDirectly(VV, kV, lV.width, lV.height, lV.transcodedPixels, iV, GV)
-           }!FV._features.basisNeedsPOT || Math.log2(VV.width) % 1 === 0 && Math.log2(VV.height) % 1 === 0 || (lV.e.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           di.push(Ii)
```

#### 15. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L208-L212` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1594) · [Before (L208-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L208-L212)

```diff
-       }
-     }, gV = {
-       JSModuleURL: IV.JSModuleURL,
-       WasmModuleURL: IV.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (VV, GV) => {
+       if (await Promise.all(di), ui.length < Ii) {
```

#### 16. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L214-L225` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1596-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1596-L1600) · [Before (L214-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L214-L225)

```diff
-         switch (VV) {
-           case kV.cTFETC1:
-             FV = 36196;
-             break;
-           case kV.cTFBC1:
-             FV = 33776;
-             break;
-           case kV.cTFBC4:
-             FV = 33779;
-             break;
-           case kV.cTFASTC_4x4:
-             FV = 37808;
+         const ei = Math.pow(2, Ii - 1 - ui.length),
+           Ri = ei * ei * 4;
+         switch (ii.type) {
+           case 0:
+             Ui = new Uint8Array(Ri);
```

#### 17. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L227-L228` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1602-L1603) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L227-L228)

```diff
-           case kV.cTFETC2:
-             FV = 37496;
+           case 2:
+             Ui = new Uint16Array(Ri);
```

#### 18. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L230-L231` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1605-L1606) · [Before (L230-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L230-L231)

```diff
-           case kV.cTFBC7:
-             FV = 36492
+           case 1:
+             Ui = new Float32Array(Ri)
```

#### 19. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L233-L238` → after: `L1608-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1608-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1608-L1625) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L233-L238)

```diff
-         if (void 0 === FV) throw "The chosen Basis transcoder format is not currently supported";
-         return FV
-       },
-       TranscodeAsync: jV,
-       LoadTextureFromTranscodeResult: eV
-     };
+         for (let Wi = ui.length; Wi < Ii; Wi++)
+           for (let ui = 0; ui < 6; ui++) vi._uploadArrayBufferViewToTexture(Zi?.texture || ii, Ui, ui, Wi)
+       }
+       if (Zi) {
+         const ui = ii._irradianceTexture;
+         ii._irradianceTexture = null, vi._releaseTexture(ii), Zi._swapAndDie(ii), ii._irradianceTexture = ui
+       }
+       Di && Di.dispose(), Pi && (ii._lodTextureHigh && ii._lodTextureHigh._texture && (ii._lodTextureHigh._texture.isReady = !0), ii._lodTextureMid && ii._lodTextureMid._texture && (ii._lodTextureMid._texture.isReady = !0), ii._lodTextureLow && ii._lodTextureLow._texture && (ii._ … [truncated]
+     }
+ 
+     function Li(ii, ui) {
+       const Ui = (ui = xi(ui)).irradiance;
+       if (!Ui) return;
+       const ei = new mi.g;
+       Ri.p.FromArrayToRef(Ui.x, 0, ei.x), Ri.p.FromArrayToRef(Ui.y, 0, ei.y), Ri.p.FromArrayToRef(Ui.z, 0, ei.z), Ri.p.FromArrayToRef(Ui.xx, 0, ei.xx), Ri.p.FromArrayToRef(Ui.yy, 0, ei.yy), Ri.p.FromArrayToRef(Ui.zz, 0, ei.zz), Ri.p.FromArrayToRef(Ui.yz, 0, ei.yz), Ri.p.FromArray … [truncated]
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L245-L253` → after: `L1632-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1632-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1632-L1898) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L245-L253)

```diff
-         const fV = GV.JR().getCaps(),
-           KV = {
-             supportedCompressionFormats: {
-               etc1: !!fV.etc1,
-               s3tc: !!fV.s3tc,
-               pvrtc: !!fV.pvrtc,
-               etc2: !!fV.etc2,
-               astc: !!fV.astc,
-               bc7: !!fV.bptc
+         const Wi = Fi(ii);
+         if (Wi) {
+           ui.width = Wi.width, ui.height = Wi.width;
+           try {
+             iu || (iu = !0, Gi.c.prototype._sphericalPolynomialTargetSize = 0, Gi.c.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Gi.c.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Ci.e.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = ii, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+                 return null
+               },
+ ... (251 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L255-L260` → after: `L1900-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1900-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1900-L1913) · [Before (L255-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L255-L260)

```diff
-           };
-         jV(VV, KV).then((VV => {
-           const FV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
-           eV(GV, VV), GV.JR()._setCubeMapTextureParams(GV, FV), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), kV && kV()
-         })).catch((VV => {
-           iV.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), GV.isReady = !0, lV && lV(VV)
+             const Pi = {
+               size: Si,
+               right: Wi,
+               left: Ri,
+               up: mi,
+               down: Gi,
+               front: Ii,
+               back: vi,
+               format: 5,
+               type: Ri instanceof Float32Array ? 1 : 0,
+               gammaSpace: Zi
+             };
+             ii(this.ConvertCubeMapToSphericalPolynomial(Pi))
+           }))
```

#### 22. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L263-L264` → after: `L1916-L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1916-L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1916-L1952) · [Before (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L263-L264)

```diff
-       loadData(VV, GV, FV) {
-         const kV = GV.JR().getCaps(),
+       static _AreaElement(ii, ui) {
+         return Math.atan2(ii * ui, Math.sqrt(ii * ii + ui * ui + 1))
+       }
+       static _DownsampleFace(ii, ui, Ui, ei) {
+         const Ri = ii instanceof Float32Array ? ii : Float32Array.from(ii),
+           Wi = Ui * Ui * ei,
+           mi = new Float32Array(Wi),
+           li = ui / Ui,
+           Gi = 1 / (li * li);
+         for (let vi = 0; vi < Ui; vi++) {
+           const ii = Math.floor(vi * li),
+             Wi = Math.floor((vi + 1) * li);
+           for (let Ii = 0; Ii < Ui; Ii++) {
+             const Si = Math.floor(Ii * li),
+               Pi = Math.floor((Ii + 1) * li),
+               Di = (vi * Ui + Ii) * ei;
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L266-L272` → after: `L1954-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1954-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1954-L1989) · [Before (L266-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L266-L272)

```diff
-             supportedCompressionFormats: {
-               etc1: !!kV.etc1,
-               s3tc: !!kV.s3tc,
-               pvrtc: !!kV.pvrtc,
-               etc2: !!kV.etc2,
-               astc: !!kV.astc,
-               bc7: !!kV.bptc
+             ...ii,
+             ...Ri,
+             size: Ui
+           }
+         }
+         const ei = new Wi.e;
+         let Gi = 0;
+         const Ii = 2 / ii.size,
+           vi = Ii,
+           Si = .5 * Ii,
+           Pi = Si - 1;
+         for (let Wi = 0; Wi < 6; Wi++) {
+           const ui = this._FileFaces[Wi],
+             Ui = ii[ui.name];
+           let Di = Pi;
+           const Zi = 5 === ii.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L274-L279` → after: `L1991-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L1991-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L1991-L2071) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L274-L279)

```diff
-           };
-         jV(VV, lV).then((VV => {
-           const kV = VV.fileInfo.images[0].levels[0],
-             iV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
-           FV(kV.width, kV.height, iV, -1 !== VV.format, (() => {
-             eV(GV, VV)
+             Di += vi
+           }
+         }
+         const Di = 6 * (4 * Math.PI) / 6 / Gi;
+         return ei.scaleInPlace(Di), ei.convertIncidentRadianceToIrradiance(), ei.convertIrradianceToLambertianRadiance(), Wi.g.FromHarmonics(ei)
+       }
+     }
+     Ii._FileFaces = [new Gi("right", new ei.p(1, 0, 0), new ei.p(0, 0, -1), new ei.p(0, -1, 0)), new Gi("left", new ei.p(-1, 0, 0), new ei.p(0, 0, 1), new ei.p(0, -1, 0)), new Gi("up", new ei.p(0, 1, 0), new ei.p(1, 0, 0), new ei.p(0, 0, 1)), new Gi("down", new ei.p(0, -1, 0), ne … [truncated]
+   },
+   55206: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       Dispose: () => Yi,
+       DumpData: () => zi,
+       DumpDataAsync: () => Qi,
+       DumpFramebuffer: () => Xi,
+       DumpTools: () => di,
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L281-L283` → after: `L2073-L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R2073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L2073-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/371.js#L2073-L2115) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/371.js#L281-L283)

```diff
-         })).catch((VV => {
-           iV.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), iV.f.Warn(`Failed to transcode Basis file: ${VV}`), FV(0, 0, !1, !1, (() => {}), !0)
-         }))
+         }
+       }, (() => {
+         const Ri = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         ui = [vi.g], (0, ei.g)(ii, null, ui, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: ii => "EncodeImageAsync" in ii,
+             get: ii => ii.EncodeImageAsync
+           },
+           metadata: Ri
+         }, null, Ui), Ri && Object.defineProperty(ii, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   54860: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => wV
+   55171: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       _IESTextureLoader: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L8) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L8-L18)

```diff
-     var kV = FV(43514),
-       iV = FV(43523),
-       lV = FV(43319),
-       fV = FV(43467),
-       KV = FV(43505),
-       yV = FV(43500),
-       IV = FV(43380),
-       dV = FV(43386),
-       XV = FV(43605),
-       MV = FV(43674),
-       LV = FV(43568);
+     var ei = Ui(43429);
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L20-L44` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L10-L11) · [Before (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L20-L44)

```diff
-     function jV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const kV = GV.width,
-         iV = GV.height;
-       if (VV instanceof Float32Array) {
-         let GV = VV.byteLength / VV.BYTES_PER_ELEMENT;
-         const FV = new Uint8Array(GV);
-         for (; --GV >= 0;) {
-           let kV = VV[GV];
-           kV < 0 ? kV = 0 : kV > 1 && (kV = 1), FV[GV] = 255 * kV
-         }
-         VV = FV
-       }
-       const lV = document.createElement("canvas");
-       lV.width = kV, lV.height = iV;
-       const fV = lV.getContext("2d");
- ... (9 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       return ii.split(" ").filter((ii => "" !== ii)).map((ii => parseFloat(ii)))
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L47-L53` → after: `L14-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L14-L18) · [Before (L47-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L47-L53)

```diff
-     function RV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kV = VV.getInternalTexture();
-       if (!kV) return null;
-       const iV = VV._readPixelsSync(GV, FV);
-       return iV ? jV(iV, VV.getSize(), kV.invertY) : null
+     function Wi(ii, ui, Ui) {
+       for (; Ui.length !== ui;) {
+         const ui = Ri(ii.lines[ii.index++]);
+         Ui.push(...ui)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L55-L61` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L20-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L20-L44) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L55-L61)

```diff
-     async function eV(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const kV = VV.getInternalTexture();
-       if (!kV) return null;
-       const iV = await VV.readPixels(GV, FV);
-       return iV ? jV(iV, VV.getSize(), kV.invertY) : null
+ 
+     function mi(ii, ui, Ui) {
+       let Ri = 0,
+         Wi = 0,
+         mi = 0,
+         li = 0,
+         Gi = 0,
+         Ii = 0;
+       for (let ei = 0; ei < ii.numberOfHorizontalAngles - 1; ei++)
+         if (Ui < ii.horizontalAngles[ei + 1] || ei === ii.numberOfHorizontalAngles - 2) {
+           Wi = ei, mi = ii.horizontalAngles[ei], li = ii.horizontalAngles[ei + 1];
+           break
+         } for (let ei = 0; ei < ii.numberOfVerticalAngles - 1; ei++)
+         if (ui < ii.verticalAngles[ei + 1] || ei === ii.numberOfVerticalAngles - 2) {
+           Ri = ei, Gi = ii.verticalAngles[ei], Ii = ii.verticalAngles[ei + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L63-L134` → after: `L46-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L46-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L46-L57) · [Before (L63-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L63-L134)

```diff
-     var gV = FV(43809),
-       YV = FV(43541);
-     let wV = (() => {
-       var VV;
-       let GV, FV, jV, wV, oV, OV, tV, qV, AV, TV, cV, pV, aV, BV = KV.d,
-         mV = [],
-         DV = [],
-         CV = [],
-         UV = [],
-         JV = [],
-         EV = [],
-         uV = [],
-         rV = [],
-         ZV = [],
-         WV = [],
-         vV = [],
- ... (56 more removed lines; see GitHub link above)
+     class li {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(ii, ui, Ui) {
+         const ei = function(ii) {
+           const ui = {
+               lines: new TextDecoder("utf-8").decode(ii).split("\n"),
+               index: 0
```

#### 7. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L136-L140` → after: `L59-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L59-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L59-L65) · [Before (L136-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L136-L140)

```diff
-             cV = (GV, FV) => {
-               this._loadingError = !0, this._errorObject = {
-                 message: GV,
-                 exception: FV
-               }, XV && XV(GV, FV), VV.OnTextureLoadErrorObservable.notifyObservers(this)
+             Ui = {
+               version: ui.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 8. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L142-L158` → after: `L67-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L67-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L67-L88) · [Before (L142-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L142-L158)

```diff
-           if (!this.url && !OV) return this._delayedOnLoad = TV, void(this._delayedOnError = cV);
-           if (this._texture = OV ?? this._getFromCache(this.url, KV, yV, this._invertY, oV, this.isCube), this._texture)
-             if (this._texture.isReady) dV.e.SetImmediate((() => TV()));
-             else {
-               const VV = this._texture.onLoadedObservable.add(TV);
-               this._texture.onErrorObservable.add((GV => {
-                 cV(GV.message, GV.exception), this._texture?.onLoadedObservable.remove(VV)
-               }))
-             }
-           else if (qV && qV.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = TV, this._delayedOnError = cV;
-           else {
-             try {
-               this._texture = AV.createTexture(this.url, KV, this._invertY, qV, yV, TV, cV, this._buffer, void 0, this._format, this._forcedExtension, RV, eV, YV, oV)
-             } catch (pV) {
-               throw cV("error loading", pV), pV
-             }
- ... (1 more removed lines; see GitHub link above)
+           for (ui.index = 1; ui.lines.length > 0 && !ui.lines[ui.index].includes("TILT=");) ui.index++;
+           ui.lines[ui.index].includes("INCLUDE"), ui.index++;
+           const ei = Ri(ui.lines[ui.index++]);
+           Ui.numberOfLights = ei[0], Ui.lumensPerLamp = ei[1], Ui.numberOfVerticalAngles = ei[3], Ui.numberOfHorizontalAngles = ei[4], Ui.photometricType = ei[5], Ui.unitsType = ei[6], Ui.width = ei[7], Ui.length = ei[8], Ui.height = ei[9], ui.index++;
+           for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++) Ui.candelaValues[Ri] = [];
+           Wi(ui, Ui.numberOfVerticalAngles, Ui.verticalAngles), Wi(ui, Ui.numberOfHorizontalAngles, Ui.horizontalAngles);
+           for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++) Wi(ui, Ui.numberOfVerticalAngles, Ui.candelaValues[Ri]);
+           let li = -1;
+           for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++)
+             for (let ii = 0; ii < Ui.numberOfVerticalAngles; ii++) li = Math.max(li, Ui.candelaValues[Ri][ii]);
+           if (li > 0)
+             for (let Ri = 0; Ri < Ui.numberOfHorizontalAngles; Ri++)
+               for (let ii = 0; ii < Ui.numberOfVerticalAngles; ii++) Ui.candelaValues[Ri][ii] /= li;
+           const Gi = 180,
+             Ii = 360,
+             vi = new Float32Array(64800),
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L160-L195` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L90-L93) · [Before (L160-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L160-L195)

```diff
-         }
-         updateURL(VV) {
-           let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             FV = arguments.length > 2 ? arguments[2] : void 0,
-             kV = arguments.length > 3 ? arguments[3] : void 0;
-           this.url && (this.releaseInternalTexture(), this.IFV().markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = VV), this.url = VV, this._buffer = GV, this._forcedExtension = kV, this.delayLoadState = 4;
-           const iV = this._delayedOnLoad;
-           this._delayedOnLoad = () => {
-             iV ? iV() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), FV && FV()
-           }, this.delayLoad()
-         }
-         delayLoad() {
-           if (4 !== this.delayLoadState) return;
-           const VV = this.IFV();
-           if (!VV) return;
-           let GV = this.url;
- ... (20 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: vi
```

#### 10. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L197-L534` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/372.js#L95-L101) · [Before (L197-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/372.js#L197-L534)

```diff
-           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = fV.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = fV.b.Zero());
-           const FV = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
-             case VV.PLANAR_MODE:
-               fV.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
-               break;
-             case VV.PROJECTION_MODE: {
-               fV.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-               const VV = GV.getProjectionMatrix();
-               this._cachedReflectionProjectionMatrixId = VV.updateFlag, VV.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
-               break
-             }
-             default:
-               fV.b.IdentityToRef(this._cachedReflectionTextureMatrix)
-           }
-           return FV && GV.markAllMaterialsAsDirty(1, (VV => VV.hasTexture(this))), this._cachedReflectionTextureMatrix
- ... (322 more removed lines; see GitHub link above)
+         }(new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength));
+         Ui(ei.width, ei.height, !!ui.useMipMaps, !1, (() => {
+           const ii = ui.FX();
+           ui.type = 1, ui.format = 6, ui._gammaSpace = !1, ii._uploadDataToTextureDirectly(ui, ei.data)
+         }))
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L4)

```diff
-   54886: (VV, GV, FV) => {
+   55182: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L6)

```diff
-       _HDRTextureLoader: () => dV
+       _BasisTextureLoader: () => Yi
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L44` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L8-L34) · [Before (L8-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L8-L44)

```diff
-     var kV = FV(43467);
-     class iV {
-       static ConvertPanoramaToCubemap(VV, GV, FV, kV) {
-         let iV, lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (VV.length != GV * FV * 3) {
-           if (VV.length != GV * FV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           iV = 4
-         } else iV = 3;
-         return {
-           front: this.CreateCubemapTexture(kV, this.FACE_FRONT, VV, GV, FV, lV, fV, iV),
-           back: this.CreateCubemapTexture(kV, this.FACE_BACK, VV, GV, FV, lV, fV, iV),
-           left: this.CreateCubemapTexture(kV, this.FACE_LEFT, VV, GV, FV, lV, fV, iV),
-           right: this.CreateCubemapTexture(kV, this.FACE_RIGHT, VV, GV, FV, lV, fV, iV),
-           up: this.CreateCubemapTexture(kV, this.FACE_UP, VV, GV, FV, lV, fV, iV),
- ... (21 more removed lines; see GitHub link above)
+     var ei, Ri = Ui(43552),
+       Wi = Ui(43288),
+       mi = Ui(55189),
+       li = Ui(43258);
+ 
+     function Gi() {
+       const ii = 0,
+         ui = 1,
+         Ui = 2,
+         ei = 3,
+         Ri = 6,
+         Wi = 8,
+         mi = 9,
+         li = 10,
+         Gi = 14;
+       let Ii = null;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L47-L52` → after: `L37-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L37-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L37-L58) · [Before (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L47-L52)

```diff
-                 const dV = yV.subtract(lV).scale(eV).add(lV);
-                 dV.normalize();
-                 const XV = this.CalcProjectionSpherical(dV, FV, kV, iV, KV, fV);
-                 IV[gV * VV * 3 + 3 * GV + 0] += XV.r * MV, IV[gV * VV * 3 + 3 * GV + 1] += XV.g * MV, IV[gV * VV * 3 + 3 * GV + 2] += XV.b * MV, lV = lV.add(LV), yV = yV.add(jV)
-               }
-             eV += RV * XV
+                 const li = ui + 8 * (Gi * mi + ei);
+                 Ri[0] = ii[li] | ii[li + 1] << 8, Ri[1] = ii[li + 2] | ii[li + 3] << 8, Ri[2] = (2 * (31 & Ri[0]) + 1 * (31 & Ri[1])) / 3 | (2 * (2016 & Ri[0]) + 1 * (2016 & Ri[1])) / 3 & 2016 | (2 * (63488 & Ri[0]) + 1 * (63488 & Ri[1])) / 3 & 63488, Ri[3] = (2 * (31 & Ri[1]) +  … [truncated]
+                 for (let ui = 0; ui < 4; ui++) {
+                   const mi = ii[li + 4 + ui];
+                   let Ii = (4 * Gi + ui) * Ui + 4 * ei;
+                   Wi[Ii++] = Ri[3 & mi], Wi[Ii++] = Ri[mi >> 2 & 3], Wi[Ii++] = Ri[mi >> 4 & 3], Wi[Ii] = Ri[mi >> 6 & 3]
+                 }
+               }
+             return Wi
+           }(mi, 0, ii.getImageWidth(ui, Ui) + 3 & -4, ii.getImageHeight(ui, Ui) + 3 & -4)
+         }
+         return mi
+       }
+       onmessage = Si => {
+         if ("init" === Si.data.action) {
+           if (Si.data.url) try {
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L55-L152` → after: `L235-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L235-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L235-L238) · [Before (L55-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(VV, GV, FV, kV, iV, lV) {
-         let fV = Math.atan2(VV.z, VV.x);
-         const KV = Math.acos(VV.y);
-         for (; fV < -Math.PI;) fV += 2 * Math.PI;
-         for (; fV > Math.PI;) fV -= 2 * Math.PI;
-         let yV = fV / Math.PI;
-         const IV = KV / Math.PI;
-         yV = .5 * yV + .5;
-         let dV = Math.round(yV * FV);
-         dV < 0 ? dV = 0 : dV >= FV && (dV = FV - 1);
-         let XV = Math.round(IV * kV);
-         XV < 0 ? XV = 0 : XV >= kV && (XV = kV - 1);
-         const MV = lV ? kV - XV - 1 : XV;
-         return {
-           r: GV[MV * FV * iV + dV * iV + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: Zi,
+       LoadTextureFromTranscodeResult: Qi
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L157-L158` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L243-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L243-L261) · [Before (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(ii, ui, Ui, ei, Wi) {
+         if (Array.isArray(ii)) return;
+         const mi = ui.FX().getCaps(),
+           li = {
+             supportedCompressionFormats: {
+               etc1: !!mi.etc1,
+               s3tc: !!mi.s3tc,
+               pvrtc: !!mi.pvrtc,
+               etc2: !!mi.etc2,
+               astc: !!mi.astc,
+               bc7: !!mi.bptc
+             }
+           };
+         Zi(ii, li).then((ii => {
+           const Ui = ii.fileInfo.images[0].levels.length > 1 && ui.generateMipMaps;
+           Qi(ui, ii), ui.FX()._setCubeMapTextureParams(ui, Ui), ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), ei && ei()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L161-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L264-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/373.js#L264-L282) · [Before (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/373.js#L161-L169)

```diff
-         const kV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
-           iV = KV(kV),
-           lV = yV(kV, iV),
-           fV = iV.width * iV.height,
-           IV = new Float32Array(4 * fV);
-         for (let KV = 0; KV < fV; KV += 1) IV[4 * KV] = lV[3 * KV], IV[4 * KV + 1] = lV[3 * KV + 1], IV[4 * KV + 2] = lV[3 * KV + 2], IV[4 * KV + 3] = 1;
-         FV(iV.width, iV.height, GV.generateMipMaps, !1, (() => {
-           const VV = GV.JR();
-           GV.type = 1, GV.format = 5, GV._gammaSpace = !1, VV._uploadDataToTextureDirectly(GV, IV)
+         const ei = ui.FX().getCaps(),
+           Wi = {
+             supportedCompressionFormats: {
+               etc1: !!ei.etc1,
+               s3tc: !!ei.s3tc,
+               pvrtc: !!ei.pvrtc,
+               etc2: !!ei.etc2,
+               astc: !!ei.astc,
+               bc7: !!ei.bptc
+             }
+           };
+         Zi(ii, Wi).then((ii => {
+           const ei = ii.fileInfo.images[0].levels[0],
+             Ri = ii.fileInfo.images[0].levels.length > 1 && ui.generateMipMaps;
+           Ui(ei.width, ei.height, Ri, -1 !== ii.format, (() => {
+             Qi(ui, ii)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   54895: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       _KTXTextureLoader: () => RV
+   55189: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => di
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L111` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L8-L18) · [Before (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L8-L111)

```diff
-     var kV = FV(43335);
-     class iV {
-       constructor(VV, GV) {
-         if (this.data = VV, this.isInvalid = !1, !iV.IsValid(VV)) return this.isInvalid = !0, void kV.e.Error("texture missing KTX identifier");
-         const FV = Uint32Array.BYTES_PER_ELEMENT,
-           lV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FV),
-           fV = 67305985 === lV.getUint32(0, !0);
-         return this.glType = lV.getUint32(1 * FV, fV), this.glTypeSize = lV.getUint32(2 * FV, fV), this.glFormat = lV.getUint32(3 * FV, fV), this.glInternalFormat = lV.getUint32(4 * FV, fV), this.glBaseInternalFormat = lV.getUint32(5 * FV, fV), this.pixelWidth = lV.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(VV, GV) {
-         switch (this.loadType) {
-           case iV.COMPRESSED_2D:
-             this._upload2DCompressedLevels(VV, GV);
-           case iV.TEX_2D:
-           case iV.COMPRESSED_3D:
-           case iV.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var ei = Ui(43458),
+       Ri = Ui(43462),
+       Wi = Ui(43262),
+       mi = Ui(43414),
+       li = Ui(43453),
+       Gi = Ui(43444),
+       Ii = Ui(43322),
+       vi = Ui(43332),
+       Si = Ui(43567),
+       Pi = Ui(43648),
+       Di = Ui(43514);
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L114-L115` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L21-L44) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L114-L115)

```diff
-       const FV = GV?.jsDecoderModule || KTX2DECODER;
-       VV && (VV.wasmBaseUrl && (FV.Transcoder.WasmBaseUrl = VV.wasmBaseUrl), VV.wasmUASTCToASTC && (FV.LiteTranscoder_UASTC_ASTC.WasmModuleURL = VV.wasmUASTCToASTC), VV.wasmUASTCToBC7 && (FV.LiteTranscoder_UASTC_BC7.WasmModuleURL = VV.wasmUASTCToBC7), VV.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const ei = ui.width,
+         Ri = ui.height;
+       if (ii instanceof Float32Array) {
+         let ui = ii.byteLength / ii.BYTES_PER_ELEMENT;
+         const Ui = new Uint8Array(ui);
+         for (; --ui >= 0;) {
+           let ei = ii[ui];
+           ei < 0 ? ei = 0 : ei > 1 && (ei = 1), Ui[ui] = 255 * ei
+         }
+         ii = Ui
+       }
+       const Wi = document.createElement("canvas");
+       Wi.width = ei, Wi.height = Ri;
+       const mi = Wi.getContext("2d");
+       if (!mi) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L119-L130` → after: `L48-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L48-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L48-L158) · [Before (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L119-L130)

```diff
-       let GV;
-       "undefined" === typeof VV && "undefined" !== typeof KTX2DECODER && (VV = KTX2DECODER), onmessage = FV => {
-         if (FV.data) switch (FV.data.action) {
-           case "init": {
-             const kV = FV.data.urls;
-             kV && (kV.jsDecoderModule && "undefined" === typeof VV && (importScripts(kV.jsDecoderModule), VV = KTX2DECODER), XV(kV)), FV.data.wasmBinaries && XV(void 0, {
-               ...FV.data.wasmBinaries,
-               jsDecoderModule: VV
-             }), GV = new VV.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const ei = ii.getInternalTexture();
+       if (!ei) return null;
+       const Ri = ii._readPixelsSync(ui, Ui);
+       return Ri ? Zi(Ri, ii.getSize(), ei.invertY) : null
+     }
+     async function Qi(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const ei = ii.getInternalTexture();
+       if (!ei) return null;
+       const Ri = await ii.readPixels(ui, Ui);
+       return Ri ? Zi(Ri, ii.getSize(), ei.invertY) : null
+     }
+     var zi = Ui(43787),
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L155-L214` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L161-L169) · [Before (L155-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L155-L214)

```diff
-       }
-     }! function(VV) {
-       VV[VV.ETC1S = 0] = "ETC1S", VV[VV.UASTC4x4 = 1] = "UASTC4x4", VV[VV.RGBA32 = 2] = "RGBA32"
-     }(KV || (KV = {})),
-     function(VV) {
-       VV[VV.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", VV[VV.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", VV[VV.BC7_RGBA = 1] = "BC7_RGBA", VV[VV.BC3_RGBA = 2] = "BC3_RGBA", VV[VV.BC1_RGB = 3] = "BC1_RGB", VV[VV.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", VV[VV.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(yV || (yV = {})),
-     function(VV) {
-       VV[VV.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", VV[VV.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", VV[VV.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", VV[VV.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(IV || (IV = {}));
-     class LV {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(VV) {
-         if (LV._WorkerPoolPromise || LV._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         updateURL(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Ui = arguments.length > 2 ? arguments[2] : void 0,
+             ei = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.aui().markAllMaterialsAsDirty(1, (ii => ii.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ii), this.url = ii, this._buffer = ui, this._forcedExtension = ei, this.delayLoadState = 4;
+           const Ri = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             Ri ? Ri() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ui && Ui()
+           }, this.delayLoad()
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L216-L229` → after: `L171-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L171-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L171-L227) · [Before (L216-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L216-L229)

```diff
-       }
-       async _uploadAsync(VV, GV, FV) {
-         const kV = await this._decodeAsync(VV, FV);
-         this._createTexture(kV, GV, FV)
-       }
-       async _decodeAsync(VV, GV) {
-         const FV = this._engine.getCaps(),
-           kV = {
-             astc: !!FV.astc,
-             bptc: !!FV.bptc,
-             s3tc: !!FV.s3tc,
-             pvrtc: !!FV.pvrtc,
-             etc2: !!FV.etc2,
-             etc1: !!FV.etc1
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const ii = this.aui();
+           if (!ii) return;
+           let ui = this.url;
+           !ui && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (ui = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(ui, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
+         }
+         _prepareRowForTextureGeneration(ii, ui, Ui, ei) {
+           ii *= this._cachedUScale, ui *= this._cachedVScale, ii -= this.uRotationCenter * this._cachedUScale, ui -= this.vRotationCenter * this._cachedVScale, Ui -= this.wRotationCenter, mi.p.TransformCoordinatesFromFloatsToRef(ii, ui, Ui, this._rowGenerationMatrix, ei), ei.x += … [truncated]
+         }
+         getTextureMatrix() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ii === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ii, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const ui = this.aui();
+           if (!ui) return this._cachedTextureMatrix;
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L231-L255` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L229) · [Before (L231-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L231-L255)

```diff
-         if (LV._WorkerPoolPromise) {
-           const FV = await LV._WorkerPoolPromise;
-           return await new Promise(((iV, lV) => {
-             FV.push(((FV, fV) => {
-               const KV = VV => {
-                   FV.removeEventListener("error", KV), FV.removeEventListener("message", yV), lV(VV), fV()
-                 },
-                 yV = VV => {
-                   "decoded" === VV.data.action && (FV.removeEventListener("error", KV), FV.removeEventListener("message", yV), VV.data.success ? iV(VV.data.decodedData) : lV({
-                     message: VV.data.Nd
-                   }), fV())
-                 };
-               FV.addEventListener("error", KV), FV.addEventListener("message", yV), FV.postMessage({
-                 action: "setDefaultDecoderOptions",
-                 options: LV.DefaultDecoderOptions._getKTX2DecoderOptions()
-               });
- ... (9 more removed lines; see GitHub link above)
+           return Yi.c.Clone((() => new ii(this._texture ? this._texture.url : null, this.aui(), ui)), this)
```

#### 8. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L257-L267` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L231-L242) · [Before (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L257-L267)

```diff
-         if (LV._DecoderModulePromise) {
-           const kV = await LV._DecoderModulePromise;
-           return LV.DefaultDecoderOptions.isDirty && (LV._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = LV.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((iV, lV) => {
-             kV.decode(VV, FV, GV).then((VV => {
-               iV(VV)
-             })).catch((VV => {
-               lV({
-                 message: VV
-               })
-             }))
-           }))
+         serialize() {
+           const ui = this.name;
+           ii.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const Ui = super.serialize(ii._SerializeInternalTextureUniqueId);
+           if (!Ui) return null;
+           if (ii.SerializeBuffers || ii.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Ui.base64String = this._buffer, Ui.name = Ui.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const ii = this.mimeType || "image/png";
+             Ui.base64String = `data:${ii};base64,${(0,Di.g)(this._buffer)}`
+           } else(ii.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Ui.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? Xi(this) : Qi(this));
+           return Ui.invertY = this._invertY, Ui.samplingMode = this.samplingMode, Ui._creationFlags = this._creationFlags, Ui._useSRGBBuffer = this._useSRGBBuffer, ii._SerializeInternalTextureUniqueId && (Ui.internalTextureUniqueId = this._texture?.uniqueId), Ui.internalTextureLa … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L269-L286` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L244-L245) · [Before (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L269-L286)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(VV, GV, FV) {
-         if ((VV.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, GV), FV && (FV.transcodedFormat = VV.transcodedFormat, FV.isInGammaSpace = VV.isInGammaSpace, FV.hasAlpha = VV.hasAlpha, FV.transcoderName = VV.transcoderName);
-         let kV = !0;
-         switch (VV.transcodedFormat) {
-           case 32856:
-             GV.type = 0, GV.format = 5;
-             break;
-           case 33321:
-             GV.type = 0, GV.format = 6;
-             break;
-           case 33323:
-             GV.type = 0, GV.format = 7;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Texture"
```

#### 10. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L288-L292` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L247-L248) · [Before (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L288-L292)

```diff
-         if (GV._gammaSpace = VV.isInGammaSpace, GV.generateMipMaps = VV.mipmaps.length > 1, GV.width = VV.mipmaps[0].width, GV.height = VV.mipmaps[0].height, VV.errors) throw new Error("KTX2 container - could not transcode the data. " + VV.errors);
-         for (let iV = 0; iV < VV.mipmaps.length; ++iV) {
-           const FV = VV.mipmaps[iV];
-           if (!FV || !FV.data) throw new Error("KTX2 container - could not transcode one of the image");
-           kV ? (GV.width = FV.width, GV.height = FV.height, this._engine._uploadDataToTextureDirectly(GV, FV.data, 0, iV, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(GV, VV.transcodedFormat, FV.width, FV.height, FV.data, 0, iV)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 11. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L294-L299` → after: `L250-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L250-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L250-L335) · [Before (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L294-L299)

```diff
-         GV._extension = ".ktx2", GV.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(VV) {
-         if (VV.byteLength >= 12) {
-           const GV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
-           if (171 === GV[0] && 75 === GV[1] && 84 === GV[2] && 88 === GV[3] && 32 === GV[4] && 50 === GV[5] && 48 === GV[6] && 187 === GV[7] && 13 === GV[8] && 10 === GV[9] && 26 === GV[10] && 10 === GV[11]) return !0
+         static Parse(ui, Ui, ei) {
+           if (ui.customType) {
+             const ii = Si.b.Instantiate(ui.customType).Parse(ui, Ui, ei);
+             return ui.samplingMode && ii.updateSamplingMode && ii._samplingMode && ii._samplingMode !== ui.samplingMode && ii.updateSamplingMode(ui.samplingMode), ii
+           }
+           if (ui.isCube && !ui.isRenderTarget) return ii._CubeTextureParser(ui, Ui, ei);
+           const Ri = void 0 !== ui.internalTextureUniqueId;
+           if (!ui.name && !ui.isRenderTarget && !Ri) return null;
+           let Wi;
+           if (Ri) {
+             const ii = Ui.FX().getLoadedTexturesCache();
+             for (const Ui of ii)
+               if (Ui.uniqueId === ui.internalTextureUniqueId) {
+                 Wi = Ui;
+                 break
+               }
+ ... (70 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L301-L416` → after: `L337-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L337-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L337-L374) · [Before (L301-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function jV(VV) {
-       switch (VV) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
- ... (100 more removed lines; see GitHub link above)
+         static CreateFromBase64String(ui, Ui, ei, Ri, Wi) {
+           let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii.TRILINEAR_SAMPLINGMODE;
+           return new ii("data:" + Ui, ei, Ri, Wi, mi, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, ui, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(ui, Ui, ei) {
+           let Ri = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             Wi = arguments.length > 4 ? arguments[4] : void 0,
+             mi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             li = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ii.TRILINEAR_SAMPLINGMODE,
+             Gi = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             Ii = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             vi = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             Si = arguments.length > 10 ? arguments[10] : void 0,
+             Pi = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== ui.substring(0, 5) && (ui = "data:" + ui), new ii(ui, ei, Wi, mi, li, Gi, Ii, Ui, Ri, vi, void 0, void 0, Si, Pi)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L418-L452` → after: `L376-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L376-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/374.js#L376-L534) · [Before (L418-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/374.js#L418-L452)

```diff
-           }
-         }), this._ktx2DecoderOptions = VV, VV
-       }
-     };
-     class RV {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(VV, GV, FV, kV) {
-         if (Array.isArray(VV)) return;
-         GV._invertVScale = !GV.invertY;
-         const lV = GV.JR(),
-           fV = new iV(VV, 6),
-           KV = jV(fV.glInternalFormat);
-         null !== KV ? (GV.format = KV, GV._useSRGBBuffer = lV._getUseSRGBBuffer(!0, !GV.generateMipMaps), GV._gammaSpace = !0) : GV.format = fV.glInternalFormat;
-         const yV = fV.numberOfMipmapLevels > 1 && GV.generateMipMaps;
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: Wi
+         }, Hi, Ei), (0, ei.g)(null, null, Ui, {
+           kind: "field",
+           name: "uOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: ii => "uOffset" in ii,
+             get: ii => ii.uOffset,
+             set: (ii, ui) => {
+               ii.uOffset = ui
+             }
+           },
+           metadata: Wi
+         }, fi, Ni), (0, ei.g)(null, null, Zi, {
+ ... (143 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   54904: (VV, GV, FV) => {
+   55214: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       _TGATextureLoader: () => KV
+       _HDRTextureLoader: () => vi
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L8-L87) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L8)

```diff
-     var kV = FV(43335);
+     var ei = Ui(43414);
+     class Ri {
+       static ConvertPanoramaToCubemap(ii, ui, Ui, ei) {
+         let Ri, Wi = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           mi = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!ii) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (ii.length != ui * Ui * 3) {
+           if (ii.length != ui * Ui * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Ri = 4
+         } else Ri = 3;
+         return {
+           front: this.CreateCubemapTexture(ei, this.FACE_FRONT, ii, ui, Ui, Wi, mi, Ri),
+           back: this.CreateCubemapTexture(ei, this.FACE_BACK, ii, ui, Ui, Wi, mi, Ri),
+           left: this.CreateCubemapTexture(ei, this.FACE_LEFT, ii, ui, Ui, Wi, mi, Ri),
+           right: this.CreateCubemapTexture(ei, this.FACE_RIGHT, ii, ui, Ui, Wi, mi, Ri),
+           up: this.CreateCubemapTexture(ei, this.FACE_UP, ii, ui, Ui, Wi, mi, Ri),
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L11-L23` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L90-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L90-L108) · [Before (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L11-L23)

```diff
-       let GV = 0;
-       return {
-         id_length: VV[GV++],
-         colormap_type: VV[GV++],
-         image_type: VV[GV++],
-         colormap_index: VV[GV++] | VV[GV++] << 8,
-         colormap_length: VV[GV++] | VV[GV++] << 8,
-         colormap_size: VV[GV++],
-         origin: [VV[GV++] | VV[GV++] << 8, VV[GV++] | VV[GV++] << 8],
-         width: VV[GV++] | VV[GV++] << 8,
-         height: VV[GV++] | VV[GV++] << 8,
-         pixel_size: VV[GV++],
-         flags: VV[17]
+       let ui = mi(ii, 0);
+       if ("#" != ui[0] || "?" != ui[1]) throw "Bad HDR Format.";
+       let Ui = !1,
+         ei = !1,
+         Ri = 0;
+       do {
+         Ri += ui.length + 1, ui = mi(ii, Ri), "FORMAT=32-bit_rle_rgbe" == ui ? ei = !0 : 0 == ui.length && (Ui = !0)
+       } while (!Ui);
+       if (!ei) throw "HDR Bad header format, unsupported FORMAT";
+       Ri += ui.length + 1, ui = mi(ii, Ri);
+       const Wi = /^-Y (.*) \+X (.*)$/g.exec(ui);
+       if (!Wi || Wi.length < 3) throw "HDR Bad header format, no size";
+       const li = parseInt(Wi[2]),
+         Gi = parseInt(Wi[1]);
+       if (li < 8 || li > 32767) throw "HDR Bad header format, unsupported size";
+       return Ri += ui.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L28-L49` → after: `L113-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L113-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L113-L148) · [Before (L28-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L28-L49)

```diff
-       if (GV.length < 19) return void kV.e.Error("Unable to load TGA file - Not enough data to contain header");
-       let FV = 18;
-       const lV = iV(GV);
-       if (lV.id_length + FV > GV.length) return void kV.e.Error("Unable to load TGA file - Not enough data");
-       FV += lV.id_length;
-       let KV, yV = !1,
-         IV = !1,
-         dV = !1;
-       switch (lV.image_type) {
-         case 9:
-           yV = !0;
-         case 1:
-           IV = !0;
-           break;
-         case 10:
-           yV = !0;
- ... (6 more removed lines; see GitHub link above)
+       return function(ii, ui) {
+         let Ui = ui.height;
+         const ei = ui.width;
+         let Ri, mi, li, Gi, vi, Si, Pi, Di, Zi = ui.dataPosition;
+         const Xi = new ArrayBuffer(4 * ei),
+           Qi = new Uint8Array(Xi),
+           zi = new ArrayBuffer(ui.width * ui.height * 4 * 3),
+           Yi = new Float32Array(zi);
+         for (; Ui > 0;) {
+           if (Ri = ii[Zi++], mi = ii[Zi++], li = ii[Zi++], Gi = ii[Zi++], 2 != Ri || 2 != mi || 128 & li || ui.width < 8 || ui.width > 32767) return Ii(ii, ui);
+           if ((li << 8 | Gi) != ei) throw "HDR Bad header format, wrong scan line width";
+           for (Si = 0, Di = 0; Di < 4; Di++)
+             for (Pi = (Di + 1) * ei; Si < Pi;)
+               if (Ri = ii[Zi++], mi = ii[Zi++], Ri > 128) {
+                 if (vi = Ri - 128, 0 == vi || vi > Pi - Si) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; vi-- > 0;) Qi[Si++] = mi
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L51-L85` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L150) · [Before (L51-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L51-L85)

```diff
-       const XV = lV.pixel_size >> 3,
-         MV = lV.width * lV.height * XV;
-       let LV, jV, RV, eV, gV, YV, wV;
-       if (IV && (LV = GV.subarray(FV, FV += lV.colormap_length * (lV.colormap_size >> 3))), yV) {
-         let VV, kV, iV;
-         KV = new Uint8Array(MV);
-         let lV = 0;
-         const fV = new Uint8Array(XV);
-         for (; FV < MV && lV < MV;)
-           if (VV = GV[FV++], kV = 1 + (127 & VV), 128 & VV) {
-             for (iV = 0; iV < XV; ++iV) fV[iV] = GV[FV++];
-             for (iV = 0; iV < kV; ++iV) KV.set(fV, lV + iV * XV);
-             lV += XV * kV
-           } else {
-             for (kV *= XV, iV = 0; iV < kV; ++iV) KV[lV + iV] = GV[FV++];
-             lV += kV
- ... (19 more removed lines; see GitHub link above)
+       return Pi
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L87-L157` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L152) · [Before (L87-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L87-L157)

```diff
-     const fV = {
-       GetTGAHeader: iV,
-       UploadContent: lV,
-       _getImageData8bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
-         const IV = FV,
-           dV = GV,
-           XV = VV.width,
-           MV = VV.height;
-         let LV, jV, RV, eV = 0;
-         const gV = new Uint8Array(XV * MV * 4);
-         for (RV = kV; RV !== lV; RV += iV)
-           for (jV = fV; jV !== yV; jV += KV, eV++) LV = IV[eV], gV[4 * (jV + XV * RV) + 3] = 255, gV[4 * (jV + XV * RV) + 2] = dV[3 * LV + 0], gV[4 * (jV + XV * RV) + 1] = dV[3 * LV + 1], gV[4 * (jV + XV * RV) + 0] = dV[3 * LV + 2];
-         return gV
-       },
-       _getImageData16bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
-         const IV = FV,
- ... (55 more removed lines; see GitHub link above)
+     Ri.FACE_LEFT = [new ei.p(-1, -1, -1), new ei.p(1, -1, -1), new ei.p(-1, 1, -1), new ei.p(1, 1, -1)], Ri.FACE_RIGHT = [new ei.p(1, -1, 1), new ei.p(-1, -1, 1), new ei.p(1, 1, 1), new ei.p(-1, 1, 1)], Ri.FACE_FRONT = [new ei.p(1, -1, -1), new ei.p(1, -1, 1), new ei.p(1, 1, -1), … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L163` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L158) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L167` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L162-L166) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L167)

```diff
-           fV = iV(kV);
+           Ri = li(ei),
+           Wi = Gi(ei, Ri),
+           mi = Ri.width * Ri.height,
+           Ii = new Float32Array(4 * mi);
+         for (let li = 0; li < mi; li += 1) Ii[4 * li] = Wi[3 * li], Ii[4 * li + 1] = Wi[3 * li + 1], Ii[4 * li + 2] = Wi[3 * li + 2], Ii[4 * li + 3] = 1;
```

#### 10. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L169` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/375.js#L168-L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/375.js#L169)

```diff
-           lV(GV, kV)
+           const ii = ui.FX();
+           ui.type = 1, ui.format = 5, ui._gammaSpace = !1, ii._uploadDataToTextureDirectly(ui, Ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   54913: (VV, GV, FV) => {
+   55217: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L6-L7)

```diff
-       ReadExrDataAsync: () => XG,
-       _ExrTextureLoader: () => dG
+       _KTXTextureLoader: () => Xi
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L9-L43` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L8-L47) · [Before (L9-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L9-L43)

```diff
-     var kV = FV(43335),
-       iV = FV(43487),
-       lV = FV(43581);
-     const fV = 4,
-       KV = 4,
-       yV = 1,
-       IV = 2,
-       dV = 8,
-       XV = 65536,
-       MV = XV >> 3,
-       LV = 14,
-       jV = 65537,
-       RV = 1 << LV,
-       eV = RV - 1,
-       gV = 59,
-       YV = 63,
- ... (19 more removed lines; see GitHub link above)
+     var ei = Ui(43288);
+     class Ri {
+       constructor(ii, ui) {
+         if (this.data = ii, this.isInvalid = !1, !Ri.IsValid(ii)) return this.isInvalid = !0, void ei.d.Error("texture missing KTX identifier");
+         const Ui = Uint32Array.BYTES_PER_ELEMENT,
+           Wi = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ui),
+           mi = 67305985 === Wi.getUint32(0, !0);
+         return this.glType = Wi.getUint32(1 * Ui, mi), this.glTypeSize = Wi.getUint32(2 * Ui, mi), this.glFormat = Wi.getUint32(3 * Ui, mi), this.glInternalFormat = Wi.getUint32(4 * Ui, mi), this.glBaseInternalFormat = Wi.getUint32(5 * Ui, mi), this.pixelWidth = Wi.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(ii, ui) {
+         switch (this.loadType) {
+           case Ri.COMPRESSED_2D:
+             this._upload2DCompressedLevels(ii, ui);
+           case Ri.TEX_2D:
+           case Ri.COMPRESSED_3D:
+           case Ri.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L45-L48` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L49-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L49-L78) · [Before (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L45-L48)

```diff
- 
-     function TV(VV, GV) {
-       const FV = VV.getUint8(GV.value);
-       return GV.value += yV, FV
+     Ri.HEADER_LEN = 64, Ri.COMPRESSED_2D = 0, Ri.COMPRESSED_3D = 1, Ri.TEX_2D = 2, Ri.TEX_3D = 3;
+     class Wi {
+       constructor(ii) {
+         this._pendingActions = new Array, this._workerInfos = ii.map((ii => ({
+           workerPromise: Promise.resolve(ii),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const ii of this._workerInfos) ii.workerPromise.then((ii => {
+           ii.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(ii) {
+         this._executeOnIdleWorker(ii) || this._pendingActions.push(ii)
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L50-L53` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L80-L106) · [Before (L50-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L50-L53)

```diff
- 
-     function cV(VV, GV) {
-       const FV = VV.getUint16(GV.value, !0);
-       return GV.value += IV, FV
+     class mi extends Wi {
+       constructor(ii, ui) {
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mi.DefaultOptions;
+         super([]), this._maxWorkers = ii, this._createWorkerAsync = ui, this._options = Ui
+       }
+       push(ii) {
+         if (!this._executeOnIdleWorker(ii))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const ui = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(ui), this._execute(ui, ii)
+           } else this._pendingActions.push(ii)
+       }
+       _execute(ii, ui) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L57-L58` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L114-L115) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L57-L58)

```diff
-       const FV = VV[GV.value];
-       return GV.value += yV, FV
+       const Ui = ui?.jsDecoderModule || KTX2DECODER;
+       ii && (ii.wasmBaseUrl && (Ui.Transcoder.WasmBaseUrl = ii.wasmBaseUrl), ii.wasmUASTCToASTC && (Ui.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ii.wasmUASTCToASTC), ii.wasmUASTCToBC7 && (Ui.LiteTranscoder_UASTC_BC7.WasmModuleURL = ii.wasmUASTCToBC7), ii.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L61` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L118) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L61)

```diff
-     function aV(VV, GV) {
+     function Pi(ii) {
```

#### 8. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L63-L104` → after: `L120-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L120-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L120-L151) · [Before (L63-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L63-L104)

```diff
-       return FV = "getBigInt64" in DataView.prototype ? Number(VV.getBigInt64(GV.value, !0)) : VV.getUint32(GV.value + 4, !0) + Number(VV.getUint32(GV.value, !0) << 32), GV.value += dV, FV
-     }
- 
-     function BV(VV, GV) {
-       const FV = VV.getFloat32(GV.value, !0);
-       return GV.value += KV, FV
-     }
- 
-     function mV(VV, GV) {
-       return (0, lV.d)(cV(VV, GV))
-     }
- 
-     function DV(VV, GV) {
-       return (0, lV.j)((0, iV.d)(BV(VV, GV), -lV.g, lV.g))
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       "undefined" === typeof ii && "undefined" !== typeof KTX2DECODER && (ii = KTX2DECODER), onmessage = Ui => {
+         if (Ui.data) switch (Ui.data.action) {
+           case "init": {
+             const ei = Ui.data.urls;
+             ei && (ei.jsDecoderModule && "undefined" === typeof ii && (importScripts(ei.jsDecoderModule), ii = KTX2DECODER), Si(ei)), Ui.data.wasmBinaries && Si(void 0, {
+               ...Ui.data.wasmBinaries,
+               jsDecoderModule: ii
+             }), ui = new ii.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             ii.KTX2Decoder.DefaultDecoderOptions = Ui.data.options;
+             break;
+           case "decode":
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L106-L170` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L153-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L153-L154) · [Before (L106-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L106-L170)

```diff
-             }
-             return GV.value += 1, iV
-           }(VV, GV, kV);
-         case "chromaticities":
-           return function(VV, GV) {
-             return {
-               redX: BV(VV, GV),
-               redY: BV(VV, GV),
-               greenX: BV(VV, GV),
-               greenY: BV(VV, GV),
-               blueX: BV(VV, GV),
-               blueY: BV(VV, GV),
-               whiteX: BV(VV, GV),
-               whiteY: BV(VV, GV)
-             }
-           }(VV, GV);
- ... (49 more removed lines; see GitHub link above)
+             }))
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L181` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L157) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L181)

```diff
-       VV[VV.NO_COMPRESSION = 0] = "NO_COMPRESSION", VV[VV.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", VV[VV.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", VV[VV.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", VV[VV.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", VV[VV.PXR24_COMPRESSION = 5] = "PX … [truncated]
+       ii[ii.ETC1S = 0] = "ETC1S", ii[ii.UASTC4x4 = 1] = "UASTC4x4", ii[ii.RGBA32 = 2] = "RGBA32"
```

#### 11. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L184` → after: `L160-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L160-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L160-L163) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L184)

```diff
-       VV[VV.INCREASING_Y = 0] = "INCREASING_Y", VV[VV.DECREASING_Y = 1] = "DECREASING_Y"
+       ii[ii.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", ii[ii.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", ii[ii.BC7_RGBA = 1] = "BC7_RGBA", ii[ii.BC3_RGBA = 2] = "BC3_RGBA", ii[ii.BC1_RGB = 3] = "BC1_RGB", ii[ii.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", ii[ii.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(Gi || (Gi = {})),
+     function(ii) {
+       ii[ii.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", ii[ii.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", ii[ii.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", ii[ii.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L186-L224` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L165-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L165-L167) · [Before (L186-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L186-L224)

```diff
-     const EV = 20000630;
- 
-     function uV(VV, GV) {
-       if (VV.getUint32(0, !0) != EV) throw new Error("Incorrect OpenEXR format");
-       const FV = VV.getUint8(4),
-         iV = VV.getUint8(5),
-         lV = {
-           singleTile: !!(2 & iV),
-           longName: !!(4 & iV),
-           deepFormat: !!(8 & iV),
-           multiPart: !!(16 & iV)
-         };
-       GV.value = 8;
-       const fV = {};
-       let KV = !0;
-       for (; KV;) {
- ... (23 more removed lines; see GitHub link above)
+     class Di {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
```

#### 13. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L226-L231` → after: `L169-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L169-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L169-L204) · [Before (L226-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L226-L231)

```diff
-     }
- 
-     function vV(VV, GV, FV, kV) {
-       return {
-         c: VV = VV << 8 | pV(FV, kV),
-         lc: GV += 8
+       static _Initialize(ii) {
+         if (Di._WorkerPoolPromise || Di._DecoderModulePromise) return;
+         const ui = {
+           wasmBaseUrl: vi.f.ScriptBaseUrl,
+           jsDecoderModule: vi.f.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: vi.f.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: vi.f.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: vi.f.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: vi.f.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         ii && "function" === typeof Worker && "undefined" !== typeof URL ? Di._WorkerPoolPromise = new Promise((Ui => {
+ ... (20 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L233-L239` → after: `L206-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L206-L214) · [Before (L233-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L233-L239)

```diff
-     }
- 
-     function SV(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
-       if (VV == GV) {
-         if (kV < 8) {
-           const VV = vV(FV, kV, iV, lV);
-           FV = VV.c, kV = VV.lc
+       constructor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di.DefaultNumWorkers;
+         this._engine = ii;
+         const Ui = "object" === typeof ui && ui.workerPool || Di.WorkerPool;
+         if (Ui) Di._WorkerPoolPromise = Promise.resolve(Ui);
+         else {
+           "object" === typeof ui ? Di._KTX2DecoderModule = ui?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (Di._KTX2DecoderModule = KTX2DECODER);
+           const ii = "number" === typeof ui ? ui : ui.numWorkers ?? Di.DefaultNumWorkers;
+           Di._Initialize(ii)
```

#### 15. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L253-L283` → after: `L217-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L217-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L217-L255) · [Before (L253-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L253-L283)

```diff
-     }
-     const PV = new Array(59);
- 
-     function HV(VV, GV, FV, kV, iV, lV) {
-       const fV = GV;
-       let KV = 0,
-         yV = 0;
-       for (; kV <= iV; kV++) {
-         if (fV.value - GV.value > FV) return;
-         let IV = WV(6, KV, yV, VV, fV);
-         const dV = IV.l;
-         if (KV = IV.c, yV = IV.lc, lV[kV] = dV, dV == YV) {
-           if (fV.value - GV.value > FV) throw new Error("Error in HufUnpackEncTable");
-           IV = WV(8, KV, yV, VV, fV);
-           let dV = IV.l + wV;
-           if (KV = IV.c, yV = IV.lc, kV + dV > iV + 1) throw new Error("Error in HufUnpackEncTable");
- ... (15 more removed lines; see GitHub link above)
+       async _uploadAsync(ii, ui, Ui) {
+         const ei = await this._decodeAsync(ii, Ui);
+         this._createTexture(ei, ui, Ui)
+       }
+       async _decodeAsync(ii, ui) {
+         const Ui = this._engine.getCaps(),
+           ei = {
+             astc: !!Ui.astc,
+             bptc: !!Ui.bptc,
+             s3tc: !!Ui.s3tc,
+             pvrtc: !!Ui.pvrtc,
+             etc2: !!Ui.etc2,
+             etc1: !!Ui.etc1
+           };
+         if (Di._WorkerPoolPromise) {
+           const Ui = await Di._WorkerPoolPromise;
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L285-L287` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L257-L267) · [Before (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L285-L287)

```diff
-         for (let FV = 0; FV < jV; ++FV) {
-           const GV = VV[FV];
-           GV > 0 && (VV[FV] = GV | PV[GV]++ << 6)
+         if (Di._DecoderModulePromise) {
+           const ei = await Di._DecoderModulePromise;
+           return Di.DefaultDecoderOptions.isDirty && (Di._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Di.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Ri, Wi) => {
+             ei.decode(ii, Ui, ui).then((ii => {
+               Ri(ii)
+             })).catch((ii => {
+               Wi({
+                 message: ii
+               })
+             }))
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L289-L334` → after: `L269-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L269-L286) · [Before (L289-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L289-L334)

```diff
-       }(lV)
-     }
- 
-     function nV(VV) {
-       return 63 & VV
-     }
- 
-     function xV(VV) {
-       return VV >> 6
-     }
- 
-     function sV(VV, GV, FV, kV, iV, lV) {
-       const fV = FV.value,
-         KV = AV(GV, FV),
-         yV = AV(GV, FV);
-       FV.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(ii, ui, Ui) {
+         if ((ii.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, ui), Ui && (Ui.transcodedFormat = ii.transcodedFormat, Ui.isInGammaSpace = ii.isInGammaSpace, Ui.hasAlpha = ii.hasAlpha, Ui.transcoderName = ii.transcoderName);
+         let ei = !0;
+         switch (ii.transcodedFormat) {
+           case 32856:
+             ui.type = 0, ui.format = 5;
+             break;
+           case 33321:
+             ui.type = 0, ui.format = 6;
+             break;
+           case 33323:
+             ui.type = 0, ui.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L336-L365` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L288-L292) · [Before (L336-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L336-L365)

```diff
-       }(dV, KV, yV, XV),
-       function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
-         let IV = 0,
-           dV = 0;
-         const XV = fV,
-           MV = Math.trunc(kV.value + (iV + 7) / 8);
-         for (; kV.value < MV;) {
-           let iV = vV(IV, dV, FV, kV);
-           for (IV = iV.c, dV = iV.lc; dV >= LV;) {
-             const fV = GV[IV >> dV - LV & eV];
-             if (fV.len) {
-               dV -= fV.len;
-               const VV = SV(fV.lit, lV, IV, dV, FV, kV, KV, yV, XV);
-               VV && (IV = VV.c, dV = VV.lc)
-             } else {
-               if (!fV.p) throw new Error("hufDecode issues");
- ... (14 more removed lines; see GitHub link above)
+         if (ui._gammaSpace = ii.isInGammaSpace, ui.generateMipMaps = ii.mipmaps.length > 1, ui.width = ii.mipmaps[0].width, ui.height = ii.mipmaps[0].height, ii.errors) throw new Error("KTX2 container - could not transcode the data. " + ii.errors);
+         for (let Ri = 0; Ri < ii.mipmaps.length; ++Ri) {
+           const Ui = ii.mipmaps[Ri];
+           if (!Ui || !Ui.data) throw new Error("KTX2 container - could not transcode one of the image");
+           ei ? (ui.width = Ui.width, ui.height = Ui.height, this._engine._uploadDataToTextureDirectly(ui, Ui.data, 0, Ri, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(ui, ii.transcodedFormat, Ui.width, Ui.height, Ui.data, 0, Ri)
```

#### 19. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L367-L375` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L294-L299) · [Before (L367-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L367-L375)

```diff
-         const jV = 8 - iV & 7;
-         for (IV >>= jV, dV -= jV; dV > 0;) {
-           const VV = GV[IV << LV - dV & eV];
-           if (!VV.len) throw new Error("HufDecode issues");
-           {
-             dV -= VV.len;
-             const GV = SV(VV.lit, lV, IV, dV, FV, kV, KV, yV, XV);
-             GV && (IV = GV.c, dV = GV.lc)
-           }
+         ui._extension = ".ktx2", ui.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(ii) {
+         if (ii.byteLength >= 12) {
+           const ui = new Uint8Array(ii.buffer, ii.byteOffset, 12);
+           if (171 === ui[0] && 75 === ui[1] && 84 === ui[2] && 88 === ui[3] && 32 === ui[4] && 50 === ui[5] && 48 === ui[6] && 187 === ui[7] && 13 === ui[8] && 10 === ui[9] && 26 === ui[10] && 10 === ui[11]) return !0
```

#### 20. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L377-L383` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L301-L302) · [Before (L377-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L377-L383)

```diff
-       }(dV, XV, VV, FV, IV, yV, lV, iV, {
-         value: 0
-       })
-     }
- 
-     function NV(VV) {
-       return 65535 & VV
+         return !1
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L387-L397` → after: `L306-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L306-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L306-L348) · [Before (L387-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L387-L397)

```diff
-       const GV = NV(VV);
-       return GV > 32767 ? GV - 65536 : GV
-     }
- 
-     function bV(VV, GV) {
-       const FV = zV(VV),
-         kV = zV(GV),
-         iV = FV + (1 & kV) + (kV >> 1);
-       return {
-         a: iV,
-         b: iV - kV
+       switch (ii) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+         case 37841:
+ ... (27 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L399-L407` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L350-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L350-L365) · [Before (L399-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L399-L407)

```diff
-     }
- 
-     function hV(VV, GV) {
-       const FV = NV(VV),
-         kV = NV(GV),
-         iV = FV - (kV >> 1) & ZV;
-       return {
-         a: kV + iV - rV & ZV,
-         b: iV
+       return null
+     }
+     Di.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Di.DefaultNumWorkers = Di.GetDefaultNumWorkers(), Di.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
```

#### 23. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L409-L454` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L367-L368) · [Before (L409-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L409-L454)

```diff
-     }
- 
-     function QV(VV, GV, FV, kV, iV, lV, fV) {
-       const KV = fV < 16384,
-         yV = FV > iV ? iV : FV;
-       let IV, dV, XV = 1;
-       for (; XV <= yV;) XV <<= 1;
-       for (XV >>= 1, IV = XV, XV >>= 1; XV >= 1;) {
-         dV = 0;
-         const fV = dV + lV * (iV - IV),
-           yV = lV * XV,
-           MV = lV * IV,
-           LV = kV * XV,
-           jV = kV * IV;
-         let RV, eV, gV, YV;
-         for (; dV <= fV; dV += MV) {
- ... (30 more removed lines; see GitHub link above)
+       get isDirty() {
+         return this._isDirty
```

#### 24. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L456-L654` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L370-L371) · [Before (L456-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L456-L654)

```diff
-       return dV
-     }
- 
-     function VG(VV) {
-       return new DataView(VV.array.buffer, VV.offset.value, VV.size)
-     }
- 
-     function GG(VV) {
-       const GV = VV.viewer.buffer.slice(VV.offset.value, VV.offset.value + VV.size),
-         FV = new Uint8Array(function(VV) {
-           let GV = VV.byteLength;
-           const FV = [];
-           let kV = 0;
-           const iV = new DataView(VV);
-           for (; GV > 0;) {
-             const VV = iV.getInt8(kV++);
- ... (183 more removed lines; see GitHub link above)
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 25. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L656-L670` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L373-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L373-L374) · [Before (L656-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L656-L670)

```diff
-       if (1 === iV.type) switch (kV) {
-         case lG.Float:
-           iV.getter = mV, iV.inputSize = IV;
-           break;
-         case lG.HalfFloat:
-           iV.getter = cV, iV.inputSize = IV
-       } else {
-         if (2 !== iV.type) throw new Error("Unsupported pixelType " + iV.type + " for " + VV.compression);
-         switch (kV) {
-           case lG.Float:
-             iV.getter = BV, iV.inputSize = KV;
-             break;
-           case lG.HalfFloat:
-             iV.getter = DV, iV.inputSize = KV
-         }
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(ii) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== ii && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = ii, this._isDirty = !0)
```

#### 26. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L672-L714` → after: `L376-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L376-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L376-L416) · [Before (L672-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L672-L714)

```diff
-       iV.blockCount = iV.height / iV.scanlineBlockSize;
-       for (let KV = 0; KV < iV.blockCount; KV++) aV(GV, FV);
-       const yV = iV.width * iV.height * iV.outputChannels;
-       switch (kV) {
-         case lG.Float:
-           iV.byteArray = new Float32Array(yV), iV.textureType = 1, fV && iV.byteArray.fill(1, 0, yV);
-           break;
-         case lG.HalfFloat:
-           iV.byteArray = new Uint16Array(yV), iV.textureType = 2, fV && iV.byteArray.fill(15360, 0, yV);
-           break;
-         default:
-           throw new Error("Unsupported type: " + kV)
-       }
-       let dV = 0;
-       for (const KV of VV.channels) void 0 !== iV.decodeChannels[KV.name] && (iV.channelLineOffsets[KV.name] = dV * iV.width), dV += 2 * KV.pixelType;
-       return iV.bytesPerLine = iV.width * dV, iV.outLineWidth = iV.width * iV.outputChannels, "INCREASING_Y" === VV.lineOrder ? iV.scanOrder = VV => VV : iV.scanOrder = VV => iV.height - 1 - VV, 4 == iV.outputChannels ? (iV.format = 5, iV.linearSpace = !0) : (iV.format = 6, iV.li … [truncated]
- ... (27 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
+       }
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(ii) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== ii && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = ii, this._isDirty = !0)
+       }
+       get forceRGBA() {
+         return this._forceRGBA
+       }
+       set forceRGBA(ii) {
+         this._forceRGBA !== ii && (this._forceRGBA = ii, this._isDirty = !0)
+       }
+       get forceR8() {
+         return this._forceR8
+       }
+       set forceR8(ii) {
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L717` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L419) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = ii, ii
```

#### 28. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L719-L720` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L421) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L719-L720)

```diff
-     }
-     KG.DefaultOutputType = lG.HalfFloat, KG.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 29. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L725-L726` → after: `L426-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L426-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L426-L434) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L725-L726)

```diff
-       loadCubeData(VV, GV, FV, kV, iV) {
-         throw ".exr not supported in Cube."
+       loadCubeData(ii, ui, Ui, ei) {
+         if (Array.isArray(ii)) return;
+         ui._invertVScale = !ui.invertY;
+         const Wi = ui.FX(),
+           mi = new Ri(ii, 6),
+           li = Zi(mi.glInternalFormat);
+         null !== li ? (ui.format = li, ui._useSRGBBuffer = Wi._getUseSRGBBuffer(!0, !ui.generateMipMaps), ui._gammaSpace = !0) : ui.format = mi.glInternalFormat;
+         const Gi = mi.numberOfMipmapLevels > 1 && ui.generateMipMaps;
+         Wi._unpackFlipY(!0), mi.uploadLevels(ui, ui.generateMipMaps), ui.width = mi.pixelWidth, ui.height = mi.pixelHeight, Wi._setCubeMapTextureParams(ui, Gi, mi.numberOfMipmapLevels - 1), ui.isReady = !0, ui.onLoadedObservable.notifyObservers(ui), ui.onLoadedObservable.clear(), … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L728-L740` → after: `L436-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L436-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L436-L448) · [Before (L728-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L728-L740)

```diff
-       loadData(VV, GV, FV) {
-         const iV = new DataView(VV.buffer),
-           lV = {
-             value: 0
-           },
-           fV = uV(iV, lV);
-         yG(fV, iV, lV, KG.DefaultOutputType).then((VV => {
-           IG(VV, fV, iV, lV);
-           const kV = fV.dataWindow.xMax - fV.dataWindow.xMin + 1,
-             KV = fV.dataWindow.yMax - fV.dataWindow.yMin + 1;
-           FV(kV, KV, GV.generateMipMaps, !1, (() => {
-             const FV = GV.JR();
-             GV.format = fV.format, GV.type = VV.textureType, GV.invertY = !1, GV._gammaSpace = !fV.linearSpace, VV.byteArray && FV._uploadDataToTextureDirectly(GV, VV.byteArray, 0, 0, void 0, !0)
+       loadData(ii, ui, Ui, Wi) {
+         if (Ri.IsValid(ii)) {
+           ui._invertVScale = !ui.invertY;
+           const ei = new Ri(ii, 1),
+             Wi = Zi(ei.glInternalFormat);
+           null !== Wi ? (ui.format = Wi, ui._useSRGBBuffer = ui.FX()._getUseSRGBBuffer(!0, !ui.generateMipMaps), ui._gammaSpace = !0) : ui.format = ei.glInternalFormat, Ui(ei.pixelWidth, ei.pixelHeight, ui.generateMipMaps, !0, (() => {
+             ei.uploadLevels(ui, ui.generateMipMaps)
+           }), ei.isInvalid)
+         } else if (Di.IsValid(ii)) {
+           new Di(ui.FX())._uploadAsync(ii, ui, Wi).then((() => {
+             Ui(ui.width, ui.height, ui.generateMipMaps, !0, (() => {}), !1)
+           }), (ii => {
+             ei.d.Warn(`Failed to load KTX2 texture data: ${ii.message}`), Ui(0, 0, !1, !1, (() => {}), !0)
```

#### 31. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L742-L770` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/376.js#L450) · [Before (L742-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/376.js#L742-L770)

```diff
-         })).catch((VV => {
-           kV.e.Error("Failed to load EXR texture: ", VV)
-         }))
-       }
-     }
-     async function XG(VV) {
-       const GV = new DataView(VV),
-         FV = {
-           value: 0
-         },
-         iV = uV(GV, FV);
-       try {
-         const VV = await yG(iV, GV, FV, lG.Float);
-         return IG(VV, iV, GV, FV), VV.byteArray ? {
-           width: iV.dataWindow.xMax - iV.dataWindow.xMin + 1,
-           height: iV.dataWindow.yMax - iV.dataWindow.yMin + 1,
- ... (13 more removed lines; see GitHub link above)
+         } else ei.d.Error("texture missing KTX identifier"), Ui(0, 0, !1, !1, (() => {}), !0)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/377.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/377.js#L4-L6)

```diff
-   54990: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
+   55225: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       _TGATextureLoader: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/377.js#L8-L86) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimation",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
+     var ei = Ui(43288);
+ 
+     function Ri(ii) {
+       let ui = 0;
+       return {
+         id_length: ii[ui++],
+         colormap_type: ii[ui++],
+         image_type: ii[ui++],
+         colormap_index: ii[ui++] | ii[ui++] << 8,
+         colormap_length: ii[ui++] | ii[ui++] << 8,
+         colormap_size: ii[ui++],
+         origin: [ii[ui++] | ii[ui++] << 8, ii[ui++] | ii[ui++] << 8],
+         width: ii[ui++] | ii[ui++] << 8,
+         height: ii[ui++] | ii[ui++] << 8,
+         pixel_size: ii[ui++],
+         flags: ii[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L236` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L88-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/377.js#L88-L99) · [Before (L13-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/377.js#L13-L236)

```diff
-       name: iV,
-       shader: lV
-     }
-   },
-   54950: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimationDeclaration",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
- ... (208 more removed lines; see GitHub link above)
+       GetTGAHeader: Ri,
+       UploadContent: Wi,
+       _getImageData8bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
+         const Ii = Ui,
+           vi = ui,
+           Si = ii.width,
+           Pi = ii.height;
+         let Di, Zi, Xi, Qi = 0;
+         const zi = new Uint8Array(Si * Pi * 4);
+         for (Xi = ei; Xi !== Wi; Xi += Ri)
+           for (Zi = mi; Zi !== Gi; Zi += li, Qi++) Di = Ii[Qi], zi[4 * (Zi + Si * Xi) + 3] = 255, zi[4 * (Zi + Si * Xi) + 2] = vi[3 * Di + 0], zi[4 * (Zi + Si * Xi) + 1] = vi[3 * Di + 1], zi[4 * (Zi + Si * Xi) + 0] = vi[3 * Di + 2];
+         return zi
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L238-L243` → after: `L101-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L101-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/377.js#L101-L156) · [Before (L238-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/377.js#L238-L243)

```diff
-       KV = "defaultVertexDeclaration",
-       yV = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     kV.c.IncludesShadersStore[KV] || (kV.c.IncludesShadersStore[KV] = yV);
-     const IV = {
-       name: KV,
-       shader: yV
+       _getImageData16bits: function(ii, ui, Ui, ei, Ri, Wi, mi, li, Gi) {
+         const Ii = Ui,
+           vi = ii.width,
+           Si = ii.height;
+         let Pi, Di, Zi, Xi = 0;
+         const Qi = new Uint8Array(vi * Si * 4);
+         for (Zi = ei; Zi !== Wi; Zi += Ri)
+           for (Di = mi; Di !== Gi; Di += li, Xi += 2) {
+             Pi = Ii[Xi + 0] + (Ii[Xi + 1] << 8);
+             const ii = 255 * ((31744 & Pi) >> 10) / 31 | 0,
+               ui = 255 * ((992 & Pi) >> 5) / 31 | 0,
+               Ui = 255 * (31 & Pi) / 31 | 0;
+             Qi[4 * (Di + vi * Zi) + 0] = ii, Qi[4 * (Di + vi * Zi) + 1] = ui, Qi[4 * (Di + vi * Zi) + 2] = Ui, Qi[4 * (Di + vi * Zi) + 3] = 32768 & Pi ? 0 : 255
+           }
+         return Qi
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L245-L388` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/377.js#L158-L171) · [Before (L245-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/377.js#L245-L388)

```diff
-     var dV = FV(54919),
-       XV = FV(54927),
-       MV = FV(54929);
-     const LV = "uvAttributeDeclaration",
-       jV = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     kV.c.IncludesShadersStore[LV] || (kV.c.IncludesShadersStore[LV] = jV);
-     const RV = {
-       name: LV,
-       shader: jV
-     };
-     var eV = FV(54938),
-       gV = FV(54946),
-       YV = FV(54950),
-       wV = FV(54955);
-     const oV = "prePassVertexDeclaration",
-       OV = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     class li {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(ii, ui, Ui) {
+         const ei = new Uint8Array(ii.buffer, ii.byteOffset, ii.byteLength),
+           mi = Ri(ei);
+         Ui(mi.width, mi.height, ui.generateMipMaps, !1, (() => {
+           Wi(ui, ei)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/378.js#L4) · [Before (L4-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/378.js#L4-L135)

```diff
-   55034: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "clipPlaneFragment",
-       lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55021: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
- ... (116 more removed lines; see GitHub link above)
+   55233: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L137` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/378.js#L6-L7) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/378.js#L137)

```diff
-       defaultPixelShader: () => HG
+       ReadExrDataAsync: () => Du,
+       _ExrTextureLoader: () => Pu
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L139-L339` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L9-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/378.js#L9-L771) · [Before (L139-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/378.js#L139-L339)

```diff
-     var kV = FV(43342);
-     const iV = "decalFragmentDeclaration",
-       lV = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-         name: iV,
-         shader: lV
-       },
-       KV = "defaultFragmentDeclaration",
-       yV = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     kV.c.IncludesShadersStore[KV] || (kV.c.IncludesShadersStore[KV] = yV);
-     const IV = {
-       name: KV,
-       shader: yV
-     };
-     var dV = FV(54919),
- ... (185 more removed lines; see GitHub link above)
+     var ei = Ui(43288),
+       Ri = Ui(43429),
+       Wi = Ui(43527);
+     const mi = 4,
+       li = 4,
+       Gi = 1,
+       Ii = 2,
+       vi = 8,
+       Si = 65536,
+       Pi = Si >> 3,
+       Di = 14,
+       Zi = 65537,
+       Xi = 1 << Di,
+       Qi = Xi - 1,
+       zi = 59,
+       Yi = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L8` → after: `L4-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/379.js#L4-L126) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/379.js#L4-L8)

```diff
-   54938: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(43342);
+   55301: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "bakedVertexAnimation",
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55258: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+ ... (107 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L11-L17` → after: `L129-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L129-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/379.js#L129-L226) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/379.js#L11-L17)

```diff
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   66156: (VV, GV, FV) => {
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55264: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "instancesDeclaration",
+       Wi = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+ ... (82 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L19-L27` → after: `L228-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L228-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/379.js#L228-L385) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/379.js#L19-L27)

```diff
-       rgbdDecodePixelShader: () => yV
-     });
-     var kV = FV(43342),
-       iV = FV(54938);
-     const lV = "rgbdDecodePixelShader",
-       fV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     kV.c.ShadersStore[lV] || (kV.c.ShadersStore[lV] = fV);
-     const KV = [iV.c];
-     for (const IV of KV) kV.c.IncludesShadersStore[IV.name] || (kV.c.IncludesShadersStore[IV.name] = IV.shader);
+       defaultVertexShader: () => Vu
+     });
+     var ei = Ui(43295);
+     const Ri = "decalVertexDeclaration",
+       Wi = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+         name: Ri,
+         shader: Wi
+       },
+       li = "defaultVertexDeclaration",
+       Gi = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     ei.b.IncludesShadersStore[li] || (ei.b.IncludesShadersStore[li] = Gi);
+     const Ii = {
+       name: li,
+       shader: Gi
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/380.js#L4-L57) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/380.js#L4)

```diff
-   54938: (VV, GV, FV) => {
+   55339: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "clipPlaneFragment",
+       Wi = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55325: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+ ... (38 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L61-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/380.js#L61-L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/380.js#L8)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
+     const Ri = "fogFragmentDeclaration",
+       Wi = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55252: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi
+     });
+     var ei = Ui(43295);
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L11` → after: `L77-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L77-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/380.js#L77-L103) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/380.js#L11)

```diff
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55282: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "logDepthDeclaration",
+       Wi = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L109-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/380.js#L109-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/380.js#L17)

```diff
-   66175: (VV, GV, FV) => {
+   55245: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "meshUboDeclaration",
+       Wi = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55241: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L19-L27` → after: `L137-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L137-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/380.js#L137-L336) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/380.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => yV
-     });
-     var kV = FV(43342),
-       iV = FV(54938);
-     const lV = "rgbdEncodePixelShader",
-       fV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     kV.c.ShadersStore[lV] || (kV.c.ShadersStore[lV] = fV);
-     const KV = [iV.c];
-     for (const IV of KV) kV.c.IncludesShadersStore[IV.name] || (kV.c.IncludesShadersStore[IV.name] = IV.shader);
+       defaultPixelShader: () => bu
+     });
+     var ei = Ui(43295);
+     const Ri = "decalFragmentDeclaration",
+       Wi = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
+     const mi = {
+         name: Ri,
+         shader: Wi
+       },
+       li = "defaultFragmentDeclaration",
+       Gi = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     ei.b.IncludesShadersStore[li] || (ei.b.IncludesShadersStore[li] = Gi);
+     const Ii = {
+       name: li,
+       shader: Gi
+ ... (184 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   54990: (VV, GV, FV) => {
+   55252: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       d: () => fV
+       c: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/381.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/381.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimation",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "helperFunctions",
+       Wi = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/381.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/381.js#L17-L19)

```diff
-   54950: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
+   66260: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rgbdDecodePixelShader: () => Gi
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/381.js#L21-L27) · [Before (L21-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/381.js#L21-L167)

```diff
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimationDeclaration",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   54946: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "bonesDeclaration",
-       lV = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var ei = Ui(43295),
+       Ri = Ui(55252);
+     const Wi = "rgbdDecodePixelShader",
+       mi = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     ei.b.ShadersStore[Wi] || (ei.b.ShadersStore[Wi] = mi);
+     const li = [Ri.c];
+     for (const Ii of li) ei.b.IncludesShadersStore[Ii.name] || (ei.b.IncludesShadersStore[Ii.name] = Ii.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   55034: (VV, GV, FV) => {
+   55252: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/382.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/382.js#L6)

```diff
-       d: () => fV
+       c: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/382.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/382.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "clipPlaneFragment",
-       lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "helperFunctions",
+       Wi = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/382.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/382.js#L17-L19)

```diff
-   55021: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
+   66278: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rgbdEncodePixelShader: () => Gi
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/382.js#L21-L27) · [Before (L21-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/382.js#L21-L69)

```diff
-     var kV = FV(43342);
-     const iV = "clipPlaneFragmentDeclaration",
-       lV = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     kV.c.IncludesShadersStore[iV] || (kV.c.IncludesShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55040: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "fogFragment",
-       lV = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var ei = Ui(43295),
+       Ri = Ui(55252);
+     const Wi = "rgbdEncodePixelShader",
+       mi = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     ei.b.ShadersStore[Wi] || (ei.b.ShadersStore[Wi] = mi);
+     const li = [Ri.c];
+     for (const Ii of li) ei.b.IncludesShadersStore[Ii.name] || (ei.b.IncludesShadersStore[Ii.name] = Ii.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L4)

```diff
-   55130: (VV, GV, FV) => {
+   55301: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L6)

```diff
-       c: () => fV
+       d: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L8)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L10-L11)

```diff
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L17)

```diff
-   55081: (VV, GV, FV) => {
+   55258: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L21)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L23-L24)

```diff
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 8. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L30)

```diff
-   55073: (VV, GV, FV) => {
+   55255: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L32)

```diff
-       c: () => fV
+       d: () => mi
```

#### 10. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L34)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 11. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L36-L37)

```diff
-       lV = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 12. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L43)

```diff
-   55121: (VV, GV, FV) => {
+   55293: (ii, ui, Ui) => {
```

#### 13. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L47)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 14. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L49-L50) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L49-L50)

```diff
-       lV = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 15. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L56)

```diff
-   55136: (VV, GV, FV) => {
+   55304: (ii, ui, Ui) => {
```

#### 16. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L60)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 17. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L62-L63) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L62-L63)

```diff
-       lV = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 18. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L69)

```diff
-   55099: (VV, GV, FV) => {
+   55273: (ii, ui, Ui) => {
```

#### 19. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L71)

```diff
-       e: () => fV
+       d: () => mi
```

#### 20. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L73)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 21. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L75-L76` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L75-L76) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L75-L76)

```diff
-       lV = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 22. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L82)

```diff
-   55062: (VV, GV, FV) => {
+   55313: (ii, ui, Ui) => {
```

#### 23. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L86-L100` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L86) · [Before (L86-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L86-L100)

```diff
-     var kV = FV(43342);
-     FV(55044), FV(55053);
-     const iV = "defaultUboDeclaration",
-       lV = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55138: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 24. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L102-L116` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L88-L89) · [Before (L102-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L102-L116)

```diff
-       lV = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55108: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "fogVertexDeclaration",
-       lV = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 25. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L122` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L95) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L122)

```diff
-   55065: (VV, GV, FV) => {
+   55280: (ii, ui, Ui) => {
```

#### 26. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L126-L129` → after: `L99-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L99-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L99-L102) · [Before (L126-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L126-L129)

```diff
-     var kV = FV(43342);
-     const iV = "helperFunctions",
-       lV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "fogVertexDeclaration",
+       Wi = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 27. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L135` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L108) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L135)

```diff
-   55087: (VV, GV, FV) => {
+   55264: (ii, ui, Ui) => {
```

#### 28. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L137` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L110) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L137)

```diff
-       d: () => fV
+       b: () => mi
```

#### 29. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L139` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L112) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L139)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 30. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L141-L142` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L114-L115) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L141-L142)

```diff
-       lV = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 31. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L148` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L121) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L148)

```diff
-   55116: (VV, GV, FV) => {
+   55289: (ii, ui, Ui) => {
```

#### 32. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L150` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L123) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L150)

```diff
-       e: () => fV
+       c: () => mi
```

#### 33. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L152` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L125) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L152)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 34. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L154-L168` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L127-L128) · [Before (L154-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L154-L168)

```diff
-       lV = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55111: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "logDepthDeclaration",
-       lV = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 35. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L174-L200` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L134) · [Before (L174-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L174-L200)

```diff
-   55092: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "mainUVVaryingDeclaration",
-       lV = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55053: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
- ... (11 more removed lines; see GitHub link above)
+   55316: (ii, ui, Ui) => {
```

#### 36. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L204-L217` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L138) · [Before (L204-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L204-L217)

```diff
-     var kV = FV(43342);
-     const iV = "sceneUboDeclaration",
-       lV = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55144: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
-     });
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 37. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L219-L220` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L140-L141) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L219-L220)

```diff
-       lV = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 38. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L226` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L147) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L226)

```diff
-   55042: (VV, GV, FV) => {
+   55497: (ii, ui, Ui) => {
```

#### 39. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L228-L378` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L149-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/383.js#L149-L167) · [Before (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/383.js#L228-L378)

```diff
-       defaultVertexShaderWGSL: () => cG
-     });
-     var kV = FV(43342),
-       iV = FV(55044),
-       lV = FV(55053),
-       fV = FV(55062);
-     const KV = "uvAttributeDeclaration",
-       yV = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[KV] || (kV.c.IncludesShadersStoreWGSL[KV] = yV);
-     const IV = {
-       name: KV,
-       shader: yV
-     };
-     var dV = FV(55065),
-       XV = FV(55073),
-       MV = FV(55081),
- ... (135 more removed lines; see GitHub link above)
+       colorVertexShader: () => Yi
+     });
+     var ei = Ui(43295),
+       Ri = Ui(55255),
+       Wi = Ui(55258),
+       mi = Ui(55273),
+       li = Ui(55280),
+       Gi = Ui(55264),
+       Ii = Ui(55289),
+       vi = Ui(55293),
+       Si = Ui(55301),
+       Pi = Ui(55304),
+       Di = Ui(55313),
+       Zi = Ui(55316);
+     const Xi = "colorVertexShader",
+       Qi = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   55165: (VV, GV, FV) => {
+   55339: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L6)

```diff
-       c: () => fV
+       b: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L8)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L10-L11)

```diff
-       lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L17)

```diff
-   55156: (VV, GV, FV) => {
+   55325: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L19)

```diff
-       c: () => fV
+       b: () => mi
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L21)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L23-L24)

```diff
-       lV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 9. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L30-L44` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L30) · [Before (L30-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L30-L44)

```diff
-   55062: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(43342);
-     FV(55044), FV(55053);
-     const iV = "defaultUboDeclaration",
-       lV = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55174: (VV, GV, FV) => {
+   55347: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L48` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L34) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L48)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 11. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L50-L51` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L36-L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L50-L51)

```diff
-       lV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+       Wi = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 12. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L57` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L43) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L57)

```diff
-   55158: (VV, GV, FV) => {
+   55333: (ii, ui, Ui) => {
```

#### 13. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L61` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L47) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L61)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 14. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L63-L90` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L49-L50) · [Before (L63-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L63-L90)

```diff
-       lV = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55065: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "helperFunctions",
-       lV = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
- ... (12 more removed lines; see GitHub link above)
+       Wi = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     ei.b.IncludesShadersStore[Ri] || (ei.b.IncludesShadersStore[Ri] = Wi);
```

#### 15. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L96-L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L56) · [Before (L96-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L96-L135)

```diff
-   55092: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "mainUVVaryingDeclaration",
-       lV = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55053: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
- ... (24 more removed lines; see GitHub link above)
+   55500: (ii, ui, Ui) => {
```

#### 16. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L137` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L58) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L137)

```diff
-       defaultPixelShaderWGSL: () => vG
+       colorPixelShader: () => Si
```

#### 17. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L139-L329` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/384.js#L60-L69) · [Before (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/384.js#L139-L329)

```diff
-     var kV = FV(43342),
-       iV = FV(55044),
-       lV = FV(55053),
-       fV = FV(55062);
-     const KV = "objectIdFunctions",
-       yV = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     kV.c.IncludesShadersStoreWGSL[KV] || (kV.c.IncludesShadersStoreWGSL[KV] = yV);
-     const IV = {
-         name: KV,
-         shader: yV
-       },
-       dV = "prePassDeclaration",
-       XV = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     kV.c.IncludesShadersStoreWGSL[dV] || (kV.c.IncludesShadersStoreWGSL[dV] = XV);
-     const MV = {
-         name: dV,
- ... (175 more removed lines; see GitHub link above)
+     var ei = Ui(43295),
+       Ri = Ui(55325),
+       Wi = Ui(55333),
+       mi = Ui(55339),
+       li = Ui(55347);
+     const Gi = "colorPixelShader",
+       Ii = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     ei.b.ShadersStore[Gi] || (ei.b.ShadersStore[Gi] = Ii);
+     const vi = [Ri.b, Wi.c, mi.b, li.e];
+     for (const Pi of vi) ei.b.IncludesShadersStore[Pi.name] || (ei.b.IncludesShadersStore[Pi.name] = Pi.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/385.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/385.js#L4)

```diff
-   55065: (VV, GV, FV) => {
+   55430: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L8` → after: `L8-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/385.js#L8-L126) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/385.js#L8)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
+     const Ri = "bakedVertexAnimation",
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55382: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "bakedVertexAnimationDeclaration",
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+ ... (103 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L11` → after: `L129-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L129-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/385.js#L129-L142) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/385.js#L11)

```diff
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55390: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "instancesDeclaration",
+       Wi = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L17` → after: `L148-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L148-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/385.js#L148-L226) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/385.js#L17)

```diff
-   66148: (VV, GV, FV) => {
+   55419: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "instancesVertex",
+       Wi = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55410: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L19-L27` → after: `L228-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/385.js#L228-L378) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/385.js#L19-L27)

```diff
-       rgbdDecodePixelShaderWGSL: () => yV
-     });
-     var kV = FV(43342),
-       iV = FV(55065);
-     const lV = "rgbdDecodePixelShader",
-       fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     kV.c.ShadersStoreWGSL[lV] || (kV.c.ShadersStoreWGSL[lV] = fV);
-     const KV = [iV.e];
-     for (const IV of KV) kV.c.IncludesShadersStoreWGSL[IV.name] || (kV.c.IncludesShadersStoreWGSL[IV.name] = IV.shader);
+       defaultVertexShaderWGSL: () => ku
+     });
+     var ei = Ui(43295),
+       Ri = Ui(55359),
+       Wi = Ui(55364),
+       mi = Ui(55369);
+     const li = "uvAttributeDeclaration",
+       Gi = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     ei.b.IncludesShadersStoreWGSL[li] || (ei.b.IncludesShadersStoreWGSL[li] = Gi);
+     const Ii = {
+       name: li,
+       shader: Gi
+     };
+     var vi = Ui(55373),
+       Si = Ui(55379),
+       Pi = Ui(55382),
+ ... (135 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4` → after: `L4-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/386.js#L4-L70) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/386.js#L4)

```diff
-   55065: (VV, GV, FV) => {
+   55466: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "clipPlaneFragment",
+       Wi = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55458: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+ ... (51 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L8` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/386.js#L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/386.js#L8)

```diff
-     var kV = FV(43342);
+     var ei = Ui(43295);
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L11` → after: `L77-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L77-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/386.js#L77-L90) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/386.js#L11)

```diff
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55410: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "logDepthDeclaration",
+       Wi = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L17` → after: `L96-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L96-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/386.js#L96-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/386.js#L17)

```diff
-   66180: (VV, GV, FV) => {
+   55399: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "mainUVVaryingDeclaration",
+       Wi = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55364: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => mi
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L19-L27` → after: `L137-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L137-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/386.js#L137-L329) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/386.js#L19-L27)

```diff
-       rgbdEncodePixelShaderWGSL: () => yV
-     });
-     var kV = FV(43342),
-       iV = FV(55065);
-     const lV = "rgbdEncodePixelShader",
-       fV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     kV.c.ShadersStoreWGSL[lV] || (kV.c.ShadersStoreWGSL[lV] = fV);
-     const KV = [iV.e];
-     for (const IV of KV) kV.c.IncludesShadersStoreWGSL[IV.name] || (kV.c.IncludesShadersStoreWGSL[IV.name] = IV.shader);
+       defaultPixelShaderWGSL: () => au
+     });
+     var ei = Ui(43295),
+       Ri = Ui(55359),
+       Wi = Ui(55364),
+       mi = Ui(55369);
+     const li = "objectIdFunctions",
+       Gi = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     ei.b.IncludesShadersStoreWGSL[li] || (ei.b.IncludesShadersStoreWGSL[li] = Gi);
+     const Ii = {
+         name: li,
+         shader: Gi
+       },
+       vi = "prePassDeclaration",
+       Si = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     ei.b.IncludesShadersStoreWGSL[vi] || (ei.b.IncludesShadersStoreWGSL[vi] = Si);
+ ... (177 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/387.js#L4)

```diff
-   55130: (VV, GV, FV) => {
+   55373: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/387.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/387.js#L6)

```diff
-       c: () => fV
+       e: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/387.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/387.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimation",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "helperFunctions",
+       Wi = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/387.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/387.js#L17-L19)

```diff
-   55081: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => fV
+   66255: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rgbdDecodePixelShaderWGSL: () => Gi
```

#### 5. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/387.js#L21-L27) · [Before (L21-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/387.js#L21-L167)

```diff
-     var kV = FV(43342);
-     const iV = "bakedVertexAnimationDeclaration",
-       lV = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55073: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "bonesDeclaration",
-       lV = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var ei = Ui(43295),
+       Ri = Ui(55373);
+     const Wi = "rgbdDecodePixelShader",
+       mi = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     ei.b.ShadersStoreWGSL[Wi] || (ei.b.ShadersStoreWGSL[Wi] = mi);
+     const li = [Ri.e];
+     for (const Ii of li) ei.b.IncludesShadersStoreWGSL[Ii.name] || (ei.b.IncludesShadersStoreWGSL[Ii.name] = Ii.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/388.js#L4)

```diff
-   55165: (VV, GV, FV) => {
+   55373: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/388.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/388.js#L6)

```diff
-       c: () => fV
+       e: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/388.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/388.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "clipPlaneFragment",
-       lV = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "helperFunctions",
+       Wi = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
```

#### 4. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/388.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/388.js#L17-L19)

```diff
-   55156: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => fV
+   66281: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       rgbdEncodePixelShaderWGSL: () => Gi
```

#### 5. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/388.js#L21-L27) · [Before (L21-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/388.js#L21-L69)

```diff
-     var kV = FV(43342);
-     const iV = "clipPlaneFragmentDeclaration",
-       lV = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     kV.c.IncludesShadersStoreWGSL[iV] || (kV.c.IncludesShadersStoreWGSL[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
-     }
-   },
-   55174: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(43342);
-     const iV = "fogFragment",
-       lV = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var ei = Ui(43295),
+       Ri = Ui(55373);
+     const Wi = "rgbdEncodePixelShader",
+       mi = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     ei.b.ShadersStoreWGSL[Wi] || (ei.b.ShadersStoreWGSL[Wi] = mi);
+     const li = [Ri.e];
+     for (const Ii of li) ei.b.IncludesShadersStoreWGSL[Ii.name] || (ei.b.IncludesShadersStoreWGSL[Ii.name] = Ii.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/389.js#L4-L14) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/389.js#L4-L6)

```diff
-   55176: (VV, GV, FV) => {
-     function kV(VV) {
-       return Math.floor(VV / 8)
+   55430: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "bakedVertexAnimation",
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L10` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L16-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/389.js#L16-L27) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/389.js#L8-L10)

```diff
- 
-     function iV(VV) {
-       return 1 << VV % 8
+   },
+   55382: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "bakedVertexAnimationDeclaration",
+       Wi = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L13` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/389.js#L32) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/389.js#L13)

```diff
-       OptimizeIndices: () => fV
+       d: () => mi
```

#### 4. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L15-L30` → after: `L34-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L34-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/389.js#L34-L40) · [Before (L15-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/389.js#L15-L30)

```diff
-     class lV {
-       constructor(VV) {
-         this.size = VV, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(VV) {
-         if (VV >= this.size) throw new RangeError("Bit index out of range");
-         const GV = kV(VV),
-           FV = iV(VV);
-         return 0 !== (this._byteArray[GV] & FV)
-       }
-       set(VV, GV) {
-         if (VV >= this.size) throw new RangeError("Bit index out of range");
-         const FV = kV(VV),
-           lV = iV(VV);
-         GV ? this._byteArray[FV] |= lV : this._byteArray[FV] &= ~lV
-       }
+     var ei = Ui(43295);
+     const Ri = "bonesDeclaration",
+       Wi = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
```

#### 5. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L32-L63` → after: `L42-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L42-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/389.js#L42-L170) · [Before (L32-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/389.js#L32-L63)

```diff
- 
-     function fV(VV) {
-       const GV = [],
-         FV = VV.length / 3;
-       for (let lV = 0; lV < FV; lV++) GV.push([VV[3 * lV], VV[3 * lV + 1], VV[3 * lV + 2]]);
-       const kV = new Map;
-       for (let lV = 0; lV < GV.length; lV++) {
-         const VV = GV[lV];
-         for (const GV of VV) {
-           let VV = kV.get(GV);
-           VV || kV.set(GV, VV = []), VV.push(lV)
-         }
-       }
-       const iV = new lV(FV),
-         fV = [],
-         KV = VV => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   55425: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "bonesVertex",
+       Wi = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55437: (ii, ui, Ui) => {
+     Ui.d(ui, {
+ ... (113 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/390.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/390.js#L4-L6)

```diff
-   65961: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       WorldCodeAiOutOfUsage: () => TV
+   55466: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L74` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/390.js#L8-L11) · [Before (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/390.js#L8-L74)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(1565),
-       KV = FV(1979),
-       yV = FV(2841),
-       IV = FV(1683),
-       dV = FV(1463),
-       XV = FV(1897),
-       MV = FV(54752),
-       LV = FV(54750),
-       jV = FV(2019),
-       RV = FV(1475),
-       eV = FV(4713);
-     const gV = new class {
-       constructor() {
- ... (51 more removed lines; see GitHub link above)
+     var ei = Ui(43295);
+     const Ri = "clipPlaneFragment",
+       Wi = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
```

#### 3. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L76-L330` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/390.js#L13-L14) · [Before (L76-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/390.js#L76-L330)

```diff
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
-     };
- 
-     function qV(VV) {
-       let {
-         title: GV,
-         typedGems: FV,
-         usagePointsPerGem: iV,
-         topUp: yV,
-         extraButtons: IV,
-         onToppedUp: dV,
-         onNotEnoughGems: XV
-       } = VV;
-       const {
- ... (239 more removed lines; see GitHub link above)
+       name: Ri,
+       shader: Wi
```

#### 4. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L333` → after: `L17-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L17-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/390.js#L17-L74) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/390.js#L333)

```diff
-   65969: () => {}
+   55458: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "clipPlaneFragmentDeclaration",
+       Wi = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
+     ei.b.IncludesShadersStoreWGSL[Ri] || (ei.b.IncludesShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
+   },
+   55473: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => mi
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L16` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/391.js#L4-L7) · [Before (L4-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/391.js#L4-L16)

```diff
-   65975: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       WorldCodeAiNotEnoughGems: () => MV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1565),
-       fV = FV(4713),
-       KV = FV(1979),
-       yV = FV(1870),
-       IV = FV(4260),
-       dV = (FV(65969), FV(1444));
-     const XV = "\0";
+   55478: (ii, ui, Ui) => {
+     function ei(ii) {
+       return Math.floor(ii / 8)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L19-L64` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/391.js#L10) · [Before (L19-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/391.js#L19-L64)

```diff
-       let {
-         gems: GV,
-         onCancel: FV,
-         onGetGems: kV
-       } = VV;
-       const {
-         t: MV
-       } = (0, lV.D)(), LV = (0, fV.usePremiumCurrencyBalance)(), jV = MV("superBotXdTopUp:notEnoughCost", {
-         cost: `${XV}cost${XV}`,
-         balance: `${XV}balance${XV}`
-       });
-       return (0, dV.jsx)(yV.k, {
-         className: "WorldCodeAiNotEnoughGems",
-         title: "homePage:premiumCurrencyNotEnough",
-         subtitle: (0, dV.jsx)(dV.Fragment, {
-           children: jV.split(XV).map(((VV, FV) => FV % 2 === 0 ? VV : (0, dV.jsx)(IV.j, {
- ... (30 more removed lines; see GitHub link above)
+       return 1 << ii % 8
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L66-L67` → after: `L12-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L12-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/391.js#L12-L65) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/391.js#L66-L67)

```diff
-   },
-   65969: () => {}
+     Ui.d(ui, {
+       OptimizeIndices: () => mi
+     });
+     class Wi {
+       constructor(ii) {
+         this.size = ii, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(ii) {
+         if (ii >= this.size) throw new RangeError("Bit index out of range");
+         const ui = ei(ii),
+           Ui = Ri(ii);
+         return 0 !== (this._byteArray[ui] & Ui)
+       }
+       set(ii, ui) {
+         if (ii >= this.size) throw new RangeError("Bit index out of range");
+         const Ui = ei(ii),
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/392.js#L4)

```diff
-   66161: (VV, GV, FV) => {
+   66081: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/392.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => fV
+       WorldCodeAiOutOfUsage: () => gi
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/392.js#L8-L74) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/392.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "postprocessVertexShader",
-       lV = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1470),
+       li = Ui(1939),
+       Gi = Ui(2801),
+       Ii = Ui(1590),
+       vi = Ui(1390),
+       Si = Ui(1845),
+       Pi = Ui(55068),
+       Di = Ui(55061),
+       Zi = Ui(1996),
+       Xi = Ui(1399),
+       Qi = Ui(4941);
+     const zi = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L76-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/392.js#L76-L186) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/392.js#L13-L14)

```diff
-       name: iV,
-       shader: lV
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function Ti(ii) {
+       let {
+         title: ui,
+         typedGems: Ui,
+         usagePointsPerGem: Ri,
+         topUp: Gi,
+         extraButtons: Ii,
+         onToppedUp: vi,
+         onNotEnoughGems: Si
+       } = ii;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L188-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/392.js#L188-L333) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/392.js#L16)

```diff
-   }
+     var qi = Ui(55107);
+     Ui(66087);
+ 
+     function gi(ii) {
+       var ui, Ui;
+       let {
+         kind: Ri,
+         typedGems: Di,
+         onGetHyperRank: Zi,
+         onNotEnoughGems: Xi,
+         onUseBotXd: Qi,
+         onAskChatGpt: di,
+         onAsk: si
+       } = ii;
+       const {
+         t: ti
+ ... (130 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/393.js#L4)

```diff
-   66167: (VV, GV, FV) => {
+   66096: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/393.js#L6)

```diff
-       postprocessVertexShader: () => fV
+       WorldCodeAiNotEnoughGems: () => Pi
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/393.js#L8-L64) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/393.js#L8-L14)

```diff
-     var kV = FV(43342);
-     const iV = "postprocessVertexShader",
-       lV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
-     const fV = {
-       name: iV,
-       shader: lV
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(4941),
+       li = Ui(1939),
+       Gi = Ui(1807),
+       Ii = Ui(4469),
+       vi = (Ui(66087), Ui(1366));
+     const Si = "\0";
+ 
+     function Pi(ii) {
+       let {
+         gems: ui,
+         onCancel: Ui,
+         onGetGems: ei
+       } = ii;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L16` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/393.js#L66-L67) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/393.js#L16)

```diff
-   }
+   },
+   66087: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   66183: (VV, GV, FV) => {
+   66264: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/394.js#L6)

```diff
-       lod3DPixelShader: () => fV
+       postprocessVertexShaderWGSL: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/394.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lod3DPixelShader",
-       lV = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "postprocessVertexShader",
+       Wi = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/395.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/395.js#L4)

```diff
-   66189: (VV, GV, FV) => {
+   66269: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/395.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/395.js#L6)

```diff
-       lodCubePixelShader: () => fV
+       postprocessVertexShader: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/395.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/395.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lodCubePixelShader",
-       lV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "postprocessVertexShader",
+       Wi = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/396.js#L4)

```diff
-   66192: (VV, GV, FV) => {
+   66283: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/396.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/396.js#L6)

```diff
-       lodPixelShader: () => fV
+       lod3DPixelShader: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lodPixelShader",
-       lV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lod3DPixelShader",
+       Wi = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/397.js#L4)

```diff
-   66200: (VV, GV, FV) => {
+   66291: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/397.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/397.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => fV
+       lodCubePixelShader: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/397.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/397.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lod3DPixelShader",
-       lV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lodCubePixelShader",
+       Wi = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/398.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/398.js#L4)

```diff
-   66206: (VV, GV, FV) => {
+   66296: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/398.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/398.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => fV
+       lodPixelShader: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/398.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/398.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lodCubePixelShader",
-       lV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lodPixelShader",
+       Wi = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/399.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/399.js#L4)

```diff
-   66208: (VV, GV, FV) => {
+   66303: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/399.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/399.js#L6)

```diff
-       lodPixelShaderWGSL: () => fV
+       lod3DPixelShaderWGSL: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/399.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/399.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "lodPixelShader",
-       lV = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lod3DPixelShader",
+       Wi = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/400.js#L4)

```diff
-   66212: (VV, GV, FV) => {
+   66309: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/400.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/400.js#L6)

```diff
-       passPixelShaderWGSL: () => fV
+       lodCubePixelShaderWGSL: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/400.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/400.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "passPixelShader",
-       lV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lodCubePixelShader",
+       Wi = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/401.js#L4)

```diff
-   66216: (VV, GV, FV) => {
+   66312: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/401.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/401.js#L6)

```diff
-       passPixelShader: () => fV
+       lodPixelShaderWGSL: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/401.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/401.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "passPixelShader",
-       lV = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "lodPixelShader",
+       Wi = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/402.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/402.js#L4)

```diff
-   66220: (VV, GV, FV) => {
+   66321: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/402.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/402.js#L6)

```diff
-       passCubePixelShaderWGSL: () => fV
+       passPixelShaderWGSL: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/402.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/402.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "passCubePixelShader",
-       lV = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     kV.c.ShadersStoreWGSL[iV] || (kV.c.ShadersStoreWGSL[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "passPixelShader",
+       Wi = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/403.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/403.js#L4)

```diff
-   66229: (VV, GV, FV) => {
+   66327: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/403.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/403.js#L6)

```diff
-       passCubePixelShader: () => fV
+       passPixelShader: () => mi
```

#### 3. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/403.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/403.js#L8-L11)

```diff
-     var kV = FV(43342);
-     const iV = "passCubePixelShader",
-       lV = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     kV.c.ShadersStore[iV] || (kV.c.ShadersStore[iV] = lV);
+     var ei = Ui(43295);
+     const Ri = "passPixelShader",
+       Wi = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/404.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/404.js#L4-L5)

```diff
-   66243: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   66336: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       passCubePixelShaderWGSL: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "passCubePixelShader",
+       Wi = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     ei.b.ShadersStoreWGSL[Ri] || (ei.b.ShadersStoreWGSL[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/405.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/405.js#L4-L5)

```diff
-   66247: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   66342: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       passCubePixelShader: () => mi
+     });
+     var ei = Ui(43295);
+     const Ri = "passCubePixelShader",
+       Wi = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     ei.b.ShadersStore[Ri] || (ei.b.ShadersStore[Ri] = Wi);
+     const mi = {
+       name: Ri,
+       shader: Wi
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/406.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/406.js#L4-L5)

```diff
-   66252: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   66361: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/407.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/407.js#L4-L5)

```diff
-   66257: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   66370: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/408.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/408.js#L4-L5)

```diff
-   66259: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   66377: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/409.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/409.js#L4-L5)

```diff
-   66264: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   66385: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/410.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   66268: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   66392: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/411.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   66274: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   66401: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/412.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   66281: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   66406: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   66286: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   66408: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   66293: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   66415: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   66302: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   66422: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   66309: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   66428: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   66312: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   66430: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   66319: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   66434: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   66324: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   66440: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   66330: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   66447: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   66333: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   66456: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   66339: VV => {
-     VV.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   66459: ii => {
+     ii.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```
