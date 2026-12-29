# Changed — Bundle Modifications Report (Part 029 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `29 / 97` (**301** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 17. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L286-L292` → after: `L395-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L395-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/374.js#L395-L438) · [Before (L286-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/374.js#L286-L292)

```diff
-             if (fZ.isRenderTarget && !fZ.base64String) {
-               let aZ = null;
-               if (fZ.isCube) {
-                 if (QZ.reflectionProbes)
-                   for (let ZZ = 0; ZZ < QZ.reflectionProbes.length; ZZ++) {
-                     const aZ = QZ.reflectionProbes[ZZ];
-                     if (aZ.name === fZ.name) return aZ.cubeTexture
+             if (hh) break
+           }
+           default:
+             return void Vh.c.Error(["Unsupported FourCC code:", (ah = wh, String.fromCharCode(255 & ah, ah >> 8 & 255, ah >> 16 & 255, ah >> 24 & 255))])
+         }
+         var ah;
+         const Nh = Hh._ExtractLongWordOrder(mh[23]),
+           gh = Hh._ExtractLongWordOrder(mh[24]),
+           Fh = Hh._ExtractLongWordOrder(mh[25]),
+           sh = Hh._ExtractLongWordOrder(mh[26]);
+         Sh && (dh = hh._getRGBABufferInternalSizedFormat(xh.textureType)), Qh = 1, mh[2] & vh && !1 !== Oh && (Qh = Math.max(1, mh[7]));
+         const qh = th || 0,
+           zh = hh.getCaps();
+         for (let Vh = qh; Vh < Zh; Vh++) {
+           for (lh = mh[4], Ch = mh[3], Lh = 0; Lh < Qh; ++Lh) {
+             if (-1 === Rh || Rh === Lh) {
+ ... (28 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L294-L333` → after: `L440-L448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L440-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/374.js#L440-L448) · [Before (L294-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/374.js#L294-L333)

```diff
-               } else aZ = ZZ._CreateRenderTargetTexture(fZ.name, fZ.renderTargetSize, QZ, sZ, fZ._creationFlags ?? 0), aZ._waitingRenderList = fZ.renderList;
-               return pZ(aZ), aZ
-             }
-             if (fZ.isVideo) {
-               const GZ = ZZ._CreateVideoTexture(aZ + (fZ.url || fZ.name), aZ + (fZ.src || fZ.url), QZ, sZ, fZ.invertY, fZ.samplingMode, fZ.settings || {});
-               return pZ(GZ), GZ
-             } {
-               let yZ;
-               if ("string" === typeof fZ.base64String && fZ.base64String && !GZ) {
-                 const aZ = {
-                     buffer: fZ.base64String,
-                     noMipmap: !sZ,
-                     invertY: fZ.invertY,
-                     samplingMode: fZ.samplingMode,
-                     useSRGBBuffer: fZ._useSRGBBuffer ?? !1,
-                     creationFlags: fZ._creationFlags ?? 0,
- ... (24 more removed lines; see GitHub link above)
+                   bh.type = Oh, xh = vh(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh), Xh && 0 == kh && Xh.push(Zh ? Zh(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, kh) : xh)
+                 }
+                 xh && hh._uploadDataToTextureDirectly(bh, xh, Vh, kh)
+               } else if (xh.isRGB) bh.type = 0, 24 === Jh ? (bh.format = 4, ph = lh * Ch * 3, Yh = Hh._GetRGBArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer, Nh, gh, Fh), hh._uploadDataToTextureDirectly(bh, Yh, Vh, kh)) : (bh.format = 5, ph = lh * Ch * 4, Yh = Hh._GetRGBAAr … [truncated]
+               else if (xh.isLuminance) {
+                 const xh = hh._getUnpackAlignement(),
+                   Oh = lh;
+                 ph = Math.floor((lh + xh - 1) / xh) * xh * (Ch - 1) + Oh, Yh = Hh._GetLuminanceArrayBuffer(lh, Ch, Bh.byteOffset + ih, ph, Bh.buffer), bh.format = 1, bh.type = 0, hh._uploadDataToTextureDirectly(bh, Yh, Vh, kh)
+               } else ph = Math.max(4, lh) / 4 * Math.max(4, Ch) / 4 * Ih, Yh = new Uint8Array(Bh.buffer, Bh.byteOffset + ih, ph), bh.type = 0, hh._uploadCompressedDataToTextureDirectly(bh, dh, lh, Ch, Yh, Vh, kh)
```

#### 19. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L335-L351` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L450-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/374.js#L450-L452) · [Before (L335-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/374.js#L335-L351)

```diff
-           }), fZ, QZ)
-         }
-         static CreateFromBase64String(fZ, QZ, aZ, sZ, GZ) {
-           let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ.TRILINEAR_SAMPLINGMODE;
-           return new ZZ("data:" + QZ, aZ, sZ, GZ, pZ, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, fZ, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
-         }
-         static LoadFromDataString(fZ, QZ, aZ) {
-           let sZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             GZ = arguments.length > 4 ? arguments[4] : void 0,
-             pZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-             yZ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : ZZ.TRILINEAR_SAMPLINGMODE,
-             rZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-             NZ = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             gZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
-             IZ = arguments.length > 10 ? arguments[10] : void 0,
-             CZ = arguments.length > 11 ? arguments[11] : void 0;
- ... (1 more removed lines; see GitHub link above)
+             ih += Jh ? lh * Ch * (Jh / 8) : ph, lh *= .5, Ch *= .5, lh = Math.max(1, lh), Ch = Math.max(1, Ch)
+           }
+           if (void 0 !== th) break
```

#### 20. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L353-L534` → after: `L454-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L454-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/374.js#L454-L468) · [Before (L353-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/374.js#L353-L534)

```diff
-       }, (() => {
-         const GZ = "function" === typeof Symbol && Symbol.metadata ? Object.create(MZ[Symbol.metadata] ?? null) : void 0;
-         fZ = [(0, sZ.B)()], QZ = [(0, sZ.B)()], vZ = [(0, sZ.B)()], oZ = [(0, sZ.B)()], nZ = [(0, sZ.B)()], JZ = [(0, sZ.B)()], cZ = [(0, sZ.B)()], bZ = [(0, sZ.B)()], AZ = [(0, sZ.B)()], WZ = [(0, sZ.B)()], SZ = [(0, sZ.B)()], LZ = [(0, sZ.B)()], eZ = [(0, sZ.B)()], (0, aZ.h)(ZZ … [truncated]
-           kind: "getter",
-           name: "isBlocking",
-           static: !1,
-           private: !1,
-           access: {
-             has: ZZ => "isBlocking" in ZZ,
-             get: ZZ => ZZ.isBlocking
-           },
-           metadata: GZ
-         }, null, XZ), (0, aZ.h)(null, null, fZ, {
-           kind: "field",
-           name: "url",
-           static: !1,
- ... (166 more removed lines; see GitHub link above)
+         Xh && Xh.length > 0 ? xh.sphericalPolynomial = kh.b.ConvertCubeMapToSphericalPolynomial({
+           size: mh[4],
+           right: Xh[0],
+           left: Xh[1],
+           up: Xh[2],
+           down: Xh[3],
+           front: Xh[4],
+           back: Xh[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : xh.sphericalPolynomial = void 0
+       }
+     }
+     Hh.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   55571: (ZZ, fZ, QZ) => {
+   55687: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       _HDRTextureLoader: () => gZ
+       _ENVTextureLoader: () => uh
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8` → after: `L8-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L8-L574) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L8)

```diff
-     var aZ = QZ(43968);
+     var xh = Bh(43839),
+       Vh = Bh(43880),
+       kh = Bh(43896),
+       Oh = Bh(43872),
+       vh = Bh(43736),
+       Zh = Bh(43910),
+       Rh = (Bh(43992), Bh(43917)),
+       nh = Bh(44017),
+       oh = Bh(43744),
+       Wh = Bh(43755),
+       Th = Bh(43923),
+       Hh = Bh(43936),
+       th = Bh(43903),
+       fh = Bh(43803),
+       Xh = Bh(55695);
+     let Kh = (() => {
+ ... (551 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L10-L41` → after: `L576-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L576-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L576-L813) · [Before (L10-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L10-L41)

```diff
-       static ConvertPanoramaToCubemap(ZZ, fZ, QZ, aZ) {
-         let sZ, GZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           pZ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!ZZ) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (ZZ.length != fZ * QZ * 3) {
-           if (ZZ.length != fZ * QZ * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           sZ = 4
-         } else sZ = 3;
-         return {
-           front: this.CreateCubemapTexture(aZ, this.FACE_FRONT, ZZ, fZ, QZ, GZ, pZ, sZ),
-           back: this.CreateCubemapTexture(aZ, this.FACE_BACK, ZZ, fZ, QZ, GZ, pZ, sZ),
-           left: this.CreateCubemapTexture(aZ, this.FACE_LEFT, ZZ, fZ, QZ, GZ, pZ, sZ),
-           right: this.CreateCubemapTexture(aZ, this.FACE_RIGHT, ZZ, fZ, QZ, GZ, pZ, sZ),
-           up: this.CreateCubemapTexture(aZ, this.FACE_UP, ZZ, fZ, QZ, GZ, pZ, sZ),
-           down: this.CreateCubemapTexture(aZ, this.FACE_DOWN, ZZ, fZ, QZ, GZ, pZ, sZ),
-           size: aZ,
- ... (16 more removed lines; see GitHub link above)
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(hh) {
+         this._renderList !== hh && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), hh && (this._unObserveRenderList = (0, Lh.i)(hh, this._renderListHasChanged)), this._renderList = hh)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(hh) {
+         hh !== this._disableImageProcessing && (this._disableImageProcessing = hh, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(hh) {
+ ... (222 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L43-L50` → after: `L815-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L815-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L815-L840) · [Before (L43-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L43-L50)

```diff
-             let GZ = fZ[0],
-               rZ = fZ[2];
-             for (let fZ = 0; fZ < ZZ; fZ++)
-               for (let IZ = 0; IZ < gZ; IZ++) {
-                 const gZ = rZ.subtract(GZ).scale(qZ).add(GZ);
-                 gZ.normalize();
-                 const IZ = this.CalcProjectionSpherical(gZ, QZ, aZ, sZ, yZ, pZ);
-                 NZ[zZ * ZZ * 3 + 3 * fZ + 0] += IZ.r * CZ, NZ[zZ * ZZ * 3 + 3 * fZ + 1] += IZ.g * CZ, NZ[zZ * ZZ * 3 + 3 * fZ + 2] += IZ.b * CZ, GZ = GZ.add(KZ), rZ = rZ.add(vZ)
+             const xh = kh[Oh];
+             if (xh && !xh.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(xh, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!xh.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let kh, Oh;
+               if (Rh) {
+                 const hh = xh._internalAbstractMeshDataInfo._currentLOD.get(Rh);
+                 hh && hh[1] === bh ? kh = hh[0] : (kh = Bh.customLODSelector ? Bh.customLODSelector(xh, Rh) : xh.getLOD(Rh), hh ? (hh[0] = kh, hh[1] = bh) : xh._internalAbstractMeshDataInfo._currentLOD.set(Rh, [kh, bh]))
+               } else kh = xh;
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L52` → after: `L842-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L842-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L842-L848) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L52)

```diff
-             qZ += uZ * IZ
+             }
+           }
+         }
+         if (this.enableBoundingBoxRendering && nh && bh)
+           for (let oh = 0; oh < nh.renderList.length; oh++) {
+             const hh = nh.renderList.data[oh];
+             this._activeBoundingBoxes.push(hh)
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L56-L72` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L862-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L862-L885) · [Before (L56-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L56-L72)

```diff
-       static CalcProjectionSpherical(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         let pZ = Math.atan2(ZZ.z, ZZ.x);
-         const yZ = Math.acos(ZZ.y);
-         for (; pZ < -Math.PI;) pZ += 2 * Math.PI;
-         for (; pZ > Math.PI;) pZ -= 2 * Math.PI;
-         let rZ = pZ / Math.PI;
-         const NZ = yZ / Math.PI;
-         rZ = .5 * rZ + .5;
-         let gZ = Math.round(rZ * QZ);
-         gZ < 0 ? gZ = 0 : gZ >= QZ && (gZ = QZ - 1);
-         let IZ = Math.round(NZ * aZ);
-         IZ < 0 ? IZ = 0 : IZ >= aZ && (IZ = aZ - 1);
-         const CZ = GZ ? aZ - IZ - 1 : IZ;
-         return {
-           r: fZ[CZ * QZ * sZ + gZ * sZ + 0],
-           g: fZ[CZ * QZ * sZ + gZ * sZ + 1],
- ... (1 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(hh, bh, Bh, xh)
+       }
+       setRenderingAutoClearDepthStencil(hh, bh) {
+         let Bh = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(hh, bh, Bh, xh), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const hh = new Ih(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L76-L80` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L898-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L898-L1297) · [Before (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L76-L80)

```diff
- 
-     function GZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       sZ > 0 ? (sZ = function(ZZ, fZ) {
-         return fZ > 1023 ? ZZ * Math.pow(2, 1023) * Math.pow(2, fZ - 1023) : fZ < -1074 ? ZZ * Math.pow(2, -1074) * Math.pow(2, fZ + 1074) : ZZ * Math.pow(2, fZ)
-       }(1, sZ - 136), ZZ[GZ + 0] = fZ * sZ, ZZ[GZ + 1] = QZ * sZ, ZZ[GZ + 2] = aZ * sZ) : (ZZ[GZ + 0] = 0, ZZ[GZ + 1] = 0, ZZ[GZ + 2] = 0)
+     Ih.REFRESHRATE_RENDER_ONCE = 0, Ih.REFRESHRATE_RENDER_ONEVERYFRAME = 1, Ih.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Jh = Bh(43788);
+     class Sh extends Ch.b {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(hh) {
+         this._objectRenderer.renderListPredicate = hh
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(hh) {
+         this._objectRenderer.renderList = hh
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L83` → after: `L1422-L1426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1422-L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1422-L1426) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L83)

```diff
-     function pZ(ZZ, fZ) {
+     function ch(hh) {
+       const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
+       let Bh = 0;
+       for (let Oh = 0; Oh < zh.length; Oh++)
+         if (bh.getUint8(Bh++) !== zh[Oh]) return lh.c.Error("Not a babylon environment map"), null;
```

#### 10. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L85-L86` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1428-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1428-L1430) · [Before (L85-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L85-L86)

```diff
-       for (let sZ = fZ; sZ < ZZ.length - fZ && (QZ = String.fromCharCode(ZZ[sZ]), "\n" != QZ); sZ++) aZ += QZ;
-       return aZ
+       for (; xh = bh.getUint8(Bh++);) Vh += String.fromCharCode(xh);
+       let kh = JSON.parse(Vh);
+       return kh = Dh(kh), kh.binaryDataPosition = Bh, kh.specular && (kh.specular.lodGenerationScale = kh.specular.lodGenerationScale || .8), kh
```

#### 11. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L90-L108` → after: `L1434-L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1434-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1434-L1438) · [Before (L90-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L90-L108)

```diff
-       let fZ = pZ(ZZ, 0);
-       if ("#" != fZ[0] || "?" != fZ[1]) throw "Bad HDR Format.";
-       let QZ = !1,
-         aZ = !1,
-         sZ = 0;
-       do {
-         sZ += fZ.length + 1, fZ = pZ(ZZ, sZ), "FORMAT=32-bit_rle_rgbe" == fZ ? aZ = !0 : 0 == fZ.length && (QZ = !0)
-       } while (!QZ);
-       if (!aZ) throw "HDR Bad header format, unsupported FORMAT";
-       sZ += fZ.length + 1, fZ = pZ(ZZ, sZ);
-       const GZ = /^-Y (.*) \+X (.*)$/g.exec(fZ);
-       if (!GZ || GZ.length < 3) throw "HDR Bad header format, no size";
-       const yZ = parseInt(GZ[2]),
-         rZ = parseInt(GZ[1]);
-       if (yZ < 8 || yZ > 32767) throw "HDR Bad header format, unsupported size";
-       return sZ += fZ.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       if (hh.version > 2) throw new Error(`Unsupported babylon environment map version "${hh.version}". Latest supported version is "2".`);
+       return 2 === hh.version ? hh : hh = {
+         ...hh,
+         version: 2,
+         imageType: qh
```

#### 12. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L113-L134` → after: `L1443-L1451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1443-L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1443-L1451) · [Before (L113-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L113-L134)

```diff
-       return function(ZZ, fZ) {
-         let QZ = fZ.height;
-         const aZ = fZ.width;
-         let sZ, pZ, yZ, rZ, gZ, IZ, CZ, KZ, vZ = fZ.dataPosition;
-         const uZ = new ArrayBuffer(4 * aZ),
-           qZ = new Uint8Array(uZ),
-           zZ = new ArrayBuffer(fZ.width * fZ.height * 4 * 3),
-           hZ = new Float32Array(zZ);
-         for (; QZ > 0;) {
-           if (sZ = ZZ[vZ++], pZ = ZZ[vZ++], yZ = ZZ[vZ++], rZ = ZZ[vZ++], 2 != sZ || 2 != pZ || 128 & yZ || fZ.width < 8 || fZ.width > 32767) return NZ(ZZ, fZ);
-           if ((yZ << 8 | rZ) != aZ) throw "HDR Bad header format, wrong scan line width";
-           for (IZ = 0, KZ = 0; KZ < 4; KZ++)
-             for (CZ = (KZ + 1) * aZ; IZ < CZ;)
-               if (sZ = ZZ[vZ++], pZ = ZZ[vZ++], sZ > 128) {
-                 if (gZ = sZ - 128, 0 == gZ || gZ > CZ - IZ) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; gZ-- > 0;) qZ[IZ++] = pZ
- ... (6 more removed lines; see GitHub link above)
+       const Bh = (bh = Dh(bh)).specular;
+       let xh = Math.log2(bh.width);
+       if (xh = Math.round(xh) + 1, Bh.mipmaps.length !== 6 * xh) throw new Error(`Unsupported specular mipmaps number "${Bh.mipmaps.length}"`);
+       const Vh = new Array(xh);
+       for (let kh = 0; kh < xh; kh++) {
+         Vh[kh] = new Array(6);
+         for (let xh = 0; xh < 6; xh++) {
+           const Oh = Bh.mipmaps[6 * kh + xh];
+           Vh[kh][xh] = new Uint8Array(hh.buffer, hh.byteOffset + bh.binaryDataPosition + Oh.position, Oh.length)
```

#### 13. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L136-L137` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1453-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1453-L1454) · [Before (L136-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L136-L137)

```diff
-         return hZ
-       }(ZZ, fZ)
+       }
+       return Vh
```

#### 14. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L141-L148` → after: `L1458-L1466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1458-L1466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1458-L1466) · [Before (L141-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L141-L148)

```diff
-       let QZ = fZ.height;
-       const aZ = fZ.width;
-       let sZ, pZ, yZ, rZ, NZ, gZ = fZ.dataPosition;
-       const IZ = new ArrayBuffer(fZ.width * fZ.height * 4 * 3),
-         CZ = new Float32Array(IZ);
-       for (; QZ > 0;) {
-         for (NZ = 0; NZ < fZ.width; NZ++) sZ = ZZ[gZ++], pZ = ZZ[gZ++], yZ = ZZ[gZ++], rZ = ZZ[gZ++], GZ(CZ, sZ, pZ, yZ, rZ, (fZ.height - QZ) * aZ * 3 + 3 * NZ);
-         QZ--
+       bh = Dh(bh);
+       const Bh = new Array(6),
+         xh = bh.irradiance?.irradianceTexture;
+       if (xh) {
+         if (6 !== xh.faces.length) throw new Error(`Incorrect irradiance texture faces number "${xh.faces.length}"`);
+         for (let Vh = 0; Vh < 6; Vh++) {
+           const kh = xh.faces[Vh];
+           Bh[Vh] = new Uint8Array(hh.buffer, hh.byteOffset + bh.binaryDataPosition + kh.position, kh.length)
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L152` → after: `L1470-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1470-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1470-L1625) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L152)

```diff
-     sZ.FACE_LEFT = [new aZ.l(-1, -1, -1), new aZ.l(1, -1, -1), new aZ.l(-1, 1, -1), new aZ.l(1, 1, -1)], sZ.FACE_RIGHT = [new aZ.l(1, -1, 1), new aZ.l(-1, -1, 1), new aZ.l(1, 1, 1), new aZ.l(-1, 1, 1)], sZ.FACE_FRONT = [new aZ.l(1, -1, -1), new aZ.l(1, -1, 1), new aZ.l(1, 1, -1), … [truncated]
+ 
+     function Gh(hh, bh, Bh) {
+       const xh = (Bh = Dh(Bh)).specular;
+       if (!xh) return Promise.resolve([]);
+       hh._lodGenerationScale = xh.lodGenerationScale;
+       const kh = [],
+         Oh = jh(bh, Bh);
+       kh.push(Ph(hh, Oh, Bh.imageType));
+       const vh = Bh.irradiance?.irradianceTexture;
+       if (vh) {
+         const xh = eh(bh, Bh);
+         let Oh = null;
+         Bh.irradiance?.irradianceTexture?.dominantDirection && (Oh = Vh.l.FromArray(Bh.irradiance.irradianceTexture.dominantDirection)), kh.push(rh(hh, xh, vh.size, Bh.imageType, Oh))
+       }
+       return Promise.all(kh)
+     }
+ ... (140 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L157-L169` → after: `L1630-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R1630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L1630-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/375.js#L1630-L1913) · [Before (L157-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/375.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(ZZ, fZ, QZ) {
-         const aZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength),
-           sZ = yZ(aZ),
-           GZ = rZ(aZ, sZ),
-           pZ = sZ.width * sZ.height,
-           NZ = new Float32Array(4 * pZ);
-         for (let yZ = 0; yZ < pZ; yZ += 1) NZ[4 * yZ] = GZ[3 * yZ], NZ[4 * yZ + 1] = GZ[3 * yZ + 1], NZ[4 * yZ + 2] = GZ[3 * yZ + 2], NZ[4 * yZ + 3] = 1;
-         QZ(sZ.width, sZ.height, fZ.generateMipMaps, !1, (() => {
-           const ZZ = fZ.qJ();
-           fZ.type = 1, fZ.format = 5, fZ._gammaSpace = !1, ZZ._uploadDataToTextureDirectly(fZ, NZ)
+       loadCubeData(hh, bh, Bh, xh, Vh) {
+         if (Array.isArray(hh)) return;
+         const kh = ch(hh);
+         if (kh) {
+           bh.width = kh.width, bh.height = kh.width;
+           try {
+             Eh || (Eh = !0, Zh.c.prototype._sphericalPolynomialTargetSize = 0, Zh.c.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Zh.c.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = Mh.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = hh, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (268 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   55574: (ZZ, fZ, QZ) => {
+   55660: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       _KTXTextureLoader: () => uZ
+       _IESTextureLoader: () => vh
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L111` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L8) · [Before (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L8-L111)

```diff
-     var aZ = QZ(43838);
-     class sZ {
-       constructor(ZZ, fZ) {
-         if (this.data = ZZ, this.isInvalid = !1, !sZ.IsValid(ZZ)) return this.isInvalid = !0, void aZ.b.Error("texture missing KTX identifier");
-         const QZ = Uint32Array.BYTES_PER_ELEMENT,
-           GZ = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * QZ),
-           pZ = 67305985 === GZ.getUint32(0, !0);
-         return this.glType = GZ.getUint32(1 * QZ, pZ), this.glTypeSize = GZ.getUint32(2 * QZ, pZ), this.glFormat = GZ.getUint32(3 * QZ, pZ), this.glInternalFormat = GZ.getUint32(4 * QZ, pZ), this.glBaseInternalFormat = GZ.getUint32(5 * QZ, pZ), this.pixelWidth = GZ.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(ZZ, fZ) {
-         switch (this.loadType) {
-           case sZ.COMPRESSED_2D:
-             this._upload2DCompressedLevels(ZZ, fZ);
-           case sZ.TEX_2D:
-           case sZ.COMPRESSED_3D:
-           case sZ.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var xh = Bh(43896);
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L113-L115` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L10-L11) · [Before (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L113-L115)

```diff
-     function IZ(ZZ, fZ) {
-       const QZ = fZ?.jsDecoderModule || KTX2DECODER;
-       ZZ && (ZZ.wasmBaseUrl && (QZ.Transcoder.WasmBaseUrl = ZZ.wasmBaseUrl), ZZ.wasmUASTCToASTC && (QZ.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ZZ.wasmUASTCToASTC), ZZ.wasmUASTCToBC7 && (QZ.LiteTranscoder_UASTC_BC7.WasmModuleURL = ZZ.wasmUASTCToBC7), ZZ.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function Vh(hh) {
+       return hh.split(" ").filter((hh => "" !== hh)).map((hh => parseFloat(hh)))
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L118-L301` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L14-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L14-L17) · [Before (L118-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L118-L301)

```diff
-     function CZ(ZZ) {
-       let fZ;
-       "undefined" === typeof ZZ && "undefined" !== typeof KTX2DECODER && (ZZ = KTX2DECODER), onmessage = QZ => {
-         if (QZ.data) switch (QZ.data.action) {
-           case "init": {
-             const aZ = QZ.data.urls;
-             aZ && (aZ.jsDecoderModule && "undefined" === typeof ZZ && (importScripts(aZ.jsDecoderModule), ZZ = KTX2DECODER), IZ(aZ)), QZ.data.wasmBinaries && IZ(void 0, {
-               ...QZ.data.wasmBinaries,
-               jsDecoderModule: ZZ
-             }), fZ = new ZZ.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             ZZ.KTX2Decoder.DefaultDecoderOptions = QZ.data.options;
- ... (168 more removed lines; see GitHub link above)
+     function kh(hh, bh, Bh) {
+       for (; Bh.length !== bh;) {
+         const bh = Vh(hh.lines[hh.index++]);
+         Bh.push(...bh)
```

#### 6. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L305-L350` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L21-L44) · [Before (L305-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L305-L350)

```diff
-     function vZ(ZZ) {
-       switch (ZZ) {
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
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
- ... (30 more removed lines; see GitHub link above)
+     function Oh(hh, bh, Bh) {
+       let Vh = 0,
+         kh = 0,
+         Oh = 0,
+         vh = 0,
+         Zh = 0,
+         Rh = 0;
+       for (let xh = 0; xh < hh.numberOfHorizontalAngles - 1; xh++)
+         if (Bh < hh.horizontalAngles[xh + 1] || xh === hh.numberOfHorizontalAngles - 2) {
+           kh = xh, Oh = hh.horizontalAngles[xh], vh = hh.horizontalAngles[xh + 1];
+           break
+         } for (let xh = 0; xh < hh.numberOfVerticalAngles - 1; xh++)
+         if (bh < hh.verticalAngles[xh + 1] || xh === hh.numberOfVerticalAngles - 2) {
+           Vh = xh, Zh = hh.verticalAngles[xh], Rh = hh.verticalAngles[xh + 1];
+           break
+         } const nh = vh - Oh,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L426-L434` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L50-L51) · [Before (L426-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L426-L434)

```diff
-       loadCubeData(ZZ, fZ, QZ, aZ) {
-         if (Array.isArray(ZZ)) return;
-         fZ._invertVScale = !fZ.invertY;
-         const GZ = fZ.qJ(),
-           pZ = new sZ(ZZ, 6),
-           yZ = vZ(pZ.glInternalFormat);
-         null !== yZ ? (fZ.format = yZ, fZ._useSRGBBuffer = GZ._getUseSRGBBuffer(!0, !fZ.generateMipMaps), fZ._gammaSpace = !0) : fZ.format = pZ.glInternalFormat;
-         const rZ = pZ.numberOfMipmapLevels > 1 && fZ.generateMipMaps;
-         GZ._unpackFlipY(!0), pZ.uploadLevels(fZ, fZ.generateMipMaps), fZ.width = pZ.pixelWidth, fZ.height = pZ.pixelHeight, GZ._setCubeMapTextureParams(fZ, rZ, pZ.numberOfMipmapLevels - 1), fZ.isReady = !0, fZ.onLoadedObservable.notifyObservers(fZ), fZ.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L436-L450` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L53-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/376.js#L53-L99) · [Before (L436-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/376.js#L436-L450)

```diff
-       loadData(ZZ, fZ, QZ, GZ) {
-         if (sZ.IsValid(ZZ)) {
-           fZ._invertVScale = !fZ.invertY;
-           const aZ = new sZ(ZZ, 1),
-             GZ = vZ(aZ.glInternalFormat);
-           null !== GZ ? (fZ.format = GZ, fZ._useSRGBBuffer = fZ.qJ()._getUseSRGBBuffer(!0, !fZ.generateMipMaps), fZ._gammaSpace = !0) : fZ.format = aZ.glInternalFormat, QZ(aZ.pixelWidth, aZ.pixelHeight, fZ.generateMipMaps, !0, (() => {
-             aZ.uploadLevels(fZ, fZ.generateMipMaps)
-           }), aZ.isInvalid)
-         } else if (KZ.IsValid(ZZ)) {
-           new KZ(fZ.qJ())._uploadAsync(ZZ, fZ, GZ).then((() => {
-             QZ(fZ.width, fZ.height, fZ.generateMipMaps, !0, (() => {}), !1)
-           }), (ZZ => {
-             aZ.b.Warn(`Failed to load KTX2 texture data: ${ZZ.message}`), QZ(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else aZ.b.Error("texture missing KTX identifier"), QZ(0, 0, !1, !1, (() => {}), !0)
+       loadData(hh, bh, Bh) {
+         const xh = function(hh) {
+           const bh = {
+               lines: new TextDecoder("utf-8").decode(hh).split("\n"),
+               index: 0
+             },
+             Bh = {
+               version: bh.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (bh.index = 1; bh.lines.length > 0 && !bh.lines[bh.index].includes("TILT=");) bh.index++;
+           bh.lines[bh.index].includes("INCLUDE"), bh.index++;
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   55580: (ZZ, fZ, QZ) => {
+   55671: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       _TGATextureLoader: () => yZ
+       _BasisTextureLoader: () => Kh
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L8)

```diff
-     var aZ = QZ(43838);
+     var xh, Vh = Bh(43999),
+       kh = Bh(43759),
+       Oh = Bh(55679),
+       vh = Bh(43736);
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L10-L25` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L13-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L13-L23) · [Before (L10-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L10-L25)

```diff
-     function sZ(ZZ) {
-       let fZ = 0;
-       return {
-         id_length: ZZ[fZ++],
-         colormap_type: ZZ[fZ++],
-         image_type: ZZ[fZ++],
-         colormap_index: ZZ[fZ++] | ZZ[fZ++] << 8,
-         colormap_length: ZZ[fZ++] | ZZ[fZ++] << 8,
-         colormap_size: ZZ[fZ++],
-         origin: [ZZ[fZ++] | ZZ[fZ++] << 8, ZZ[fZ++] | ZZ[fZ++] << 8],
-         width: ZZ[fZ++] | ZZ[fZ++] << 8,
-         height: ZZ[fZ++] | ZZ[fZ++] << 8,
-         pixel_size: ZZ[fZ++],
-         flags: ZZ[17]
-       }
-     }
+     function Zh() {
+       const hh = 0,
+         bh = 1,
+         Bh = 2,
+         xh = 3,
+         Vh = 6,
+         kh = 8,
+         Oh = 9,
+         vh = 10,
+         Zh = 14;
+       let Rh = null;
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L27-L66` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L25-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L25-L58) · [Before (L27-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L27-L66)

```diff
-     function GZ(ZZ, fZ) {
-       if (fZ.length < 19) return void aZ.b.Error("Unable to load TGA file - Not enough data to contain header");
-       let QZ = 18;
-       const GZ = sZ(fZ);
-       if (GZ.id_length + QZ > fZ.length) return void aZ.b.Error("Unable to load TGA file - Not enough data");
-       QZ += GZ.id_length;
-       let yZ, rZ = !1,
-         NZ = !1,
-         gZ = !1;
-       switch (GZ.image_type) {
-         case 9:
-           rZ = !0;
-         case 1:
-           NZ = !0;
-           break;
-         case 10:
- ... (24 more removed lines; see GitHub link above)
+       function nh(hh, bh, Bh, xh, Vh) {
+         const kh = hh.getImageTranscodedSizeInBytes(bh, Bh, xh);
+         let Oh = new Uint8Array(kh);
+         if (!hh.transcodeImage(Oh, bh, Bh, xh, 1, 0)) return null;
+         if (Vh) {
+           Oh = function(hh, bh, Bh, xh) {
+             const Vh = new Uint16Array(4),
+               kh = new Uint16Array(Bh * xh),
+               Oh = Bh / 4,
+               vh = xh / 4;
+             for (let Zh = 0; Zh < vh; Zh++)
+               for (let xh = 0; xh < Oh; xh++) {
+                 const vh = bh + 8 * (Zh * Oh + xh);
+                 Vh[0] = hh[vh] | hh[vh + 1] << 8, Vh[1] = hh[vh + 2] | hh[vh + 3] << 8, Vh[2] = (2 * (31 & Vh[0]) + 1 * (31 & Vh[1])) / 3 | (2 * (2016 & Vh[0]) + 1 * (2016 & Vh[1])) / 3 & 2016 | (2 * (63488 & Vh[0]) + 1 * (63488 & Vh[1])) / 3 & 63488, Vh[3] = (2 * (31 & Vh[1]) +  … [truncated]
+                 for (let bh = 0; bh < 4; bh++) {
+                   const Oh = hh[vh + 4 + bh];
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L68-L86` → after: `L60-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L60-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L60-L135) · [Before (L68-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L68-L86)

```diff
-       } else yZ = fZ.subarray(QZ, QZ + (NZ ? GZ.width * GZ.height : CZ));
-       switch ((48 & GZ.flags) >> 4) {
-         default:
-         case 2:
-           vZ = 0, qZ = 1, oZ = GZ.width, uZ = 0, zZ = 1, hZ = GZ.height;
-           break;
-         case 0:
-           vZ = 0, qZ = 1, oZ = GZ.width, uZ = GZ.height - 1, zZ = -1, hZ = -1;
-           break;
-         case 3:
-           vZ = GZ.width - 1, qZ = -1, oZ = -1, uZ = 0, zZ = 1, hZ = GZ.height;
-           break;
-         case 1:
-           vZ = GZ.width - 1, qZ = -1, oZ = -1, uZ = GZ.height - 1, zZ = -1, hZ = -1
-       }
-       const nZ = "_getImageData" + (gZ ? "Grey" : "") + GZ.pixel_size + "bits",
- ... (3 more removed lines; see GitHub link above)
+           Rh || (Rh = BASIS({
+             wasmBinary: oh.data.wasmBinary
+           })), null !== Rh && Rh.then((hh => {
+             BASIS = hh, hh.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === oh.data.action) {
+           const Rh = oh.data.config,
+             Wh = oh.data.imageData,
+             Th = new BASIS.BasisFile(Wh),
+             Hh = function(hh) {
+               const bh = hh.getHasAlpha(),
+                 Bh = hh.getNumImages(),
+                 xh = [];
+               for (let Vh = 0; Vh < Bh; Vh++) {
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L88-L98` → after: `L137-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L137-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L137-L233) · [Before (L88-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L88-L98)

```diff
-       GetTGAHeader: sZ,
-       UploadContent: GZ,
-       _getImageData8bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-         const NZ = QZ,
-           gZ = fZ,
-           IZ = ZZ.width,
-           CZ = ZZ.height;
-         let KZ, vZ, uZ, qZ = 0;
-         const zZ = new Uint8Array(IZ * CZ * 4);
-         for (uZ = aZ; uZ !== GZ; uZ += sZ)
-           for (vZ = pZ; vZ !== rZ; vZ += yZ, qZ++) KZ = NZ[qZ], zZ[4 * (vZ + IZ * uZ) + 3] = 255, zZ[4 * (vZ + IZ * uZ) + 2] = gZ[3 * KZ + 0], zZ[4 * (vZ + IZ * uZ) + 1] = gZ[3 * KZ + 1], zZ[4 * (vZ + IZ * uZ) + 0] = gZ[3 * KZ + 2];
+       JSModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${Vh.h._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let nh = null,
+       oh = null,
+       Wh = 0;
+     const Th = async () => (nh || (nh = new Promise(((hh, bh) => {
+       oh ? hh(oh) : Vh.h.LoadFileAsync(Vh.h.GetBabylonScriptURL(Rh.WasmModuleURL)).then((Bh => {
+         if ("function" !== typeof URL) return bh("Basis transcoder requires an environment with a URL constructor");
+         const xh = URL.createObjectURL(new Blob([`(${Zh})()`], {
+           type: "application/javascript"
+         }));
+         oh = new Worker(xh), async function(hh, bh, Bh) {
+           return await new Promise(((xh, kh) => {
+             const Oh = bh => {
+               "init" === bh.data.action ? (hh.removeEventListener("message", Oh), xh(hh)) : "error" === bh.data.action && kh(bh.data.error || "error initializing worker")
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L101-L156` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L236-L237) · [Before (L101-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L101-L156)

```diff
-       _getImageData16bits: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-         const NZ = QZ,
-           gZ = ZZ.width,
-           IZ = ZZ.height;
-         let CZ, KZ, vZ, uZ = 0;
-         const qZ = new Uint8Array(gZ * IZ * 4);
-         for (vZ = aZ; vZ !== GZ; vZ += sZ)
-           for (KZ = pZ; KZ !== rZ; KZ += yZ, uZ += 2) {
-             CZ = NZ[uZ + 0] + (NZ[uZ + 1] << 8);
-             const ZZ = 255 * ((31744 & CZ) >> 10) / 31 | 0,
-               fZ = 255 * ((992 & CZ) >> 5) / 31 | 0,
-               QZ = 255 * (31 & CZ) / 31 | 0;
-             qZ[4 * (KZ + gZ * vZ) + 0] = ZZ, qZ[4 * (KZ + gZ * vZ) + 1] = fZ, qZ[4 * (KZ + gZ * vZ) + 2] = QZ, qZ[4 * (KZ + gZ * vZ) + 3] = 32768 & CZ ? 0 : 255
-           }
-         return qZ
-       },
- ... (40 more removed lines; see GitHub link above)
+       TranscodeAsync: Hh,
+       LoadTextureFromTranscodeResult: fh
```

#### 9. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L162-L163` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L243-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L243-L261) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(hh, bh, Bh, xh, kh) {
+         if (Array.isArray(hh)) return;
+         const Oh = bh.NK().getCaps(),
+           vh = {
+             supportedCompressionFormats: {
+               etc1: !!Oh.etc1,
+               s3tc: !!Oh.s3tc,
+               pvrtc: !!Oh.pvrtc,
+               etc2: !!Oh.etc2,
+               astc: !!Oh.astc,
+               bc7: !!Oh.bptc
+             }
+           };
+         Hh(hh, vh).then((hh => {
+           const Bh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
+           fh(bh, hh), bh.NK()._setCubeMapTextureParams(bh, Bh), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), xh && xh()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L166-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L264-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/377.js#L264-L282) · [Before (L166-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/377.js#L166-L169)

```diff
-         const aZ = new Uint8Array(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength),
-           pZ = sZ(aZ);
-         QZ(pZ.width, pZ.height, fZ.generateMipMaps, !1, (() => {
-           GZ(fZ, aZ)
+         const xh = bh.NK().getCaps(),
+           kh = {
+             supportedCompressionFormats: {
+               etc1: !!xh.etc1,
+               s3tc: !!xh.s3tc,
+               pvrtc: !!xh.pvrtc,
+               etc2: !!xh.etc2,
+               astc: !!xh.astc,
+               bc7: !!xh.bptc
+             }
+           };
+         Hh(hh, kh).then((hh => {
+           const xh = hh.fileInfo.images[0].levels[0],
+             Vh = hh.fileInfo.images[0].levels.length > 1 && bh.generateMipMaps;
+           Bh(xh.width, xh.height, Vh, -1 !== hh.format, (() => {
+             fh(bh, hh)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L4-L7)

```diff
-   55584: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       ReadExrDataAsync: () => If,
-       _ExrTextureLoader: () => gf
+   55679: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => mh
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L9-L26` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L8-L18) · [Before (L9-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L9-L26)

```diff
-     var aZ = QZ(43838),
-       sZ = QZ(43990),
-       GZ = QZ(44092);
-     const pZ = 4,
-       yZ = 4,
-       rZ = 1,
-       NZ = 2,
-       gZ = 8,
-       IZ = 65536,
-       CZ = IZ >> 3,
-       KZ = 14,
-       vZ = 65537,
-       uZ = 1 << KZ,
-       qZ = uZ - 1,
-       zZ = 59,
-       hZ = 63,
- ... (2 more removed lines; see GitHub link above)
+     var xh = Bh(43917),
+       Vh = Bh(43923),
+       kh = Bh(43744),
+       Oh = Bh(43880),
+       vh = Bh(43910),
+       Zh = Bh(43903),
+       Rh = Bh(43788),
+       nh = Bh(43799),
+       oh = Bh(44012),
+       Wh = Bh(44086),
+       Th = Bh(43972);
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L29-L213` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L21-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L21-L31) · [Before (L29-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L29-L213)

```diff
-       const QZ = new Uint8Array(ZZ);
-       let aZ = 0;
-       for (; 0 != QZ[fZ.value + aZ];) aZ += 1;
-       const sZ = (new TextDecoder).decode(QZ.slice(fZ.value, fZ.value + aZ));
-       return fZ.value = fZ.value + aZ + 1, sZ
-     }
- 
-     function bZ(ZZ, fZ) {
-       const QZ = ZZ.getInt32(fZ.value, !0);
-       return fZ.value += pZ, QZ
-     }
- 
-     function AZ(ZZ, fZ) {
-       const QZ = ZZ.getUint32(fZ.value, !0);
-       return fZ.value += pZ, QZ
-     }
- ... (169 more removed lines; see GitHub link above)
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const xh = bh.width,
+         Vh = bh.height;
+       if (hh instanceof Float32Array) {
+         let bh = hh.byteLength / hh.BYTES_PER_ELEMENT;
+         const Bh = new Uint8Array(bh);
+         for (; --bh >= 0;) {
+           let xh = hh[bh];
+           xh < 0 ? xh = 0 : xh > 1 && (xh = 1), Bh[bh] = 255 * xh
+         }
+         hh = Bh
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L215-L224` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L33-L42) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L215-L224)

```diff
-     }
-     const UZ = 32768,
-       kZ = 65535;
- 
-     function VZ(ZZ, fZ, QZ, aZ, sZ) {
-       for (; QZ < ZZ;) fZ = fZ << 8 | LZ(aZ, sZ), QZ += 8;
-       return {
-         l: fZ >> (QZ -= ZZ) & (1 << ZZ) - 1,
-         c: fZ,
-         lc: QZ
+       const kh = document.createElement("canvas");
+       kh.width = xh, kh.height = Vh;
+       const Oh = kh.getContext("2d");
+       if (!Oh) return null;
+       const vh = Oh.createImageData(xh, Vh);
+       if (vh.data.set(hh), Oh.putImageData(vh, 0, 0), Bh) {
+         const hh = document.createElement("canvas");
+         hh.width = xh, hh.height = Vh;
+         const bh = hh.getContext("2d");
+         return bh ? (bh.translate(0, Vh), bh.scale(1, -1), bh.drawImage(kh, 0, 0), hh.toDataURL("image/png")) : null
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L228-L232` → after: `L47-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L47-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L47-L53) · [Before (L228-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L228-L232)

```diff
-     function DZ(ZZ, fZ, QZ, aZ) {
-       return {
-         c: ZZ = ZZ << 8 | LZ(QZ, aZ),
-         lc: fZ += 8
-       }
+     function th(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const xh = hh.getInternalTexture();
+       if (!xh) return null;
+       const Vh = hh._readPixelsSync(bh, Bh);
+       return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L234-L239` → after: `L55-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L55-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L55-L96) · [Before (L234-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L234-L239)

```diff
- 
-     function YZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-       if (ZZ == fZ) {
-         if (aZ < 8) {
-           const ZZ = DZ(QZ, aZ, sZ, GZ);
-           QZ = ZZ.c, aZ = ZZ.lc
+     async function fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const xh = hh.getInternalTexture();
+       if (!xh) return null;
+       const Vh = await hh.readPixels(bh, Bh);
+       return Vh ? Hh(Vh, hh.getSize(), xh.invertY) : null
+     }
+     var Xh = Bh(44246),
+       Kh = Bh(43936);
+     let mh = (() => {
+       var hh;
+       let bh, Bh, Hh, mh, wh, lh, Ch, ih, Yh, Qh, Lh, ph, dh, Ih = vh.c,
+         Jh = [],
+         Sh = [],
+         ah = [],
+ ... (26 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L241-L275` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L98-L99) · [Before (L241-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L241-L275)

```diff
-         let ZZ = QZ >> (aZ -= 8);
-         if (ZZ = new Uint8Array([ZZ])[0], yZ.value + ZZ > rZ) return null;
-         const fZ = pZ[yZ.value - 1];
-         for (; ZZ-- > 0;) pZ[yZ.value++] = fZ
-       } else {
-         if (!(yZ.value < rZ)) return null;
-         pZ[yZ.value++] = ZZ
-       }
-       return {
-         c: QZ,
-         lc: aZ
-       }
-     }
-     const OZ = new Array(59);
- 
-     function FZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
- ... (19 more removed lines; see GitHub link above)
+         get noMipmap() {
+           return this._noMipmap
```

#### 8. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L277-L283` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L101-L102) · [Before (L277-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L277-L283)

```diff
-       }! function(ZZ) {
-         for (let QZ = 0; QZ <= 58; ++QZ) OZ[QZ] = 0;
-         for (let QZ = 0; QZ < vZ; ++QZ) OZ[ZZ[QZ]] += 1;
-         let fZ = 0;
-         for (let QZ = 58; QZ > 0; --QZ) {
-           const ZZ = fZ + OZ[QZ] >> 1;
-           OZ[QZ] = fZ, fZ = ZZ
+         get mimeType() {
+           return this._mimeType
```

#### 9. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L285-L287` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L104-L105) · [Before (L285-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L285-L287)

```diff
-         for (let QZ = 0; QZ < vZ; ++QZ) {
-           const fZ = ZZ[QZ];
-           fZ > 0 && (ZZ[QZ] = fZ | OZ[fZ]++ << 6)
+         set isBlocking(hh) {
+           this._isBlocking = hh
```

#### 10. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L289-L334` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L107-L108) · [Before (L289-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L289-L334)

```diff
-       }(GZ)
-     }
- 
-     function TZ(ZZ) {
-       return 63 & ZZ
-     }
- 
-     function RZ(ZZ) {
-       return ZZ >> 6
-     }
- 
-     function mZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       const pZ = QZ.value,
-         yZ = AZ(fZ, QZ),
-         rZ = AZ(fZ, QZ);
-       QZ.value += 4;
- ... (30 more removed lines; see GitHub link above)
+         get isBlocking() {
+           return this._isBlocking
```

#### 11. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L336-L363` → after: `L110-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L110-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L110-L149) · [Before (L336-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L336-L363)

```diff
-       }(gZ, yZ, rZ, IZ),
-       function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
-         let NZ = 0,
-           gZ = 0;
-         const IZ = pZ,
-           CZ = Math.trunc(aZ.value + (sZ + 7) / 8);
-         for (; aZ.value < CZ;) {
-           let sZ = DZ(NZ, gZ, QZ, aZ);
-           for (NZ = sZ.c, gZ = sZ.lc; gZ >= KZ;) {
-             const pZ = fZ[NZ >> gZ - KZ & qZ];
-             if (pZ.len) {
-               gZ -= pZ.len;
-               const ZZ = YZ(pZ.lit, GZ, NZ, gZ, QZ, aZ, yZ, rZ, IZ);
-               ZZ && (NZ = ZZ.c, gZ = ZZ.lc)
-             } else {
-               if (!pZ.p) throw new Error("hufDecode issues");
- ... (12 more removed lines; see GitHub link above)
+         get invertY() {
+           return this._invertY
+         }
+         constructor(bh, Bh, Vh, Oh) {
+           let vh, Zh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : hh.TRILINEAR_SAMPLINGMODE,
+             Rh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+             oh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
+             Wh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             Th = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
+             Hh = arguments.length > 9 ? arguments[9] : void 0,
+             th = arguments.length > 10 ? arguments[10] : void 0,
+             fh = arguments.length > 11 ? arguments[11] : void 0,
+             Kh = arguments.length > 12 ? arguments[12] : void 0,
+             mh = arguments.length > 13 ? arguments[13] : void 0;
+           super(Bh), this.url = ((0, xh.j)(this, Jh), (0, xh.j)(this, Sh, null)), this.uOffset = ((0, xh.j)(this, ah), (0, xh.j)(this, Nh, 0)), this.vOffset = ((0, xh.j)(this, gh), (0, xh.j)(this, Fh, 0)), this.uScale = ((0, xh.j)(this, sh), (0, xh.j)(this, qh, 1)), this.vScale = … [truncated]
+           let wh = !1,
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L367-L375` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L161-L169) · [Before (L367-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L367-L375)

```diff
-         const vZ = 8 - sZ & 7;
-         for (NZ >>= vZ, gZ -= vZ; gZ > 0;) {
-           const ZZ = fZ[NZ << KZ - gZ & qZ];
-           if (!ZZ.len) throw new Error("HufDecode issues");
-           {
-             gZ -= ZZ.len;
-             const fZ = YZ(ZZ.lit, GZ, NZ, gZ, QZ, aZ, yZ, rZ, IZ);
-             fZ && (NZ = fZ.c, gZ = fZ.lc)
-           }
+         updateURL(hh) {
+           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             Bh = arguments.length > 2 ? arguments[2] : void 0,
+             xh = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.KBh().markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = hh), this.url = hh, this._buffer = bh, this._forcedExtension = xh, this.delayLoadState = 4;
+           const Vh = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             Vh ? Vh() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Bh && Bh()
+           }, this.delayLoad()
```

#### 13. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L377-L443` → after: `L171-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L171-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L171-L176) · [Before (L377-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L377-L443)

```diff
-       }(gZ, IZ, ZZ, QZ, NZ, rZ, GZ, sZ, {
-         value: 0
-       })
-     }
- 
-     function lZ(ZZ) {
-       return 65535 & ZZ
-     }
- 
-     function xZ(ZZ) {
-       const fZ = lZ(ZZ);
-       return fZ > 32767 ? fZ - 65536 : fZ
-     }
- 
-     function wZ(ZZ, fZ) {
-       const QZ = xZ(ZZ),
- ... (51 more removed lines; see GitHub link above)
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const hh = this.KBh();
+           if (!hh) return;
+           let bh = this.url;
+           !bh && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (bh = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(bh, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L445-L452` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L178-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L178-L179) · [Before (L445-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L445-L452)

```diff
-         if (sZ & IZ) {
-           let sZ = gZ;
-           const GZ = gZ + aZ * (QZ - NZ);
-           for (; sZ <= GZ; sZ += vZ) {
-             const QZ = sZ + KZ;
-             let aZ;
-             aZ = yZ ? wZ(ZZ[sZ + fZ], ZZ[QZ + fZ]) : jZ(ZZ[sZ + fZ], ZZ[QZ + fZ]), uZ = aZ.a, ZZ[QZ + fZ] = aZ.b, ZZ[sZ + fZ] = uZ
-           }
+         _prepareRowForTextureGeneration(hh, bh, Bh, xh) {
+           hh *= this._cachedUScale, bh *= this._cachedVScale, hh -= this.uRotationCenter * this._cachedUScale, bh -= this.vRotationCenter * this._cachedVScale, Bh -= this.wRotationCenter, Oh.l.TransformCoordinatesFromFloatsToRef(hh, bh, Bh, this._rowGenerationMatrix, xh), xh.x += … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L454-L481` → after: `L181-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L181-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L181-L195) · [Before (L454-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L454-L481)

```diff
-         NZ = IZ, IZ >>= 1
-       }
-       return gZ
-     }
- 
-     function Zf(ZZ) {
-       return new DataView(ZZ.array.buffer, ZZ.offset.value, ZZ.size)
-     }
- 
-     function ff(ZZ) {
-       const fZ = ZZ.viewer.buffer.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
-         QZ = new Uint8Array(function(ZZ) {
-           let fZ = ZZ.byteLength;
-           const QZ = [];
-           let aZ = 0;
-           const sZ = new DataView(ZZ);
- ... (12 more removed lines; see GitHub link above)
+         getTextureMatrix() {
+           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * hh === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * hh, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const bh = this.KBh();
+           if (!bh) return this._cachedTextureMatrix;
+           const Bh = this._cachedIdentity3x2;
+           return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Bh !== this._cachedIdentity3x2 && bh.markAllMaterialsAsDirty(1, (hh => hh.hasTexture(this))), this._cachedTextureMatrix
+         }
+         getReflectionTextureMatrix() {
+           const bh = this.KBh();
+           if (!bh) return this._cachedReflectionTextureMatrix;
+           if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
+             if (this.coordinatesMode !== hh.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
+             if (this._cachedReflectionProjectionMatrixId === bh.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
```

#### 16. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L483-L512` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L197-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L197-L201) · [Before (L483-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L483-L512)

```diff
-           return QZ
-         }(fZ)),
-         aZ = new Uint8Array(QZ.length);
-       return tZ(QZ), iZ(QZ, aZ), new DataView(aZ.buffer)
-     }
- 
-     function Qf(ZZ) {
-       const fZ = ZZ.array.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
-         QZ = fflate.unzlibSync(fZ),
-         aZ = new Uint8Array(QZ.length);
-       return tZ(QZ), iZ(QZ, aZ), new DataView(aZ.buffer)
-     }
- 
-     function af(ZZ) {
-       const fZ = ZZ.array.slice(ZZ.offset.value, ZZ.offset.value + ZZ.size),
-         QZ = fflate.unzlibSync(fZ),
- ... (14 more removed lines; see GitHub link above)
+           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Oh.d.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Oh.d.Zero());
+           const Bh = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
+             case hh.PLANAR_MODE:
+               Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L514-L518` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L203-L210) · [Before (L514-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L514-L518)

```diff
-             case 2:
-               yZ[0] = GZ, yZ[1] = yZ[0] + ZZ.width, yZ[2] = yZ[1] + ZZ.width, GZ = yZ[2] + ZZ.width;
-               for (let aZ = 0; aZ < ZZ.width; ++aZ) {
-                 fZ += QZ[yZ[0]++] << 24 | QZ[yZ[1]++] << 16 | QZ[yZ[2]++] << 8, sZ[pZ] = fZ, pZ++
-               }
+             case hh.PROJECTION_MODE: {
+               Oh.d.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+               const hh = bh.getProjectionMatrix();
+               this._cachedReflectionProjectionMatrixId = hh.updateFlag, hh.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+               break
+             }
+             default:
+               Oh.d.IdentityToRef(this._cachedReflectionTextureMatrix)
```

#### 18. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L521-L562` → after: `L214-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L214-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L214-L229) · [Before (L521-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L521-L562)

```diff
-       return new DataView(sZ.buffer)
-     }
- 
-     function sf(ZZ) {
-       const fZ = ZZ.viewer,
-         QZ = {
-           value: ZZ.offset.value
-         },
-         aZ = new Uint16Array(ZZ.width * ZZ.scanlineBlockSize * (ZZ.channels * ZZ.type)),
-         sZ = new Uint8Array(CZ);
-       let GZ = 0;
-       const pZ = new Array(ZZ.channels);
-       for (let NZ = 0; NZ < ZZ.channels; NZ++) pZ[NZ] = {}, pZ[NZ].start = GZ, pZ[NZ].end = pZ[NZ].start, pZ[NZ].nx = ZZ.width, pZ[NZ].ny = ZZ.lines, pZ[NZ].size = ZZ.type, GZ += pZ[NZ].nx * pZ[NZ].ny * pZ[NZ].size;
-       const yZ = SZ(fZ, QZ),
-         rZ = SZ(fZ, QZ);
-       if (rZ >= CZ) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (26 more removed lines; see GitHub link above)
+         clone() {
+           const bh = {
+             noMipmap: this._noMipmap,
+             invertY: this._invertY,
+             samplingMode: this.samplingMode,
+             onLoad: void 0,
+             onError: void 0,
+             buffer: this._texture ? this._texture._buffer : void 0,
+             deleteBuffer: this._deleteBuffer,
+             format: this.textureFormat,
+             mimeType: this.mimeType,
+             loaderOptions: this._loaderOptions,
+             creationFlags: this._creationFlags,
+             useSRGBBuffer: this._useSRGBBuffer
+           };
+           return Kh.d.Clone((() => new hh(this._texture ? this._texture.url : null, this.KBh(), bh)), this)
```

#### 19. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L564-L653` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L231-L242) · [Before (L564-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L564-L653)

```diff
-       return new DataView(qZ.buffer)
-     }
-     var Gf, pf = QZ(44107);
-     ! function(ZZ) {
-       ZZ[ZZ.Float = 0] = "Float", ZZ[ZZ.HalfFloat = 1] = "HalfFloat"
-     }(Gf || (Gf = {}));
-     class yf {}
-     async function rf(ZZ, fZ, QZ, aZ) {
-       const sZ = {
-         size: 0,
-         viewer: fZ,
-         array: new Uint8Array(fZ.buffer),
-         offset: QZ,
-         width: ZZ.dataWindow.xMax - ZZ.dataWindow.xMin + 1,
-         height: ZZ.dataWindow.yMax - ZZ.dataWindow.yMin + 1,
-         channels: ZZ.channels.length,
- ... (74 more removed lines; see GitHub link above)
+         serialize() {
+           const bh = this.name;
+           hh.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const Bh = super.serialize(hh._SerializeInternalTextureUniqueId);
+           if (!Bh) return null;
+           if (hh.SerializeBuffers || hh.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) Bh.base64String = this._buffer, Bh.name = Bh.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const hh = this.mimeType || "image/png";
+             Bh.base64String = `data:${hh};base64,${(0,Th.f)(this._buffer)}`
+           } else(hh.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (Bh.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? th(this) : fh(this));
+           return Bh.invertY = this._invertY, Bh.samplingMode = this.samplingMode, Bh._creationFlags = this._creationFlags, Bh._useSRGBBuffer = this._useSRGBBuffer, hh._SerializeInternalTextureUniqueId && (Bh.internalTextureUniqueId = this._texture?.uniqueId), Bh.internalTextureLa … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L655-L669` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L244-L245) · [Before (L655-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L655-L669)

```diff
-       }
-       if (1 === sZ.type) switch (aZ) {
-         case Gf.Float:
-           sZ.getter = XZ, sZ.inputSize = NZ;
-           break;
-         case Gf.HalfFloat:
-           sZ.getter = SZ, sZ.inputSize = NZ
-       } else {
-         if (2 !== sZ.type) throw new Error("Unsupported pixelType " + sZ.type + " for " + ZZ.compression);
-         switch (aZ) {
-           case Gf.Float:
-             sZ.getter = MZ, sZ.inputSize = yZ;
-             break;
-           case Gf.HalfFloat:
-             sZ.getter = dZ, sZ.inputSize = yZ
+         getClassName() {
+           return "Texture"
```

#### 21. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L671-L713` → after: `L247-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L247-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L247-L264) · [Before (L671-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L671-L713)

```diff
-       }
-       sZ.blockCount = sZ.height / sZ.scanlineBlockSize;
-       for (let yZ = 0; yZ < sZ.blockCount; yZ++) eZ(fZ, QZ);
-       const rZ = sZ.width * sZ.height * sZ.outputChannels;
-       switch (aZ) {
-         case Gf.Float:
-           sZ.byteArray = new Float32Array(rZ), sZ.textureType = 1, pZ && sZ.byteArray.fill(1, 0, rZ);
-           break;
-         case Gf.HalfFloat:
-           sZ.byteArray = new Uint16Array(rZ), sZ.textureType = 2, pZ && sZ.byteArray.fill(15360, 0, rZ);
-           break;
-         default:
-           throw new Error("Unsupported type: " + aZ)
-       }
-       let gZ = 0;
-       for (const yZ of ZZ.channels) void 0 !== sZ.decodeChannels[yZ.name] && (sZ.channelLineOffsets[yZ.name] = gZ * sZ.width), gZ += 2 * yZ.pixelType;
- ... (27 more removed lines; see GitHub link above)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
+         }
+         static Parse(bh, Bh, xh) {
+           if (bh.customType) {
+             const hh = oh.b.Instantiate(bh.customType).Parse(bh, Bh, xh);
+             return bh.samplingMode && hh.updateSamplingMode && hh._samplingMode && hh._samplingMode !== bh.samplingMode && hh.updateSamplingMode(bh.samplingMode), hh
+           }
+           if (bh.isCube && !bh.isRenderTarget) return hh._CubeTextureParser(bh, Bh, xh);
+           const Vh = void 0 !== bh.internalTextureUniqueId;
+           if (!bh.name && !bh.isRenderTarget && !Vh) return null;
+           let kh;
+           if (Vh) {
+             const hh = Bh.NK().getLoadedTexturesCache();
+             for (const Bh of hh)
+               if (Bh.uniqueId === bh.internalTextureUniqueId) {
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L718-L731` → after: `L337-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L337-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L337-L362) · [Before (L718-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L718-L731)

```diff
-       }
-     }
-     yf.DefaultOutputType = Gf.HalfFloat, yf.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class gf {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(ZZ, fZ, QZ, aZ, sZ) {
-         throw ".exr not supported in Cube."
-       }
-       loadData(ZZ, fZ, QZ) {
-         const sZ = new DataView(ZZ.buffer),
-           GZ = {
-             value: 0
+         static CreateFromBase64String(bh, Bh, xh, Vh, kh) {
+           let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh.TRILINEAR_SAMPLINGMODE;
+           return new hh("data:" + Bh, xh, Vh, kh, Oh, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, bh, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(bh, Bh, xh) {
+           let Vh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             kh = arguments.length > 4 ? arguments[4] : void 0,
+             Oh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             vh = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : hh.TRILINEAR_SAMPLINGMODE,
+             Zh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             Rh = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             nh = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             oh = arguments.length > 10 ? arguments[10] : void 0,
+             Wh = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== bh.substring(0, 5) && (bh = "data:" + bh), new hh(bh, xh, kh, Oh, vh, Zh, Rh, Bh, Vh, nh, void 0, void 0, oh, Wh)
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L733-L762` → after: `L364-L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L364-L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L364-L525) · [Before (L733-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L733-L762)

```diff
-           pZ = PZ(sZ, GZ);
-         rf(pZ, sZ, GZ, yf.DefaultOutputType).then((ZZ => {
-           Nf(ZZ, pZ, sZ, GZ);
-           const aZ = pZ.dataWindow.xMax - pZ.dataWindow.xMin + 1,
-             yZ = pZ.dataWindow.yMax - pZ.dataWindow.yMin + 1;
-           QZ(aZ, yZ, fZ.generateMipMaps, !1, (() => {
-             const QZ = fZ.qJ();
-             fZ.format = pZ.format, fZ.type = ZZ.textureType, fZ.invertY = !1, fZ._gammaSpace = !pZ.linearSpace, ZZ.byteArray && QZ._uploadDataToTextureDirectly(fZ, ZZ.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((ZZ => {
-           aZ.b.Error("Failed to load EXR texture: ", ZZ)
-         }))
-       }
-     }
-     async function If(ZZ) {
-       const fZ = new DataView(ZZ),
- ... (14 more removed lines; see GitHub link above)
+           metadata: kh
+         }, null, Jh), (0, xh.h)(null, null, bh, {
+           kind: "field",
+           name: "url",
+           static: !1,
+           private: !1,
+           access: {
+             has: hh => "url" in hh,
+             get: hh => hh.url,
+             set: (hh, bh) => {
+               hh.url = bh
+             }
+           },
+           metadata: kh
+         }, Sh, ah), (0, xh.h)(null, null, Bh, {
+           kind: "field",
+ ... (146 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L764-L772` → after: `L527-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L527-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/378.js#L527-L534) · [Before (L764-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/378.js#L764-L772)

```diff
-       } catch (GZ) {
-         aZ.b.Error("Failed to load EXR data: ", GZ)
-       }
-       return {
-         width: 0,
-         height: 0,
-         data: null
-       }
-     }
+       })(), hh.SerializeBuffers = !0, hh.ForceSerializeBuffers = !1, hh.OnTextureLoadErrorObservable = new kh.c, hh._SerializeInternalTextureUniqueId = !1, hh._CubeTextureParser = (hh, bh, Bh) => {
+         throw (0, Rh.m)("CubeTexture")
+       }, hh._CreateMirror = (hh, bh, Bh, xh) => {
+         throw (0, Rh.m)("MirrorTexture")
+       }, hh._CreateRenderTargetTexture = (hh, bh, Bh, xh, Vh) => {
+         throw (0, Rh.m)("RenderTargetTexture")
+       }, hh.NEAREST_SAMPLINGMODE = 1, hh.NEAREST_NEAREST_MIPLINEAR = 8, hh.BILINEAR_SAMPLINGMODE = 2, hh.LINEAR_LINEAR_MIPNEAREST = 11, hh.TRILINEAR_SAMPLINGMODE = 3, hh.LINEAR_LINEAR_MIPLINEAR = 3, hh.NEAREST_NEAREST_MIPNEAREST = 4, hh.NEAREST_LINEAR_MIPNEAREST = 5, hh.NEAREST_L … [truncated]
+     })()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   55666: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
+   55703: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       _HDRTextureLoader: () => nh
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L8-L74) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L8-L14)

```diff
-     var aZ = QZ(43843);
-     const sZ = "bakedVertexAnimation",
-       GZ = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     var xh = Bh(43880);
+     class Vh {
+       static ConvertPanoramaToCubemap(hh, bh, Bh, xh) {
+         let Vh, kh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Oh = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!hh) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (hh.length != bh * Bh * 3) {
+           if (hh.length != bh * Bh * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           Vh = 4
+         } else Vh = 3;
+         return {
+           front: this.CreateCubemapTexture(xh, this.FACE_FRONT, hh, bh, Bh, kh, Oh, Vh),
+           back: this.CreateCubemapTexture(xh, this.FACE_BACK, hh, bh, Bh, kh, Oh, Vh),
+           left: this.CreateCubemapTexture(xh, this.FACE_LEFT, hh, bh, Bh, kh, Oh, Vh),
+           right: this.CreateCubemapTexture(xh, this.FACE_RIGHT, hh, bh, Bh, kh, Oh, Vh),
+           up: this.CreateCubemapTexture(xh, this.FACE_UP, hh, bh, Bh, kh, Oh, Vh),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L76-L80) · [Before (L16-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L16-L27)

```diff
-   },
-   55623: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "bakedVertexAnimationDeclaration",
-       GZ = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function kh(hh, bh, Bh, xh, Vh, kh) {
+       Vh > 0 ? (Vh = function(hh, bh) {
+         return bh > 1023 ? hh * Math.pow(2, 1023) * Math.pow(2, bh - 1023) : bh < -1074 ? hh * Math.pow(2, -1074) * Math.pow(2, bh + 1074) : hh * Math.pow(2, bh)
+       }(1, Vh - 136), hh[kh + 0] = bh * Vh, hh[kh + 1] = Bh * Vh, hh[kh + 2] = xh * Vh) : (hh[kh + 0] = 0, hh[kh + 1] = 0, hh[kh + 2] = 0)
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L82-L86) · [Before (L29-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L29-L40)

```diff
-   },
-   55617: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "bonesDeclaration",
-       GZ = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function Oh(hh, bh) {
+       let Bh, xh = "";
+       for (let Vh = bh; Vh < hh.length - bh && (Bh = String.fromCharCode(hh[Vh]), "\n" != Bh); Vh++) xh += Bh;
+       return xh
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L88-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L88-L109) · [Before (L42-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L42-L53)

```diff
-   },
-   55661: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "bonesVertex",
-       GZ = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function vh(hh) {
+       let bh = Oh(hh, 0);
+       if ("#" != bh[0] || "?" != bh[1]) throw "Bad HDR Format.";
+       let Bh = !1,
+         xh = !1,
+         Vh = 0;
+       do {
+         Vh += bh.length + 1, bh = Oh(hh, Vh), "FORMAT=32-bit_rle_rgbe" == bh ? xh = !0 : 0 == bh.length && (Bh = !0)
+       } while (!Bh);
+       if (!xh) throw "HDR Bad header format, unsupported FORMAT";
+       Vh += bh.length + 1, bh = Oh(hh, Vh);
+       const kh = /^-Y (.*) \+X (.*)$/g.exec(bh);
+       if (!kh || kh.length < 3) throw "HDR Bad header format, no size";
+       const vh = parseInt(kh[2]),
+         Zh = parseInt(kh[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L55-L66` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L111-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L111-L137) · [Before (L55-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L55-L66)

```diff
-   },
-   55672: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "clipPlaneVertex",
-       GZ = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function Zh(hh, bh) {
+       return function(hh, bh) {
+         let Bh = bh.height;
+         const xh = bh.width;
+         let Vh, Oh, vh, Zh, nh, oh, Wh, Th, Hh = bh.dataPosition;
+         const th = new ArrayBuffer(4 * xh),
+           fh = new Uint8Array(th),
+           Xh = new ArrayBuffer(bh.width * bh.height * 4 * 3),
+           Kh = new Float32Array(Xh);
+         for (; Bh > 0;) {
+           if (Vh = hh[Hh++], Oh = hh[Hh++], vh = hh[Hh++], Zh = hh[Hh++], 2 != Vh || 2 != Oh || 128 & vh || bh.width < 8 || bh.width > 32767) return Rh(hh, bh);
+           if ((vh << 8 | Zh) != xh) throw "HDR Bad header format, wrong scan line width";
+           for (oh = 0, Th = 0; Th < 4; Th++)
+             for (Wh = (Th + 1) * xh; oh < Wh;)
+               if (Vh = hh[Hh++], Oh = hh[Hh++], Vh > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L68-L79` → after: `L139-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L139-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L139-L150) · [Before (L68-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L68-L79)

```diff
-   },
-   55643: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "clipPlaneVertexDeclaration",
-       GZ = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function Rh(hh, bh) {
+       let Bh = bh.height;
+       const xh = bh.width;
+       let Vh, Oh, vh, Zh, Rh, nh = bh.dataPosition;
+       const oh = new ArrayBuffer(bh.width * bh.height * 4 * 3),
+         Wh = new Float32Array(oh);
+       for (; Bh > 0;) {
+         for (Rh = 0; Rh < bh.width; Rh++) Vh = hh[nh++], Oh = hh[nh++], vh = hh[nh++], Zh = hh[nh++], kh(Wh, Vh, Oh, vh, Zh, (bh.height - Bh) * xh * 3 + 3 * Rh);
+         Bh--
+       }
+       return Wh
```

#### 8. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L81-L388` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L152-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/379.js#L152-L171) · [Before (L81-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/379.js#L81-L388)

```diff
-   },
-   55604: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
-     });
-     var aZ = QZ(43843);
-     QZ(55591), QZ(55597);
-     const sZ = "defaultUboDeclaration",
-       GZ = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55681: (ZZ, fZ, QZ) => {
- ... (292 more removed lines; see GitHub link above)
+     Vh.FACE_LEFT = [new xh.l(-1, -1, -1), new xh.l(1, -1, -1), new xh.l(-1, 1, -1), new xh.l(1, 1, -1)], Vh.FACE_RIGHT = [new xh.l(1, -1, 1), new xh.l(-1, -1, 1), new xh.l(1, 1, 1), new xh.l(-1, 1, 1)], Vh.FACE_FRONT = [new xh.l(1, -1, -1), new xh.l(1, -1, 1), new xh.l(1, 1, -1), … [truncated]
+     class nh {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(hh, bh, Bh) {
+         const xh = new Uint8Array(hh.buffer, hh.byteOffset, hh.byteLength),
+           Vh = vh(xh),
+           kh = Zh(xh, Vh),
+           Oh = Vh.width * Vh.height,
+           Rh = new Float32Array(4 * Oh);
+         for (let vh = 0; vh < Oh; vh += 1) Rh[4 * vh] = kh[3 * vh], Rh[4 * vh + 1] = kh[3 * vh + 1], Rh[4 * vh + 2] = kh[3 * vh + 2], Rh[4 * vh + 3] = 1;
+         Bh(Vh.width, Vh.height, bh.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L59` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L4-L59)

```diff
-   55714: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "clipPlaneFragment",
-       GZ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55702: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => pZ
- ... (40 more removed lines; see GitHub link above)
+   55706: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       _KTXTextureLoader: () => th
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L61-L67` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L8-L47) · [Before (L61-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L61-L67)

```diff
-     var aZ = QZ(43843);
-     const sZ = "fogFragmentDeclaration",
-       GZ = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     var xh = Bh(43759);
+     class Vh {
+       constructor(hh, bh) {
+         if (this.data = hh, this.isInvalid = !1, !Vh.IsValid(hh)) return this.isInvalid = !0, void xh.c.Error("texture missing KTX identifier");
+         const Bh = Uint32Array.BYTES_PER_ELEMENT,
+           kh = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Bh),
+           Oh = 67305985 === kh.getUint32(0, !0);
+         return this.glType = kh.getUint32(1 * Bh, Oh), this.glTypeSize = kh.getUint32(2 * Bh, Oh), this.glFormat = kh.getUint32(3 * Bh, Oh), this.glInternalFormat = kh.getUint32(4 * Bh, Oh), this.glBaseInternalFormat = kh.getUint32(5 * Bh, Oh), this.pixelWidth = kh.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(hh, bh) {
+         switch (this.loadType) {
+           case Vh.COMPRESSED_2D:
+             this._upload2DCompressedLevels(hh, bh);
+           case Vh.TEX_2D:
+           case Vh.COMPRESSED_3D:
+           case Vh.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L69-L80` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L49-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L49-L78) · [Before (L69-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L69-L80)

```diff
-   },
-   55613: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "helperFunctions",
-       GZ = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     Vh.HEADER_LEN = 64, Vh.COMPRESSED_2D = 0, Vh.COMPRESSED_3D = 1, Vh.TEX_2D = 2, Vh.TEX_3D = 3;
+     class kh {
+       constructor(hh) {
+         this._pendingActions = new Array, this._workerInfos = hh.map((hh => ({
+           workerPromise: Promise.resolve(hh),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const hh of this._workerInfos) hh.workerPromise.then((hh => {
+           hh.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(hh) {
+         this._executeOnIdleWorker(hh) || this._pendingActions.push(hh)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L82-L93` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L80-L106) · [Before (L82-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L82-L93)

```diff
-   },
-   55652: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "logDepthDeclaration",
-       GZ = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     class Oh extends kh {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oh.DefaultOptions;
+         super([]), this._maxWorkers = hh, this._createWorkerAsync = bh, this._options = Bh
+       }
+       push(hh) {
+         if (!this._executeOnIdleWorker(hh))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const bh = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(bh), this._execute(bh, hh)
+           } else this._pendingActions.push(hh)
+       }
+       _execute(hh, bh) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L95-L106` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L108-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L108-L115) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L95-L106)

```diff
-   },
-   55638: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "mainUVVaryingDeclaration",
-       GZ = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     Oh.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var vh, Zh, Rh, nh = Bh(43999);
+ 
+     function oh(hh, bh) {
+       const Bh = bh?.jsDecoderModule || KTX2DECODER;
+       hh && (hh.wasmBaseUrl && (Bh.Transcoder.WasmBaseUrl = hh.wasmBaseUrl), hh.wasmUASTCToASTC && (Bh.LiteTranscoder_UASTC_ASTC.WasmModuleURL = hh.wasmUASTCToASTC), hh.wasmUASTCToBC7 && (Bh.LiteTranscoder_UASTC_BC7.WasmModuleURL = hh.wasmUASTCToBC7), hh.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L108-L119` → after: `L117-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L117-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L117-L302) · [Before (L108-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L108-L119)

```diff
-   },
-   55597: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "meshUboDeclaration",
-       GZ = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function Wh(hh) {
+       let bh;
+       "undefined" === typeof hh && "undefined" !== typeof KTX2DECODER && (hh = KTX2DECODER), onmessage = Bh => {
+         if (Bh.data) switch (Bh.data.action) {
+           case "init": {
+             const xh = Bh.data.urls;
+             xh && (xh.jsDecoderModule && "undefined" === typeof hh && (importScripts(xh.jsDecoderModule), hh = KTX2DECODER), oh(xh)), Bh.data.wasmBinaries && oh(void 0, {
+               ...Bh.data.wasmBinaries,
+               jsDecoderModule: hh
+             }), bh = new hh.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L121-L132` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L304-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L304-L350) · [Before (L121-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L121-L132)

```diff
-   },
-   55591: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "sceneUboDeclaration",
-       GZ = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+ 
+     function Hh(hh) {
+       switch (hh) {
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
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L134-L322` → after: `L352-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L352-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L352-L420) · [Before (L134-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L134-L322)

```diff
-   },
-   55694: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       defaultPixelShader: () => Rf
-     });
-     var aZ = QZ(43843);
-     const sZ = "decalFragmentDeclaration",
-       GZ = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-         name: sZ,
-         shader: GZ
-       },
-       yZ = "defaultFragmentDeclaration",
-       rZ = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     aZ.c.IncludesShadersStore[yZ] || (aZ.c.IncludesShadersStore[yZ] = rZ);
- ... (173 more removed lines; see GitHub link above)
+     Th.URLConfig = {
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
+     }, Th.DefaultNumWorkers = Th.GetDefaultNumWorkers(), Th.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L324-L339` → after: `L422-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L422-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/380.js#L422-L451) · [Before (L324-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/380.js#L324-L339)

```diff
-     var kf = QZ(55717);
-     const Vf = "oitFragment",
-       Df = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nfloat fragDepth=gl_FragCoord.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nuint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;\n#endif\nivec2 fragCoord=ivec2(gl_FragCoord.xy);ve … [truncated]
-     aZ.c.IncludesShadersStore[Vf] || (aZ.c.IncludesShadersStore[Vf] = Df);
-     const Yf = {
-         name: Vf,
-         shader: Df
-       },
-       Of = "defaultPixelShader",
-       Ff = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     aZ.c.ShadersStore[Of] || (aZ.c.ShadersStore[Of] = Ff);
-     const Tf = [pZ, NZ, gZ.e, IZ.d, CZ.e, uZ, hZ, JZ, cZ.e, bZ.b, SZ, MZ, EZ, HZ, kZ, YZ, TZ, lZ, jZ, ff, sf, yf, gf, Kf, vf.c, uf.b, qf.e, zf.e, nf, Af, Lf, Xf, tf, Uf, kf.e, Yf];
-     for (const mf of Tf) aZ.c.IncludesShadersStore[mf.name] || (aZ.c.IncludesShadersStore[mf.name] = mf.shader);
-     const Rf = {
-       name: Of,
-       shader: Ff
+     class th {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(hh, bh, Bh, xh) {
+         if (Array.isArray(hh)) return;
+         bh._invertVScale = !bh.invertY;
+         const kh = bh.NK(),
+           Oh = new Vh(hh, 6),
+           vh = Hh(Oh.glInternalFormat);
+         null !== vh ? (bh.format = vh, bh._useSRGBBuffer = kh._getUseSRGBBuffer(!0, !bh.generateMipMaps), bh._gammaSpace = !0) : bh.format = Oh.glInternalFormat;
+         const Zh = Oh.numberOfMipmapLevels > 1 && bh.generateMipMaps;
+         kh._unpackFlipY(!0), Oh.uploadLevels(bh, bh.generateMipMaps), bh.width = Oh.pixelWidth, bh.height = Oh.pixelHeight, kh._setCubeMapTextureParams(bh, Zh, Oh.numberOfMipmapLevels - 1), bh.isReady = !0, bh.onLoadedObservable.notifyObservers(bh), bh.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(hh, bh, Bh, kh) {
+         if (Vh.IsValid(hh)) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/381.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/381.js#L4-L6)

```diff
-   55613: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
+   55712: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       _TGATextureLoader: () => vh
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/381.js#L8-L86) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/381.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "helperFunctions",
-       GZ = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     var xh = Bh(43759);
+ 
+     function Vh(hh) {
+       let bh = 0;
+       return {
+         id_length: hh[bh++],
+         colormap_type: hh[bh++],
+         image_type: hh[bh++],
+         colormap_index: hh[bh++] | hh[bh++] << 8,
+         colormap_length: hh[bh++] | hh[bh++] << 8,
+         colormap_size: hh[bh++],
+         origin: [hh[bh++] | hh[bh++] << 8, hh[bh++] | hh[bh++] << 8],
+         width: hh[bh++] | hh[bh++] << 8,
+         height: hh[bh++] | hh[bh++] << 8,
+         pixel_size: hh[bh++],
+         flags: hh[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L13-L30` → after: `L88-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L88-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/381.js#L88-L171) · [Before (L13-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/381.js#L13-L30)

```diff
-       name: sZ,
-       shader: GZ
-     }
-   },
-   66998: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       rgbdDecodePixelShader: () => rZ
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55613);
-     const GZ = "rgbdDecodePixelShader",
-       pZ = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     aZ.c.ShadersStore[GZ] || (aZ.c.ShadersStore[GZ] = pZ);
-     const yZ = [sZ.b];
-     for (const NZ of yZ) aZ.c.IncludesShadersStore[NZ.name] || (aZ.c.IncludesShadersStore[NZ.name] = NZ.shader);
-     const rZ = {
- ... (2 more removed lines; see GitHub link above)
+       GetTGAHeader: Vh,
+       UploadContent: kh,
+       _getImageData8bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
+         const Rh = Bh,
+           nh = bh,
+           oh = hh.width,
+           Wh = hh.height;
+         let Th, Hh, th, fh = 0;
+         const Xh = new Uint8Array(oh * Wh * 4);
+         for (th = xh; th !== kh; th += Vh)
+           for (Hh = Oh; Hh !== Zh; Hh += vh, fh++) Th = Rh[fh], Xh[4 * (Hh + oh * th) + 3] = 255, Xh[4 * (Hh + oh * th) + 2] = nh[3 * Th + 0], Xh[4 * (Hh + oh * th) + 1] = nh[3 * Th + 1], Xh[4 * (Hh + oh * th) + 0] = nh[3 * Th + 2];
+         return Xh
+       },
+       _getImageData16bits: function(hh, bh, Bh, xh, Vh, kh, Oh, vh, Zh) {
+         const Rh = Bh,
+           nh = hh.width,
+ ... (68 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/382.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/382.js#L4-L6)

```diff
-   55613: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
+   55721: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       ReadExrDataAsync: () => ob,
+       _ExrTextureLoader: () => nb
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L30` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L9-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/382.js#L9-L771) · [Before (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/382.js#L8-L30)

```diff
-     var aZ = QZ(43843);
-     const sZ = "helperFunctions",
-       GZ = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   67014: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       rgbdEncodePixelShader: () => rZ
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55613);
-     const GZ = "rgbdEncodePixelShader",
- ... (7 more removed lines; see GitHub link above)
+     var xh = Bh(43759),
+       Vh = Bh(43896),
+       kh = Bh(43980);
+     const Oh = 4,
+       vh = 4,
+       Zh = 1,
+       Rh = 2,
+       nh = 8,
+       oh = 65536,
+       Wh = oh >> 3,
+       Th = 14,
+       Hh = 65537,
+       th = 1 << Th,
+       fh = th - 1,
+       Xh = 59,
+       Kh = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L4)

```diff
-   55666: (ZZ, fZ, QZ) => {
+   55813: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L8)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L11)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L17)

```diff
-   55623: (ZZ, fZ, QZ) => {
+   55769: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L19)

```diff
-       d: () => pZ
+       c: () => Oh
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L21)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L24)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 8. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L30)

```diff
-   55617: (ZZ, fZ, QZ) => {
+   55765: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L32)

```diff
-       d: () => pZ
+       c: () => Oh
```

#### 10. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L34)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 11. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L37)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 12. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L43)

```diff
-   55661: (ZZ, fZ, QZ) => {
+   55809: (hh, bh, Bh) => {
```

#### 13. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L45)

```diff
-       d: () => pZ
+       c: () => Oh
```

#### 14. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L47)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 15. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L50)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 16. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L56)

```diff
-   55672: (ZZ, fZ, QZ) => {
+   55820: (hh, bh, Bh) => {
```

#### 17. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L60)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 18. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L63)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 19. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L69)

```diff
-   55643: (ZZ, fZ, QZ) => {
+   55782: (hh, bh, Bh) => {
```

#### 20. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L73)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 21. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L76` → after: `L76-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L76-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L76-L90) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L76)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55748: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     Bh(55732), Bh(55741);
+     const Vh = "defaultUboDeclaration",
+       kh = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 22. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L82` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L96) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L82)

```diff
-   55681: (ZZ, fZ, QZ) => {
+   55824: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L86` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L100) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L86)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 24. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L89` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L103) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L89)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 25. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L95` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L109) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L95)

```diff
-   55645: (ZZ, fZ, QZ) => {
+   55788: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L99` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L113) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L99)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 27. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L102` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L116) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L102)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 28. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L108` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L122) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L108)

```diff
-   55632: (ZZ, fZ, QZ) => {
+   55756: (hh, bh, Bh) => {
```

#### 29. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L110` → after: `L124-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L124-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L124-L137) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L110)

```diff
-       b: () => pZ
+       e: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55775: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
```

#### 30. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L112` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L139) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L112)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 31. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L115` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L142) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L115)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 32. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L121` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L148) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L121)

```diff
-   55659: (ZZ, fZ, QZ) => {
+   55804: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L123` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L150) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L123)

```diff
-       c: () => pZ
+       b: () => Oh
```

#### 34. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L125` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L152) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L125)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 35. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L128` → after: `L155-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L155-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L155-L194) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L128)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55797: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "logDepthDeclaration",
+       kh = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+ ... (24 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L134` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L200) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L134)

```diff
-   55688: (ZZ, fZ, QZ) => {
+   55732: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L138` → after: `L204-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L204-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L204-L217) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L138)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
+     const Vh = "sceneUboDeclaration",
+       kh = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55833: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+     });
+     var xh = Bh(43762);
```

#### 38. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L141` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L220) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L141)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 39. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L147` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L226) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L147)

```diff
-   55883: (ZZ, fZ, QZ) => {
+   55723: (hh, bh, Bh) => {
```

#### 40. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L149-L167` → after: `L228-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L228-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/383.js#L228-L385) · [Before (L149-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/383.js#L149-L167)

```diff
-       colorVertexShader: () => hZ
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55617),
-       GZ = QZ(55623),
-       pZ = QZ(55643),
-       yZ = QZ(55645),
-       rZ = QZ(55632),
-       NZ = QZ(55659),
-       gZ = QZ(55661),
-       IZ = QZ(55666),
-       CZ = QZ(55672),
-       KZ = QZ(55681),
-       vZ = QZ(55688);
-     const uZ = "colorVertexShader",
-       qZ = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
- ... (3 more removed lines; see GitHub link above)
+       defaultVertexShader: () => Ib
+     });
+     var xh = Bh(43762);
+     const Vh = "decalVertexDeclaration",
+       kh = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+         name: Vh,
+         shader: kh
+       },
+       vh = "defaultVertexDeclaration",
+       Zh = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     xh.d.IncludesShadersStore[vh] || (xh.d.IncludesShadersStore[vh] = Zh);
+     const Rh = {
+       name: vh,
+       shader: Zh
+ ... (142 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   55714: (ZZ, fZ, QZ) => {
+   55856: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L8)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L11)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L17)

```diff
-   55702: (ZZ, fZ, QZ) => {
+   55842: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L19)

```diff
-       c: () => pZ
+       d: () => Oh
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L21)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L24)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L30` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L30-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L30-L44) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L30)

```diff
-   55717: (ZZ, fZ, QZ) => {
+   55748: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     Bh(55732), Bh(55741);
+     const Vh = "defaultUboDeclaration",
+       kh = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55865: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L34` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L48) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L34)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 10. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L37` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L51) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L37)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 11. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L43` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L57) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L43)

```diff
-   55709: (ZZ, fZ, QZ) => {
+   55851: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L47` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L61) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L47)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 13. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L50` → after: `L64-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L64-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L64-L116) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L50)

```diff
-     aZ.c.IncludesShadersStore[sZ] || (aZ.c.IncludesShadersStore[sZ] = GZ);
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55756: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+ ... (37 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L56` → after: `L122-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L122-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L122-L135) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L56)

```diff
-   55891: (ZZ, fZ, QZ) => {
+   55732: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "sceneUboDeclaration",
+       kh = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55836: (hh, bh, Bh) => {
```

#### 15. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L58` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L137) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L58)

```diff
-       colorPixelShader: () => IZ
+       defaultPixelShader: () => Gb
```

#### 16. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L60-L69` → after: `L139-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L139-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/384.js#L139-L336) · [Before (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/384.js#L60-L69)

```diff
-     var aZ = QZ(43843),
-       sZ = QZ(55702),
-       GZ = QZ(55709),
-       pZ = QZ(55714),
-       yZ = QZ(55717);
-     const rZ = "colorPixelShader",
-       NZ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     aZ.c.ShadersStore[rZ] || (aZ.c.ShadersStore[rZ] = NZ);
-     const gZ = [sZ.c, GZ.e, pZ.e, yZ.e];
-     for (const CZ of gZ) aZ.c.IncludesShadersStore[CZ.name] || (aZ.c.IncludesShadersStore[CZ.name] = CZ.shader);
+     var xh = Bh(43762);
+     const Vh = "decalFragmentDeclaration",
+       kh = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+         name: Vh,
+         shader: kh
+       },
+       vh = "defaultFragmentDeclaration",
+       Zh = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     xh.d.IncludesShadersStore[vh] || (xh.d.IncludesShadersStore[vh] = Zh);
+     const Rh = {
+       name: vh,
+       shader: Zh
+     };
+     var nh = Bh(55732),
+ ... (182 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L122` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/385.js#L4) · [Before (L4-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/385.js#L4-L122)

```diff
-   55824: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "bakedVertexAnimation",
-       GZ = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55762: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
- ... (103 more removed lines; see GitHub link above)
+   55756: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L126` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/385.js#L8) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/385.js#L126)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L128-L220` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/385.js#L10-L11) · [Before (L128-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/385.js#L128-L220)

```diff
-       GZ = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55771: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "instancesDeclaration",
-       GZ = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
- ... (77 more removed lines; see GitHub link above)
+       kh = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L226` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/385.js#L17) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/385.js#L226)

```diff
-   55724: (ZZ, fZ, QZ) => {
+   66983: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L228-L378` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/385.js#L19-L27) · [Before (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/385.js#L228-L378)

```diff
-       defaultVertexShaderWGSL: () => Lf
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55727),
-       GZ = QZ(55733),
-       pZ = QZ(55739);
-     const yZ = "uvAttributeDeclaration",
-       rZ = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     aZ.c.IncludesShadersStoreWGSL[yZ] || (aZ.c.IncludesShadersStoreWGSL[yZ] = rZ);
-     const NZ = {
-       name: yZ,
-       shader: rZ
-     };
-     var gZ = QZ(55746),
-       IZ = QZ(55754),
-       CZ = QZ(55762),
- ... (135 more removed lines; see GitHub link above)
+       rgbdDecodePixelShader: () => Zh
+     });
+     var xh = Bh(43762),
+       Vh = Bh(55756);
+     const kh = "rgbdDecodePixelShader",
+       Oh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     xh.d.ShadersStore[kh] || (xh.d.ShadersStore[kh] = Oh);
+     const vh = [Vh.e];
+     for (const Rh of vh) xh.d.IncludesShadersStore[Rh.name] || (xh.d.IncludesShadersStore[Rh.name] = Rh.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L70` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/386.js#L4) · [Before (L4-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/386.js#L4-L70)

```diff
-   55859: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "clipPlaneFragment",
-       GZ = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55848: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => pZ
- ... (51 more removed lines; see GitHub link above)
+   55756: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L74` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/386.js#L8) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/386.js#L74)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L76-L129` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/386.js#L10-L11) · [Before (L76-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/386.js#L76-L129)

```diff
-       GZ = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
-     }
-   },
-   55799: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ
-     });
-     var aZ = QZ(43843);
-     const sZ = "logDepthDeclaration",
-       GZ = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
-     const pZ = {
- ... (38 more removed lines; see GitHub link above)
+       kh = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L135` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/386.js#L17) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/386.js#L135)

```diff
-   55842: (ZZ, fZ, QZ) => {
+   67e3: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L137-L329` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/386.js#L19-L27) · [Before (L137-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/386.js#L137-L329)

```diff
-       defaultPixelShaderWGSL: () => Of
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55727),
-       GZ = QZ(55733),
-       pZ = QZ(55739);
-     const yZ = "objectIdFunctions",
-       rZ = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[yZ] || (aZ.c.IncludesShadersStoreWGSL[yZ] = rZ);
-     const NZ = {
-         name: yZ,
-         shader: rZ
-       },
-       gZ = "prePassDeclaration",
-       IZ = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[gZ] || (aZ.c.IncludesShadersStoreWGSL[gZ] = IZ);
- ... (177 more removed lines; see GitHub link above)
+       rgbdEncodePixelShader: () => Zh
+     });
+     var xh = Bh(43762),
+       Vh = Bh(55756);
+     const kh = "rgbdEncodePixelShader",
+       Oh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     xh.d.ShadersStore[kh] || (xh.d.ShadersStore[kh] = Oh);
+     const vh = [Vh.e];
+     for (const Rh of vh) xh.d.IncludesShadersStore[Rh.name] || (xh.d.IncludesShadersStore[Rh.name] = Rh.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L4)

```diff
-   55746: (ZZ, fZ, QZ) => {
+   55813: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L6)

```diff
-       e: () => pZ
+       d: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "helperFunctions",
-       GZ = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "bakedVertexAnimation",
+       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L17` → after: `L17-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L17-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L17-L147) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L17)

```diff
-   66993: (ZZ, fZ, QZ) => {
+   55769: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "bakedVertexAnimationDeclaration",
+       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55765: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+ ... (115 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L19` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L149) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L19)

```diff
-       rgbdDecodePixelShaderWGSL: () => rZ
+       colorVertexShader: () => Kh
```

#### 6. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L21-L27` → after: `L151-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L151-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/387.js#L151-L167) · [Before (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/387.js#L21-L27)

```diff
-     var aZ = QZ(43843),
-       sZ = QZ(55746);
-     const GZ = "rgbdDecodePixelShader",
-       pZ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
-     aZ.c.ShadersStoreWGSL[GZ] || (aZ.c.ShadersStoreWGSL[GZ] = pZ);
-     const yZ = [sZ.e];
-     for (const NZ of yZ) aZ.c.IncludesShadersStoreWGSL[NZ.name] || (aZ.c.IncludesShadersStoreWGSL[NZ.name] = NZ.shader);
+     var xh = Bh(43762),
+       Vh = Bh(55765),
+       kh = Bh(55769),
+       Oh = Bh(55782),
+       vh = Bh(55788),
+       Zh = Bh(55775),
+       Rh = Bh(55804),
+       nh = Bh(55809),
+       oh = Bh(55813),
+       Wh = Bh(55820),
+       Th = Bh(55824),
+       Hh = Bh(55833);
+     const th = "colorVertexShader",
+       fh = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+     xh.d.ShadersStore[th] || (xh.d.ShadersStore[th] = fh);
+     const Xh = [Vh.c, kh.c, Oh.b, vh.d, Zh.c, Rh.b, nh.c, oh.d, Wh.d, Th.e, Hh.e];
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/388.js#L4)

```diff
-   55746: (ZZ, fZ, QZ) => {
+   55856: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/388.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/388.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "helperFunctions",
-       GZ = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "clipPlaneFragment",
+       kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
```

#### 3. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L17-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L17-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/388.js#L17-L56) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/388.js#L17)

```diff
-   67023: (ZZ, fZ, QZ) => {
+   55842: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "clipPlaneFragmentDeclaration",
+       kh = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     xh.d.IncludesShadersStore[Vh] || (xh.d.IncludesShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55865: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L19` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/388.js#L58) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/388.js#L19)

```diff
-       rgbdEncodePixelShaderWGSL: () => rZ
+       colorPixelShader: () => oh
```

#### 5. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L27` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/388.js#L60-L69) · [Before (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/388.js#L21-L27)

```diff
-     var aZ = QZ(43843),
-       sZ = QZ(55746);
-     const GZ = "rgbdEncodePixelShader",
-       pZ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
-     aZ.c.ShadersStoreWGSL[GZ] || (aZ.c.ShadersStoreWGSL[GZ] = pZ);
-     const yZ = [sZ.e];
-     for (const NZ of yZ) aZ.c.IncludesShadersStoreWGSL[NZ.name] || (aZ.c.IncludesShadersStoreWGSL[NZ.name] = NZ.shader);
+     var xh = Bh(43762),
+       Vh = Bh(55842),
+       kh = Bh(55851),
+       Oh = Bh(55856),
+       vh = Bh(55865);
+     const Zh = "colorPixelShader",
+       Rh = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     xh.d.ShadersStore[Zh] || (xh.d.ShadersStore[Zh] = Rh);
+     const nh = [Vh.d, kh.e, Oh.e, vh.e];
+     for (const Wh of nh) xh.d.IncludesShadersStore[Wh.name] || (xh.d.IncludesShadersStore[Wh.name] = Wh.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L4)

```diff
-   55824: (ZZ, fZ, QZ) => {
+   55942: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L8)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L11)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 4. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L17)

```diff
-   55762: (ZZ, fZ, QZ) => {
+   55903: (hh, bh, Bh) => {
```

#### 5. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L19)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 6. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L21)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 7. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L24)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 8. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L30)

```diff
-   55754: (ZZ, fZ, QZ) => {
+   55896: (hh, bh, Bh) => {
```

#### 9. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L34)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 10. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L37)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 11. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L43)

```diff
-   55817: (ZZ, fZ, QZ) => {
+   55940: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L45)

```diff
-       d: () => pZ
+       c: () => Oh
```

#### 13. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L47)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 14. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L50)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 15. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L56)

```diff
-   55828: (ZZ, fZ, QZ) => {
+   55947: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L60)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 17. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L63)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 18. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L69)

```diff
-   55788: (ZZ, fZ, QZ) => {
+   55923: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L71)

```diff
-       c: () => pZ
+       b: () => Oh
```

#### 20. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L73)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 21. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L76` → after: `L76-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L76-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L76-L90) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L76)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55888: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     Bh(55877), Bh(55884);
+     const Vh = "defaultUboDeclaration",
+       kh = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 22. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L82` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L96) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L82)

```diff
-   55834: (ZZ, fZ, QZ) => {
+   55949: (hh, bh, Bh) => {
```

#### 23. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L86` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L100) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L86)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 24. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L89` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L103) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L89)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 25. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L95` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L109) · [Before (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L95)

```diff
-   55796: (ZZ, fZ, QZ) => {
+   55925: (hh, bh, Bh) => {
```

#### 26. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L97` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L111) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L97)

```diff
-       b: () => pZ
+       d: () => Oh
```

#### 27. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L99` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L113) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L99)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 28. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L102` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L116) · [Before (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L102)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 29. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L108` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L122) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L108)

```diff
-   55771: (ZZ, fZ, QZ) => {
+   55891: (hh, bh, Bh) => {
```

#### 30. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L112` → after: `L126-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L126-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L126-L139) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L112)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55906: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
```

#### 31. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L115` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L142) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L115)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 32. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L121` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L148) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L121)

```diff
-   55808: (ZZ, fZ, QZ) => {
+   55938: (hh, bh, Bh) => {
```

#### 33. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L123` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L150) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L123)

```diff
-       d: () => pZ
+       b: () => Oh
```

#### 34. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L125` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L152) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L125)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 35. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L128` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L155) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L128)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 36. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L134` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L161) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L134)

```diff
-   55840: (ZZ, fZ, QZ) => {
+   55933: (hh, bh, Bh) => {
```

#### 37. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L136` → after: `L163-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L163-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L163-L176) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L136)

```diff
-       e: () => pZ
+       b: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "logDepthDeclaration",
+       kh = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55914: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
```

#### 38. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L138` → after: `L178-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L178-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L178-L217) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L138)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
+     const Vh = "mainUVVaryingDeclaration",
+       kh = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55884: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "meshUboDeclaration",
+       kh = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
+ ... (24 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L141` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L220) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L141)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 40. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L147` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L226) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L147)

```diff
-   55870: (ZZ, fZ, QZ) => {
+   55872: (hh, bh, Bh) => {
```

#### 41. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L149-L167` → after: `L228-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/389.js#L228-L378) · [Before (L149-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/389.js#L149-L167)

```diff
-       colorVertexShaderWGSL: () => hZ
-     });
-     var aZ = QZ(43843),
-       sZ = QZ(55754),
-       GZ = QZ(55762),
-       pZ = QZ(55788),
-       yZ = QZ(55796),
-       rZ = QZ(55771),
-       NZ = QZ(55808),
-       gZ = QZ(55817),
-       IZ = QZ(55824),
-       CZ = QZ(55828),
-       KZ = QZ(55834),
-       vZ = QZ(55840);
-     const uZ = "colorVertexShader",
-       qZ = "attribute position: vec3f;\n#ifdef VERTEXCOLOR\nattribute color: vec4f;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform view: mat4x4f;\n#endif\n#i … [truncated]
- ... (3 more removed lines; see GitHub link above)
+       defaultVertexShaderWGSL: () => Lb
+     });
+     var xh = Bh(43762),
+       Vh = Bh(55877),
+       kh = Bh(55884),
+       Oh = Bh(55888);
+     const vh = "uvAttributeDeclaration",
+       Zh = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
+     xh.d.IncludesShadersStoreWGSL[vh] || (xh.d.IncludesShadersStoreWGSL[vh] = Zh);
+     const Rh = {
+       name: vh,
+       shader: Zh
+     };
+     var nh = Bh(55891),
+       oh = Bh(55896),
+       Wh = Bh(55903),
+ ... (135 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L4)

```diff
-   55859: (ZZ, fZ, QZ) => {
+   55977: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L6)

```diff
-       d: () => pZ
+       e: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L8)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 4. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L11)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 5. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L17)

```diff
-   55848: (ZZ, fZ, QZ) => {
+   55966: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L19)

```diff
-       d: () => pZ
+       b: () => Oh
```

#### 7. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L21)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 8. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L24)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 9. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L30)

```diff
-   55863: (ZZ, fZ, QZ) => {
+   55888: (hh, bh, Bh) => {
```

#### 10. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L32)

```diff
-       e: () => pZ
+       c: () => Oh
```

#### 11. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L34` → after: `L34-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L34-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L34-L48) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L34)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
+     Bh(55877), Bh(55884);
+     const Vh = "defaultUboDeclaration",
+       kh = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55984: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
```

#### 12. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L37` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L51) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L37)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 13. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L43` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L57) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L43)

```diff
-   55852: (ZZ, fZ, QZ) => {
+   55974: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L45` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L59) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L45)

```diff
-       c: () => pZ
+       b: () => Oh
```

#### 15. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L47` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L61) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L47)

```diff
-     var aZ = QZ(43843);
+     var xh = Bh(43762);
```

#### 16. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L50` → after: `L64-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L64-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L64-L129) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L50)

```diff
-     aZ.c.IncludesShadersStoreWGSL[sZ] || (aZ.c.IncludesShadersStoreWGSL[sZ] = GZ);
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55891: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+ ... (50 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L56` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L135) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L56)

```diff
-   55879: (ZZ, fZ, QZ) => {
+   55961: (hh, bh, Bh) => {
```

#### 18. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L58` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L137) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L58)

```diff
-       colorPixelShaderWGSL: () => IZ
+       defaultPixelShaderWGSL: () => Db
```

#### 19. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L60-L69` → after: `L139-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/390.js#L139-L329) · [Before (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/390.js#L60-L69)

```diff
-     var aZ = QZ(43843),
-       sZ = QZ(55848),
-       GZ = QZ(55852),
-       pZ = QZ(55859),
-       yZ = QZ(55863);
-     const rZ = "colorPixelShader",
-       NZ = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     aZ.c.ShadersStoreWGSL[rZ] || (aZ.c.ShadersStoreWGSL[rZ] = NZ);
-     const gZ = [sZ.d, GZ.c, pZ.d, yZ.e];
-     for (const CZ of gZ) aZ.c.IncludesShadersStoreWGSL[CZ.name] || (aZ.c.IncludesShadersStoreWGSL[CZ.name] = CZ.shader);
+     var xh = Bh(43762),
+       Vh = Bh(55877),
+       kh = Bh(55884),
+       Oh = Bh(55888);
+     const vh = "objectIdFunctions",
+       Zh = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     xh.d.IncludesShadersStoreWGSL[vh] || (xh.d.IncludesShadersStoreWGSL[vh] = Zh);
+     const Rh = {
+         name: vh,
+         shader: Zh
+       },
+       nh = "prePassDeclaration",
+       oh = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
+     xh.d.IncludesShadersStoreWGSL[nh] || (xh.d.IncludesShadersStoreWGSL[nh] = oh);
+     const Wh = {
+         name: nh,
+ ... (175 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/391.js#L4-L14) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/391.js#L4-L6)

```diff
-   55866: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       return Math.floor(ZZ / 8)
+   55891: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L13` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L16-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/391.js#L16-L19) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/391.js#L8-L13)

```diff
- 
-     function sZ(ZZ) {
-       return 1 << ZZ % 8
-     }
-     QZ.d(fZ, {
-       OptimizeIndices: () => pZ
+   },
+   66979: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rgbdDecodePixelShaderWGSL: () => Zh
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L15-L63` → after: `L21-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L21-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/391.js#L21-L30) · [Before (L15-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/391.js#L15-L63)

```diff
-     class GZ {
-       constructor(ZZ) {
-         this.size = ZZ, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(ZZ) {
-         if (ZZ >= this.size) throw new RangeError("Bit index out of range");
-         const fZ = aZ(ZZ),
-           QZ = sZ(ZZ);
-         return 0 !== (this._byteArray[fZ] & QZ)
-       }
-       set(ZZ, fZ) {
-         if (ZZ >= this.size) throw new RangeError("Bit index out of range");
-         const QZ = aZ(ZZ),
-           GZ = sZ(ZZ);
-         fZ ? this._byteArray[QZ] |= GZ : this._byteArray[QZ] &= ~GZ
-       }
- ... (33 more removed lines; see GitHub link above)
+     var xh = Bh(43762),
+       Vh = Bh(55891);
+     const kh = "rgbdDecodePixelShader",
+       Oh = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=vec4f(fromRGBD(textureSample(t … [truncated]
+     xh.d.ShadersStoreWGSL[kh] || (xh.d.ShadersStoreWGSL[kh] = Oh);
+     const vh = [Vh.e];
+     for (const Rh of vh) xh.d.IncludesShadersStoreWGSL[Rh.name] || (xh.d.IncludesShadersStoreWGSL[Rh.name] = Rh.shader);
+     const Zh = {
+       name: kh,
+       shader: Oh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/392.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/392.js#L4-L6)

```diff
-   66824: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       WorldCodeAiOutOfUsage: () => WZ
+   55891: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L74` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/392.js#L8-L11) · [Before (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/392.js#L8-L74)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(1509),
-       yZ = QZ(1909),
-       rZ = QZ(2838),
-       NZ = QZ(1599),
-       gZ = QZ(1415),
-       IZ = QZ(1829),
-       CZ = QZ(55416),
-       KZ = QZ(55408),
-       vZ = QZ(1957),
-       uZ = QZ(1428),
-       qZ = QZ(4988);
-     const zZ = new class {
-       constructor() {
- ... (51 more removed lines; see GitHub link above)
+     var xh = Bh(43762);
+     const Vh = "helperFunctions",
+       kh = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L76-L330` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/392.js#L13-L14) · [Before (L76-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/392.js#L76-L330)

```diff
-       rateChanged: "superBotXdTopUp:rateChanged",
-       failed: "superBotXdTopUp:failed",
-       unreachable: "superBotXdTopUp:unreachable"
-     };
- 
-     function bZ(ZZ) {
-       let {
-         title: fZ,
-         typedGems: QZ,
-         usagePointsPerGem: sZ,
-         topUp: rZ,
-         extraButtons: NZ,
-         onToppedUp: gZ,
-         onNotEnoughGems: IZ
-       } = ZZ;
-       const {
- ... (239 more removed lines; see GitHub link above)
+       name: Vh,
+       shader: kh
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L333` → after: `L17-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L17-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/392.js#L17-L32) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/392.js#L333)

```diff
-   66833: () => {}
+   67005: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       rgbdEncodePixelShaderWGSL: () => Zh
+     });
+     var xh = Bh(43762),
+       Vh = Bh(55891);
+     const kh = "rgbdEncodePixelShader",
+       Oh = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=toRGBD(textureSample(textureSa … [truncated]
+     xh.d.ShadersStoreWGSL[kh] || (xh.d.ShadersStoreWGSL[kh] = Oh);
+     const vh = [Vh.e];
+     for (const Rh of vh) xh.d.IncludesShadersStoreWGSL[Rh.name] || (xh.d.IncludesShadersStoreWGSL[Rh.name] = Rh.shader);
+     const Zh = {
+       name: kh,
+       shader: Oh
+     }
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/393.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/393.js#L4-L6)

```diff
-   66842: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       WorldCodeAiNotEnoughGems: () => CZ
+   55942: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L64` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/393.js#L8-L14) · [Before (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/393.js#L8-L64)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(1509),
-       pZ = QZ(4988),
-       yZ = QZ(1909),
-       rZ = QZ(1791),
-       NZ = QZ(4513),
-       gZ = (QZ(66833), QZ(1395));
-     const IZ = "\0";
- 
-     function CZ(ZZ) {
-       let {
-         gems: fZ,
-         onCancel: QZ,
-         onGetGems: aZ
-       } = ZZ;
- ... (41 more removed lines; see GitHub link above)
+     var xh = Bh(43762);
+     const Vh = "bakedVertexAnimation",
+       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L67` → after: `L17-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L17-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/393.js#L17-L172) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/393.js#L67)

```diff
-   66833: () => {}
+   55903: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "bakedVertexAnimationDeclaration",
+       kh = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55896: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => Oh
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/394.js#L4-L56) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   67e3: (ZZ, fZ, QZ) => {
+   55977: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "clipPlaneFragment",
+       kh = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     xh.d.IncludesShadersStoreWGSL[Vh] || (xh.d.IncludesShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
+   },
+   55966: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Oh
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/394.js#L58) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/394.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => pZ
+       colorPixelShaderWGSL: () => oh
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L11` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/394.js#L60-L69) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/394.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "postprocessVertexShader",
-       GZ = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762),
+       Vh = Bh(55966),
+       kh = Bh(55974),
+       Oh = Bh(55977),
+       vh = Bh(55984);
+     const Zh = "colorPixelShader",
+       Rh = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     xh.d.ShadersStoreWGSL[Zh] || (xh.d.ShadersStoreWGSL[Zh] = Rh);
+     const nh = [Vh.b, kh.b, Oh.e, vh.c];
+     for (const Wh of nh) xh.d.IncludesShadersStoreWGSL[Wh.name] || (xh.d.IncludesShadersStoreWGSL[Wh.name] = Wh.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/395.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/395.js#L4-L6)

```diff
-   67007: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       postprocessVertexShader: () => pZ
+   55986: (hh, bh, Bh) => {
+     function xh(hh) {
+       return Math.floor(hh / 8)
+     }
+ 
+     function Vh(hh) {
+       return 1 << hh % 8
+     }
+     Bh.d(bh, {
+       OptimizeIndices: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L15-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/395.js#L15-L63) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/395.js#L8-L14)

```diff
-     var aZ = QZ(43843);
-     const sZ = "postprocessVertexShader",
-       GZ = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     class kh {
+       constructor(hh) {
+         this.size = hh, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(hh) {
+         if (hh >= this.size) throw new RangeError("Bit index out of range");
+         const bh = xh(hh),
+           Bh = Vh(hh);
+         return 0 !== (this._byteArray[bh] & Bh)
+       }
+       set(hh, bh) {
+         if (hh >= this.size) throw new RangeError("Bit index out of range");
+         const Bh = xh(hh),
+           kh = Vh(hh);
+         bh ? this._byteArray[Bh] |= kh : this._byteArray[Bh] &= ~kh
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/396.js#L4)

```diff
-   67032: (ZZ, fZ, QZ) => {
+   66774: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/396.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/396.js#L6)

```diff
-       lod3DPixelShader: () => pZ
+       WorldCodeAiOutOfUsage: () => Qh
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/396.js#L8-L74) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lod3DPixelShader",
-       GZ = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1467),
+       vh = Bh(1924),
+       Zh = Bh(2828),
+       Rh = Bh(1569),
+       nh = Bh(1384),
+       oh = Bh(1835),
+       Wh = Bh(55549),
+       Th = Bh(55545),
+       Hh = Bh(1965),
+       th = Bh(1391),
+       fh = Bh(5300);
+     const Xh = new class {
+       constructor() {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L13-L14` → after: `L76-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L76-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/396.js#L76-L186) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/396.js#L13-L14)

```diff
-       name: sZ,
-       shader: GZ
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function ih(hh) {
+       let {
+         title: bh,
+         typedGems: Bh,
+         usagePointsPerGem: Vh,
+         topUp: Zh,
+         extraButtons: Rh,
+         onToppedUp: nh,
+         onNotEnoughGems: oh
+       } = hh;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L16` → after: `L188-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L188-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/396.js#L188-L333) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/396.js#L16)

```diff
-   }
+     var Yh = Bh(55601);
+     Bh(66776);
+ 
+     function Qh(hh) {
+       var bh, Bh;
+       let {
+         kind: Vh,
+         typedGems: Th,
+         onGetHyperRank: Hh,
+         onNotEnoughGems: th,
+         onUseBotXd: fh,
+         onAskChatGpt: mh,
+         onAsk: wh
+       } = hh;
+       const {
+         t: Ch
+ ... (130 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/397.js#L4)

```diff
-   67039: (ZZ, fZ, QZ) => {
+   66782: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/397.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/397.js#L6)

```diff
-       lodCubePixelShader: () => pZ
+       WorldCodeAiNotEnoughGems: () => Wh
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8-L14` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L8-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/397.js#L8-L64) · [Before (L8-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/397.js#L8-L14)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lodCubePixelShader",
-       GZ = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
-     const pZ = {
-       name: sZ,
-       shader: GZ
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1467),
+       Oh = Bh(5300),
+       vh = Bh(1924),
+       Zh = Bh(1806),
+       Rh = Bh(4803),
+       nh = (Bh(66776), Bh(1364));
+     const oh = "\0";
+ 
+     function Wh(hh) {
+       let {
+         gems: bh,
+         onCancel: Bh,
+         onGetGems: xh
+       } = hh;
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L16` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/397.js#L66-L67) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/397.js#L16)

```diff
-   }
+   },
+   66776: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/398.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/398.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168)

#### 1. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/398.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/398.js#L4)

```diff
-   67042: (ZZ, fZ, QZ) => {
+   66986: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/398.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/398.js#L6)

```diff
-       lodPixelShader: () => pZ
+       postprocessVertexShaderWGSL: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/398.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-261b6d2bb8a4e56f3bfb2f690ec2b6333bb864a52ff9fec254b0b0351ca61168) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/398.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/398.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lodPixelShader",
-       GZ = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "postprocessVertexShader",
+       kh = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/399.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/399.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d)

#### 1. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/399.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/399.js#L4)

```diff
-   67046: (ZZ, fZ, QZ) => {
+   66994: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/399.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/399.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => pZ
+       postprocessVertexShader: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/399.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-90895c6f863987ed6541fc28f5f164165e18e815d727a14f3f531f501491c77d) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/399.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/399.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lod3DPixelShader",
-       GZ = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "postprocessVertexShader",
+       kh = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/400.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/400.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b)

#### 1. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/400.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/400.js#L4)

```diff
-   67054: (ZZ, fZ, QZ) => {
+   67009: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/400.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/400.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => pZ
+       lod3DPixelShader: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/400.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-824826e19e46e611ae81cc96b6c394d7ca4ff430c1c2a991ca181214de33a35b) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/400.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/400.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lodCubePixelShader",
-       GZ = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lod3DPixelShader",
+       kh = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/401.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/401.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4)

#### 1. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/401.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/401.js#L4)

```diff
-   67057: (ZZ, fZ, QZ) => {
+   67014: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/401.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/401.js#L6)

```diff
-       lodPixelShaderWGSL: () => pZ
+       lodCubePixelShader: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/401.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-ff6c22d0403b441ebb5a9ccc02bf9736c66a8f3a0fa50819f478fe5f26a5fdb4) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/401.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/401.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "lodPixelShader",
-       GZ = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lodCubePixelShader",
+       kh = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/402.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/402.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af)

#### 1. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/402.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/402.js#L4)

```diff
-   67065: (ZZ, fZ, QZ) => {
+   67017: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/402.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/402.js#L6)

```diff
-       passPixelShaderWGSL: () => pZ
+       lodPixelShader: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/402.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5afR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-4c405d18837fbe8cbe9aaf07c37ae5f8054c7082f76e96345e41a0a23ed2f5af) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/402.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/402.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "passPixelShader",
-       GZ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lodPixelShader",
+       kh = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/403.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/403.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af)

#### 1. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/403.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/403.js#L4)

```diff
-   67074: (ZZ, fZ, QZ) => {
+   67023: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/403.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/403.js#L6)

```diff
-       passPixelShader: () => pZ
+       lod3DPixelShaderWGSL: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/403.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8afR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-9853737249d1438d2da96d9fed2f1c94b1626bfdf695a77949456f214735c8af) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/403.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/403.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "passPixelShader",
-       GZ = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lod3DPixelShader",
+       kh = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/404.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/404.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960)

#### 1. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/404.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/404.js#L4)

```diff
-   67081: (ZZ, fZ, QZ) => {
+   67028: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/404.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/404.js#L6)

```diff
-       passCubePixelShaderWGSL: () => pZ
+       lodCubePixelShaderWGSL: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/404.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b15e8cfde8c11c3e67c4aba91fde1e87abda30c4b62f6c1ca93c0f6053dcd960) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/404.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/404.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "passCubePixelShader",
-       GZ = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     aZ.c.ShadersStoreWGSL[sZ] || (aZ.c.ShadersStoreWGSL[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lodCubePixelShader",
+       kh = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/405.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/405.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9)

#### 1. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/405.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/405.js#L4)

```diff
-   67083: (ZZ, fZ, QZ) => {
+   67034: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/405.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/405.js#L6)

```diff
-       passCubePixelShader: () => pZ
+       lodPixelShaderWGSL: () => Oh
```

#### 3. `bundles/bloxd.io/chunks/js/405.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0cd31764e445499dae9e1623119a3f0c21e50369d49556ef56fa1bef3b8e44b9) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/405.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/405.js#L8-L11)

```diff
-     var aZ = QZ(43843);
-     const sZ = "passCubePixelShader",
-       GZ = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     aZ.c.ShadersStore[sZ] || (aZ.c.ShadersStore[sZ] = GZ);
+     var xh = Bh(43762);
+     const Vh = "lodPixelShader",
+       kh = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/406.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/406.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e)

#### 1. `bundles/bloxd.io/chunks/js/406.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-36943ddaa695d97d1a935eb3c96a7529383a055fd819678a8d80b38f6e74473e) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/406.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/406.js#L4-L5)

```diff
-   67106: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
+   67040: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       passPixelShaderWGSL: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "passPixelShader",
+       kh = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/407.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/407.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06)

#### 1. `bundles/bloxd.io/chunks/js/407.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bcb3b8b0a954112d90233f067e1f31a0df7e4d9a61bbfac3b983d6b8eac1ae06) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/407.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/407.js#L4-L5)

```diff
-   67109: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
+   67049: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       passPixelShader: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "passPixelShader",
+       kh = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/408.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/408.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679)

#### 1. `bundles/bloxd.io/chunks/js/408.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-da3a24135e2a2243f6ad42ddb8a76b524921076704e7aea59f7381db1df76679) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/408.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/408.js#L4-L5)

```diff
-   67115: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
+   67052: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       passCubePixelShaderWGSL: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "passCubePixelShader",
+       kh = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     xh.d.ShadersStoreWGSL[Vh] || (xh.d.ShadersStoreWGSL[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/409.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/409.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50)

#### 1. `bundles/bloxd.io/chunks/js/409.js` (Changed code · before: `L4-L5` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1ec4c60be473800338bf6f83e23db29f333d5d3fba029bba4252d9fc64c24f50) · [After (L4-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/409.js#L4-L15) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/409.js#L4-L5)

```diff
-   67121: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
+   67060: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       passCubePixelShader: () => Oh
+     });
+     var xh = Bh(43762);
+     const Vh = "passCubePixelShader",
+       kh = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     xh.d.ShadersStore[Vh] || (xh.d.ShadersStore[Vh] = kh);
+     const Oh = {
+       name: Vh,
+       shader: kh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/410.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/410.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5)

#### 1. `bundles/bloxd.io/chunks/js/410.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1eab6a178dcbc4b81acc6a562e03b8503415994912e42b89b643b672889642f5) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/410.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/410.js#L4-L5)

```diff
-   67130: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
+   67078: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGIAAABbCAYAAACI0FBrAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANGSURBVHic7ZwxixNBFMdnJQRCmkCCjYVXHFoIciJoYWWX0m8hYpfCD2FhJ+K3ECu/gIWCRIQUkS1OxEbuYJvj4JqzMCEhmZ15M29297/Z/6+ay+7O7O1/33v7HjOTGQ8P3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/411.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/411.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1)

#### 1. `bundles/bloxd.io/chunks/js/411.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7c6533e4f1ab7ae7c2e6e0684120636dbc41504a563c6deb8305568b84760ee1) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/411.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/411.js#L4-L5)

```diff
-   67134: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
+   67085: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAABACAYAAAATffeWAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAALqSURBVFiF3Ze/T1NRFMc/73lb01IKija1TUv5MTgYojEsCungREiYnBxYHHUwLpLwBxhno4thYXDRyWCYHAiwSAyJMUQSWh4lLaQCJrVpoS3U4fU929De+2JNIH6X+3LuP … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/412.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/412.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc)

#### 1. `bundles/bloxd.io/chunks/js/412.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefccR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-063fe3d5f83c171a032fdf9ed2c4d9d4ae0cf930cb77eb1af9f8f500727cefcc) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/412.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/412.js#L4-L5)

```diff
-   67139: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
+   67092: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAKGSURBVHic7Zk9bNNAFMf/MZFIwrUBCVVILF26tXNnKrEwIHViYSxLkNgIHxVCCFGgK6KwdOvClK1LRTuXBaF2i5BYkBBDoOGSGAkcBucF+2zHcXzGMX6/xbnn9y7n5/fu3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/413.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/413.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b)

#### 1. `bundles/bloxd.io/chunks/js/413.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7d6f145e4e34160970e9c67c77dbba76310453445075b2f640527463ba83411b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/413.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/413.js#L4-L5)

```diff
-   67141: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
+   67097: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAACCAYAAACddGYaAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAdSURBVAiZYzi+peH/rLqY/z+/3v/PAGMc39LwHwDpAxJzISLv6wAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.33843,0.44812,0.5765,0.33843, … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/414.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/414.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd)

#### 1. `bundles/bloxd.io/chunks/js/414.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-2c9245090789d6cb2e7f7867c88160391fd7dc6a7866461b05286d573710d5cd) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/414.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/414.js#L4-L5)

```diff
-   67143: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
+   67103: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAEOSURBVHic7dpBDsFAFMbxjnQjqUTcxgHs7DmCvQv0ArbO4AB2DuA2ItHEklXFotR4U9/U/H/LZjrz8nmhXuoyo8NufbPcfzpfTecvVltnuX9gOv0P5KE2KoqR1/qquoQ62 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/415.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/415.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21)

#### 1. `bundles/bloxd.io/chunks/js/415.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c3e4da548292bb76cfcf797c51c9de6a2d6b6a516646957ac2bd5768b69ace21) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/415.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/415.js#L4-L5)

```diff
-   67147: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
+   67106: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZYzy+peH/80evGQAbSQWwz2X/bgAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.7723,1,0.0765,0.7723,1,0.0765,0.7723,1,0.0765 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/416.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/416.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b)

#### 1. `bundles/bloxd.io/chunks/js/416.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d993c07099533fc219a593dc3e961f8a7a39492b720410eb88c44832a197c01b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/416.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/416.js#L4-L5)

```diff
-   67152: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
+   67115: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZYzi+peH/rLqY/z+/3v8PADf5CTq4b563AAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.53441,0.4375,0,0.53441,0.4375,0,0.53441 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/417.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/417.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88)

#### 1. `bundles/bloxd.io/chunks/js/417.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-307baad8b22de920ce7194a33d5a74e248264c78b3b49c53f36bbf9e4a17eb88) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/417.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/417.js#L4-L5)

```diff
-   67160: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
+   67117: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEUAAAD6CAYAAAD3EYqJAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAgJSURBVHic7Z0xjFVFFIbnkWlkI5FFQaKVmphgtLHaxM5ELbSQECmko0GzlYkNRguMNCRWRGjslkJDsMACrE22spFopVYmBBQwmMXyWeA859135s2ZO2fn/ve88zXsfe/e2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/418.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/418.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4)

#### 1. `bundles/bloxd.io/chunks/js/418.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-126c8bc3fdff3e96626732c62bb7abfbe13a974a96d8a9be10701c17b62c20c4) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/418.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/418.js#L4-L5)

```diff
-   67164: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
+   67119: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABYCAYAAABrqdC6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAWNSURBVHic7Z29axxHGMbflfd0WCccnMQyLpIU0fVpgsAEGUNMIBi5UboETCBN/gA3KUKKNCZ1mkCiwqUL48LY4BAwcSEMxr3sInFhkHDkKHcS573TpLDmtDs378w7H7s7c … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/419.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/419.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e)

#### 1. `bundles/bloxd.io/chunks/js/419.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-42ba2e4ef34576dbe90cd51da8fe4868272a3246f853777785b3def617a45b0e) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/419.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/419.js#L4-L5)

```diff
-   67172: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67121: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAAqCAYAAADMKGkhAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGXSURBVFiF7ZixTsMwEIb/IAsV1AWJB+ncmWfohjqyVB06MHZgZGCoWBgRW5+hM3OfA5C6VKVCldKhXHQCx47PlmNTvqm1c4r963z3x8XD82sJAZNhv7h/WpQAoDrnxmd32 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/420.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/420.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35)

#### 1. `bundles/bloxd.io/chunks/js/420.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5d9f07324118a892965f5f89246845afab8b0c9db9376d6a72e9509ecf0ecd35) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/420.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/420.js#L4-L5)

```diff
-   67176: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
+   67124: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGTSURBVGiB7Zi9SsRAFIVPTNgF/wrFP0RtbAVhG30CC99kwcbaMm8g+CYp8gY2gmBroxa6xW7hH+ziEpsMZMYwE5OBGYbzdUnuzc6dM5ebPRE6srG5WwDAfP4DAJiMR5Euf … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/421.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/421.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76)

#### 1. `bundles/bloxd.io/chunks/js/421.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-08a0c9f902f529ae2eb2491dd574e9c5a2899d39cda96226741a0c2a2fc1ca76) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/421.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/421.js#L4-L5)

```diff
-   67185: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
+   67129: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYA2NjdAOfn5ABBQT8A33Ua4vPiZVMAAAAAS … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/422.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/422.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6)

#### 1. `bundles/bloxd.io/chunks/js/422.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c990b02a4168e2c40623844c7ab3287a186c46973c94e2f4f27ce8c00bee65c6) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/422.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/422.js#L4-L5)

```diff
-   67190: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
+   67136: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAVSURBVAiZYxQSFv/PzcPLIC5exgAADicCBfqQrQEAAAAASUVORK5CYII=","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.46559 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/423.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/423.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01)

#### 1. `bundles/bloxd.io/chunks/js/423.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27904961a64f1b606c95ea8e0d7f4c5e9edb8bf41601eb5dfcfe3f6d25288a01) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/423.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/423.js#L4-L5)

```diff
-   67196: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
+   67145: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY5SVV/nPwMDA8PjhHUYJSbn/DAwMDEwMWAAAq/oFUma3L30AAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/424.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/424.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44)

#### 1. `bundles/bloxd.io/chunks/js/424.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-077d97298865aaf16386316a9c266a3e9fa1211272574dec6fd5ffbfd7e21f44) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/424.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/424.js#L4-L5)

```diff
-   67201: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
+   67153: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAH8AAAACCAYAAABxAQMMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHkSURBVCiR7dLPS1MBAMDx79xmrb23ue1t0+XItTWcK3JF9ENpVgSV6aG6WIegCKyMRpFJy0N2sJnNojqsslZpiESypQghUYcuwkBKokKyeE3JyG0VCelc147d6/svfD+Kq … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/425.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/425.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c)

#### 1. `bundles/bloxd.io/chunks/js/425.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0190e01c374541ebab8a6781c9c803bdfc7167d6d7a07d86082e800f9bdc549c) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/425.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/425.js#L4-L5)

```diff
-   67210: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
+   67157: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACdSURBVDiNY2RgYGBoilb9zwAFdUtvM6Lz1bUM4XwGBgaGm9fOMwoJi6OIvXv7kpGJgYqAhYGBgUFZFNVMdP7PH9+JMoz6LiMEHty7wYgu9u7tSwwxogzDFgHY1FHfm1++f … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/426.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/426.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b)

#### 1. `bundles/bloxd.io/chunks/js/426.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-23133cd8d43b26d8e2e3d77bbc2c493949b871617a46bf6af250054bdb3cc59b) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/426.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/426.js#L4-L5)

```diff
-   67219: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
+   67164: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGJSURBVGiB7ZixTsNADIZ/R6YLdGmHToiFpwCeoRJPWinPADwFCzBAhmRpu7TDMdBUJ4FQ7vxfsVA+qUpPah3bv89nnSyX9wEG6nols/nCZKNrG4oNfXh8stig0bWNWG3o+ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/427.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/427.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb)

#### 1. `bundles/bloxd.io/chunks/js/427.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8ebR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a9d8c4ecf77412c9b6cae0ce4717ab43fba9182788c63d98f6bca336aecee8eb) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/427.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/427.js#L4-L5)

```diff
-   67221: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
+   67173: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGRSURBVGiB7Zg/S8QwGMbfXMsVDunm5seQEw5uExRcBNHByek+gpOjn0IQnFzEP4vogZsgePSbuBUR7vCsgyk0sZe0TSAhPL8t6Zumb56+JHkYGTIcXRZERD/fSyIiymYTp … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/428.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/428.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e)

#### 1. `bundles/bloxd.io/chunks/js/428.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7677930567c2d1eb7ec7744f52626f0542e9848374798a15bd0918a2180a6c2e) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/428.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/428.js#L4-L5)

```diff
-   67229: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
+   67181: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAACCAYAAABhYU3QAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAA5SURBVAiZY1jfH/rfymnFf9eoff//////nwEHYEEX2NwT+P/lm58MYoqsDIuXnmGo6FjNIK+mxgAAtuUU1Ys7U8AAAAAASUVORK5CYII=","alphaCutoff":0,"vertic … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/429.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/429.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab)

#### 1. `bundles/bloxd.io/chunks/js/429.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-27bbe56a1f8ee34e481b50b35f950c95f10ba1452645eb5c1acd4dd47be982ab) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/429.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/429.js#L4-L5)

```diff
-   67237: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
+   67184: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAABCAYAAAD5PA/NAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAZSURBVAiZY5SVV/kvLl7GwMbHw8D8bwEDAB57A8ZQ9iKrAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[0,0.46559,0.0625,0,0.46559,0.0625,0,0.4 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/430.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/430.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1)

#### 1. `bundles/bloxd.io/chunks/js/430.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c1aae4e5bed97cd38bda198659751c527af38b1b2aa2dbdbfb4c9e3e676757b1) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/430.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/430.js#L4-L5)

```diff
-   67241: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
+   67190: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAUAAAACCAYAAACQahZdAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAhSURBVAiZY7RyWfafgYGB4dieKEYTs1n/GRgYGJgYsAAAxYYGBwfNrmYAAAAASUVORK5CYII=","alphaCutoff":0.05,"vertices":[0,0.28828,-0.2437,0,0.28 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/431.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/431.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2)

#### 1. `bundles/bloxd.io/chunks/js/431.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-235e393621c448a65d184e7581a5b83420d4c89d243c616b83121c1bdd545cb2) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/431.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/431.js#L4-L5)

```diff
-   67247: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
+   67194: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAHSSURBVHic7ZqxTsNADIb/RLe0QqVSydatEw+AVLHxADwBEytdYWBgYmBo1/IGLKw8ABtC4gGY2NgKUqmqdksZylVVchcFOZGT2t8U5eTa8vliX+0AzBxfPa8AIF4sU2sP1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/432.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/432.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28)

#### 1. `bundles/bloxd.io/chunks/js/432.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3f9ebdd0795be48c0dc474d8264b38a218a631eecd4bf2ebcf8b9afca0f09c28) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/432.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/432.js#L4-L5)

```diff
-   67254: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
+   67202: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAACCAYAAABc8yy2AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABPSURBVAiZY5w8f8F/STExBi0NTYZNB84yEAOWTHzM8P3DFoY/8VUMmQrvGdbMfMdw5lQaI7IaxsfPnv/n5uRk4OHmYpBRVmGobWpioIZFAFNaJQbN7skBAAAAAElFTkSuQ … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/433.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/433.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5)

#### 1. `bundles/bloxd.io/chunks/js/433.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-889bbd364bcadd4aa89a3fad54d893226690a489e460462e66ab631794e064d5) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/433.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/433.js#L4-L5)

```diff
-   67262: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
+   67207: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABMAAAATCAYAAAByUDbMAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAACeSURBVDiNY2RgYGDoSnH7zwAFZXN2MaLznXx3wvkMDAwM+za7M5qYzUIRO3MqjZGJgYqAhYGBgUGa5yGKIDr/948vRBlGfZcRAod3BzOii505lYYhRpRh2CIAmzrqe/PL1 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/434.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/434.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09)

#### 1. `bundles/bloxd.io/chunks/js/434.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8374a3e88ef5f9279c0a34b82453dc44812ac3cb13e7ce1016f73d6210bd8f09) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/434.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/434.js#L4-L5)

```diff
-   67268: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACcAAAAnCAYAAACMo1E1AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAADRSURBVFiF7ZU/CwIxDMVT6aJ+S3Fz80AQTg7xQBDOzU38gCI4qaM3tdwfqOZJazjymzrkweMlTUy5P72JQb5eGESTZQVLU1VbM+IIUmPvtysREY0n02Dh6/nwb0SDIDo5N … [truncated]
+   67210: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAqCAYAAAAeeGN5AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGBSURBVGiB7ZhBSsNQEIb/iUPdiAfwGi1duHbZE7hyFfFEYg/gCVy6EwRDeg0PULoxIM9NIw/tIsn/pw6SD8rrg3Yy8/6ZyfDs9u4pgeDhfmWL5ZqyUVelxIZvNu+MDRl1V … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/435.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/435.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad)

#### 1. `bundles/bloxd.io/chunks/js/435.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d30c244dda73239545a69eab55d2002846628275e7143c58b3a0f087d63243ad) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/435.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/435.js#L4-L5)

```diff
-   67276: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAMAAAABCAYAAAAb4BS0AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAAWSURBVAiZY3x268h/QVFZhonrTjMAACyMBdKWCLAlAAAAAElFTkSuQmCC","alphaCutoff":0,"vertices":[1,0.53165,0.3176,1,0.53165,0.3176,1,0.53165 … [truncated]
+   67219: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAARSURBVAiZY5xT4fVfWJybAQAPmAKUQohcYQAAAABJRU5ErkJggg==","alphaCutoff":0,"vertices":[0.10007,0.03268,-0.0935,0.10007,0.03268,-0.0935 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/436.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/436.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a)

#### 1. `bundles/bloxd.io/chunks/js/436.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8eef2083dfcd268cc90ff8155b778f9bd3f96f6f1d82ed1ef24cf2a267ca2e4a) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/436.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/436.js#L4-L5)

```diff
-   67279: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADEAAABCCAYAAAD+Kj5zAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAGNSURBVGiB7Zg/TsMwFMafm5BKiPQCLCwIUXENBFInTsKA1AkmmNh6ETp1qHqNCili4QwNQmraEIY6Upykzh9bsmV9v83xe0mevzzZ+Rgp8nR/nRER7dM/IiKarSImi3+8v … [truncated]
+   67228: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEoAAABICAYAAABRGGN6AAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAANRSURBVHic7Zo9iNRAFMcTGXKXs7ERK4u9K5btLIQFQRFEOFAOtLq1sLGyu8pGUA47Kzt7G63shAUbPeFk4Qq75YrTWmwOzr11pzkLmZhMJjMvM5PsS/J+VT5eZib/vLz3Z … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/437.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/437.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f)

#### 1. `bundles/bloxd.io/chunks/js/437.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-38bbcef38dacefb0567ff4c486c6520c33020a716c34ae9ae7cb8058ed8e216f) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/437.js#L4-L5) · [Before (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/437.js#L4-L5)

```diff
-   67282: ZZ => {
-     ZZ.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAABCAYAAADTjP5iAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAABUSURBVAiZAUkAtv8Br49V/4uzUwALGBYAuqVBALSNUgDp7PkAFiEFAKOlzAB4iKsAHyYmAG1QKwA7MSEAxtLjADMpGgC+4xYARBDqAO3u+ADPAh4A0oEZ4lM0BcsAAAAAS … [truncated]
+   67231: hh => {
+     hh.exports = JSON.parse('{"texture":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAC4AAAA0CAYAAAD19ArKAAAAAXNSR0IArs4c6QAAAARzQklUCAgICHwIZIgAAAJsSURBVGiB7Zi/a9tAHMWfjDg3jimtIWRwF8eDcdpuBUOgWUIgkD3UwXTv1j/A2AQ8hw7ZOrWUOv9Ag5csDQQCgQxJMBkSL81gupiYtI1ocYdaqnSS7nS+6MeBPyDQyae7x … [truncated]
```
