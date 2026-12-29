# Changed — Bundle Modifications Report (Part 018 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `18 / 97` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/206.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/206.js#L196)

```diff
-         return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/207.js#L2)

```diff
- export const ids = [207];
+ export const ids = [206, 207, 210];
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L4-L180) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10866: (ZZ, fZ, QZ) => {
+   10913: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L9` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L183) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/207.js#L8-L9)

```diff
-       e: () => AZ,
-       g: () => bZ
+       shaderPackTextures: () => vh
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L11-L33` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/207.js#L185-L201) · [Before (L11-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/207.js#L11-L33)

```diff
-     var aZ = QZ(6282);
-     const sZ = 8,
-       GZ = 3,
-       pZ = 1,
-       yZ = 2,
-       rZ = 4,
-       NZ = 8,
-       gZ = 16,
-       IZ = 32,
-       CZ = 64,
-       KZ = 128,
-       vZ = 256,
-       uZ = 512,
-       qZ = 1024,
-       zZ = 2048,
-       hZ = 16384,
- ... (7 more removed lines; see GitHub link above)
+     var xh = Bh(8616);
+     let Vh = null,
+       kh = null;
+ 
+     function Oh() {
+       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: bh,
+           textureNameToIndex: Bh,
+           textureAnimationData: kh
+         } = hh;
+         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       })), kh
+     }
+ 
+     function vh() {
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L4-L247) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   55026: (ZZ, fZ, QZ) => {
+   10897: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => dh,
+       f: () => Ih,
+       h: () => Qh,
+       j: () => Yh
+     });
+     var xh = Bh(6322);
+     const Vh = 8,
+       kh = 3,
+       Oh = 1,
+       vh = 2,
+       Zh = 4,
+       Rh = 8,
+       nh = 16,
+       oh = 32,
+ ... (228 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L6-L8` → after: `L249-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L249-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L249-L280) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/208.js#L6-L8)

```diff
-       compilePagePack: () => gZ,
-       prefetchCompiler: () => rZ,
-       reconcileHint: () => NZ
+       SHADER_PACK_BUILT_IN_PRESETS: () => Vh.c,
+       SHADER_PACK_INPUTS_BINDING: () => Oh.e,
+       SHADER_PACK_INPUTS_GROUP: () => Oh.g,
+       SHADER_PACK_INPUTS_SIZE: () => Oh.j,
+       SHADER_PACK_INPUTS_VAR: () => Oh.k,
+       SHADER_PACK_MODES: () => Oh.n,
+       SHADER_PACK_NOISE_BINDINGS: () => Oh.r,
+       SHADER_PACK_NOISE_SIZE: () => Oh.s,
+       SHADER_PACK_PROGRAMS: () => xh.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Oh.v,
+       SHADER_PACK_SKY_BINDINGS: () => Oh.z,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Oh.C,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Oh.D,
+       SHADER_PACK_TEXTURES_BINDING: () => Oh.H,
+       SKY_ACCESSOR: () => xh.e,
+       SKY_DEFAULT_ACCESSOR: () => xh.g,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L170` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/208.js#L282-L285) · [Before (L10-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/208.js#L10-L170)

```diff
-     var aZ = QZ(10843),
-       sZ = QZ(10893),
-       GZ = QZ(10859),
-       pZ = QZ(10875),
-       yZ = QZ(10884);
- 
-     function rZ() {
-       (0, aZ.loadPageShaderPackCompiler)()
-     }
-     async function NZ() {
-       const ZZ = await (0, aZ.loadPageShaderPackCompiler)();
-       await (ZZ ? (0, sZ.reconcileStoredShaderPackHint)(ZZ) : (0, sZ.forgetShaderPackActiveHint)())
-     }
-     async function gZ(ZZ) {
-       var fZ;
-       const QZ = await (0, aZ.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var xh = Bh(6322),
+       Vh = Bh(6316),
+       kh = Bh(10897),
+       Oh = Bh(42427)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   10893: (ZZ, fZ, QZ) => {
+   55163: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L6-L8) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/209.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => JZ,
-       forgetShaderPackActiveHint: () => tZ,
-       isOtherApiVersion: () => MZ,
-       isShaderPackActive: () => LZ,
-       loadOwnShaderPack: () => nZ,
-       pageShaderPackValidationVersion: () => XZ,
-       reconcileStoredShaderPackHint: () => EZ,
-       removeShaderPack: () => WZ,
-       removeShaderPackIf: () => SZ,
-       replaceShaderPack: () => cZ,
-       restoreOwnShaderPack: () => oZ,
-       saveShaderPack: () => zZ,
-       shaderPackNeedsCheck: () => dZ,
-       storedPackOutcome: () => eZ,
-       storedShaderPackFiles: () => vZ,
-       switchShaderPack: () => hZ,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => nh,
+       prefetchCompiler: () => Zh,
+       reconcileHint: () => Rh
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L24-L33` → after: `L10-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L10-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L10-L159) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/209.js#L24-L33)

```diff
-     var aZ = QZ(8604),
-       sZ = QZ(8598),
-       GZ = QZ(34),
-       pZ = QZ(6268),
-       yZ = QZ(1093),
-       rZ = QZ(6233),
-       NZ = QZ(10897),
-       gZ = QZ(10859);
-     const IZ = "shaderPackOwn";
-     let CZ = null;
+     var xh = Bh(10883),
+       Vh = Bh(10913),
+       kh = Bh(10894),
+       Oh = Bh(10905),
+       vh = Bh(10911);
+ 
+     function Zh() {
+       (0, xh.loadPageShaderPackCompiler)()
+     }
+     async function Rh() {
+       const hh = await (0, xh.loadPageShaderPackCompiler)();
+       await (hh ? (0, Vh.reconcileStoredShaderPackHint)(hh) : (0, Vh.forgetShaderPackActiveHint)())
+     }
+     async function nh(hh) {
+       var bh;
+       const Bh = await (0, xh.loadPageShaderPackCompiler)();
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L37-L42` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/209.js#L163-L168) · [Before (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/209.js#L37-L42)

```diff
-         manifest: ZZ.manifest,
-         files: (0, aZ.y)(ZZ.files),
-         validation: fZ,
-         ...QZ && {
-           listing: QZ
-         }
+         headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
+         ok: 0 === bh.length,
+         errors: bh.slice(0, Zh),
+         moreErrors: Math.max(0, bh.length - Zh),
+         offInStrict: Bh.offInStrict,
+         warnings: Bh.warnings
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L4-L22) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L4-L9)

```diff
-   10927: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ,
-       f: () => bZ,
-       g: () => hZ,
-       i: () => cZ
+   10913: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       forgetOwnShaderPack: () => lh,
+       forgetShaderPackActiveHint: () => Nh,
+       isOtherApiVersion: () => Ih,
+       isShaderPackActive: () => ph,
+       loadOwnShaderPack: () => wh,
+       pageShaderPackValidationVersion: () => Jh,
+       reconcileStoredShaderPackHint: () => ah,
+       removeShaderPack: () => Qh,
+       removeShaderPackIf: () => Lh,
+       replaceShaderPack: () => Ch,
+       restoreOwnShaderPack: () => mh,
+       saveShaderPack: () => Xh,
+       shaderPackNeedsCheck: () => Sh,
+       storedPackOutcome: () => dh,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L11-L24` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L24-L33) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L11-L24)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10935),
-       GZ = QZ(7242),
-       pZ = QZ(1794),
-       yZ = QZ(5467),
-       rZ = QZ(1360),
-       NZ = QZ.n(rZ),
-       gZ = QZ(20),
-       IZ = QZ(2126),
-       CZ = QZ(1782),
-       KZ = QZ(2333),
-       vZ = QZ(10918),
-       uZ = QZ(10958),
-       qZ = QZ(1395);
+     var xh = Bh(8616),
+       Vh = Bh(8612),
+       kh = Bh(34),
+       Oh = Bh(6306),
+       vh = Bh(1052),
+       Zh = Bh(6275),
+       Rh = Bh(10922),
+       nh = Bh(10894);
+     const oh = "shaderPackOwn";
+     let Wh = null;
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L26-L802` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L35-L41) · [Before (L26-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L26-L802)

```diff
-     function zZ(ZZ) {
-       let {
-         label: fZ,
-         onClick: QZ,
-         checked: aZ,
-         circleInfoText: sZ,
-         className: yZ,
-         disabled: rZ,
-         note: gZ
-       } = ZZ;
-       return (0, qZ.jsxs)("div", {
-         "aria-disabled": rZ || void 0,
-         "data-pad-focusable": !0,
-         className: NZ()("SettingBox CheckboxContainer", {
-           [yZ]: yZ,
-           SettingBoxDisabled: rZ
- ... (761 more removed lines; see GitHub link above)
+     function Th(hh, bh, Bh) {
+       return {
+         manifest: hh.manifest,
+         files: (0, xh.t)(hh.files),
+         validation: bh,
+         ...Bh && {
+           listing: Bh
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L808-L839` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L47-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L47-L82) · [Before (L808-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L808-L839)

```diff
-       let {
-         packUse: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, bZ.J)(), {
-         webGpuUsable: aZ,
-         inUse: sZ,
-         busy: GZ,
-         errorKey: pZ,
-         use: yZ
-       } = fZ, rZ = (0, wZ.b)(), NZ = sZ && !rZ;
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, MZ.jsxs)(vZ.k, {
-           disabled: !0 !== aZ || sZ || rZ,
- ... (16 more removed lines; see GitHub link above)
+       return Object.keys(hh.files).map((bh => ({
+         path: bh,
+         source: hh.files[bh]
+       })))
+     }
+     let th = Promise.resolve();
+ 
+     function fh(hh) {
+       const bh = th.then(hh);
+       return th = bh.catch((() => {})), bh
+     }
+ 
+     function Xh(hh, bh) {
+       return fh((async () => {
+         const Bh = await ih(hh, bh);
+         return Bh && void 0 === hh.preset && await kh.c.removeItem(oh), Bh
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L843-L914` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L86-L103) · [Before (L843-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L843-L914)

```diff
-       var ZZ;
-       const {
-         t: fZ
-       } = (0, bZ.J)(), {
-         packId: QZ
-       } = (0, yZ.H)(), {
-         userContext: aZ,
-         isUserContextUpdating: rZ
-       } = (0, nZ.d)(), [NZ, gZ] = (0, pZ.useState)(null), [KZ, uZ] = (0, pZ.useState)(null), [zZ, hZ] = (0, pZ.useState)(0), cZ = (0, pZ.useRef)(0), {
-         label: AZ,
-         goBack: WZ
-       } = (0, LZ.h)();
-       (0, oZ.c)(WZ), (0, pZ.useEffect)((() => {
-         if (rZ || void 0 === QZ) return;
-         const ZZ = ++cZ.current;
-         uZ(null), JZ.c.getShaderPack(aZ, QZ).then((fZ => {
- ... (56 more removed lines; see GitHub link above)
+       return fh((async () => {
+         await kh.c.removeItem(oh)
+       }))
+     }
+ 
+     function Ch(hh, bh, Bh) {
+       return fh((async () => JSON.stringify(await (0, Rh.e)()) === JSON.stringify(hh) && (null === bh ? (await Yh(), !0) : ih(bh, Bh))))
+     }
+     async function ih(hh, bh) {
+       const Bh = await kh.c.setItem(Rh.d, hh);
+       return Bh && gh(hh, bh), Bh
+     }
+     async function Yh() {
+       await kh.c.removeItem(Rh.d), (0, vh.j)(null)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L918-L936` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L107-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L107-L147) · [Before (L918-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L918-L936)

```diff
-       let {
-         item: fZ,
-         favourites: QZ,
-         packUse: aZ
-       } = ZZ;
-       const sZ = QZ.isFavourite(fZ.packId);
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [cZ.featureFlags.settings.canUseShaderPacks && (0, MZ.jsx)(ff, {
-           packUse: aZ
-         }), (0, MZ.jsx)(vZ.u, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             QZ.toggle(fZ.packId)
-           },
-           isLiked: !0 === sZ,
- ... (3 more removed lines; see GitHub link above)
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         return !(null === bh || !hh(bh)) && (await Yh(), !0)
+       }))
+     }
+ 
+     function ph(hh, bh) {
+       return "active" === dh(hh, bh).kind
+     }
+ 
+     function dh(hh, bh) {
+       var Bh;
+       if (null === hh) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L940-L1028` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L151) · [Before (L940-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L940-L1028)

```diff
-       let {
-         item: fZ,
-         ownerPreview: QZ,
-         bloxdhubSlug: aZ,
-         actions: sZ
-       } = ZZ;
-       const {
-         t: GZ
-       } = (0, bZ.J)(), pZ = (0, hZ.r)(), yZ = null === aZ ? null : (0, rZ.f)(aZ);
-       return (0, MZ.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [fZ.description && (0, MZ.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: fZ.description
-         }), (0, MZ.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       return !(0, Vh.k)(hh.manifest.apiVersion)
```

#### 8. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1032-L1057` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L155) · [Before (L1032-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L1032-L1057)

```diff
-       let {
-         label: fZ,
-         time: QZ,
-         now: aZ
-       } = ZZ;
-       const {
-         t: sZ,
-         selectedLanguage: GZ
-       } = (0, bZ.J)(), pZ = new Date(QZ);
-       let yZ = pZ.toLocaleDateString();
-       if (aZ - QZ <= 30 * gZ.e) {
-         const ZZ = (0, bZ.r)(GZ.code, "shaderPackListing:timeAgo");
-         yZ = sZ("shaderPackListing:timeAgo", {
-           time: (0, gZ.W)(ZZ, QZ, aZ)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return Wh ??= hh.Qq((0, nh.shaderPackTextures)()), Wh
```

#### 9. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1076-L1118` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L158-L160) · [Before (L1076-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L1076-L1118)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const sZ = (0, aZ.useRef)(QZ);
-       sZ.current = QZ, (0, aZ.useEffect)((() => {
-         const QZ = ZZ.current;
-         if (!fZ || null === QZ) return;
-         let aZ = null;
-         const GZ = ZZ => {
-             aZ = null;
-             const fZ = ZZ.touches[0];
-             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
-               x: fZ.clientX,
-               y: fZ.clientY,
-               time: ZZ.timeStamp,
-               target: ZZ.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function Sh(hh, bh) {
+       var Bh;
+       return (null === (Bh = hh.validation) || void 0 === Bh ? void 0 : Bh.headerVersion) !== Jh(bh)
```

#### 10. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L1120-L1162` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L162-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/210.js#L162-L177) · [Before (L1120-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/210.js#L1120-L1162)

```diff
-   },
-   10918: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       i: () => pZ
-     });
-     var aZ = QZ(74);
-     const sZ = new WeakMap,
-       GZ = ZZ => {
-         var fZ;
-         const QZ = ZZ.closest("[data-pad-slider]");
-         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
-       },
-       pZ = (ZZ, fZ) => {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ, (0, aZ.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function ah(hh) {
+       return fh((async () => {
+         const bh = await (0, Rh.e)(!0);
+         (null !== hh || null !== bh && null !== (0, Oh.o)(bh)) && gh(bh, hh)
+       }))
+     }
+ 
+     function Nh() {
+       return fh((async () => {
+         (0, vh.j)(null)
+       }))
+     }
+ 
+     function gh(hh, bh) {
+       null !== hh && ph(hh, bh) && !(0, Zh.shaderPackPresetTestStopsForcing)(hh) ? (0, vh.j)(null !== (0, Oh.o)(hh) ? "builtIn" : "active") : (0, vh.j)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L3219` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4-L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L4-L3219)

```diff
-   13532: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ
-     });
-     var aZ = QZ(20),
-       sZ = QZ(1509),
-       GZ = QZ(10927),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       let {
-         note: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), {
- ... (3200 more removed lines; see GitHub link above)
+   10949: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3223-L3224` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L8-L9) · [Before (L3223-L3224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3223-L3224)

```diff
-       g: () => hZ,
-       i: () => cZ
+       i: () => Kh,
+       m: () => Ch
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3226-L3231` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L11-L16) · [Before (L3226-L3231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3226-L3231)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10935),
-       GZ = QZ(7242),
-       pZ = QZ(1794),
-       yZ = QZ(5467),
-       rZ = QZ(1360),
+     var xh = Bh(52),
+       Vh = Bh(10954),
+       kh = Bh(7290),
+       Oh = Bh(1815),
+       vh = Bh(5662),
+       Zh = Bh(1326),
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3233-L3239` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L18-L24) · [Before (L3233-L3239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3233-L3239)

```diff
-       gZ = QZ(20),
-       IZ = QZ(2126),
-       CZ = QZ(1782),
-       KZ = QZ(2333),
-       vZ = QZ(10918),
-       uZ = QZ(10958),
-       qZ = QZ(1395);
+       nh = Bh(19),
+       oh = Bh(2129),
+       Wh = Bh(1804),
+       Th = Bh(2374),
+       Hh = Bh(10945),
+       th = Bh(10981),
+       fh = Bh(1364);
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3275` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L60) · [Before (L3275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3275)

```diff
-               children: (0, qZ.jsx)(pZ.e, {
+               children: (0, fh.jsx)(Oh.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3319` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L104) · [Before (L3319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3319)

```diff
-         dZ = MZ && hZ && (!oZ || LZ) ? hZ : nZ,
+         Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3322` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L107) · [Before (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3322)

```diff
-           children: [`${fZ}: ${CZ?CZ(AZ):AZ}`, gZ && (0, qZ.jsx)(pZ.e, {
+           children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
```

#### 8. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3366` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L151) · [Before (L3366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3366)

```diff
-       return (null !== (fZ = String(ZZ).split(".")[1]) && void 0 !== fZ ? fZ : "").length
+       return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3392` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L177) · [Before (L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3392)

```diff
-         const aZ = null !== (ZZ = null === (fZ = AZ.current) || void 0 === fZ ? void 0 : fZ.querySelector(".rangeslider")) && void 0 !== ZZ ? ZZ : null;
+         const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
```

#### 10. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3442` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L227) · [Before (L3442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3442)

```diff
-       return (0, vZ.i)(WZ, {
+       return (0, Hh.c)(Qh, {
```

#### 11. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3445` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L230) · [Before (L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3445)

```diff
-           const aZ = null !== cZ && void 0 !== cZ ? cZ : Math.max(pZ, Math.round((GZ - QZ) / 20 / pZ) * pZ),
+           const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
```

#### 12. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3451` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L236) · [Before (L3451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3451)

```diff
-           const aZ = LZ(QZ + (NZ ? 1 - ZZ : ZZ) * (GZ - QZ));
+           const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
```

#### 13. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3462-L3463` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L247-L248) · [Before (L3462-L3463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3462-L3463)

```diff
-         ...uZ.e,
-         children: (0, qZ.jsx)(sZ.d, {
+         ...th.c,
+         children: (0, fh.jsx)(Vh.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3491-L3502` → after: `L276-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L276-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L276-L805) · [Before (L3491-L3502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3491-L3502)

```diff
-     async function cZ() {
-       const ZZ = CZ.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== gZ.e.get("gameState") || (0, IZ.o)() ? "confirm" : "cancel"
-       });
-       !0 === await ZZ.getResult() && (0, KZ.reloadBloxd)()
+     async function Ch() {
+       const hh = Wh.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== nh.d.get("gameState") || (0, oh.t)() ? "confirm" : "cancel"
+       });
+       !0 === await hh.getResult() && (0, Th.reloadBloxd)()
+     }
+ 
+     function ih(hh) {
+       let {
+ ... (514 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3507-L3512` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L810) · [Before (L3507-L3512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3507-L3512)

```diff
-         label: fZ,
-         options: QZ,
-         value: aZ,
-         onChange: sZ,
-         circleInfoText: GZ,
-         note: rZ
+         packUse: bh
```

#### 16. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3515-L3526` → after: `L822-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L822-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L822-L829) · [Before (L3515-L3526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3515-L3526)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, qZ.jsxs)("div", {
-           className: "SliderText",
-           children: [fZ, GZ && (0, qZ.jsx)(pZ.e, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: GZ
-           })]
-         }), (0, qZ.jsx)(yZ.d, {
-           ariaLabel: fZ,
-           options: QZ,
-           value: aZ,
-           onChange: sZ
+         className: "ShaderPackUse",
+         children: [(0, Ih.jsxs)(Hh.l, {
+           disabled: !0 !== xh || Vh || Zh,
+           loading: kh,
+           onClick: vh,
+           children: [(0, Ih.jsx)(Qh.b, {
+             name: Rh ? "check" : "download"
+           }), " ", Bh(Rh ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 17. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3528` → after: `L831-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L831-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L831-L883) · [Before (L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3528)

```diff
-           className: "SettingNote",
+           className: "ShaderPackUseNote",
+           children: Bh("shaderPack:pausedOnIos")
+         }), !Zh && !1 === xh && (0, Ih.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: Bh((0, Ah.m)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), Oh && (0, Ih.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: Bh(Oh)
+         })]
+       })
+     }
+ 
+     function Bb() {
+       var hh;
+       const {
+         t: bh
+ ... (37 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3534` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1061) · [Before (L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3534)

```diff
-   13279: (ZZ, fZ, QZ) => {
+   10981: (hh, bh, Bh) => {
```

#### 19. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3537-L3541` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1064) · [Before (L3537-L3541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3537-L3541)

```diff
-       g: () => qZ,
-       i: () => gZ,
-       k: () => hZ,
-       o: () => oZ,
-       s: () => CZ
+       f: () => oh
```

#### 20. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3543-L3555` → after: `L1066-L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1066-L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1066-L1069) · [Before (L3543-L3555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3543-L3555)

```diff
-     var aZ = QZ(2237),
-       sZ = QZ(7364);
-     const GZ = ZZ => ZZ >= 56320 && ZZ <= 57343,
-       pZ = ZZ => ZZ >= 55296 && ZZ <= 56319,
-       yZ = (ZZ, fZ) => fZ >= 2 && GZ(ZZ.charCodeAt(fZ - 1)) && pZ(ZZ.charCodeAt(fZ - 2)) ? fZ - 2 : Math.max(0, fZ - 1),
-       rZ = (ZZ, fZ) => {
-         let QZ;
-         var aZ, sZ;
-         return QZ = ZZ.start !== ZZ.end ? fZ < 0 ? ZZ.start : ZZ.end : fZ < 0 ? yZ(ZZ.value, ZZ.start) : (aZ = ZZ.value, (sZ = ZZ.start) + 1 < aZ.length && pZ(aZ.charCodeAt(sZ)) && GZ(aZ.charCodeAt(sZ + 1)) ? sZ + 2 : Math.min(aZ.length, sZ + 1)), {
-           value: ZZ.value,
-           start: QZ,
-           end: QZ
-         }
+     var xh = Bh(52);
+     const Vh = "data-tab-swipe-ignore",
+       kh = {
+         [Vh]: ""
```

#### 21. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3557-L3568` → after: `L1071-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1071-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1071-L1117) · [Before (L3557-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3557-L3568)

```diff
-       NZ = ["text", "search", "url", "email", "tel", "password", "number"],
-       gZ = ZZ => !(!(0, sZ.g)(ZZ) || ZZ.isContentEditable || ZZ.hasAttribute("data-pad-no-osk")) && (ZZ instanceof HTMLTextAreaElement || ZZ instanceof HTMLInputElement && NZ.includes(ZZ.type)),
-       IZ = ZZ => null !== ZZ.selectionStart,
-       CZ = ZZ => {
-         var fZ, QZ;
-         const {
-           value: aZ
-         } = ZZ;
-         return {
-           value: aZ,
-           start: null !== (fZ = ZZ.selectionStart) && void 0 !== fZ ? fZ : aZ.length,
-           end: null !== (QZ = ZZ.selectionEnd) && void 0 !== QZ ? QZ : aZ.length
+       Oh = 60,
+       vh = 2.5,
+       Zh = 700,
+       Rh = 24,
+       nh = `input, textarea, select, [contenteditable], [${Vh}]`;
+ 
+     function oh(hh, bh, Bh) {
+       const Vh = (0, xh.useRef)(Bh);
+       Vh.current = Bh, (0, xh.useEffect)((() => {
+         const Bh = hh.current;
+         if (!bh || null === Bh) return;
+         let xh = null;
+         const kh = hh => {
+             xh = null;
+             const bh = hh.touches[0];
+             1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3570-L3664` → after: `L1119-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1119-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1119-L1120) · [Before (L3570-L3664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3570-L3664)

```diff
-       },
-       KZ = (ZZ, fZ, QZ) => {
-         if (ZZ.readOnly) return;
-         const sZ = ZZ instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
-         Object.getOwnPropertyDescriptor(sZ, "value").set.call(ZZ, fZ.value), IZ(ZZ) && ZZ.setSelectionRange(fZ.start, fZ.end), (0, aZ.f)(ZZ, new InputEvent("input", {
-           bubbles: !0,
-           inputType: QZ
-         }))
-       };
-     let vZ = !1;
-     const uZ = (ZZ, fZ) => !!document.execCommand(ZZ, !1, fZ) || (vZ || (vZ = !0, console.warn(`execCommand("${ZZ}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       qZ = (ZZ, fZ) => {
-         uZ("insertText", fZ) || KZ(ZZ, function(ZZ, fZ) {
-           let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const aZ = ZZ.value.slice(0, ZZ.start),
-             sZ = ZZ.value.slice(ZZ.end);
- ... (79 more removed lines; see GitHub link above)
+       }), [hh, bh])
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3666` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1122) · [Before (L3666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3666)

```diff
-   13270: (ZZ, fZ, QZ) => {
+   10945: (hh, bh, Bh) => {
```

#### 24. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3674-L3813` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1125) · [Before (L3674-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3674-L3813)

```diff
-       f: () => WZ,
-       g: () => JZ,
-       j: () => nZ,
-       l: () => vZ,
-       o: () => uZ,
-       q: () => CZ,
-       u: () => KZ,
-       v: () => AZ,
-       w: () => NZ,
-       z: () => SZ
-     });
-     var aZ = QZ(23),
-       sZ = QZ(2237),
-       GZ = QZ(13274),
-       pZ = QZ(13279),
-       yZ = QZ(3227);
- ... (124 more removed lines; see GitHub link above)
+       c: () => Oh
```

#### 25. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3815` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1127) · [Before (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3815)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(52);
```

#### 26. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3820` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1132) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3820)

```diff
-         return QZ && null !== (fZ = sZ.get(QZ)) && void 0 !== fZ ? fZ : null
+         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
```

#### 27. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3841-L3856` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1153) · [Before (L3841-L3856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3841-L3856)

```diff
-   13466: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => sZ
-     });
-     let aZ = null;
- 
-     function sZ() {
-       aZ = performance.now()
-     }
- 
-     function GZ() {
-       return aZ
-     }
-   },
-   13539: (ZZ, fZ, QZ) => {
+   10922: (hh, bh, Bh) => {
```

#### 28. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3859-L3861` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1156) · [Before (L3859-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3859-L3861)

```diff
-       g: () => pZ,
-       h: () => yZ,
-       l: () => rZ
+       e: () => kh
```

#### 29. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L3863-L3876` → after: `L1158-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L1158-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/211.js#L1158-L1163) · [Before (L3863-L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/211.js#L3863-L3876)

```diff
-     var aZ = QZ(23);
-     const sZ = "touchSprintChanged";
-     let GZ = !0;
- 
-     function pZ() {
-       return GZ
-     }
- 
-     function yZ(ZZ) {
-       ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ, ZZ))
-     }
- 
-     function rZ(ZZ, fZ) {
-       return null !== ZZ && null !== fZ && ZZ > fZ
+     var xh = Bh(34);
+     const Vh = "shaderPack";
+     async function kh() {
+       var hh;
+       let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L2)

```diff
- export const ids = [212, 294];
+ export const ids = [212];
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L4-L35) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   42557: (ZZ, fZ, QZ) => {
+   13656: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh
+     });
+     var xh = Bh(19),
+       Vh = Bh(1467),
+       kh = Bh(10949),
+       Oh = Bh(1364);
+ 
+     function vh(hh) {
+       let {
+         note: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L8` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L38) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L8)

```diff
-       g: () => uZ
+       e: () => Zx
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L40-L44) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L10)

```diff
-     var aZ = QZ(1360),
+     var xh = Bh(1467),
+       Vh = Bh(52),
+       kh = Bh(2610),
+       Oh = Bh(2613),
+       vh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L46-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L46-L185) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L12-L18)

```diff
-       GZ = QZ(4768),
-       pZ = QZ(42574),
-       yZ = QZ(42606),
-       rZ = QZ(1509),
-       NZ = QZ(42560),
-       gZ = QZ(42598),
-       IZ = QZ(1395);
+       Rh = Bh(1546),
+       nh = Bh(1924),
+       oh = Bh(19),
+       Wh = Bh(87),
+       Th = Bh(757),
+       Hh = Bh(10949),
+       th = Bh(4869),
+       fh = Bh(2619),
+       Xh = Bh(2625),
+       Kh = Bh(13648),
+       mh = Bh(13656),
+       wh = Bh(429),
+       lh = Bh(1364);
+     const Ch = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L189-L195) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L22-L23)

```diff
-         achievementKey: fZ,
-         unlockedAt: QZ
+         id: bh,
+         elements: Bh,
+         actionButtons: Vh,
+         keyNames: kh,
+         className: Oh,
+         keepPlace: vh,
+         onHidden: Zh
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L26-L37` → after: `L198-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L198-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L198-L254) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L26-L37)

```diff
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
-       if (!yZ || !CZ) return null;
-       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
-       return (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: KZ,
-         children: (0, IZ.jsx)(NZ.d, {
-           scope: yZ.scope,
-           id: yZ.name,
-           locked: !1
+         t: Rh
+       } = (0, xh.D)();
+       if (!sh.h[bh].hide) return (0, lh.jsx)(qh, {
+         className: Oh,
+         keepPlace: vh
+       });
+       const oh = (0, Lh.w)(Bh, bh);
+       return (0, lh.jsx)(nh._, {
+         className: Oh,
+         ariaLabel: Rh(oh ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, sh.w)(bh, Vh, Rh, kh)
+         }),
+         pressed: !oh,
+         onClick: () => {
+           Zh(bh, !oh)
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L45-L46` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L261-L268) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L45-L46)

```diff
-         unlock: QZ,
-         onPick: aZ
+         id: bh,
+         actionButtons: Bh,
+         keyNames: Vh,
+         className: kh,
+         keepPlace: Oh,
+         locked: vh,
+         lockable: Zh,
+         onLocked: Rh
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L50-L59` → after: `L272-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L272-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L272-L288) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L50-L59)

```diff
-       } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
-       if (null !== QZ.achKey && !GZ) return null;
-       const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
-         achievementKey: QZ.achKey,
-         unlockedAt: QZ.achUnlockedAt
-       }) : (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sZ("achievements:secretTitle"),
-         children: (0, IZ.jsx)(vZ, {
-           scope: QZ.achScope
+       } = (0, xh.D)();
+       return Zh || vh ? (0, lh.jsx)(nh._, {
+         className: kh,
+         ariaLabel: oh(vh ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, sh.w)(bh, Bh, oh, Vh)
+         }),
+         pressed: vh,
+         active: vh,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${vh?"unlock":"lock"}:${bh}`
+         },
+         onClick: () => {
+           Rh(bh, !vh)
+         },
+         children: (0, lh.jsx)(Nh.b, {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L61-L68` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L290-L293) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L61-L68)

```diff
-       });
-       return aZ ? (0, IZ.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
-         onClick: aZ,
-         children: yZ
-       }) : yZ
+       }) : (0, lh.jsx)(qh, {
+         className: kh,
+         keepPlace: Oh
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L298-L301) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L73)

```diff
-         scope: fZ
+         className: bh,
+         open: Bh,
+         name: Vh,
+         onToggle: kh
```

#### 12. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L303-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L303-L321) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L75-L79)

```diff
-       return (0, IZ.jsx)(NZ.d, {
-         scope: fZ,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: Oh
+       } = (0, xh.D)();
+       return (0, lh.jsx)(nh._, {
+         className: bh,
+         ariaLabel: Oh(Bh ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: Vh
+         }),
+         pressed: Bh,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: Bh ? "close" : "open"
+         },
+         onClick: () => {
+           kh(!Bh)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L326-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L326-L351) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L84)

```diff
-       return pZ.e.getKnownKeys(ZZ)
+       const bh = hh.closest("[data-hud-row]"),
+         Bh = null === bh || void 0 === bh ? void 0 : bh.querySelector(".HudElementRowName");
+       bh && Bh && function(hh, bh) {
+         var Bh;
+         hh.contains(document.activeElement) && bh.focus({
+           preventScroll: !0
+         }), null === (Bh = (0, Fh.g)()) || void 0 === Bh || Bh.handOverPadFocus(hh, bh)
+       }(bh, Bh)
+     }
+ 
+     function Gh() {
+       const {
+         t: hh
+       } = (0, xh.D)();
+       return (0, lh.jsx)(nh._, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L89-L92` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L379-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L379-L385) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L89-L92)

```diff
-         showcase: fZ,
-         compact: QZ = !1,
-         showsEmptySlots: aZ = !1,
-         onPick: GZ
+         id: bh,
+         slot: Bh,
+         icon: xh,
+         label: kh,
+         hidden: Oh,
+         className: vh,
+         face: Rh
```

#### 15. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L94-L97` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L387-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L387-L392) · [Before (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L94-L97)

```diff
-       const rZ = uZ(fZ);
-       return (0, IZ.jsx)("div", {
-         className: sZ()("AchievementShowcaseBanner", {
-           Compact: QZ
+       const nh = (0, Vh.useRef)(null);
+       return (0, Vh.useLayoutEffect)((() => {
+         Rh && nh.current && (0, nb.o)(nh.current, Rh)
+       }), [Rh]), (0, lh.jsxs)("div", {
+         className: Zh()("TouchKeyHit", `TouchSlot${Bh}`, vh, {
+           HudPreviewGhost: Oh.has(bh)
```

#### 16. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L99-L124` → after: `L394-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L394-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L394-L407) · [Before (L99-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L99-L124)

```diff
-         children: Array.from({
-           length: aZ ? yZ.c : rZ.length
-         }, ((ZZ, fZ) => {
-           const aZ = fZ < rZ.length ? rZ[fZ] : null,
-             yZ = null === aZ ? null : pZ.e.getDefinition(aZ),
-             NZ = (0, IZ.jsxs)(IZ.Fragment, {
-               children: [null !== aZ && (0, IZ.jsx)(CZ, {
-                 achievementKey: aZ,
-                 unlockedAt: null
-               }), !QZ && yZ && (0, IZ.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: yZ.title
-               })]
-             });
-           return GZ && null !== aZ && yZ ? (0, IZ.jsx)("button", {
-             type: "button",
- ... (10 more removed lines; see GitHub link above)
+         ...Wb(bh),
+         children: [Rh && (0, lh.jsx)("div", {
+           ref: nh,
+           className: Zh()("TouchKey", {
+             Labelled: Rh.classList.contains("Labelled")
+           })
+         }), !Rh && (0, lh.jsxs)("div", {
+           className: Zh()("TouchKey", {
+             Labelled: void 0 !== kh
+           }),
+           children: [xh && (0, lh.jsx)(Nh.b, {
+             name: xh
+           }), void 0 !== kh && (0, lh.jsx)("span", {
+             className: "TouchKeyLabel",
```

#### 17. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L126-L127` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L409-L410) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L126-L127)

```diff
-           }, null !== aZ && void 0 !== aZ ? aZ : `empty${fZ}`)
-         }))
+           })]
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L152-L154` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L416-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L416-L417) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L152-L154)

```diff
-         player: fZ,
-         own: QZ,
-         openOnKey: aZ
+         item: bh,
+         selected: Bh
```

#### 19. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L156-L164` → after: `L419-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L419-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L419-L426) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L156-L164)

```diff
-       const sZ = (0, KZ.usePlayerAchievements)({
-         ...(0, KZ.getPlayerAchievementsRequest)(fZ),
-         achAll: !0
-       });
-       return (0, vZ.jsx)(qZ, {
-         name: fZ.name,
-         state: sZ,
-         own: QZ,
-         openOnKey: aZ
+       const xh = (0, Vh.useRef)(null);
+       return (0, Vh.useLayoutEffect)((() => {
+         xh.current && (0, nb.o)(xh.current, bh)
+       }), [bh]), (0, lh.jsx)("div", {
+         ref: xh,
+         className: Zh()("InvenItem", {
+           Selected: Bh
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L170-L173` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L439-L442) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L170-L173)

```diff
-         name: fZ,
-         state: QZ,
-         own: aZ = null,
-         openOnKey: sZ = null
+         id: bh,
+         hidden: Bh,
+         parked: xh,
+         unslotted: Vh
```

#### 21. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L175-L194` → after: `L444-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L444-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L444-L460) · [Before (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L175-L194)

```diff
-       const {
-         t: yZ
-       } = (0, GZ.J)(), NZ = (0, gZ.c)(), KZ = "loaded" === QZ.status ? QZ.response : null, uZ = (0, rZ.i)(KZ, aZ), {
-         snapshot: qZ
-       } = uZ, zZ = {
-         claims: uZ.claims,
-         saveShowcase: uZ.saveShowcase,
-         rarities: NZ,
-         friends: null
-       };
-       return (0, vZ.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, vZ.jsx)(CZ.d, {
-           children: yZ("achievements:playerAchievements", {
-             name: fZ
-           })
- ... (4 more removed lines; see GitHub link above)
+       return (0, lh.jsx)("div", {
+         className: Zh()("TopRightIcon", Ob.r[bh], {
+           HudPreviewGhost: Bh.has(bh),
+           [kb.e]: void 0 !== xh,
+           [kb.h]: Vh
+         }),
+         style: void 0 === xh ? void 0 : {
+           "--parked": xh
+         },
+         children: (0, lh.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Wb(bh),
+           children: (0, lh.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, lh.jsx)(Nh.b, {
+               name: tb[bh]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L196-L206` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L462) · [Before (L196-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L196-L206)

```diff
-         }), "loading" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerAchievementsCabinetLoading"
-         }), ("failed" === QZ.status || KZ && !qZ) && (0, vZ.jsx)("div", {
-           className: "PlayerAchievementsCabinetNote",
-           children: yZ("achievements:loadFailed")
-         }), qZ && (0, vZ.jsx)(IZ.c, {
-           snapshot: qZ,
-           context: zZ,
-           openOnKey: sZ,
-           tabsInMenuBar: !1
-         })]
+         })
```

#### 23. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L219-L220` → after: `L468-L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L468-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L468-L470) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L219-L220)

```diff
-         claim: fZ,
-         onClaim: QZ
+         portraitPhone: bh,
+         hidden: Bh,
+         moved: xh
```

#### 24. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L222-L253` → after: `L472-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L472-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L472-L498) · [Before (L222-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L222-L253)

```diff
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, GZ.J)(), pZ = sZ.code, yZ = (0, bZ.i)(fZ.keys.join()), rZ = fZ.keys.length, NZ = rZ > 0, gZ = (0, oZ.P)(aZ, pZ, fZ.xp);
-       let IZ = null;
-       if (fZ.inGames > 0) {
-         const ZZ = {
-           count: fZ.inGames.toLocaleString(pZ)
-         };
-         IZ = null === fZ.inGameScope ? aZ(NZ ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ZZ) : aZ(NZ ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...ZZ,
-           game: (0, oZ.z)(aZ, fZ.inGameScope)
-         })
-       }
-       return (0, vZ.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
- ... (16 more removed lines; see GitHub link above)
+       const Vh = [...Lh.G].reverse(),
+         kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh))),
+         Oh = (0, ob.b)();
+       return (0, lh.jsx)("div", {
+         className: Zh()("TopRightIcons TouchInGame", {
+           Column: bh
+         }),
+         children: Vh.map((hh => {
+           const bh = kh.indexOf(hh);
+           return [(0, lh.jsx)(fb, {
+             id: hh,
+             hidden: Bh,
+             parked: bh < 0 ? void 0 : bh,
+             unslotted: Bh.has(hh) && xh.has(hh)
+           }, hh), "settings" === hh && Oh && (0, lh.jsx)("div", {
+             className: "TopRightIcon TopRightPlayerList",
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L259-L261` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L504-L506) · [Before (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L259-L261)

```diff
-         player: fZ,
-         isOwnProfile: QZ,
-         onSettled: sZ
+         social: bh,
+         hidden: Bh,
+         moved: xh
```

#### 26. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L263-L291` → after: `L508-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L508-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L508-L578) · [Before (L263-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L263-L291)

```diff
-       const GZ = (0, KZ.usePlayerAchievements)((0, KZ.getPlayerAchievementsRequest)(fZ)),
-         pZ = (0, aZ.useRef)({
-           name: fZ.name,
-           state: GZ
-         }),
-         gZ = pZ.current,
-         IZ = "loaded" === gZ.state.status && gZ.name !== fZ.name;
-       ("loaded" === GZ.status || "failed" === GZ.status && !IZ) && (pZ.current = {
-         name: fZ.name,
-         state: GZ
-       });
-       const CZ = pZ.current.state,
-         qZ = "loading" !== CZ.status;
-       return (0, aZ.useEffect)((() => {
-         qZ && sZ()
-       }), [qZ, sZ]), (0, vZ.jsx)(SZ, {
- ... (13 more removed lines; see GitHub link above)
+       const Vh = Lh.R.filter((hh => bh || "social" !== hh)),
+         kh = Vh.filter((hh => Bh.has(hh) && !xh.has(hh)));
+       return (0, lh.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Wb("menuRow"),
+         children: Vh.map((hh => {
+           const bh = kh.indexOf(hh);
+           return (0, lh.jsxs)("div", {
+             className: Zh()("SecondaryButton LeftMenuButton", Ob.r[hh], {
+               HudPreviewGhost: Bh.has(hh),
+               [kb.e]: bh >= 0
+             }),
+             style: bh < 0 ? void 0 : {
+               "--parked": bh
+             },
+             ...Wb(hh),
+ ... (55 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L293-L294` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L580-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L580-L581) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L293-L294)

```diff
-           }(fZ, QZ ? rZ.c : null, ZZ)
-         }
+           })
+         })
```

#### 28. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L301-L304` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L603) · [Before (L301-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L301-L304)

```diff
-         state: QZ,
-         isOwnProfile: aZ,
-         onClaim: sZ,
-         onSeeAll: pZ
+         ghost: bh
```

#### 29. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L308-L330` → after: `L607-L646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L607-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L607-L646) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L308-L330)

```diff
-       } = (0, GZ.J)(), rZ = (0, nZ.c)(), NZ = "loaded" === QZ.status ? QZ.response.achView : void 0;
-       if (null === NZ || NZ && !(0, JZ.t)(NZ, aZ)) return null;
-       const gZ = "loaded" === QZ.status && aZ ? QZ.response.achOwnClaimable : null;
-       return (0, vZ.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, vZ.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: yZ("achievements:tab")
-         }), "loading" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === QZ.status && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: yZ("achievements:loadFailed")
-         }), NZ && ((null !== (fZ = NZ.achXp) && void 0 !== fZ ? fZ : 0) > 0 || (0, JZ.p)(NZ) ? (0, vZ.jsx)(LZ, {
-           view: NZ,
-           isOwnProfile: aZ,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, xh.D)();
+       return (0, lh.jsx)("div", {
+         className: Zh()("EffectInfosWrapper", {
+           HudPreviewGhost: bh
+         }),
+         ...Wb("effects"),
+         children: wb.map((hh => {
+           let {
+             icon: bh,
+             labelKey: xh,
+             level: Vh,
+             leftMs: kh
+           } = hh;
+           return (0, lh.jsxs)("div", {
+             className: "EffectInfo",
+             children: [(0, lh.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L337-L341` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L676-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L676-L684) · [Before (L337-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L337-L341)

```diff
-         view: QZ,
-         isOwnProfile: yZ,
-         claim: rZ,
-         onClaim: NZ,
-         onSeeAll: gZ
+         presence: bh,
+         portraitPhone: Bh,
+         hidden: Vh,
+         actionButtons: kh,
+         joystickFixed: Oh,
+         keysAbove: vh,
+         auraBar: nh,
+         moved: oh,
+         newHud: Th = !1
```

#### 31. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L344-L346` → after: `L687-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L687-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L687-L704) · [Before (L344-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L344-L346)

```diff
-         t: IZ,
-         selectedLanguage: CZ
-       } = (0, GZ.J)(), [KZ, uZ] = (0, aZ.useState)(!1), qZ = (0, hZ.g)(QZ.achShowcase), nZ = (0, JZ.l)(QZ), cZ = (0, JZ.h)(nZ.length), bZ = (0, JZ.c)(QZ);
+         t: Hh
+       } = (0, xh.D)(), {
+         faces: th,
+         items: fh
+       } = bh, Xh = hh => ({
+         HudPreviewGhost: (0, sh.I)(hh, Th).some((hh => Vh.has(hh)))
+       }), Kh = (0, lh.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, lh.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, lh.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, lh.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: Hh("hudLayout:previewGameName")
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L348-L363` → after: `L706-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L706-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L706-L714) · [Before (L348-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L348-L363)

```diff
-         className: "PlayerProfileAchievementsBody",
-         children: [sZ.c && (0, vZ.jsx)(pZ.b, {
-           level: (0, sZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0),
-           totalXp: yZ ? QZ.achXp : void 0
-         }), rZ && (0, vZ.jsx)(AZ, {
-           claim: rZ,
-           onClaim: NZ
-         }), (qZ.length > 0 || yZ) && (0, vZ.jsxs)("div", {
-           className: "PlayerProfileAchievementsPennant",
-           children: [(0, vZ.jsx)(hZ.c, {
-             showcase: qZ,
-             showsEmptySlots: yZ,
-             onPick: gZ
-           }), yZ && 0 === qZ.length && (0, vZ.jsx)("div", {
-             className: "PlayerProfileAchievementsNote",
-             children: IZ("achievements:showcaseHint")
+         className: Zh()("InGameUi HudPreviewInGameUi", {
+           [Cb.c]: Th
+         }),
+         children: [Th && (0, lh.jsxs)("div", {
+           className: ib.s,
+           children: [Kh, (0, lh.jsx)(Kb, {
+             social: Wh.featureFlags.useSocialFeatures,
+             hidden: Vh,
+             moved: oh
```

#### 33. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L365-L375` → after: `L716-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L716-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L716-L787) · [Before (L365-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L365-L375)

```diff
-         }), nZ.length > 0 && (0, vZ.jsx)("div", {
-           className: "PlayerProfileAchievementsSets",
-           children: (KZ ? nZ : nZ.slice(0, cZ)).map((ZZ => (0, vZ.jsxs)("div", {
-             className: "PlayerProfileAchievementsSet",
-             children: [(0, vZ.jsx)("span", {
-               className: "PlayerProfileAchievementsSetName",
-               children: (0, oZ.z)(IZ, ZZ.achScope)
-             }), (0, vZ.jsx)(zZ.c, {
-               value: ZZ.achUnlocked,
-               target: ZZ.achTotal,
-               compact: !0
+         }), !Th && (0, lh.jsx)("div", {
+           className: "InGameHeaderContainer Touchscreen",
+           children: Kh
+         }), (0, lh.jsx)("div", {
+           className: "TopLeftElements",
+           children: (0, lh.jsx)("div", {
+             className: "InGameHeaderAndChat",
+             children: (0, lh.jsxs)("div", {
+               className: Zh()("Chat", {
+                 MinTouchText: Th
+               }),
+               children: [(0, lh.jsx)("div", {
+                 className: "ChatMessages HideScrollbar",
+                 children: [Hh("hudLayout:previewChatLine"), Hh("hudLayout:previewChatJoined", {
+                   name: "Arthur"
+                 }), Hh("hudLayout:previewChatJoined", {
+ ... (56 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L388-L408` → after: `L790-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L790-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L790-L1029) · [Before (L388-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L388-L408)

```diff
-         }), bZ.length > 0 && (0, vZ.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, vZ.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: IZ("achievements:latest")
-           }), bZ.map(((ZZ, fZ) => {
-             var QZ;
-             return (0, vZ.jsx)(hZ.d, {
-               unlock: ZZ,
-               onPick: () => {
-                 gZ(ZZ.achKey)
-               }
-             }, null !== (QZ = ZZ.achKey) && void 0 !== QZ ? QZ : `secret${fZ}`)
-           }))]
-         }), (0, vZ.jsx)("button", {
-           type: "button",
- ... (5 more removed lines; see GitHub link above)
+         }), (0, lh.jsx)("div", {
+           className: "HudPreviewCrosshair"
+         }), (0, lh.jsx)("div", {
+           className: "TouchInteractHit HudPreviewInteract",
+           children: (0, lh.jsxs)("div", {
+             className: "TouchInteractKey",
+             ...Wb("interact"),
+             children: [(0, lh.jsx)("div", {
+               className: "TouchInteractIcon",
+               children: (0, lh.jsx)(Nh.b, {
+                 name: "hand-back-point-up"
+               })
+             }), (0, lh.jsx)("div", {
+               children: Hh("hudLayout:previewInteract")
+             })]
+           })
+ ... (224 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L412-L424` → after: `L1033-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1033-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1033-L1047) · [Before (L412-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L412-L424)

```diff
-   },
-   42620: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => CZ,
-       e: () => rZ,
-       h: () => IZ,
-       l: () => NZ,
-       p: () => pZ,
-       t: () => yZ
-     });
-     var aZ = QZ(42574),
-       sZ = QZ(4775),
-       GZ = QZ(4768);
+     var Ib = Bh(1384),
+       Jb = Bh(7399),
+       Sb = Bh(7406);
+     const ab = "HudPreviewDoc",
+       Nb = {
+         hotbar: "TouchHotbar",
+         keysAbove: "TouchHotbarKeysAbove",
+         bagOnly: "TouchHotbarBagOnly",
+         hasShop: "TouchHotbarHasShop",
+         hasBag: "TouchHotbarHasBag"
+       },
+       gb = new Set([ab, ...Object.values(Nb), ...Object.values(Sb.d)]),
+       Fb = new Set(Lh.y.map(Ob.H)),
+       sb = new Set(Ob.k),
+       qb = 'style, link[rel="stylesheet"]';
```

#### 36. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L426-L427` → after: `L1049-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1049-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1049-L1104) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L426-L427)

```diff
-     function pZ(ZZ) {
-       return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
+     function zb(hh, bh, Bh, xh) {
+       const Vh = new Map,
+         kh = new Set,
+         Oh = new URL(hh.baseURI).origin,
+         vh = bh => {
+           var Bh;
+           if ("LINK" !== bh.nodeName) return !0;
+           const xh = null === (Bh = bh.getAttribute("href")) || void 0 === Bh ? void 0 : Bh.trim();
+           if (!xh) return !1;
+           try {
+             return new URL(xh, hh.baseURI).origin === Oh
+           } catch {
+             return !1
+           }
+         };
+       let Zh = null;
+ ... (40 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L430-L432` → after: `L1107-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1107-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1107-L1111) · [Before (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L430-L432)

```diff
-     function yZ(ZZ, fZ) {
-       var QZ;
-       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
+     function cb(hh, bh, Bh) {
+       const xh = [...hh.documentElement.classList].filter((hh => !gb.has(hh) && !sb.has(hh))),
+         Vh = [...bh.documentElement.classList].filter((hh => sb.has(hh))),
+         kh = [ab, Nb.hotbar, Nb.hasShop, Nb.hasBag, ...Object.values(Sb.d)];
+       "above" === Bh ? kh.push(Nb.keysAbove) : "bagOnly" === Bh && kh.push(Nb.bagOnly), bh.documentElement.className = [...xh, ...kh, ...Vh].join(" ")
```

#### 38. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L435-L451` → after: `L1116-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1116-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1116-L1133) · [Before (L435-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L435-L451)

```diff
-     function rZ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const aZ of ZZ) {
-         const ZZ = QZ.getDefinition(aZ);
-         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
-       }
-       if (0 === pZ.length && 0 === yZ.length) return null;
-       const NZ = new Set(yZ);
-       return {
-         keys: pZ,
-         xp: rZ,
-         inGames: yZ.length,
-         inGameScope: 1 === NZ.size ? [...NZ][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function eb(hh, bh, Bh, xh, Vh) {
+       let kh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Oh = (0, Lh.C)(Bh, xh, "joystick"),
+         vh = (0, Ob.L)((0, Ob._)(Bh, xh, Vh), xh),
+         Zh = vh.classes.filter((hh => !Fb.has(hh))),
+         Rh = bh.documentElement,
+         nh = Bh.hudLayouts[xh].hudSafe,
+         oh = (0, Ob.O)(nh, window.innerWidth, window.innerHeight, Gb(), nh ? (0, Ob.$)(bh) : 0);
+       (0, Ob.db)({
+         ...vh,
+         classes: Zh
+       }, {
+         vars: Rh,
+         safe: Rh,
+         classes: Rh
+       }), Rh.style.setProperty("--preview-joystick-shift-left", `${oh[3]}px`), Rh.style.setProperty("--preview-joystick-shift-bottom", `${oh[2]}px`), Rh.style.setProperty("--preview-joystick-scale", String(Oh[2])), (0, Jb.h)(Rh, bh, Bh, xh, kh);
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L454-L455` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1136-L1137) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L454-L455)

```diff
-     function NZ(ZZ) {
-       return ZZ.achSets.filter((ZZ => ZZ.achScope !== sZ.pb && ZZ.achUnlocked > 0)).sort(((ZZ, fZ) => fZ.achUnlocked - ZZ.achUnlocked || fZ.achUnlocked / fZ.achTotal - ZZ.achUnlocked / ZZ.achTotal))
+     function Gb() {
+       return (0, Ob.X)(oh.d.get("notchSize"), window.innerWidth, window.innerHeight)
```

#### 40. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L460` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1141) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L460)

```diff
-       return ZZ > gZ + 1 ? gZ : ZZ
+       return (0, Ob.z)(Gb(), (0, Ob.$)(hh))
```

#### 41. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L463-L464` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1144-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1144-L1154) · [Before (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L463-L464)

```diff
-     function CZ(ZZ) {
-       return ZZ.achRecent.filter((fZ => null === fZ.achKey || !ZZ.achShowcase.includes(fZ.achKey)))
+     function Pb(hh, bh, Bh) {
+       const xh = hh.documentElement.style,
+         Vh = (0, Ob.V)(bh),
+         kh = xh.getPropertyValue(Vh);
+       try {
+         return Bh((hh => {
+           xh.setProperty(Vh, String(hh))
+         }))
+       } finally {
+         "" === kh ? xh.removeProperty(Vh) : xh.setProperty(Vh, kh)
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L486-L495` → after: `L1157-L2993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L1157-L2993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L1157-L2993) · [Before (L486-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L486-L495)

```diff
-     function zZ(ZZ) {
-       let {
-         tabs: fZ,
-         value: QZ,
-         onChange: aZ,
-         ariaLabel: zZ,
-         reselectable: hZ,
-         rowRef: oZ,
-         swipeable: nZ = !1,
-         dropdown: JZ = !1
+     function rb(hh, bh) {
+       const [Bh, xh] = Pb(hh, "hotbar", (bh => {
+         const Bh = Bh => {
+           var xh, Vh;
+           return bh(Bh), null !== (xh = null === (Vh = hh.querySelector(".HotBarGameItemsContainer")) || void 0 === Vh ? void 0 : Vh.getBoundingClientRect().width) && void 0 !== xh ? xh : 0
+         };
+         return [Bh(1), Bh(Lh.h)]
+       }));
+       return Bh <= 0 ? Lh.h : Math.min(Lh.h, Math.max(1, Math.floor(xh / Bh / bh + 1e-6) * bh))
+     }
+     const Ub = 3,
+       Ab = .5,
+       Mb = hh => hh.right - hh.left;
+     const Eb = (hh, bh) => Math.abs((0, Uh.b)(hh).x - (0, Uh.b)(bh).x) + Math.abs((0, Uh.b)(hh).y - (0, Uh.b)(bh).y) + Math.abs(Mb(hh) - Mb(bh));
+ 
+     function ub(hh, bh, Bh, xh, Vh) {
+ ... (1821 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L497-L523` → after: `L2995-L3143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2995-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L2995-L3143) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L497-L523)

```diff
-       const cZ = (0, GZ.useRef)(null),
-         bZ = null !== oZ && void 0 !== oZ ? oZ : cZ,
-         {
-           tabs: AZ,
-           body: WZ,
-           pageTabs: SZ
-         } = (0, GZ.useContext)(rZ.f);
-       (0, NZ.h)(WZ, nZ && null !== AZ, (ZZ => {
-         const sZ = fZ.findIndex((ZZ => ZZ.value === QZ)),
-           GZ = fZ[sZ + ZZ];
-         void 0 !== GZ && aZ(GZ.value)
-       }));
-       const LZ = (0, vZ.o)(CZ.r),
-         eZ = fZ.length > 1 && (LZ || JZ || SZ),
-         MZ = SZ && fZ.length < 2;
-       if ((0, KZ.d)(bZ, {
- ... (11 more removed lines; see GitHub link above)
+       const {
+         t: Wh
+       } = (0, xh.D)(), Th = (0, Xh.e)(bh), [Hh, th] = (0, Vh.useState)(!1), [Kh, mh] = (0, Vh.useState)("controls:clickToEnterNewBinding"), [wh, Ch] = (0, Vh.useState)(null), [ih, Yh] = (0, Vh.useState)(null), Qh = (0, Vh.useRef)(null);
+       (0, Vh.useEffect)((() => {
+         Hh && Qh.current && Qh.current.focus()
+       }), [Hh]);
+       const Lh = kh.A[bh].filter((hh => Oh.h[hh]));
+       let ph = null;
+       const dh = [],
+         Ih = vh.flatMap((hh => {
+           var bh, Bh;
+           return null !== (bh = null === (Bh = kh.g.find((bh => bh.id === hh))) || void 0 === Bh ? void 0 : Bh.actions) && void 0 !== bh ? bh : []
+         }));
+       for (const xh of Ih) {
+         if (xh === bh) continue;
+         const hh = kh.A[xh];
+ ... (133 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L525-L528` → after: `L3145-L3146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3145-L3146) · [Before (L525-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L525-L528)

```diff
-             className: "MenuBarTabIcon",
-             children: (0, qZ.jsx)(yZ.d, {
-               icon: ZZ.icon
-             })
+             className: "FeaturedSettingsEntryTitle",
+             children: xh
```

#### 45. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L530-L531` → after: `L3148-L3149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3148-L3149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3148-L3149) · [Before (L530-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L530-L531)

```diff
-             className: "MenuBarTabLabel",
-             children: ZZ.label
+             className: "FeaturedSettingsEntrySub",
+             children: Oh
```

#### 46. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L533-L556` → after: `L3151-L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3151-L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3151-L3153) · [Before (L533-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L533-L556)

```diff
-         }),
-         ariaLabel: ZZ.label
-       })));
-       return (0, pZ.createPortal)((0, qZ.jsxs)("div", {
-         ref: bZ,
-         className: sZ()({
-           MenuBarTabsDropdown: eZ,
-           MenuBarTabs: !eZ
-         }),
-         children: [eZ && (0, qZ.jsx)(gZ.c, {
-           options: XZ,
-           value: QZ,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: ZZ => {
-             aZ(ZZ.value)
- ... (8 more removed lines; see GitHub link above)
+         }), (0, kh.jsx)("span", {
+           className: "FeaturedSettingsEntryChevron",
+           children: "\u25be"
```

#### 47. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L558-L559` → after: `L3155-L3156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3155-L3156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3155-L3156) · [Before (L558-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L558-L559)

```diff
-       }), AZ)
-     }
+       })
+     }))
```

#### 48. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L561` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3158) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L561)

```diff
-   39635: (ZZ, fZ, QZ) => {
+   13675: (hh, bh, Bh) => {
```

#### 49. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L563` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3160) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L563)

```diff
-       d: () => sZ
+       e: () => Oh
```

#### 50. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L565` → after: `L3162-L3164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3162-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3162-L3164) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L565)

```diff
-     var aZ = QZ(74);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(1364);
```

#### 51. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L569-L586` → after: `L3168-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3168-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3168-L3218) · [Before (L569-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L569-L586)

```diff
-         attached: fZ = !0,
-         onWheel: QZ
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const sZ = (0, aZ.useRef)(QZ);
-       sZ.current = QZ, (0, aZ.useEffect)((() => {
-         if (!fZ) return;
-         const QZ = ZZ.current;
- 
-         function aZ(ZZ) {
-           var fZ;
-           null === (fZ = sZ.current) || void 0 === fZ || fZ.call(sZ), Math.abs(ZZ.deltaY) <= Math.abs(ZZ.deltaX) || QZ.scrollWidth <= QZ.clientWidth || (ZZ.preventDefault(), QZ.scrollLeft += ZZ.deltaY)
-         }
-         return QZ.addEventListener("wheel", aZ, {
-           passive: !1
-         }), () => {
-           QZ.removeEventListener("wheel", aZ)
- ... (2 more removed lines; see GitHub link above)
+         label: bh,
+         value: Bh,
+         swatches: xh,
+         customLabel: Oh,
+         onChange: vh
+       } = hh;
+       const Zh = !xh.some((hh => hh.colour === Bh));
+       return (0, kh.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, kh.jsx)("div", {
+           className: "SliderText",
+           children: bh
+         }), (0, kh.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": bh,
+ ... (35 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L589` → after: `L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3221) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L589)

```diff
-   39617: (ZZ, fZ, QZ) => {
+   10949: (hh, bh, Bh) => {
```

#### 53. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L591-L592` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3223) · [Before (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L591-L592)

```diff
-       d: () => pZ,
-       e: () => yZ,
+       b: () => Xh,
```

#### 54. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L594` → after: `L3225-L3226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3225-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3225-L3226) · [Before (L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L594)

```diff
-       j: () => rZ
+       i: () => Kh,
+       m: () => Ch
```

#### 55. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L596-L602` → after: `L3228-L3261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3228-L3261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3228-L3261) · [Before (L596-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L596-L602)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(92);
-     const GZ = (0, aZ.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
+     var xh = Bh(52),
+       Vh = Bh(10954),
+       kh = Bh(7290),
+       Oh = Bh(1815),
+       vh = Bh(5662),
+       Zh = Bh(1326),
+       Rh = Bh.n(Zh),
+       nh = Bh(19),
+       oh = Bh(2129),
+       Wh = Bh(1804),
+       Th = Bh(2374),
+       Hh = Bh(10945),
+       th = Bh(10981),
+       fh = Bh(1364);
+ 
+     function Xh(hh) {
+ ... (18 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L604-L608` → after: `L3263-L3288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3263-L3288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3263-L3288) · [Before (L604-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L604-L608)

```diff
-         pageTabs: !1
-       }),
-       pZ = (0, aZ.createContext)((() => {
-         console.warn("useMenuBarHidden outside EverythingMenu")
-       }));
+         children: [(0, fh.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, fh.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, fh.jsx)(kh.c, {
+               className: "SettingsCheckbox",
+               checked: xh,
+               disabled: Zh,
+               onChange: () => {}
+             })
+           }), (0, fh.jsxs)("div", {
+             className: "CheckboxText",
+             children: [bh, Vh && (0, fh.jsx)("span", {
+               onClick: hh => hh.stopPropagation(),
+               children: (0, fh.jsx)(Oh.b, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (10 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L612` → after: `L3292-L3309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3292-L3309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3292-L3309) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L612)

```diff
-         children: fZ
+         name: bh,
+         onChange: Bh,
+         min: Vh,
+         max: kh,
+         step: vh,
+         initValue: Zh,
+         circleInfoText: nh,
+         format: oh,
+         formatLabel: Wh = oh,
+         className: Th,
+         padStep: Hh,
+         disabled: th = !1,
+         selectableMax: Xh,
+         cappedNote: Kh,
+         cappedNoteOnPush: mh = !1,
+         note: wh,
+ ... (2 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L614-L615` → after: `L3311-L3362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3311-L3362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3311-L3362) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L614-L615)

```diff
-       const QZ = (0, aZ.useContext)(GZ).page;
-       return null === QZ ? null : (0, sZ.createPortal)(fZ, QZ)
+       const [Yh, Qh] = (0, xh.useState)(Zh), Lh = (0, xh.useRef)(Zh), [ph, dh] = (0, xh.useState)(!1);
+       (0, xh.useEffect)((() => {
+         Zh !== Lh.current && dh(!1), Lh.current = Zh, Qh(Zh)
+       }), [Zh]), (0, xh.useEffect)((() => {
+         dh(!1)
+       }), [Xh]);
+       const Ih = void 0 !== Xh && Xh < kh,
+         Jh = Ih ? {
+           "--slider-selectable": (Xh - Vh) / (kh - Vh)
+         } : void 0,
+         Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
+         ah = (0, fh.jsxs)("div", {
+           className: "SliderText",
+           children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: nh
+ ... (36 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L619-L624` → after: `L3367-L3368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3367-L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3367-L3368) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L619-L624)

```diff
-       const fZ = (0, aZ.useContext)(pZ);
-       (0, aZ.useLayoutEffect)((() => {
-         if (ZZ) return fZ((ZZ => ZZ + 1)), () => {
-           fZ((ZZ => ZZ - 1))
-         }
-       }), [ZZ, fZ])
+       var bh;
+       return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
```

#### 60. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L636` → after: `L3373-L3388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3373-L3388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3373-L3388) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L636)

```diff
-         icon: fZ
+         value: bh,
+         min: Bh,
+         max: kh,
+         step: Oh,
+         onChange: vh,
+         orientation: Zh,
+         reverse: Rh,
+         setIsChanging: nh,
+         tooltip: oh,
+         labels: Wh,
+         handleLabel: Th,
+         format: Xh,
+         onChangeStart: Kh,
+         onChangeComplete: lh,
+         padStep: Ch,
+         disabled: ih = !1
```

#### 61. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L638-L660` → after: `L3390-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3390-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3390-L3407) · [Before (L638-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L638-L660)

```diff
-       return "string" === typeof fZ ? (0, sZ.jsx)(aZ.d, {
-         name: fZ
-       }) : (0, sZ.jsx)(fZ, {})
-     }
-   },
-   10958: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       h: () => IZ
-     });
-     var aZ = QZ(74);
-     const sZ = "data-tab-swipe-ignore",
-       GZ = {
-         [sZ]: ""
-       },
-       pZ = 60,
- ... (7 more removed lines; see GitHub link above)
+       const Yh = (0, xh.useRef)(null),
+         Qh = (0, xh.useRef)(null);
+       (0, xh.useLayoutEffect)((() => {
+         var hh, bh, Bh;
+         const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
+         null === xh || void 0 === xh || xh.setAttribute("data-pad-slider", ""), null === xh || void 0 === xh || xh.setAttribute("data-pad-focusable", ""), null === xh || void 0 === xh || null === (Bh = xh.querySelector(".rangeslider__handle")) || void 0 === Bh || Bh.setAttribute( … [truncated]
+       }), []), (0, xh.useLayoutEffect)((() => {
+         var hh, bh;
+         ih ? null === (hh = Qh.current) || void 0 === hh || hh.setAttribute("aria-disabled", "true") : null === (bh = Qh.current) || void 0 === bh || bh.removeAttribute("aria-disabled")
+       }), [ih]);
+       const Lh = Math.max(wh(Oh), wh(Bh)),
+         ph = hh => {
+           if (hh >= kh) return kh;
+           if (hh <= Bh) return Bh;
+           const bh = Number((Math.round((hh - Bh) / Oh) * Oh + Bh).toFixed(Lh));
+           return Math.min(kh, Math.max(Bh, bh))
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L663-L664` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3410) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L663-L664)

```diff
-         if (!fZ || null === QZ) return;
-         let aZ = null;
+         if (!hh) return;
```

#### 63. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L666-L673` → after: `L3412-L3428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3412-L3428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3412-L3428) · [Before (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L666-L673)

```diff
-             aZ = null;
-             const fZ = ZZ.touches[0];
-             1 !== ZZ.touches.length || !(ZZ.target instanceof Element) || fZ.clientX < NZ || fZ.clientX > window.innerWidth - NZ || null !== ZZ.target.closest(gZ) || (aZ = {
-               x: fZ.clientX,
-               y: fZ.clientY,
-               time: ZZ.timeStamp,
-               target: ZZ.target
-             })
+           var bh;
+           mh.has(hh.key) && (null === (bh = dh.current) || void 0 === bh || bh.call(dh))
+         };
+         return hh.addEventListener("keyup", bh), () => {
+           hh.removeEventListener("keyup", bh)
+         }
+       }), []);
+       const Ih = (0, xh.useRef)(null),
+         Jh = (0, xh.useRef)((() => {}));
+       Jh.current = () => {
+         null === nh || void 0 === nh || nh(!1), null === lh || void 0 === lh || lh()
+       }, (0, xh.useLayoutEffect)((() => {
+         const hh = Ih.current,
+           bh = Yh.current;
+         let Bh = !1;
+         const xh = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L676-L687` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3431) · [Before (L676-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L676-L687)

```diff
-             const fZ = aZ;
-             if (aZ = null, null === fZ || ZZ.touches.length > 0 || ZZ.timeStamp - fZ.time > rZ) return;
-             const GZ = ZZ.changedTouches[0],
-               NZ = GZ.clientX - fZ.x,
-               gZ = GZ.clientY - fZ.y;
-             Math.abs(NZ) >= pZ && Math.abs(NZ) >= yZ * Math.abs(gZ) && ! function(ZZ, fZ) {
-               for (let QZ = ZZ; null !== QZ && QZ !== fZ; QZ = QZ.parentElement)
-                 if (QZ.scrollWidth > QZ.clientWidth + 1) {
-                   const ZZ = getComputedStyle(QZ).overflowX;
-                   if ("auto" === ZZ || "scroll" === ZZ) return !0
-                 } return !1
-             }(fZ.target, QZ) && sZ.current(NZ < 0 ? 1 : -1)
+             Bh = Array.from(hh.touches).some((hh => hh.target instanceof Node && bh.contains(hh.target))), "touchcancel" !== hh.type || Bh || xh()
```

#### 65. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L690` → after: `L3434-L3437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3434-L3437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3434-L3437) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L690)

```diff
-             aZ = null
+             Bh || document.hasFocus() || xh()
+           },
+           Oh = hh => {
+             Bh || hh.buttons !== 1 << [0, 2, 1][hh.button] || xh()
```

#### 66. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L692-L699` → after: `L3439-L3457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3439-L3457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3439-L3457) · [Before (L692-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L692-L699)

```diff
-         return QZ.addEventListener("touchstart", GZ, {
-           passive: !0
-         }), QZ.addEventListener("touchend", IZ, {
-           passive: !0
-         }), QZ.addEventListener("touchcancel", CZ, {
-           passive: !0
-         }), () => {
-           QZ.removeEventListener("touchstart", GZ), QZ.removeEventListener("touchend", IZ), QZ.removeEventListener("touchcancel", CZ)
+         return bh.addEventListener("touchstart", Vh, !0), bh.addEventListener("touchend", Vh, !0), bh.addEventListener("touchcancel", Vh, !0), window.addEventListener("blur", kh), document.addEventListener("mousedown", Oh, !0), () => {
+           bh.removeEventListener("touchstart", Vh, !0), bh.removeEventListener("touchend", Vh, !0), bh.removeEventListener("touchcancel", Vh, !0), window.removeEventListener("blur", kh), document.removeEventListener("mousedown", Oh, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Sh = (0, xh.useRef)(!1);
+       return (0, Hh.c)(Qh, {
+         adjust: hh => {
+           if (ih) return;
+           const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
+             Vh = ph(bh + hh * xh * (Rh ? -1 : 1));
+           Vh !== bh && (null === Kh || void 0 === Kh || Kh(), vh(Vh), null === lh || void 0 === lh || lh())
+         },
+         setFraction: hh => {
+           if (ih) return;
+           const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
+           xh !== bh && (Sh.current || (Sh.current = !0, null === Kh || void 0 === Kh || Kh()), vh(xh))
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L701` → after: `L3459-L3533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3459-L3533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3459-L3533) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L701)

```diff
-       }), [ZZ, fZ])
+       }), (0, fh.jsx)("div", {
+         ref: Yh,
+         style: {
+           display: "contents"
+         },
+         ...th.c,
+         children: (0, fh.jsx)(Vh.e, {
+           ref: Ih,
+           value: bh,
+           min: Bh,
+           max: kh,
+           step: Oh,
+           onChange: (hh, bh) => {
+             if ("keydown" !== bh.type) {
+               if ("mousemove" === bh.type && 0 === bh.buttons) return void Ih.current.handleEnd();
+               if (Ih.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L704` → after: `L3536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3536) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L704)

```diff
-   13541: (ZZ, fZ, QZ) => {
+   13409: (hh, bh, Bh) => {
```

#### 69. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L707` → after: `L3539-L3543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3539-L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3539-L3543) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L707)

```diff
-       f: () => rZ
+       g: () => fh,
+       h: () => nh,
+       j: () => Kh,
+       m: () => mh,
+       q: () => Wh
```

#### 70. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L709-L716` → after: `L3545-L3726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3545-L3726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3545-L3726) · [Before (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L709-L716)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(1756),
-       GZ = QZ(116);
-     const pZ = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var xh = Bh(2226),
+       Vh = Bh(7411);
+     const kh = hh => hh >= 56320 && hh <= 57343,
+       Oh = hh => hh >= 55296 && hh <= 56319,
+       vh = (hh, bh) => bh >= 2 && kh(hh.charCodeAt(bh - 1)) && Oh(hh.charCodeAt(bh - 2)) ? bh - 2 : Math.max(0, bh - 1),
+       Zh = (hh, bh) => {
+         let Bh;
+         var xh, Vh;
+         return Bh = hh.start !== hh.end ? bh < 0 ? hh.start : hh.end : bh < 0 ? vh(hh.value, hh.start) : (xh = hh.value, (Vh = hh.start) + 1 < xh.length && Oh(xh.charCodeAt(Vh)) && kh(xh.charCodeAt(Vh + 1)) ? Vh + 2 : Math.min(xh.length, Vh + 1)), {
+           value: hh.value,
+           start: Bh,
+           end: Bh
+         }
+       },
+       Rh = ["text", "search", "url", "email", "tel", "password", "number"],
+       nh = hh => !(!(0, Vh.i)(hh) || hh.isContentEditable || hh.hasAttribute("data-pad-no-osk")) && (hh instanceof HTMLTextAreaElement || hh instanceof HTMLInputElement && Rh.includes(hh.type)),
+ ... (166 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L718-L721` → after: `L3728-L3730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3728-L3730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3728-L3730) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L718-L721)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       th = function(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         Th(hh, bh, Bh), Hh(hh, bh, Bh), Wh(hh, 0 === Bh ? new MouseEvent("click", oh(bh, 0, 0)) : new MouseEvent("contextmenu", oh(bh, 2, 0)))
```

#### 72. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L723-L726` → after: `L3732-L3780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3732-L3780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3732-L3780) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L723-L726)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       fh = function(hh, bh, Bh) {
+         let {
+           leaveBelow: xh = null,
+           enterBelow: Vh = null
+         } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+         if (hh !== bh) {
+           if (null !== hh && void 0 !== hh && hh.isConnected) {
+             const Vh = {
+               ...oh(Bh, 0, 0),
+               relatedTarget: bh
+             };
+             Wh(hh, new PointerEvent("pointerout", Vh)), Wh(hh, new MouseEvent("mouseout", Vh));
+             const kh = hh => !!bh && hh.contains(bh) || !!xh && hh.contains(xh);
+             for (let bh = hh; bh && !kh(bh); bh = bh.parentElement) Wh(bh, new PointerEvent("pointerleave", {
+               ...Vh,
+               bubbles: !1
+ ... (33 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L728-L731` → after: `L3782-L3787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3782-L3787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3782-L3787) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       mh = ".Dropdown-root.is-open",
+       wh = hh => {
+         const bh = hh.querySelector(".Dropdown-control");
+         return (0, Zh.f)((() => {
+           Kh(bh)
+         })), bh
```

#### 74. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L733-L736` → after: `L3789-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3789-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3789-L3795) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       lh = hh => {
+         var bh;
+         const Bh = null !== (bh = hh.closest(mh)) && void 0 !== bh ? bh : hh.querySelector(mh);
+         return Bh ? wh(Bh) : null
+       },
+       Ch = hh => {
+         for (const bh of document.querySelectorAll(mh)) bh.contains(hh) || wh(bh)
```

#### 75. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L738-L741` → after: `L3797-L3800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3797-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3797-L3800) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       ih = hh => null !== hh.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       Yh = hh => {
+         const bh = hh ? document.elementFromPoint(hh.x, hh.y) : null;
+         return !(null === bh || void 0 === bh || !bh.closest("[data-pad-repeat]"))
```

#### 76. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L743-L746` → after: `L3802-L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3802-L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3802-L3804) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       Qh = hh => {
+         var bh;
+         return null !== (bh = [...hh.querySelectorAll("[data-pad-back]")].find(vh.p)) && void 0 !== bh ? bh : null
```

#### 77. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L748-L751` → after: `L3806-L3808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3806-L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3806-L3808) · [Before (L748-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       Lh = hh => {
+         const bh = Qh(hh);
+         return !!bh && (Kh(bh), !0)
```

#### 78. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L753-L756` → after: `L3810-L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3810-L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3810-L3812) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       ph = hh => {
+         var bh, Bh, xh, Vh;
+         return null !== (bh = null !== (Bh = null !== (xh = hh.getAttribute("data-pad-key")) && void 0 !== xh ? xh : hh.getAttribute("href")) && void 0 !== Bh ? Bh : null === (Vh = hh.querySelector("a[href]")) || void 0 === Vh ? void 0 : Vh.getAttribute("href")) && void 0 !== bh  … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L758` → after: `L3814-L3851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3814-L3851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3814-L3851) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L758)

```diff
-     };
+   },
+   10945: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => kh,
+       c: () => Oh
+     });
+     var xh = Bh(52);
+     const Vh = new WeakMap,
+       kh = hh => {
+         var bh;
+         const Bh = hh.closest("[data-pad-slider]");
+         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
+       },
+       Oh = (hh, bh) => {
+         const Bh = (0, xh.useRef)(bh);
+         Bh.current = bh, (0, xh.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L761` → after: `L3854-L3858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3854-L3858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3854-L3858) · [Before (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L761)

```diff
-       return (0, GZ.isMobile)() && "function" === typeof navigator.vibrate
+       xh = performance.now()
+     }
+ 
+     function kh() {
+       return xh
```

#### 81. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L784` → after: `L3861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3861) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L784)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   13664: (hh, bh, Bh) => {
```

#### 82. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L786` → after: `L3863-L3866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3863-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3863-L3866) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L786)

```diff
-       b: () => aZ
+       b: () => Vh,
+       f: () => Oh,
+       j: () => vh,
+       k: () => Zh
```

#### 83. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L788` → after: `L3868-L3882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R3868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L3868-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/212.js#L3868-L3882) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/212.js#L788)

```diff
-     const aZ = 10
+     var xh = Bh(23);
+     const Vh = "touchSprintChanged";
+     let kh = !0;
+ 
+     function Oh() {
+       return kh
+     }
+ 
+     function vh(hh) {
+       hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
+     }
+ 
+     function Zh(hh, bh) {
+       return null !== hh && null !== bh && hh > bh
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/213.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/213.js#L2)

```diff
- export const ids = [213];
+ export const ids = [213, 296];
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L12` → after: `L4-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/213.js#L4-L788) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/213.js#L4-L12)

```diff
-   10964: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       encodeBinaryMessageWithMetricsCookies: () => sZ
-     });
-     var aZ = QZ(3493);
- 
-     function sZ(ZZ) {
-       return aZ.g.toBuffer(ZZ)
-     }
+   42519: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => fh,
+       c: () => Th,
+       g: () => th
+     });
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(5049),
+       Oh = Bh(42542),
+       vh = Bh(42566),
+       Zh = Bh(1467),
+       Rh = Bh(42527),
+       nh = Bh(42561),
+       oh = Bh(1364);
+ 
+ ... (769 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L5-L8` → after: `L5-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L5-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L5-L6) · [Before (L5-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/214.js#L5-L8)

```diff
-     QZ.r(fZ), QZ.d(fZ, {
-       BloxdDiscordSDK: () => qZ,
-       DiscordLoginCancelledError: () => uZ,
-       discordPopupTimeoutMs: () => vZ
+     Bh.d(bh, {
+       encodeBinaryMessageWithMetricsCookies: () => Vh
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L10-L141` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L8) · [Before (L10-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/214.js#L10-L141)

```diff
-     var aZ = QZ(459),
-       sZ = QZ(754),
-       GZ = QZ(1428),
-       pZ = QZ(1449),
-       yZ = QZ.n(pZ),
-       rZ = QZ(1514),
-       NZ = QZ(34),
-       gZ = QZ(472),
-       IZ = QZ(2509),
-       CZ = QZ(1782),
-       KZ = QZ(1521);
-     const vZ = 6e5;
-     class uZ extends Error {
-       constructor() {
-         super(...arguments), this.name = GZ.discordLoginCancelledErrorName
-       }
- ... (116 more removed lines; see GitHub link above)
+     var xh = Bh(4104);
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/214.js#L11) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/214.js#L144)

```diff
-       return ZZ instanceof aZ.e && 435 === ZZ.httpCode && !(0, IZ.e)(ZZ)
+       return xh.j.toBuffer(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/215.js#L4-L7)

```diff
-   11001: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => pZ,
-       f: () => yZ
+   11010: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       BloxdDiscordSDK: () => fh,
+       DiscordLoginCancelledError: () => th,
+       discordPopupTimeoutMs: () => Hh
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L9-L14` → after: `L10-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L10-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L10-L140) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/215.js#L9-L14)

```diff
-     var aZ = QZ(116);
-     const sZ = "AW-16469618203",
-       GZ = !(0, aZ.isMobileApp)();
- 
-     function pZ() {
-       GZ && window.gtag("config", sZ)
+     var xh = Bh(395),
+       Vh = Bh(741),
+       kh = Bh(1391),
+       Oh = Bh(1403),
+       vh = Bh.n(Oh),
+       Zh = Bh(1473),
+       Rh = Bh(34),
+       nh = Bh(419),
+       oh = Bh(2536),
+       Wh = Bh(1804),
+       Th = Bh(1480);
+     const Hh = 6e5;
+     class th extends Error {
+       constructor() {
+         super(...arguments), this.name = kh.discordLoginCancelledErrorName
+       }
+ ... (115 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L17-L192` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/215.js#L143-L144) · [Before (L17-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/215.js#L17-L192)

```diff
-     function yZ() {
-       GZ && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${sZ}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10995: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       BloxdFirebaseSdk: () => KZ
-     });
-     var aZ = QZ(1203),
-       sZ = QZ(6186),
-       GZ = QZ(11001),
-       pZ = QZ(128),
-       yZ = QZ(116),
-       rZ = QZ(2282),
- ... (160 more removed lines; see GitHub link above)
+     function Xh(hh) {
+       return hh instanceof xh.d && 435 === hh.httpCode && !(0, oh.e)(hh)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L4-L24) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   11004: (ZZ, fZ, QZ) => {
+   11026: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => vh,
+       i: () => Zh
+     });
+     var xh = Bh(1772),
+       Vh = Bh(87);
+     const kh = "AW-16469618203",
+       Oh = !(0, Vh.isMobileApp)() && !xh.c;
+ 
+     function vh() {
+       Oh && window.gtag("config", kh)
+     }
+ 
+     function Zh() {
+       Oh && (window.gtag ? window.gtag("event", "conversion", {
+ ... (5 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L26) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => bZ
+       BloxdFirebaseSdk: () => Th
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L18` → after: `L28-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L28-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L28-L34) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L8-L18)

```diff
-     var aZ = QZ(11006),
-       sZ = QZ(754),
-       GZ = QZ(472),
-       pZ = QZ(2333),
-       yZ = QZ(1756),
-       rZ = QZ(20),
-       NZ = QZ(1521),
-       gZ = QZ(143),
-       IZ = QZ(1509),
-       CZ = QZ(1559),
-       KZ = QZ(3146);
+     var xh = Bh(1167),
+       Vh = Bh(6229),
+       kh = Bh(11026),
+       Oh = Bh(93),
+       vh = Bh(87),
+       Zh = Bh(2280),
+       Rh = Bh(2874);
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L20-L92` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L36-L44) · [Before (L20-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L20-L92)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (57 more removed lines; see GitHub link above)
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var oh = Bh(2419),
+       Wh = Bh(2319);
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L94-L102` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L46-L47) · [Before (L94-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L94-L102)

```diff
-       constructor(ZZ, fZ, QZ) {
-         this.fetchCount = ZZ, this.subscribeToCount = fZ, this.onChange = QZ, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ZZ => {
-           this.set(ZZ)
-         })).catch((ZZ => {
-           console.error("Failed to follow the Discord Activity's participants:", ZZ)
-         }));
+       constructor() {}
+       static async setup() {
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L104-L105` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L49) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L104-L105)

```diff
-           const ZZ = await this.fetchCount();
-           null === this.count && (this.count = ZZ)
+           return await Th.setupInternal()
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L107` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L51) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", ZZ)
+           return console.error("Failed to setup Firebase SDK:", hh), null
```

#### 8. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L110-L133` → after: `L54-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L54-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L54-L109) · [Before (L110-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L110-L133)

```diff
-       getCount() {
-         return this.count
-       }
-       set(ZZ) {
-         ZZ !== this.count && (this.count = ZZ, this.onChange())
-       }
-     }
-     var oZ = QZ(2522);
-     class nZ {
-       constructor(ZZ) {
-         this.discordSdk = ZZ
-       }
-       async getSkus() {
-         const {
-           skus: ZZ
-         } = await (0, oZ.e)("getSkus", this.discordSdk.commands.getSkus()), fZ = CZ.f.get().getCurrentLanguageCode();
- ... (8 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const hh = await Promise.all([Bh.e(343), Bh.e(342)]).then((() => Bh(44332))),
+           bh = await Promise.all([Bh.e(343), Bh.e(344)]).then((() => Bh(44365))),
+           Hh = await Promise.all([Bh.e(343), Bh.e(345)]).then((() => Bh(44367))),
+           th = hh.initializeApp({
+             ...nh,
+             measurementId: Vh.bloxdGa4MeasurementId
+           });
+         (0, Vh.setUpGtag)(), window.gtag("config", Vh.bloxdGa4MeasurementId), (0, Vh.markBloxdGa4Configured)(), (0, kh.e)();
+         const fh = bh.getAnalytics(th),
+           Xh = {
+             portal: Oh.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         bh.setUserProperties(fh, Xh);
+         const Kh = Hh.initializeAuth(th, {
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L152-L155` → after: `L112-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L112-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L112-L138) · [Before (L152-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L152-L155)

```diff
-         return await (0, oZ.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", fZ)), () => {
-           (0, oZ.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", fZ)).catch((ZZ => {
-             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", ZZ)
-           }))
+         class Lh extends Th {
+           setUserProperties(hh) {
+             bh.setUserProperties(fh, hh)
+           }
+           onIdTokenChanged(hh) {
+             Hh.onIdTokenChanged(Kh, hh)
+           }
+           canSignIn() {
+             return !0
+           }
+           async signInWithPopup(hh) {
+             var bh;
+             const Bh = await Hh.signInWithPopup(Kh, Ch[hh]);
+             return null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.user) && void 0 !== bh ? bh : null
+           }
+           async getCurrentUser(hh) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L157-L202` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L140-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L140-L146) · [Before (L157-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L157-L202)

```diff
-       }
-     }
-     var JZ = function(ZZ) {
-         return ZZ.APPLICATION_COMMANDS = "applications.commands", ZZ.IDENTIFY = "identify", ZZ.GUILDS = "guilds", ZZ.READ_DM_CHANNELS = "dm_channels.read", ZZ.WRITE_ACTIVITIES = "rpc.activities.write", ZZ
-       }(JZ || {}),
-       cZ = function(ZZ) {
-         return ZZ[ZZ.PLAYING = 0] = "PLAYING", ZZ
-       }(cZ || {});
-     class bZ {
-       constructor(ZZ) {
-         this.discordSdk = ZZ, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new hZ((async () => {
-           const {
-             participants: ZZ
-           } = await (0, oZ.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
-           return ZZ.length
-         }), (ZZ => (0, oZ.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (fZ => {
- ... (30 more removed lines; see GitHub link above)
+         async function ph(hh, bh) {
+           const Bh = await Zh.appBridge.request(`${hh}.${bh}`, {});
+           if (null === Bh) return null;
+           const xh = "google" === hh ? Hh.GoogleAuthProvider.credential(Bh.idToken) : wh.credential({
+             idToken: Bh.idToken
+           });
+           return (await Hh.signInWithCredential(Kh, xh)).user
```

#### 11. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L204-L242` → after: `L148-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L148-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L148-L165) · [Before (L204-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L204-L242)

```diff
-       }
-       async updateActivityDescription(ZZ) {
-         const fZ = ++this.activityUpdateId,
-           {
-             primary: QZ,
-             secondary: aZ
-           } = "homePage" === ZZ ? {
-             primary: "Chilling in the Main Menu",
-             secondary: void 0
-           } : await qZ();
-         var sZ, GZ;
-         fZ === this.activityUpdateId && (this.presence = {
-           details: QZ,
-           state: aZ,
-           partyCap: (sZ = "homePage" === ZZ, GZ = (0, yZ.h)((0, yZ.e)()), sZ || GZ ? zZ.b : null)
-         }, await this.sendPresence())
- ... (23 more removed lines; see GitHub link above)
+         class dh extends Th {
+           setUserProperties(hh) {
+             bh.setUserProperties(fh, hh)
+           }
+           onIdTokenChanged(hh) {
+             Hh.onIdTokenChanged(Kh, hh)
+           }
+           canSignIn(hh) {
+             return null !== (0, Rh.d)(hh)
+           }
+           async signInWithPopup(hh) {
+             const bh = (0, Rh.d)(hh);
+             if (null === bh) return console.warn(`The app can't sign in with ${hh}; check canSignIn first`), null;
+             try {
+               return await ph(bh, "signIn")
+             } catch (Bh) {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L245-L253` → after: `L168-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L168-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L168-L190) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L245-L253)

```diff
-         })).catch((fZ => {
-           console.error(`Failed to update Discord activity rich presence with description="${ZZ}":`, fZ)
-         }))
-       }
-       async invite(ZZ, fZ) {
-         try {
-           return await (0, oZ.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
-         } catch (aZ) {
-           console.log("Discord's invite dialog didn't open, so sharing a link instead:", aZ)
+           async getCurrentUser(hh) {
+             const bh = await ih(hh);
+             if (null !== bh) return bh;
+             const Bh = (0, Rh.d)(hh);
+             if (null === Bh) return null;
+             try {
+               return await ph(Bh, "getCurrentUser")
+             } catch (xh) {
+               return console.error(`Failed to get the current ${hh} user from the app:`, xh), null
+             }
+           }
+           rememberCurrentUser() {
+             return Qh()
+           }
+           async getCurrentUserEmail(hh) {
+             return await Yh(hh)
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L255-L394` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/216.js#L192) · [Before (L255-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/216.js#L255-L394)

```diff
-         const {
-           success: QZ
-         } = await (0, oZ.e)("shareLink", this.discordSdk.commands.shareLink({
-           message: fZ,
-           custom_id: null !== ZZ && void 0 !== ZZ ? ZZ : void 0
-         }));
-         return QZ ? "share_link" : "share_link_closed"
-       }
-       getLaunchCustomId() {
-         return this.discordSdk.customId
-       }
-       getCurrentChannelType() {
-         const {
-           channelId: ZZ,
-           guildId: fZ
-         } = this.getCurrentChannelAndGuild();
- ... (124 more removed lines; see GitHub link above)
+         return (0, vh.isMobileApp)() ? (await Zh.appBridge.ready, new dh) : new Lh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L4-L11)

```diff
-   11006: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => kG,
-       e: () => Za,
-       f: () => Jp,
-       g: () => wQ
-     });
-     var aZ = {};
+   11030: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L13-L200` → after: `L6-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L6-L49) · [Before (L13-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L13-L200)

```diff
-       c: () => ka,
-       k: () => Ya,
-       g: () => Da,
-       m: () => ea,
-       p: () => La,
-       q: () => Is,
-       v: () => Ea,
-       s: () => ta,
-       x: () => vs,
-       A: () => Gs,
-       D: () => Ks,
-       F: () => Ma,
-       G: () => Xa,
-       H: () => ys,
-       J: () => gs,
-       L: () => Cs,
- ... (172 more removed lines; see GitHub link above)
+       BloxdDiscordActivitySdk: () => ih
+     });
+     var xh = Bh(11038),
+       Vh = Bh(741),
+       kh = Bh(419),
+       Oh = Bh(2374),
+       vh = Bh(1748),
+       Zh = Bh(19),
+       Rh = Bh(1480),
+       nh = Bh(104),
+       oh = Bh(1467),
+       Wh = Bh(1514),
+       Th = Bh(3138);
+     const Hh = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L202-L344` → after: `L51-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L51-L55) · [Before (L202-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L202-L344)

```diff
-       vZ = rZ.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_inters … [truncated]
-     class uZ extends Error {
-       constructor(ZZ) {
-         var fZ;
-         super(), fZ = this, this.issues = [], this.addIssue = ZZ => {
-           this.issues = [...this.issues, ZZ]
-         }, this.addIssues = function() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           fZ.issues = [...fZ.issues, ...ZZ]
-         };
-         const QZ = new.target.prototype;
-         Object.setPrototypeOf ? Object.setPrototypeOf(this, QZ) : this.__proto__ = QZ, this.name = "ZodError", this.issues = ZZ
-       }
-       get errors() {
-         return this.issues
-       }
- ... (127 more removed lines; see GitHub link above)
+       th = {
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L346-L349` → after: `L57-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L57-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L57-L82) · [Before (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L346-L349)

```diff
-       if (void 0 !== sZ.message) return {
-         ...sZ,
-         path: GZ,
-         message: sZ.message
+     async function fh() {
+       const hh = (0, vh.c)(),
+         {
+           verb: bh,
+           title: Bh
+         } = await async function(hh) {
+           var bh;
+           const Bh = "Playing";
+           if ((0, kh.K)(hh)) return {
+             verb: Bh,
+             title: "Bloxd"
+           };
+           const xh = (0, nh.q)(hh);
+           var Vh;
+           if (null !== xh) return {
+             verb: null !== (Vh = th[hh]) && void 0 !== Vh ? Vh : Hh[xh.type],
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L351-L360` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L84-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L84-L89) · [Before (L351-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L351-L360)

```diff
-       let yZ = "";
-       const rZ = aZ.filter((ZZ => !!ZZ)).slice().reverse();
-       for (const NZ of rZ) yZ = NZ(pZ, {
-         data: fZ,
-         defaultError: yZ
-       }).message;
-       return {
-         ...sZ,
-         path: GZ,
-         message: yZ
+       const xh = `${bh} in ${Bh}`;
+       return (0, kh.K)(hh.lobbyName) ? {
+         primary: xh
+       } : {
+         primary: xh,
+         secondary: `Lobby ${hh.lobbyName}`
```

#### 6. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L375-L392` → after: `L94-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L94-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L94-L107) · [Before (L375-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L375-L392)

```diff
-       constructor() {
-         this.value = "valid"
-       }
-       WU() {
-         "valid" === this.value && (this.value = "WU")
-       }
-       abort() {
-         "aborted" !== this.value && (this.value = "aborted")
-       }
-       static mergeArray(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of fZ) {
-           if ("aborted" === aZ.status) return cZ;
-           "WU" === aZ.status && ZZ.WU(), QZ.push(aZ.value)
-         }
-         return {
- ... (2 more removed lines; see GitHub link above)
+       constructor(hh, bh, Bh) {
+         this.fetchCount = hh, this.subscribeToCount = bh, this.onChange = Bh, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((hh => {
+           this.set(hh)
+         })).catch((hh => {
+           console.error("Failed to follow the Discord Activity's participants:", hh)
+         }));
+         try {
+           const hh = await this.fetchCount();
+           null === this.count && (this.count = hh)
+         } catch (hh) {
+           console.error("Failed to get the Discord Activity's participants:", hh)
```

#### 7. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L395-L405` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L110-L111) · [Before (L395-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L395-L405)

```diff
-       static async mergeObjectAsync(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of fZ) {
-           const ZZ = await aZ.key,
-             fZ = await aZ.value;
-           QZ.push({
-             key: ZZ,
-             value: fZ
-           })
-         }
-         return JZ.mergeObjectSync(ZZ, QZ)
+       getCount() {
+         return this.count
```

#### 8. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L407-L421` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L113-L114) · [Before (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L407-L421)

```diff
-       static mergeObjectSync(ZZ, fZ) {
-         const QZ = {};
-         for (const aZ of fZ) {
-           const {
-             key: fZ,
-             value: sZ
-           } = aZ;
-           if ("aborted" === fZ.status) return cZ;
-           if ("aborted" === sZ.status) return cZ;
-           "WU" === fZ.status && ZZ.WU(), "WU" === sZ.status && ZZ.WU(), "__proto__" === fZ.value || "undefined" === typeof sZ.value && !aZ.alwaysSet || (QZ[fZ.value] = sZ.value)
-         }
-         return {
-           status: ZZ.value,
-           value: QZ
-         }
+       set(hh) {
+         hh !== this.count && (this.count = hh, this.onChange())
```

#### 9. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L424-L455` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L117) · [Before (L424-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L424-L455)

```diff
-     const cZ = Object.freeze({
-         status: "aborted"
-       }),
-       bZ = ZZ => ({
-         status: "WU",
-         value: ZZ
-       }),
-       AZ = ZZ => ({
-         status: "valid",
-         value: ZZ
-       }),
-       WZ = ZZ => "aborted" === ZZ.status,
-       SZ = ZZ => "WU" === ZZ.status,
-       LZ = ZZ => "valid" === ZZ.status,
-       eZ = ZZ => "undefined" !== typeof Promise && ZZ instanceof Promise;
- 
- ... (16 more removed lines; see GitHub link above)
+     var mh = Bh(2543);
```

#### 10. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L457-L476` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L119-L120) · [Before (L457-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L457-L476)

```diff
-       constructor(ZZ, fZ, QZ, aZ) {
-         this._cachedPath = [], this.parent = ZZ, this.data = fZ, this._path = QZ, this._key = aZ
-       }
-       get path() {
-         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
-       }
-     }
-     const HZ = (ZZ, fZ) => {
-       if (LZ(fZ)) return {
-         success: !0,
-         data: fZ.value
-       };
-       if (!ZZ.common.issues.length) throw new Error("Validation failed but no issues detected.");
-       return {
-         success: !1,
-         get error() {
- ... (4 more removed lines; see GitHub link above)
+       constructor(hh) {
+         this.discordSdk = hh
```

#### 11. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L478-L497` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L122-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L122-L129) · [Before (L478-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L478-L497)

```diff
-     };
- 
-     function PZ(ZZ) {
-       if (!ZZ) return {};
-       const {
-         errorMap: fZ,
-         invalid_type_error: QZ,
-         required_error: aZ,
-         description: sZ
-       } = ZZ;
-       if (fZ && (QZ || aZ)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
-       if (fZ) return {
-         errorMap: fZ,
-         description: sZ
-       };
-       return {
- ... (4 more removed lines; see GitHub link above)
+       async getSkus() {
+         const {
+           skus: hh
+         } = await (0, mh.e)("getSkus", this.discordSdk.commands.getSkus()), bh = Wh.f.get().getCurrentLanguageCode();
+         return hh.map((hh => {
+           let {
+             id: Bh,
+             price: Vh
```

#### 12. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L499-L506` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L131-L133) · [Before (L499-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L499-L506)

```diff
-           return "invalid_enum_value" === fZ.code ? {
-             message: null !== yZ && void 0 !== yZ ? yZ : sZ.defaultError
-           } : "undefined" === typeof sZ.data ? {
-             message: null !== (GZ = null !== yZ && void 0 !== yZ ? yZ : aZ) && void 0 !== GZ ? GZ : sZ.defaultError
-           } : "invalid_type" !== fZ.code ? {
-             message: sZ.defaultError
-           } : {
-             message: null !== (pZ = null !== yZ && void 0 !== yZ ? yZ : QZ) && void 0 !== pZ ? pZ : sZ.defaultError
+           return {
+             id: Bh,
+             displayPrice: xh.g.formatPrice(Vh, bh)
```

#### 13. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L508-L514` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L135) · [Before (L508-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L508-L514)

```diff
-         },
-         description: sZ
-       }
-     }
-     class UZ {
-       constructor(ZZ) {
-         this.spa = this.safeParseAsync, this._def = ZZ, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L516-L517` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L137-L138) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L516-L517)

```diff
-       get description() {
-         return this._def.description
+       async getEntitlements() {
+         return (await (0, mh.e)("getEntitlements", this.discordSdk.commands.getEntitlements())).entitlements
```

#### 15. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L519-L520` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L140-L143) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L519-L520)

```diff
-       _getType(ZZ) {
-         return KZ(ZZ.data)
+       startPurchase(hh) {
+         return (0, mh.e)("startPurchase", this.discordSdk.commands.startPurchase({
+           sku_id: hh
+         }))
```

#### 16. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L522-L529` → after: `L145-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L145-L155) · [Before (L522-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L522-L529)

```diff
-       _getOrReturnCtx(ZZ, fZ) {
-         return fZ || {
-           common: ZZ.parent.common,
-           data: ZZ.data,
-           parsedType: KZ(ZZ.data),
-           schemaErrorMap: this._def.errorMap,
-           path: ZZ.path,
-           parent: ZZ.parent
+       async onEntitlementCreated(hh) {
+         const bh = bh => {
+           let {
+             entitlement: Bh
+           } = bh;
+           hh(Bh)
+         };
+         return await (0, mh.e)("subscribe", this.discordSdk.subscribe("ENTITLEMENT_CREATE", bh)), () => {
+           (0, mh.e)("unsubscribe", this.discordSdk.unsubscribe("ENTITLEMENT_CREATE", bh)).catch((hh => {
+             console.error("Billing: unsubscribing from Discord's ENTITLEMENT_CREATE failed:", hh)
+           }))
```

#### 17. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L532-L542` → after: `L158-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L158-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L158-L202) · [Before (L532-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L532-L542)

```diff
-       _processInputParams(ZZ) {
-         return {
-           status: new JZ,
-           ctx: {
-             common: ZZ.parent.common,
-             data: ZZ.data,
-             parsedType: KZ(ZZ.data),
-             schemaErrorMap: this._def.errorMap,
-             path: ZZ.path,
-             parent: ZZ.parent
-           }
+     }
+     var lh = function(hh) {
+         return hh.APPLICATION_COMMANDS = "applications.commands", hh.IDENTIFY = "identify", hh.GUILDS = "guilds", hh.READ_DM_CHANNELS = "dm_channels.read", hh.WRITE_ACTIVITIES = "rpc.activities.write", hh
+       }(lh || {}),
+       Ch = function(hh) {
+         return hh[hh.PLAYING = 0] = "PLAYING", hh
+       }(Ch || {});
+     class ih {
+       constructor(hh) {
+         this.discordSdk = hh, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new Kh((async () => {
+           const {
+             participants: hh
+           } = await (0, mh.e)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return hh.length
+         }), (hh => (0, mh.e)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (bh => {
+           let {
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L545-L565` → after: `L205-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L205-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L205-L236) · [Before (L545-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L545-L565)

```diff
-       _parseSync(ZZ) {
-         const fZ = this._parse(ZZ);
-         if (eZ(fZ)) throw new Error("Synchronous parse encountered promise.");
-         return fZ
-       }
-       _parseAsync(ZZ) {
-         const fZ = this._parse(ZZ);
-         return Promise.resolve(fZ)
-       }
-       parse(ZZ, fZ) {
-         const QZ = this.safeParse(ZZ, fZ);
-         if (QZ.success) return QZ.data;
-         throw QZ.error
-       }
-       safeParse(ZZ, fZ) {
-         var QZ;
- ... (5 more removed lines; see GitHub link above)
+       async updateActivityDescription(hh) {
+         const bh = ++this.activityUpdateId,
+           {
+             primary: Bh,
+             secondary: xh
+           } = "homePage" === hh ? {
+             primary: "Chilling in the Main Menu",
+             secondary: void 0
+           } : await fh();
+         var Vh, kh;
+         bh === this.activityUpdateId && (this.presence = {
+           details: Bh,
+           state: xh,
+           partyCap: (Vh = "homePage" === hh, kh = (0, vh.h)((0, vh.c)()), Vh || kh ? Xh.e : null)
+         }, await this.sendPresence())
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L567-L590` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L238-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L238-L239) · [Before (L567-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L567-L590)

```diff
-             path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: ZZ,
-             parsedType: KZ(ZZ)
-           },
-           sZ = this._parseSync({
-             data: ZZ,
-             path: aZ.path,
-             parent: aZ
-           });
-         return HZ(aZ, sZ)
-       }
-       async parseAsync(ZZ, fZ) {
-         const QZ = await this.safeParseAsync(ZZ, fZ);
-         if (QZ.success) return QZ.data;
- ... (8 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
```

#### 20. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L592-L663` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L241-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L241-L243) · [Before (L592-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L592-L663)

```diff
-             path: (null === fZ || void 0 === fZ ? void 0 : fZ.path) || [],
-             schemaErrorMap: this._def.errorMap,
-             parent: null,
-             data: ZZ,
-             parsedType: KZ(ZZ)
-           },
-           aZ = this._parse({
-             data: ZZ,
-             path: QZ.path,
-             parent: QZ
-           }),
-           sZ = await (eZ(aZ) ? aZ : Promise.resolve(aZ));
-         return HZ(QZ, sZ)
-       }
-       refine(ZZ, fZ) {
-         const QZ = ZZ => "string" === typeof fZ || "undefined" === typeof fZ ? {
- ... (56 more removed lines; see GitHub link above)
+             party: null === xh ? void 0 : {
+               size: xh
+             }
```

#### 21. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L665-L707` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L245-L247) · [Before (L665-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L665-L707)

```diff
-         })
-       }
-       default (ZZ) {
-         const fZ = "function" === typeof ZZ ? ZZ : () => ZZ;
-         return new Vf({
-           ...PZ(this._def),
-           innerType: this,
-           defaultValue: fZ,
-           typeName: xf.ZodDefault
-         })
-       }
-       brand() {
-         return new Ff({
-           typeName: xf.ZodBranded,
-           type: this,
-           ...PZ(this._def)
- ... (27 more removed lines; see GitHub link above)
+         })).catch((bh => {
+           console.error(`Failed to update Discord activity rich presence with description="${hh}":`, bh)
+         }))
```

#### 22. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L709-L822` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L249-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L249-L251) · [Before (L709-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L709-L822)

```diff
-     }
-     const kZ = /^c[^\s-]{8,}$/i,
-       VZ = /^[0-9a-z]+$/,
-       DZ = /^[0-9A-HJKMNP-TV-Z]{26}$/,
-       YZ = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,
-       OZ = /^[a-z0-9_-]{21}$/i,
-       FZ = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(? … [truncated]
-       TZ = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
-     let RZ;
-     const mZ = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
-       lZ = /^(([a-f0-9]{1,4}:){7}|::([a-f0-9]{1,4}:){0,6}|([a-f0-9]{1,4}:){1}:([a-f0-9]{1,4}:){0,5}|([a-f0-9]{1,4}:){2}:([a-f0-9]{1,4}:){0,4}|([a-f0-9]{1,4}:){3}:([a-f0-9]{1,4}:){0,3}|([a-f0-9]{1,4}:){4}:([a-f0-9]{1,4}:){0,2}|([a-f0-9]{1,4}:){5}:([a-f0-9]{1,4}:){0,1})([a-f0-9]{1, … [truncated]
-       xZ = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
-       wZ = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",
-       jZ = new RegExp(`^${wZ}$`);
- 
-     function BZ(ZZ) {
- ... (98 more removed lines; see GitHub link above)
+       async invite(hh, bh) {
+         try {
+           return await (0, mh.e)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
```

#### 23. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L824-L894` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L253) · [Before (L824-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L824-L894)

```diff
-           QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-             validation: "url",
-             code: vZ.invalid_string,
-             message: sZ.message
-           }), fZ.WU()
-         } else if ("regex" === sZ.kind) {
-           sZ.regex.lastIndex = 0;
-           sZ.regex.test(ZZ.data) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-             validation: "regex",
-             code: vZ.invalid_string,
-             message: sZ.message
-           }), fZ.WU())
-         } else if ("trim" === sZ.kind) ZZ.data = ZZ.data.trim();
-         else if ("includes" === sZ.kind) ZZ.data.includes(sZ.value, sZ.position) || (QZ = this._getOrReturnCtx(ZZ, QZ), nZ(QZ, {
-           code: vZ.invalid_string,
-           validation: {
- ... (55 more removed lines; see GitHub link above)
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", xh)
```

#### 24. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L897-L1157` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L263-L264) · [Before (L897-L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L897-L1157)

```diff
-       _regex(ZZ, fZ, QZ) {
-         return this.refinement((fZ => ZZ.test(fZ)), {
-           validation: fZ,
-           code: vZ.invalid_string,
-           ...dZ.errToObj(QZ)
-         })
-       }
-       _addCheck(ZZ) {
-         return new Qf({
-           ...this._def,
-           checks: [...this._def.checks, ZZ]
-         })
-       }
-       email(ZZ) {
-         return this._addCheck({
-           kind: "email",
- ... (245 more removed lines; see GitHub link above)
+       getLaunchCustomId() {
+         return this.discordSdk.customId
```

#### 25. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1159-L1167` → after: `L266-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L266-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L266-L281) · [Before (L1159-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1159-L1167)

```diff
-       _parse(ZZ) {
-         this._def.coerce && (ZZ.data = Number(ZZ.data));
-         if (this._getType(ZZ) !== CZ.number) {
-           const fZ = this._getOrReturnCtx(ZZ);
-           return nZ(fZ, {
-             code: vZ.invalid_type,
-             expected: CZ.number,
-             received: fZ.parsedType
-           }), cZ
+       getCurrentChannelType() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.getCurrentChannelAndGuild();
+         return null !== bh ? Vh.e.GUILD : null !== hh ? Vh.e.DM : null
+       }
+       getRequiredScopeForCurrentChannel() {
+         const hh = this.getCurrentChannelType(),
+           bh = [lh.APPLICATION_COMMANDS, lh.IDENTIFY, lh.GUILDS, lh.WRITE_ACTIVITIES];
+         switch (hh) {
+           case Vh.e.DM:
+           case Vh.e.GUILD:
+             return [...bh];
+           default:
+             throw new Error(`Unknown Discord channel type: ${hh}`)
```

#### 26. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1169-L1203` → after: `L283-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L283-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L283-L288) · [Before (L1169-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1169-L1203)

```diff
-         let fZ;
-         const QZ = new JZ;
-         for (const aZ of this._def.checks)
-           if ("int" === aZ.kind) rZ.isInteger(ZZ.data) || (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
-             code: vZ.invalid_type,
-             expected: "integer",
-             received: "float",
-             message: aZ.message
-           }), QZ.WU());
-           else if ("min" === aZ.kind) {
-           (aZ.inclusive ? ZZ.data < aZ.value : ZZ.data <= aZ.value) && (fZ = this._getOrReturnCtx(ZZ, fZ), nZ(fZ, {
-             code: vZ.too_small,
-             minimum: aZ.value,
-             type: "number",
-             inclusive: aZ.inclusive,
-             exact: !1,
- ... (19 more removed lines; see GitHub link above)
+       }
+       getCurrentChannelAndGuild() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.discordSdk;
```

#### 27. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1205-L1206` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L290-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L290-L291) · [Before (L1205-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1205-L1206)

```diff
-           status: QZ.value,
-           value: ZZ.data
+           channelId: null !== hh && void 0 !== hh ? hh : null,
+           guildId: null !== bh && void 0 !== bh ? bh : null
```

#### 28. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1209-L1210` → after: `L294-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L294-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L294-L305) · [Before (L1209-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1209-L1210)

```diff
-       gte(ZZ, fZ) {
-         return this.setLimit("min", ZZ, !0, dZ.toString(fZ))
+       async askDiscordUserForAuthorization() {
+         const hh = this.getRequiredScopeForCurrentChannel(),
+           {
+             code: bh
+           } = await (0, mh.e)("authorize", this.discordSdk.commands.authorize({
+             client_id: Rh.e.discordClientID,
+             response_type: "code",
+             state: "",
+             prompt: "none",
+             scope: hh
+           }));
+         return bh
```

#### 29. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1212-L1213` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L307-L308) · [Before (L1212-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1212-L1213)

```diff
-       gt(ZZ, fZ) {
-         return this.setLimit("min", ZZ, !1, dZ.toString(fZ))
+       getCachedAccessToken() {
+         return this.cachedAccessToken
```

#### 30. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1215-L1216` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L310-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L310-L311) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1215-L1216)

```diff
-       lte(ZZ, fZ) {
-         return this.setLimit("max", ZZ, !0, dZ.toString(fZ))
+       setCachedAccessToken(hh) {
+         this.cachedAccessToken = hh
```

#### 31. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1218-L1219` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L313-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L313-L314) · [Before (L1218-L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1218-L1219)

```diff
-       lt(ZZ, fZ) {
-         return this.setLimit("max", ZZ, !1, dZ.toString(fZ))
+       isAuthenticatedWith(hh) {
+         return this.authenticatedAccessToken === hh
```

#### 32. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1221-L1230` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L316-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L316-L323) · [Before (L1221-L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1221-L1230)

```diff
-       setLimit(ZZ, fZ, QZ, aZ) {
-         return new sf({
-           ...this._def,
-           checks: [...this._def.checks, {
-             kind: ZZ,
-             value: fZ,
-             inclusive: QZ,
-             message: dZ.toString(aZ)
-           }]
-         })
+       setGuilds(hh) {
+         this.guildNameCache = Object.fromEntries(hh.map((hh => {
+           let {
+             id: bh,
+             name: Bh
+           } = hh;
+           return [bh, Bh]
+         })))
```

#### 33. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1232-L1236` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L325-L330) · [Before (L1232-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1232-L1236)

```diff
-       _addCheck(ZZ) {
-         return new sf({
-           ...this._def,
-           checks: [...this._def.checks, ZZ]
-         })
+       async authenticate(hh) {
+         await (0, mh.e)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: hh
+         }));
+         const bh = null === this.authenticatedAccessToken;
+         this.authenticatedAccessToken = hh, bh && this.participants.start().then((() => this.sendPresence()))
```

#### 34. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1238-L1242` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L332-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L332-L340) · [Before (L1238-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1238-L1242)

```diff
-       int(ZZ) {
-         return this._addCheck({
-           kind: "int",
-           message: dZ.toString(ZZ)
-         })
+       async getUserLocale() {
+         try {
+           const {
+             locale: hh
+           } = await (0, mh.e)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return hh
+         } catch (hh) {
+           return console.error("Failed to get user locale from Discord:", hh), null
+         }
```

#### 35. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1244-L1250` → after: `L342-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L342-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L342-L345) · [Before (L1244-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1244-L1250)

```diff
-       positive(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !1,
-           message: dZ.toString(ZZ)
-         })
+       async getChannelName(hh) {
+         return (0, mh.e)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: hh
+         })).then((hh => hh.name)).catch((() => "Your Current Discord Chat"))
```

#### 36. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1252-L1257` → after: `L347-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L347-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L347-L352) · [Before (L1252-L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1252-L1257)

```diff
-       negative(ZZ) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !1,
-           message: dZ.toString(ZZ)
+       async getDiscordContextFromChannelId(hh) {
+         const bh = await this.getChannelName(hh);
+         return Vh.m.from({
+           type: Vh.e.DM,
+           channelId: hh,
+           channelName: bh
```

#### 37. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1260-L1265` → after: `L355-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L355-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L355-L360) · [Before (L1260-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1260-L1265)

```diff
-       nonpositive(ZZ) {
-         return this._addCheck({
-           kind: "max",
-           value: 0,
-           inclusive: !0,
-           message: dZ.toString(ZZ)
+       getDiscordContextFromGuildId(hh) {
+         const bh = this.guildNameCache[hh];
+         return (0, kh.K)(bh) ? null : Vh.i.from({
+           type: Vh.e.GUILD,
+           guildId: hh,
+           guildName: bh
```

#### 38. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1268-L1274` → after: `L363-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L363-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L363-L373) · [Before (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1268-L1274)

```diff
-       nonnegative(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           value: 0,
-           inclusive: !0,
-           message: dZ.toString(ZZ)
-         })
+       async getCurrentDiscordContext() {
+         const {
+           channelId: hh,
+           guildId: bh
+         } = this.getCurrentChannelAndGuild();
+         return null !== bh ? this.getDiscordContextFromGuildId(bh) : null !== hh ? this.getDiscordContextFromChannelId(hh) : null
+       }
+       async openExternalLink(hh) {
+         await (0, mh.e)("openExternalLink", this.discordSdk.commands.openExternalLink({
+           url: hh
+         }))
```

#### 39. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1276-L1281` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L375-L376) · [Before (L1276-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1276-L1281)

```diff
-       multipleOf(ZZ, fZ) {
-         return this._addCheck({
-           kind: "multipleOf",
-           value: ZZ,
-           message: dZ.toString(fZ)
-         })
+       exit(hh) {
+         console.log("Exiting Discord Activity:", hh), this.discordSdk.close(xh.h.CLOSE_NORMAL, hh)
```

#### 40. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1283-L1287` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L378-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L378-L379) · [Before (L1283-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1283-L1287)

```diff
-       finite(ZZ) {
-         return this._addCheck({
-           kind: "finite",
-           message: dZ.toString(ZZ)
-         })
+       isMobilePlatform() {
+         return this.discordSdk.platform === xh.f.MOBILE
```

#### 41. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L1289-L1299` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/217.js#L381-L393) · [Before (L1289-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/217.js#L1289-L1299)

```diff
-       safe(ZZ) {
-         return this._addCheck({
-           kind: "min",
-           inclusive: !0,
-           value: Number.MIN_SAFE_INTEGER,
-           message: dZ.toString(ZZ)
-         })._addCheck({
-           kind: "max",
-           inclusive: !0,
-           value: Number.MAX_SAFE_INTEGER,
-           message: dZ.toString(ZZ)
+       applyDiscordSafeAreaNotch() {
+         const hh = getComputedStyle(document.documentElement),
+           bh = (bh, Bh) => {
+             const xh = parseFloat(hh.getPropertyValue(`--discord-safe-area-inset-${bh}`));
+             return isNaN(xh) || 0 === Bh ? 0 : xh / Bh * 100
+           };
+         Zh.d.set({
+           notchSize: {
+             top: bh("top", window.innerHeight),
+             right: Math.max(bh("right", window.innerWidth), 7),
+             bottom: 0,
+             left: bh("left", window.innerWidth)
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L4-L11) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   11014: (ZZ, fZ, QZ) => {
+   11038: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => gk,
+       f: () => EB,
+       g: () => fO,
+       h: () => UB
+     });
+     var xh = {};
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6-L7` → after: `L13-L5253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L13-L5253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L13-L5253) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => IZ,
-       MsnSdkAdaptor: () => uZ
+       d: () => sx,
+       i: () => cx,
+       f: () => zx,
+       l: () => Lx,
+       o: () => Qx,
+       s: () => RV,
+       v: () => Jx,
+       u: () => Sx,
+       x: () => WV,
+       z: () => xV,
+       B: () => oV,
+       F: () => px,
+       J: () => dx,
+       M: () => kV,
+       P: () => ZV,
+       T: () => nV,
+ ... (5225 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L9-L15` → after: `L5255-L5264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5255-L5264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5255-L5264) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L9-L15)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482),
-       GZ = QZ(6900),
-       pZ = QZ(472),
-       yZ = QZ(2321);
-     const rZ = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let NZ = null;
+     const eV = RB({
+         code: Ab(),
+         message: Ub().optional()
+       }),
+       GV = RB({
+         evt: Ub().nullable(),
+         nonce: Ub().nullable(),
+         data: kB().nullable(),
+         cmd: Ub()
+       }).passthrough();
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L17-L21` → after: `L5266-L5425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5266-L5425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5266-L5425) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L17-L21)

```diff
-     function gZ() {
-       return NZ ??= async function() {
-         await (0, sZ.b)(rZ, {}, !1);
-         for (let ZZ = 0; ZZ < 50 && !window.$msstart; ZZ++) await (0, pZ.N)(100)
-       }(), NZ
+     function yV(hh) {
+       const bh = GV.parse(hh);
+       return null != bh.evt ? bh.evt === TV ? fV.parse(bh) : function(hh) {
+         const bh = hh.evt;
+         if (!(bh in HV)) throw new Error(`Unrecognized event type ${hh.evt}`);
+         return mV[bh].payload.parse(hh)
+       }(KV.parse(bh)) : function(hh) {
+         return Object.assign(Object.assign({}, hh), {
+           data: jV(hh)
+         })
+       }(DV.passthrough().parse(bh))
+     }
+ 
+     function PV(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const Vh = px.extend({
+ ... (144 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L24-L30` → after: `L5433-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5433-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5433-L5558) · [Before (L24-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L24-L30)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, yZ.d)()) return new IZ;
-         try {
-           await Promise.race([gZ(), (0, pZ.N)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+       getTransfer(hh) {
+         var bh;
+         switch (hh.cmd) {
+           case Lx.SUBSCRIBE:
+           case Lx.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (bh = hh.transfer) && void 0 !== bh ? bh : void 0
+         }
+       }
+       constructor(hh, bh) {
+         var Bh;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new oh, this.pendingCommands = new Map, this.sendCommand = hh => {
+             var bh;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const Bh = Sk();
+ ... (110 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L32` → after: `L5560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5560) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", ZZ), null
+           return -1
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L34` → after: `L5562-L5601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5562-L5601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5562-L5601) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L34)

```diff
-         return window.$msstart ? new IZ : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+         return -1
+       }
+       handshake() {
+         var hh;
+         const bh = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           Bh = this.parseMajorMobileVersion();
+         (this.platform === EB.DESKTOP || Bh >= 250) && (bh.sdk_version = this.sdkVersion), null === (hh = this.source) || void 0 === hh || hh.postMessage([ak.HANDSHAKE, bh], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(HV.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+ ... (24 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L36-L38` → after: `L5603-L5606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5603-L5606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5603-L5606) · [Before (L36-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L36-L38)

```diff
-       async getSignedInUser() {
-         const ZZ = (0, yZ.d)();
-         if (null !== ZZ) return ZZ;
+       handleHandshake() {}
+       handleFrame(hh) {
+         var bh, Bh;
+         let xh;
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L40-L42` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5608) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L40-L42)

```diff
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, pZ.N)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
+           xh = yV(hh)
```

#### 10. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L44` → after: `L5610-L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5610-L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5610-L5619) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L44)

```diff
-           return "USER_NOT_CONSENTED" !== (null === fZ || void 0 === fZ ? void 0 : fZ.code) && console.error("Failed to get the signed-in MSN Play player:", fZ), null
+           return console.error("Failed to parse", hh), void console.error(Vh)
+         }
+         if ("DISPATCH" === xh.cmd) this.eventBus.emit(xh.evt, xh.data);
+         else {
+           if (xh.evt === TV) {
+             if (null != xh.nonce) return null === (bh = this.pendingCommands.get(xh.nonce)) || void 0 === bh || bh.reject(xh.data), void this.pendingCommands.delete(xh.nonce);
+             this.eventBus.emit("error", new Qk(xh.data.code, xh.data.message))
+           }
+           if (null == xh.nonce) return void console.error("Missing nonce", hh);
+           null === (Bh = this.pendingCommands.get(xh.nonce)) || void 0 === Bh || Bh.resolve(xh), this.pendingCommands.delete(xh.nonce)
```

#### 11. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L47-L49` → after: `L5622-L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5622-L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5622-L5623) · [Before (L47-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L47-L49)

```diff
-       async signIn() {
-         var ZZ;
-         return null !== (ZZ = (0, yZ.d)()) && void 0 !== ZZ ? ZZ : await window.$msstart.signInAsync()
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 12. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L51-L55` → after: `L5625-L5799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5625-L5799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5625-L5799) · [Before (L51-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L51-L55)

```diff
-       async iap() {
-         var ZZ;
-         await gZ();
-         const fZ = null === (ZZ = window.$msstart) || void 0 === ZZ ? void 0 : ZZ.iap;
-         if (void 0 === fZ) throw new Error("MSN Play's SDK has no in-app purchases");
+     }
+     var Fk, sk = 1e9,
+       qk = !0,
+       zk = "[DecimalError] ",
+       ck = zk + "Invalid argument: ",
+       Dk = zk + "Exponent out of range: ",
+       jk = Math.floor,
+       ek = Math.pow,
+       Gk = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       yk = 1e7,
+       Pk = 9007199254740991,
+       rk = jk(1286742750677284.5),
+       Uk = {};
+ 
+     function Ak(hh, bh) {
+       var Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh = hh.constructor,
+ ... (159 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L59-L96` → after: `L5886-L6243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR5886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L5886-L6243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L5886-L6243) · [Before (L59-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L59-L96)

```diff
-     const CZ = 20,
-       KZ = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
-         }],
-         right: [{
-           width: 300,
-           height: 600
-         }, {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function bO(hh) {
+       for (var bh = 7 * hh.e, Bh = hh.d[0]; Bh >= 10; Bh /= 10) bh++;
+       return bh
+     }
+ 
+     function BO(hh, bh, Bh) {
+       if (bh > hh.LN10.sd()) throw qk = !0, Bh && (hh.precision = Bh), Error(zk + "LN10 precision limit exceeded");
+       return OO(new hh(hh.LN10), bh)
+     }
+ 
+     function xO(hh) {
+       for (var bh = ""; hh--;) bh += "0";
+       return bh
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L99-L108` → after: `L6246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6246) · [Before (L99-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L99-L108)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         exports: {}
```

#### 15. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L110-L112` → after: `L6248-L6292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6248-L6292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6248-L6292) · [Before (L110-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L110-L112)

```diff
-     class uZ extends aZ.d {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     tO || (tO = 1, function(hh, bh) {
+       var Bh = "__lodash_hash_undefined__",
+         xh = 9007199254740991,
+         kh = "[object Arguments]",
+         Oh = "[object Array]",
+         vh = "[object Boolean]",
+         Zh = "[object Date]",
+         Rh = "[object Error]",
+         nh = "[object Function]",
+         oh = "[object Map]",
+         Wh = "[object Number]",
+         Th = "[object Object]",
+         Hh = "[object Promise]",
+         th = "[object RegExp]",
+         fh = "[object Set]",
+         Xh = "[object String]",
+ ... (29 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L114-L115` → after: `L6294-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6294-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6294-L6298) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L114-L115)

```diff
-       static async setup() {
-         return await gZ(), new uZ
+ 
+       function ch(hh, bh) {
+         for (var Bh = -1, xh = hh ? hh.length : 0; ++Bh < xh;)
+           if (bh(hh[Bh], Bh, hh)) return !0;
+         return !1
```

#### 17. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L117-L118` → after: `L6300-L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6300-L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6300-L6306) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L117-L118)

```diff
-       playVideoAd(ZZ, fZ) {
-         this.playVideoOrRewarded("video", ZZ, ZZ)
+ 
+       function Dh(hh) {
+         var bh = !1;
+         if (null != hh && "function" != typeof hh.toString) try {
+           bh = !!(hh + "")
+         } catch (Bh) {}
+         return bh
```

#### 18. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L120-L121` → after: `L6308-L6314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6308-L6314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6308-L6314) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L120-L121)

```diff
-       playRewarded(ZZ, fZ) {
-         this.playVideoOrRewarded("rewarded", ZZ, fZ)
+ 
+       function jh(hh) {
+         var bh = -1,
+           Bh = Array(hh.size);
+         return hh.forEach((function(hh, xh) {
+           Bh[++bh] = [xh, hh]
+         })), Bh
```

#### 19. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L123-L126` → after: `L6316-L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6316-L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6316-L6320) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L123-L126)

```diff
-       canShowBloxdAd(ZZ) {
-         for (const fZ in vZ)
-           if (ZZ.adId in vZ[fZ]) return !1;
-         return !0
+ 
+       function eh(hh, bh) {
+         return function(Bh) {
+           return hh(bh(Bh))
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L128-L142` → after: `L6322-L6575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6322-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6322-L6575) · [Before (L128-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L128-L142)

```diff
-       async renderBanner(ZZ) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,GZ.b)(ZZ)}: msn placement is already showing so not requesting`);
-         const fZ = vZ[ZZ.adType][ZZ.adId];
-         if ((0, pZ.I)(fZ)) return void console.warn(`AD ${(0,GZ.b)(ZZ)}: no msn placement is configured for this bloxd placement so not showing any ad`);
-         const QZ = [];
-         for (const aZ of fZ)
-           for (const ZZ of KZ[aZ])
-             if (ZZ.width <= window.innerWidth - 40 && ZZ.height <= window.innerHeight - 40) {
-               const fZ = {
-                 placement: aZ,
-                 width: ZZ.width,
-                 height: ZZ.height
-               };
-               if (!QZ.some((ZZ => zZ(fZ, ZZ)))) {
-                 QZ.push(fZ);
+ 
+       function Gh(hh) {
+         var bh = -1,
+           Bh = Array(hh.size);
+         return hh.forEach((function(hh) {
+           Bh[++bh] = hh
+         })), Bh
+       }
+       var yh = Array.prototype,
+         Ph = Function.prototype,
+         rh = Object.prototype,
+         Uh = ah["__core-js_shared__"],
+         Ah = function() {
+           var hh = /[^.]+$/.exec(Uh && Uh.keys && Uh.keys.IE_PROTO || "");
+           return hh ? "Symbol(src)_1." + hh : ""
+         }(),
+ ... (238 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L145-L154` → after: `L6578-L6639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6578-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6578-L6639) · [Before (L145-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L145-L154)

```diff
-             } if (QZ.length > 0) {
-           console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to show msn units: `, QZ);
-           const fZ = QZ.map((ZZ => `${ZZ.placement}:${ZZ.width}x${ZZ.height}`));
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, GZ.b)(ZZ),
-             renderPromise: window.$msstart.showDisplayAdsAsync(fZ).then((() => {
-               console.log(`AD ${(0,GZ.b)(ZZ)}: Successfully request msn banner ad`)
-             })).catch((fZ => {
-               console.log(`AD ${(0,GZ.b)(ZZ)}: Error while requesting msn banner ad`, fZ)
-             }))
+               th || (th = "constructor" == Wh)
+             }
+             if (Hh && !th) {
+               var mh = hh.constructor,
+                 wh = bh.constructor;
+               mh == wh || !("constructor" in hh) || !("constructor" in bh) || "function" == typeof mh && mh instanceof mh && "function" == typeof wh && wh instanceof wh || (Hh = !1)
+             }
+             return kh.delete(hh), kh.delete(bh), Hh
+           }(hh, bh, Bh, xh, Vh, nh))
+         }(hh, bh, Nb, Bh, xh, Vh))
+       }
+ 
+       function gb(hh) {
+         return !(!VB(hh) || (bh = hh, Ah && Ah in bh)) && (BB(hh) || Dh(hh) ? hb : ph).test(Ab(hh));
+         var bh
+       }
+ ... (46 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L156` → after: `L6641-L6651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6641-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6641-L6651) · [Before (L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L156)

```diff
-         } else console.warn(`AD ${(0,GZ.b)(ZZ)}: couldn't find an msn unit that fit screen size`)
+         }(hh) : function(hh) {
+           return Gb(hh) ? (bh = Ub(hh), function(hh) {
+             return null == hh ? void 0 : hh[bh]
+           }) : function(hh) {
+             return function(bh) {
+               return Sb(bh, hh)
+             }
+           }(hh);
+           var bh
+         }(hh);
+         var bh, Bh
```

#### 23. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L158-L159` → after: `L6653-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6653-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6653-L6662) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L158-L159)

```diff
-       async clearBanner(ZZ) {
-         null !== this.currentlyShowingBannerPlacement && (0, GZ.b)(ZZ) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,GZ.b)(ZZ)}: Attempting to clear msn banner ads for banner`, ZZ), await this.clearAllBannerAds())
+ 
+       function sb(hh) {
+         if (! function(hh) {
+             var bh = hh && hh.constructor,
+               Bh = "function" == typeof bh && bh.prototype || rh;
+             return hh === Bh
+           }(hh)) return vb(hh);
+         var bh = [];
+         for (var Bh in Object(hh)) Eh.call(hh, Bh) && "constructor" != Bh && bh.push(Bh);
+         return bh
```

#### 24. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L161-L168` → after: `L6664-L6784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6664-L6784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6664-L6784) · [Before (L161-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L161-L168)

```diff
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
-         } catch (ZZ) {
-           console.log("AD: Error while clearing all msn banner ads", ZZ)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+ 
+       function qb(hh) {
+         return hB(hh) ? hh : rb(hh)
+       }
+ 
+       function zb(hh, bh, Bh, xh, Vh, kh) {
+         var Oh = 2 & Vh,
+           vh = hh.length,
+           Zh = bh.length;
+         if (vh != Zh && !(Oh && Zh > vh)) return !1;
+         var Rh = kh.get(hh);
+         if (Rh && kh.get(bh)) return Rh == bh;
+         var nh = -1,
+           oh = !0,
+           Wh = 1 & Vh ? new Qb : void 0;
+         for (kh.set(hh, bh), kh.set(bh, hh); ++nh < vh;) {
+ ... (105 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L171-L173` → after: `L6788-L6797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6788-L6797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6788-L6797) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L171-L173)

```diff
-       playVideoOrRewarded(ZZ, fZ, QZ) {
-         const aZ = fZ => {
-           console.error(`AD: Error while playing MSN ${ZZ} ad: `, fZ), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), QZ()
+ 
+       function Mb(hh, bh) {
+         if ("function" != typeof hh || bh && "function" != typeof bh) throw new TypeError("Expected a function");
+         var Bh = function() {
+           var xh = arguments,
+             Vh = bh ? bh.apply(this, xh) : xh[0],
+             kh = Bh.cache;
+           if (kh.has(Vh)) return kh.get(Vh);
+           var Oh = hh.apply(this, xh);
+           return Bh.cache = kh.set(Vh, Oh), Oh
```

#### 26. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L175-L189` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6799) · [Before (L175-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L175-L189)

```diff
-         if (window.$msstart) {
-           console.log(`AD: Attempting to play MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "flex";
-           const QZ = async () => {
-             try {
-               const QZ = await window.$msstart.loadAdsAsync("rewarded" === ZZ),
-                 aZ = await window.$msstart.showAdsAsync(QZ.instanceId);
-               this.clearAllBannerAds(), await aZ.showAdsCompletedAsync, console.log(`AD: Successfully finished MSN ${ZZ} ad`), document.getElementById("GenericVideoWrapper").style.display = "none", window.adCompleteSoResume(), fZ()
-             } catch (QZ) {
-               aZ(QZ)
-             }
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), QZ()
-         } else aZ(`AD: Can't play MSN ${ZZ} ad because sdk is not loaded`)
+         return Bh.cache = new(Mb.Cache || Yb), Bh
```

#### 27. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L193-L203` → after: `L6802-L6803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6802-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6802-L6803) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L193-L203)

```diff
-     function qZ(ZZ) {
-       let fZ, QZ;
-       switch (ZZ.placement) {
-         case "top":
-           fZ = (window.innerWidth - ZZ.width) / 2, QZ = CZ;
-           break;
-         case "right":
-           fZ = window.innerWidth - ZZ.width - CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10;
-           break;
-         case "left":
-           fZ = CZ, QZ = window.innerHeight / 2 - ZZ.height / 2 - 10
+       function Eb(hh, bh) {
+         return hh === bh || hh !== hh && bh !== bh
```

#### 28. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L205-L209` → after: `L6805-L6809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6805-L6809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6805-L6809) · [Before (L205-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L205-L209)

```diff
-       return {
-         x1: fZ,
-         y1: QZ,
-         x2: fZ + ZZ.width,
-         y2: QZ + ZZ.height
+ 
+       function ub(hh) {
+         return function(hh) {
+           return kB(hh) && bB(hh)
+         }(hh) && Eh.call(hh, "callee") && (!kb.call(hh, "callee") || uh.call(hh) == kh)
```

#### 29. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L211` → after: `L6811-L6812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6811-L6812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6811-L6812) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L211)

```diff
-     }
+       Mb.Cache = Yb;
+       var hB = Array.isArray;
```

#### 30. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L213-L217` → after: `L6814-L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6814-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/218.js#L6814-L6867) · [Before (L213-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/218.js#L213-L217)

```diff
-     function zZ(ZZ, fZ) {
-       const QZ = qZ(ZZ),
-         aZ = qZ(fZ);
-       return !(QZ.x2 <= aZ.x1 || aZ.x2 <= QZ.x1 || QZ.y2 <= aZ.y1 || aZ.y2 <= QZ.y1)
-     }
+       function bB(hh) {
+         return null != hh && xB(hh.length) && !BB(hh)
+       }
+ 
+       function BB(hh) {
+         var bh = VB(hh) ? uh.call(hh) : "";
+         return bh == nh || "[object GeneratorFunction]" == bh
+       }
+ 
+       function xB(hh) {
+         return "number" == typeof hh && hh > -1 && hh % 1 == 0 && hh <= xh
+       }
+ 
+       function VB(hh) {
+         var bh = typeof hh;
+         return !!hh && ("object" == bh || "function" == bh)
+ ... (38 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   11019: (ZZ, fZ, QZ) => {
+   11040: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => GZ
+       BloxdMsnAccountSdk: () => Wh,
+       MsnSdkAdaptor: () => fh
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L8-L9` → after: `L9-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L9-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L9-L110) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(1436),
+       kh = Bh(2347),
+       Oh = Bh(6967),
+       vh = Bh(419),
+       Zh = Bh(2341);
+     const Rh = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let nh = null;
+ 
+     function oh() {
+       return nh ??= async function() {
+         await (0, Vh.c)(Rh, {}, !1);
+         for (let hh = 0; hh < 50 && !window.$msstart; hh++) await (0, vh.P)(100)
+       }(), nh
+     }
+     class Wh {
+ ... (86 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L11-L12` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L112-L113) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L11-L12)

```diff
-       constructor(ZZ) {
-         super(), this.setOnEndCb = ZZ, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L46` → after: `L116-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L116-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L116-L190) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L15-L46)

```diff
-         let ZZ;
-         let fZ;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: QZ => {
-             const aZ = () => {
-               fZ && (window.adCompleteSoResume(), fZ = !1), ZZ && (ZZ(), ZZ = null)
-             };
-             switch (QZ.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), fZ = !1, ZZ ? (ZZ(), ZZ = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), fZ = !0;
- ... (16 more removed lines; see GitHub link above)
+         return await oh(), new fh
+       }
+       playVideoAd(hh, bh) {
+         this.playVideoOrRewarded("video", hh, hh)
+       }
+       playRewarded(hh, bh) {
+         this.playVideoOrRewarded("rewarded", hh, bh)
+       }
+       canShowBloxdAd(hh) {
+         for (const bh in th)
+           if (hh.adId in th[bh]) return !1;
+         return !0
+       }
+       async renderBanner(hh) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Oh.d)(hh)}: msn placement is already showing so not requesting`);
+         const bh = th[hh.adType][hh.adId];
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L48-L65` → after: `L192-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L192-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/219.js#L192-L223) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/219.js#L48-L65)

```diff
-           }
-         }, await (0, sZ.b)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new GZ((fZ => {
-           ZZ = fZ
-         }))
-       }
-       playVideoAd(ZZ, fZ) {
-         this.setOnEndCb(ZZ), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(ZZ) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(ZZ.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, ZZ.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: ZZ.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), Bh()
+         } else xh(`AD: Can't play MSN ${hh} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function Xh(hh) {
+       let bh, Bh;
+       switch (hh.placement) {
+         case "top":
+           bh = (window.innerWidth - hh.width) / 2, Bh = Th;
+           break;
+         case "right":
+           bh = window.innerWidth - hh.width - Th, Bh = window.innerHeight / 2 - hh.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L4-L6)

```diff
-   11024: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       CoolMathGamesSdkAdaptor: () => GZ
+   11049: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       EmptyBannerSdkAdaptor: () => kh,
+       UnusedBannerSdkAdaptor: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L9-L10) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(2351),
+       Vh = Bh(1746);
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L11-L16` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L12-L13) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L11-L16)

```diff
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       constructor(hh) {
+         super(), this.wrapperDepth = hh, this.name = "emptybanners", this.slots = new WeakMap
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L18-L21` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L15-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L15-L36) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ZZ = document.getElementsByClassName("ads-popup");
-         for (const fZ of ZZ) fZ instanceof HTMLElement && (fZ.style.position = "fixed")
+       renderBanner(hh) {
+         var bh;
+         const Bh = document.getElementById(hh.divId);
+         if (null === Bh) return void console.warn(`AD ${hh.divId}: no slot for the empty box`);
+         this.slots.set(hh, Bh);
+         ! function(hh, bh, Bh) {
+           let {
+             width: xh,
+             height: Vh
+           } = bh, kh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+           const Oh = document.createElement("iframe");
+           Oh.style.cssText = `display:block;width:${xh}px;height:${Vh}px;border:0`, Bh(Oh);
+           let vh = document.createElement("div");
+           vh.append(Oh);
+           for (let Zh = 0; Zh < kh; Zh++) {
+             const hh = document.createElement("div");
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L23-L24` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L38-L40) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       clearBanner(hh) {
+         var bh;
+         null === (bh = this.slots.get(hh)) || void 0 === bh || bh.replaceChildren()
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L26-L27` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/220.js#L42-L45) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/220.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, sZ.b)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, sZ.b)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new GZ
+     }
+     class Oh extends Vh.d {
+       canShowBloxdAd() {
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L4)

```diff
-   11026: (ZZ, fZ, QZ) => {
+   11051: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L6)

```diff
-       AdMobSdkAdaptor: () => tZ
+       GameDistributionSdkAdaptor: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L8-L174` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L8-L9) · [Before (L8-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L8-L174)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(20),
-       GZ = QZ(7627),
-       pZ = QZ(2282),
-       yZ = QZ(2310),
-       rZ = QZ(904),
-       NZ = QZ(11030),
-       gZ = QZ(1940),
-       IZ = QZ(1951),
-       CZ = QZ(1946);
- 
-     function KZ(ZZ, fZ, QZ) {
-       try {
-         (0, IZ.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ZZ,
- ... (151 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(1436);
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L177-L195` → after: `L12-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L12-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L12-L52) · [Before (L177-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L177-L195)

```diff
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const fZ = this.unsettledInterstitials[0];
-           var QZ;
-           "ads.showInterstitial" !== ZZ || void 0 === fZ || fZ.opened || (fZ.opened = !0, null === (QZ = fZ.onCovers) || void 0 === QZ || QZ.call(fZ))
-         })), pZ.appBridge.on("ads.bannerStatus", (ZZ => {
-           let {
-             placementId: fZ,
-             shown: QZ,
-             error: aZ
-           } = ZZ;
-           const sZ = this.loadsAwaitingAnswer.delete(fZ),
-             GZ = this.isPlacementUp(fZ);
-           if (this.answers.answered(fZ, {
-               answersLoad: sZ,
-               up: GZ,
-               ZC: this.isPlacementKept(fZ)
- ... (3 more removed lines; see GitHub link above)
+         super(), this.setOnEndCb = hh, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let hh;
+         let bh;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Bh => {
+             const xh = () => {
+               bh && (window.adCompleteSoResume(), bh = !1), hh && (hh(), hh = null)
+             };
+             switch (Bh.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), bh = !1, hh ? (hh(), hh = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L55-L56) · [Before (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L198-L200)

```diff
-       static async setup() {
-         const ZZ = "mobileIos" === nZ.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${ZZ}`), new tZ(ZZ)
+       playVideoAd(hh, bh) {
+         this.setOnEndCb(hh), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L58-L59) · [Before (L202-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L202-L273)

```diff
-       muteGameDuring(ZZ) {
-         return this.fullScreenAdsInFlight++, sZ.e.set({
-           soundOnFromAd: !1
-         }), ZZ.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (sZ.e.set({
-             soundOnFromAd: !0
-           }), GZ.c.recoverAudio())
-         }))
-       }
-       playRewarded(ZZ, fZ) {
-         const QZ = this.adUnitIds.rewarded,
-           aZ = pZ.appBridge.request("ads.showRewarded", {
-             placementId: QZ
-           });
-         hZ("rewarded", "ads.showRewarded", aZ, this.muteGameDuring(aZ).then((QZ => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/221.js#L62-L64) · [Before (L276-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/221.js#L276-L326)

```diff
-         var fZ;
-         const QZ = (0, JZ.b)(ZZ),
-           aZ = this.adUnitIds.banners[QZ];
-         if (void 0 === aZ) return;
-         const sZ = document.getElementById(ZZ.divId);
-         if (!sZ) return console.warn(`AD ${QZ}: AdMob renderBanner called but div ${ZZ.divId} is not in DOM`), void this.clearKeptBanner(ZZ);
-         const GZ = sZ.getBoundingClientRect(),
-           yZ = window.innerWidth,
-           rZ = window.innerHeight;
-         if (0 === yZ || 0 === rZ) return console.warn(`AD ${QZ}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ZZ);
-         const NZ = (0, eZ.h)(ZZ.alias, GZ.width, GZ.height);
-         if (0 === NZ.length) {
-           console.log(`AD ${QZ}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${GZ.width}x${GZ.height} slot`);
-           const ZZ = this.bannerPlacementByBloxdId.get(QZ);
-           return void(void 0 !== ZZ && this.dropBanner(QZ, ZZ))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(hh.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, hh.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: hh.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((hh => console.info(hh)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L4)

```diff
-   11044: (ZZ, fZ, QZ) => {
+   11054: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => GZ
+       CoolMathGamesSdkAdaptor: () => kh
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(1436);
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L12-L24) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const hh = document.getElementsByClassName("ads-popup");
+         for (const bh of hh) bh instanceof HTMLElement && (bh.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L27) · [Before (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ZZ) {
-           window.adsbygoogle.push(ZZ)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, sZ.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new GZ
+         return await (0, Vh.c)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Vh.c)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new kh
```

#### 6. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/222.js#L30-L36) · [Before (L30-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/222.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let QZ = !1;
-         const aZ = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), QZ = !0, ZZ()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === fZ ? "start" : "next",
-           name: fZ,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(aZ), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), hh()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L4)

```diff
-   11050: (ZZ, fZ, QZ) => {
+   11059: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L6)

```diff
-       AditudeSdkAdaptor: () => pZ
+       AdMobSdkAdaptor: () => Nh
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L9` → after: `L8-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L8-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L8-L148) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L8-L9)

```diff
-     var aZ = QZ(1752),
-       sZ = QZ(1482);
+     var xh = Bh(1746),
+       Vh = Bh(19),
+       kh = Bh(7672),
+       Oh = Bh(2280),
+       vh = Bh(2319),
+       Zh = Bh(886),
+       Rh = Bh(11067),
+       nh = Bh(1952),
+       oh = Bh(1960),
+       Wh = Bh(1958);
+ 
+     function Th(hh, bh, Bh) {
+       try {
+         (0, oh.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: hh,
+ ... (125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L11-L12` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L150-L173) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L15-L16` → after: `L176-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L176-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L176-L196) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L15-L16)

```diff
-       constructor() {
-         super(), this.name = "aditude"
+       constructor(hh) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const bh = this.unsettledInterstitials[0];
+           var Bh;
+           "ads.showInterstitial" !== hh || void 0 === bh || bh.opened || (bh.opened = !0, null === (Bh = bh.onCovers) || void 0 === Bh || Bh.call(bh))
+         })), Oh.appBridge.on("ads.bannerStatus", (hh => {
+           let {
+             placementId: bh,
+             shown: Bh,
+             error: xh
+           } = hh;
+           const Vh = this.loadsAwaitingAnswer.delete(bh),
+             kh = this.isPlacementUp(bh);
+           if (this.answers.answered(bh, {
+               answersLoad: Vh,
+               up: kh,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L19-L24` → after: `L199-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L199-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L199-L209) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, sZ.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new pZ
-       }
-       playVideoAd(ZZ, fZ) {
-         this.playVideoOrRewarded("video", ZZ, ZZ)
+         const hh = "mobileIos" === wh.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${hh}`), new Nh(hh)
+       }
+       muteGameDuring(hh) {
+         return this.fullScreenAdsInFlight++, Vh.d.set({
+           soundOnFromAd: !1
+         }), hh.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Vh.d.set({
+             soundOnFromAd: !0
+           }), kh.c.recoverAudio())
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L27` → after: `L212-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L212-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L212-L273) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", ZZ, fZ)
+         const Bh = this.adUnitIds.rewarded,
+           xh = Oh.appBridge.request("ads.showRewarded", {
+             placementId: Bh
+           });
+         Kh("rewarded", "ads.showRewarded", xh, this.muteGameDuring(xh).then((Bh => {
+           let {
+             rewarded: xh
+           } = Bh;
+           xh ? hh() : bh()
+         }), (hh => {
+           console.warn(`AD ${Bh}: AdMob rewarded failed:`, hh), bh()
+         })), (hh => {
+           let {
+             rewarded: bh
+           } = hh;
+           return bh ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L43-L69` → after: `L277-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L277-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L277-L304) · [Before (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L43-L69)

```diff
-         let sZ = !1;
-         const pZ = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", sZ = !0
-           },
-           yZ = (ZZ, fZ) => {
-             console.error(`AD: Error while playing Aditude video ad: ${ZZ}:`, fZ), pZ(), QZ()
-           };
-         if (console.log(`AD: Requesting Aditude ${ZZ} ad`), void 0 === (null === (aZ = window.tude) || void 0 === aZ ? void 0 : aZ.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${ZZ} ad playing`), void yZ("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: GZ[ZZ],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((QZ => {
- ... (11 more removed lines; see GitHub link above)
+         const Bh = (0, lh.d)(hh),
+           xh = this.adUnitIds.banners[Bh];
+         if (void 0 === xh) return;
+         const Vh = document.getElementById(hh.divId);
+         if (!Vh) return console.warn(`AD ${Bh}: AdMob renderBanner called but div ${hh.divId} is not in DOM`), void this.clearKeptBanner(hh);
+         const kh = Vh.getBoundingClientRect(),
+           vh = window.innerWidth,
+           Zh = window.innerHeight;
+         if (0 === vh || 0 === Zh) return console.warn(`AD ${Bh}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(hh);
+         const Rh = (0, dh.i)(hh.alias, kh.width, kh.height);
+         if (0 === Rh.length) {
+           console.log(`AD ${Bh}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${kh.width}x${kh.height} slot`);
+           const hh = this.bannerPlacementByBloxdId.get(Bh);
+           return void(void 0 !== hh && this.dropBanner(Bh, hh))
+         }
+         const nh = this.bannerPlacementByBloxdId.get(Bh) === xh,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L71-L79` → after: `L306-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L306-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/223.js#L306-L386) · [Before (L71-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/223.js#L71-L79)

```diff
-               aZ(500), aZ(1e3), aZ(1500), aZ(2e3)
-             })).catch((ZZ => {
-               yZ("Error occurred while requesting instream player", ZZ)
-             }))
-           } catch (QZ) {
-             yZ("Failed to request instream player", QZ)
-           }
-         }))
-       }
+             return Oh.left >= -1 && Oh.top >= -1 && Oh.right <= Bh.width + 1 && Oh.bottom <= Bh.height + 1 ? (0, Jh.f)(Oh, bh.width * xh / 2, bh.height * xh / 2) : {
+               left: Ih.e.clamp(hh.left, 0, Bh.width),
+               top: Ih.e.clamp(hh.top, 0, Bh.height),
+               right: Ih.e.clamp(hh.right, 0, Bh.width),
+               bottom: Ih.e.clamp(hh.bottom, 0, Bh.height)
+             }
+           }(kh, Th, {
+             width: vh,
+             height: Zh
+           }, dh.e),
+           th = {
+             x1: Hh.left / vh * 100,
+             y1: Hh.top / Zh * 100,
+             x2: Hh.right / vh * 100,
+             y2: Hh.bottom / Zh * 100
+           };
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/224.js#L4-L51) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/224.js#L5-L3063)

```diff
-   11085: (ZZ, fZ, QZ) => {
-     var aZ = QZ(11091);
-     fZ.d = {
-       prefix: aZ.prefix,
-       iconName: aZ.iconName,
-       icon: [aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData]
-     }, fZ.g = fZ.d, aZ.prefix, aZ.iconName, aZ.width, aZ.height, aZ.aliases, aZ.unicode, aZ.svgPathData, aZ.aliases
-   },
-   11099: (ZZ, fZ) => {
-     var QZ = "alarm-clock",
-       aZ = [9200],
-       sZ = "f34e",
-       GZ = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     fZ.e = {
-       prefix: "fas",
-       iconName: QZ,
- ... (3043 more removed lines; see GitHub link above)
+   11083: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AdsenseForGamesSdkAdaptor: () => kh
+     });
+     var xh = Bh(1746),
+       Vh = Bh(1436);
+     class kh extends xh.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(hh) {
+           window.adsbygoogle.push(hh)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/225.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/225.js#L4-L28)

```diff
-   12758: (ZZ, fZ) => {
-     var QZ = "youtube",
-       aZ = [61802],
-       sZ = "f167",
-       GZ = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     fZ.e = {
-       prefix: "fab",
-       iconName: QZ,
-       icon: [576, 512, aZ, sZ, GZ]
-     }, fZ.h = fZ.e
-   },
-   42155: (ZZ, fZ) => {
-     var QZ = "anchor",
-       aZ = [9875],
-       sZ = "f13d",
-       GZ = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   11091: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       AditudeSdkAdaptor: () => Oh
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L8-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/225.js#L8-L80) · [Before (L30-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/225.js#L30-L281)

```diff
-     var QZ = "bolt",
-       aZ = [9889, "zap"],
-       sZ = "f0e7",
-       GZ = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     fZ.definition = {
-       prefix: "fas",
-       iconName: QZ,
-       icon: [448, 512, aZ, sZ, GZ]
-     }, fZ.faBolt = fZ.definition, fZ.prefix = "fas", fZ.iconName = QZ, fZ.width = 448, fZ.height = 512, fZ.ligatures = aZ, fZ.unicode = sZ, fZ.svgPathData = GZ, fZ.aliases = aZ
-   },
-   11350: (ZZ, fZ) => {
-     var QZ = "circle",
-       aZ = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sZ = "f111",
-       GZ = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     fZ.b = {
- ... (236 more removed lines; see GitHub link above)
+     var xh = Bh(1746),
+       Vh = Bh(1436);
+     const kh = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class Oh extends xh.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Vh.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Oh
+       }
+       playVideoAd(hh, bh) {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L5-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L5-L56) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L4-L11)

```diff
-   13419: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => zZ,
-       d: () => uZ,
-       h: () => qZ,
-       k: () => vZ,
-       m: () => KZ,
-       q: () => CZ
+   11109: (hh, bh, Bh) => {
+     var xh = Bh(11111);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.g = bh.d, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11113: (hh, bh) => {
+     var Bh = "alarm-clock",
+       xh = [9200],
+       Vh = "f34e",
+       kh = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     bh.d = {
+       prefix: "fas",
+       iconName: Bh,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L13-L137` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L58-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L58-L136) · [Before (L13-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L13-L137)

```diff
-     QZ(74);
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(764),
-       pZ = QZ(3354),
-       yZ = QZ(1509),
-       rZ = QZ(5396),
-       NZ = QZ(13428),
-       gZ = QZ(1395);
- 
-     function IZ(ZZ) {
-       return (0, NZ.s)(ZZ, GZ.j, NZ.d, NZ.h, NZ.l)
-     }
- 
-     function CZ(ZZ) {
-       const fZ = [];
- ... (109 more removed lines; see GitHub link above)
+     var Bh = "angles-up",
+       xh = ["angle-double-up"],
+       Vh = "f102",
+       kh = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faAnglesUp = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11138: (hh, bh) => {
+     var Bh = "archway",
+       xh = [],
+       Vh = "f557",
+       kh = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     bh.d = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L139-L329` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L138-L166) · [Before (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L139-L329)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(7450),
-       GZ = QZ(1422),
-       pZ = QZ(1900),
-       yZ = QZ(23),
-       rZ = QZ(6844),
-       NZ = QZ(3354),
-       gZ = QZ(764),
-       IZ = QZ(2637),
-       CZ = QZ(2696),
-       KZ = QZ(1509),
-       vZ = QZ(20),
-       uZ = QZ(2126),
-       qZ = QZ(13419),
-       zZ = QZ(13432),
-       hZ = QZ(13428),
- ... (175 more removed lines; see GitHub link above)
+     var Bh = "arrow-up-right-from-square",
+       xh = ["external-link"],
+       Vh = "f08e",
+       kh = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowUpRightFromSquare = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11176: (hh, bh, Bh) => {
+     var xh = Bh(11178);
+     bh.e = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L331-L334` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L168-L176) · [Before (L331-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L331-L334)

```diff
-     var aZ = QZ(2619);
-     const sZ = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       GZ = ZZ => "string" === typeof ZZ.icon && "" !== ZZ.icon && "string" === typeof ZZ.keycode && sZ.test(ZZ.keycode),
-       pZ = ZZ => "Space" === ZZ ? "_" : aZ.e[ZZ]
+     var Bh = "arrows-left-right",
+       xh = ["arrows-h"],
+       Vh = "f07e",
+       kh = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.faArrowsLeftRight = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 576, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L336-L338` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L178-L180) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L336-L338)

```diff
-   13432: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => sZ
+   11192: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L340-L344` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L182-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L182-L190) · [Before (L340-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L340-L344)

```diff
-     var aZ = QZ(20);
- 
-     function sZ() {
-       return !aZ.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var Bh = "arrows-rotate",
+       xh = [128472, "refresh", "sync"],
+       Vh = "f021",
+       kh = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowsRotate = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L346-L354` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L192-L194) · [Before (L346-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L346-L354)

```diff
-   13459: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => IZ,
-       f: () => uZ,
-       j: () => vZ,
-       k: () => oZ,
-       m: () => qZ,
-       p: () => hZ,
-       r: () => zZ
+   11178: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 8. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L356-L527` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L196-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L196-L240) · [Before (L356-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L356-L527)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(4579),
-       GZ = QZ(23),
-       pZ = QZ(20),
-       yZ = QZ(13464),
-       rZ = QZ(13456),
-       NZ = QZ(944),
-       gZ = QZ(5363);
-     const IZ = 2e3,
-       CZ = 2,
-       KZ = 8;
- 
-     function vZ(ZZ, fZ) {
-       let {
-         lowPriority: QZ = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var Bh = "arrows-up-down-left-right",
+       xh = ["arrows"],
+       Vh = "f047",
+       kh = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faArrowsUpDownLeftRight = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11196: (hh, bh) => {
+     var Bh = "award",
+       xh = [],
+       Vh = "f559",
+       kh = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     bh.b = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L529-L556` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L242-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L242-L318) · [Before (L529-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L529-L556)

```diff
-     const aZ = 14,
-       sZ = 6,
-       GZ = (aZ + sZ) / 2,
-       pZ = 200,
-       yZ = pZ / 2,
-       rZ = pZ / 2 - 1,
-       NZ = sZ / aZ * (pZ / 2),
-       gZ = (ZZ, fZ) => -Math.PI / 2 + 2 * ZZ * Math.PI / fZ,
-       IZ = (ZZ, fZ, QZ) => {
-         const aZ = 2 * Math.PI / QZ;
-         return (Math.round((Math.atan2(fZ, ZZ) + Math.PI / 2) / aZ) % QZ + QZ) % QZ
-       },
-       CZ = .5,
-       KZ = (ZZ, fZ, QZ) => Math.hypot(ZZ.x, ZZ.y) < CZ ? QZ : IZ(ZZ.x, ZZ.y, fZ),
-       vZ = (ZZ, fZ, QZ, aZ, sZ) => {
-         const GZ = Math.PI / fZ,
- ... (12 more removed lines; see GitHub link above)
+     var Bh = "bars",
+       xh = ["navicon"],
+       Vh = "f0c9",
+       kh = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faBars = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11230: (hh, bh) => {
+     var Bh = [128716],
+       xh = "f236",
+       Vh = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     bh.b = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L558-L654` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L320-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L320-L375) · [Before (L558-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L558-L654)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(20),
-       GZ = QZ(13456),
-       pZ = QZ(13459),
-       yZ = QZ(5363),
-       rZ = QZ(13419),
-       NZ = QZ(13464),
-       gZ = QZ(2275);
-     const IZ = 150,
-       CZ = 1e3;
- 
-     function KZ() {
-       const ZZ = (0, gZ.k)("wheelClosedDraw");
-       return "zero" === ZZ || "off" === ZZ ? ZZ : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var Bh = "bolt",
+       xh = [9889, "zap"],
+       Vh = "f0e7",
+       kh = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faBolt = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11268: (hh, bh) => {
+     var Bh = "bookmark",
+       xh = [128278, 61591],
+       Vh = "f02e",
+       kh = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     bh.c = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L656-L673` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L377-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L377-L452) · [Before (L656-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L656-L673)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(13394),
-       GZ = QZ(4573);
- 
-     function pZ() {
-       const ZZ = (0, GZ.i)("shopInfo"),
-         [, fZ] = (0, aZ.useState)((() => (0, sZ.c)(ZZ)));
-       return (0, GZ.g)("shopInfo", (ZZ => {
-         fZ((0, sZ.c)(ZZ))
-       })), !(0, sZ.c)(ZZ)
-     }
-   },
-   13366: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       f: () => pZ,
- ... (2 more removed lines; see GitHub link above)
+     var Bh = "camera",
+       xh = [62258, "camera-alt"],
+       Vh = "f030",
+       kh = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCamera = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11278: (hh, bh, Bh) => {
+     var xh = Bh(11286);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L675-L717` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L454-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L454-L532) · [Before (L675-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L675-L717)

```diff
-     var aZ = QZ(13371);
-     const sZ = ZZ => {
-         const fZ = [];
-         ZZ.holdingGun && fZ.push({
-           kind: "reload"
-         }), ZZ.touchscreenActionButton && fZ.push({
-           kind: "touchButton",
-           label: ZZ.touchscreenActionButton
-         });
-         for (const GZ of null !== (QZ = null === (sZ = ZZ.customButtons) || void 0 === sZ ? void 0 : sZ.filter(aZ.h)) && void 0 !== QZ ? QZ : []) {
-           var QZ, sZ;
-           fZ.push({
-             kind: "customButton",
-             id: GZ.id,
-             icon: GZ.icon,
-             description: GZ.description
- ... (27 more removed lines; see GitHub link above)
+     var Bh = "cart-shopping",
+       xh = [128722, "shopping-cart"],
+       Vh = "f07a",
+       kh = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [640, 512, xh, Vh, kh]
+     }, bh.faCartShopping = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 640, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11328: (hh, bh) => {
+     var Bh = "check",
+       xh = [10003, 10004],
+       Vh = "f00c",
+       kh = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     bh.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L719-L740` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L534-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L534-L542) · [Before (L719-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L719-L740)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(23),
-       GZ = QZ(1900),
-       pZ = QZ(13366),
-       yZ = QZ(13375);
-     let rZ = null;
-     const NZ = () => rZ,
-       gZ = ZZ => {
-         (0, pZ.i)(rZ, ZZ) || (rZ = ZZ, sZ.l.jI(yZ.d, rZ))
-       },
-       IZ = () => {
-         const [ZZ, fZ] = (0, aZ.useState)(NZ);
-         return (0, GZ.i)(yZ.d, fZ), ZZ
-       };
-     let CZ = !1;
-     const KZ = ZZ => {
- ... (6 more removed lines; see GitHub link above)
+     var Bh = "circle-info",
+       xh = ["info-circle"],
+       Vh = "f05a",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCircleInfo = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 14. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L742-L750` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L544-L546) · [Before (L742-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L742-L750)

```diff
-   13375: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => aZ,
-       f: () => sZ,
-       i: () => yZ,
-       j: () => rZ,
-       n: () => NZ,
-       r: () => pZ
+   11358: (hh, bh) => {
+     Object.defineProperty(bh, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L752-L765` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L548-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L548-L571) · [Before (L752-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L752-L765)

```diff
-     const aZ = "controllerActionHintChanged",
-       sZ = "controllerActionWheelHintChanged",
-       GZ = "controllerOpenChat",
-       pZ = "controllerSneakToggledChanged",
-       yZ = "controllerAttackLatchedChanged",
-       rZ = "controllerDropStackHoldChanged",
-       NZ = "controllerPickBlockHintChanged"
-   },
-   13293: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => pZ,
-       e: () => GZ,
-       f: () => rZ,
-       i: () => yZ
+     var Bh = "circle-plus",
+       xh = ["plus-circle"],
+       Vh = "f055",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCirclePlus = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11362: (hh, bh) => {
+     var Bh = "circle-xmark",
+       xh = [61532, "times-circle", "xmark-circle"],
+       Vh = "f057",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     bh.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L767-L791` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L573-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L573-L581) · [Before (L767-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L767-L791)

```diff
-     var aZ = QZ(1900),
-       sZ = QZ(1857);
-     const GZ = "controllerInventoryCursorChanged",
-       pZ = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "clock-rotate-left",
+       xh = ["history"],
+       Vh = "f1da",
+       kh = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [576, 512, xh, Vh, kh]
+     }, bh.faClockRotateLeft = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 576, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 17. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L793-L801` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L583-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L583-L670) · [Before (L793-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L793-L801)

```diff
-   13285: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => CZ,
-       e: () => yZ,
-       g: () => rZ,
-       j: () => pZ,
-       n: () => GZ,
-       r: () => gZ,
-       s: () => IZ
+   11377: (hh, bh) => {
+     var Bh = "cloud-bolt",
+       xh = [127785, "thunderstorm"],
+       Vh = "f76c",
+       kh = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     bh.e = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.g = bh.e
+   },
+   11385: (hh, bh) => {
+     var Bh = "cloud-fog",
+       xh = [127787, "fog"],
+       Vh = "f74e",
+       kh = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L803-L827` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L672-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L672-L680) · [Before (L803-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L803-L827)

```diff
-     let aZ = null;
-     const sZ = new Set,
-       GZ = ZZ => (aZ = ZZ, () => {
-         if (aZ === ZZ) {
-           aZ = null;
-           for (const ZZ of sZ) ZZ()
-         }
-       }),
-       pZ = ZZ => (sZ.add(ZZ), () => {
-         sZ.delete(ZZ)
-       }),
-       yZ = () => aZ,
-       rZ = () => null !== aZ;
-     let NZ = null;
-     const gZ = ZZ => {
-         NZ = ZZ
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "comment-dots",
+       xh = [128172, 62075, "commenting"],
+       Vh = "f4ad",
+       kh = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faCommentDots = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 19. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L829-L832` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L682-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L682-L714) · [Before (L829-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L829-L832)

```diff
-   13302: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       d: () => pZ
+   11426: (hh, bh) => {
+     var Bh = "comment-smile",
+       xh = [],
+       Vh = "f4b4",
+       kh = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     bh.d = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.h = bh.d
+   },
+   11433: (hh, bh, Bh) => {
+     var xh = Bh(11422);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L834-L858` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L716-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L716-L884) · [Before (L834-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L834-L858)

```diff
-     var aZ = QZ(74);
-     const sZ = new WeakMap,
-       GZ = ZZ => {
-         var fZ, QZ;
-         return null !== (fZ = null === (QZ = sZ.get(ZZ)) || void 0 === QZ ? void 0 : QZ.current) && void 0 !== fZ ? fZ : null
-       },
-       pZ = (ZZ, fZ) => {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ;
-         const GZ = (0, aZ.useRef)(null);
-         (0, aZ.useEffect)((() => {
-           const fZ = ZZ.current,
-             aZ = GZ.current;
-           fZ !== aZ && (aZ && sZ.get(aZ) === QZ && sZ.delete(aZ), GZ.current = fZ, fZ && sZ.set(fZ, QZ))
-         })), (0, aZ.useEffect)((() => () => {
-           const ZZ = GZ.current;
- ... (9 more removed lines; see GitHub link above)
+     var Bh = "computer-mouse",
+       xh = [128433, "mouse"],
+       Vh = "f8cc",
+       kh = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faComputerMouse = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11453: (hh, bh) => {
+     var Bh = "cookie",
+       xh = [127850],
+       Vh = "f563",
+       kh = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     bh.e = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L860-L870` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L886-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L886-L894) · [Before (L860-L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L860-L870)

```diff
-     QZ(23);
-     var aZ = QZ(2631),
-       sZ = QZ(1857),
-       GZ = QZ(1845);
-     const pZ = ZZ => {
-         var fZ, QZ;
-         return (0, GZ.k)() && null !== (fZ = null === (QZ = (0, sZ.e)()) || void 0 === QZ ? void 0 : QZ.getGlyphForNoaAction(ZZ)) && void 0 !== fZ ? fZ : null
-       },
-       yZ = "controllerGlyph:",
-       rZ = ZZ => ZZ.startsWith(yZ);
-     GZ.d, aZ.e, aZ.c
+     var Bh = "ellipsis",
+       xh = ["ellipsis-h"],
+       Vh = "f141",
+       kh = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [448, 512, xh, Vh, kh]
+     }, bh.faEllipsis = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 448, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 22. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L872-L876` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L896-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L896-L986) · [Before (L872-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L872-L876)

```diff
-   12786: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => pZ,
-       c: () => rZ,
-       d: () => GZ
+   11569: (hh, bh, Bh) => {
+     var xh = Bh(11562);
+     bh.d = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.h = bh.d, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11578: (hh, bh) => {
+     var Bh = "exclamation",
+       xh = [10069, 10071, 61738],
+       Vh = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     bh.e = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [128, 512, xh, "21", Vh]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L878-L938` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L988-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L988-L1011) · [Before (L878-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L878-L938)

```diff
-     const aZ = (ZZ, fZ) => {
-         var QZ, aZ;
-         return null !== (QZ = ZZ && (null === (aZ = Object.getOwnPropertyDescriptor(ZZ, fZ)) || void 0 === aZ ? void 0 : aZ.get)) && void 0 !== QZ ? QZ : null
-       },
-       sZ = ZZ => {
-         const fZ = ZZ.vendorName;
-         return "string" === typeof fZ ? fZ : void 0
-       },
-       GZ = ZZ => {
-         const fZ = ZZ;
-         return {
-           index: fZ.index,
-           id: fZ.id,
-           connected: fZ.connected,
-           mapping: fZ.mapping,
-           buttons: Array.from(fZ.buttons, (ZZ => ({
- ... (45 more removed lines; see GitHub link above)
+     var Bh = "face-dizzy",
+       xh = ["dizzy"],
+       Vh = "f567",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFaceDizzy = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11638: (hh, bh) => {
+     var Bh = "face-raised-eyebrow",
+       xh = [],
+       Vh = "e388",
+       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     bh.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L940-L978` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1013-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1013-L1044) · [Before (L940-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L940-L978)

```diff
-     const aZ = {
-         min: .1,
-         max: .3
-       },
-       sZ = 1e3,
-       GZ = 100;
-     class pZ {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(ZZ, fZ) {
-         const QZ = null === this.lastMs ? 0 : Math.min(Math.max(0, fZ - this.lastMs), GZ);
-         this.lastMs = fZ;
-         const pZ = Math.hypot(ZZ.x, ZZ.y);
-         if (pZ >= aZ.max) return this.anchor = null, void(this.returning = !0);
-         pZ >= aZ.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var Bh = "face-smile",
+       xh = [128578, "smile"],
+       Vh = "f118",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFaceSmile = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11645: (hh, bh) => {
+     var Bh = "face-worried",
+       xh = [],
+       Vh = "e3a3",
+       kh = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     bh.d = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L980-L1019` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1046-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1046-L1074) · [Before (L980-L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L980-L1019)

```diff
-     const aZ = ZZ => ({
-         pressed: ZZ,
-         value: ZZ ? 1 : 0
-       }),
-       sZ = ZZ => {
-         const fZ = fZ => {
-             var QZ;
-             return null !== (QZ = ZZ.buttons[fZ]) && void 0 !== QZ ? QZ : aZ(!1)
-           },
-           QZ = fZ => {
-             var QZ;
-             return null !== (QZ = ZZ.axes[fZ]) && void 0 !== QZ ? QZ : 0
-           },
-           sZ = ZZ.axes.length > 9,
-           GZ = sZ ? (ZZ => {
-             const fZ = 0 !== ZZ;
- ... (24 more removed lines; see GitHub link above)
+     var Bh = "feather-pointed",
+       xh = ["feather-alt"],
+       Vh = "f56b",
+       kh = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faFeatherPointed = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11668: (hh, bh, Bh) => {
+     var xh = Bh(11673);
+     bh.b = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1021-L1034` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1076-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1076-L1084) · [Before (L1021-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L1021-L1034)

```diff
-     let aZ = null;
-     const sZ = function(ZZ) {
-         const fZ = {
-           cycle: ZZ,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return aZ = fZ, () => {
-           aZ === fZ && (aZ = null)
-         }
-       },
-       GZ = () => {
-         var ZZ;
-         return null !== (ZZ = aZ) && void 0 !== ZZ && ZZ.canCycle() ? aZ.cycle : null
-       }
+     var Bh = "file-lines",
+       xh = [128441, 128462, 61686, "file-alt", "file-text"],
+       Vh = "f15c",
+       kh = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [384, 512, xh, Vh, kh]
+     }, bh.faFileLines = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 384, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```

#### 27. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1036-L1044` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1086-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1086-L1192) · [Before (L1036-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L1036-L1044)

```diff
-   13441: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       c: () => pZ,
-       e: () => GZ,
-       h: () => aZ,
-       k: () => yZ,
-       o: () => NZ,
-       p: () => gZ
+   11691: (hh, bh, Bh) => {
+     var xh = Bh(11673);
+     bh.c = {
+       prefix: xh.prefix,
+       iconName: xh.iconName,
+       icon: [xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData]
+     }, bh.e = bh.c, xh.prefix, xh.iconName, xh.width, xh.height, xh.aliases, xh.unicode, xh.svgPathData, xh.aliases
+   },
+   11698: (hh, bh) => {
+     var Bh = "film",
+       xh = [127902, 62368, "film-alt", "film-simple"],
+       Vh = "f008",
+       kh = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     bh.b = {
+       prefix: "fas",
+       iconName: Bh,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1046-L1060` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1194-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1194-L1217) · [Before (L1046-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L1046-L1060)

```diff
-     const aZ = "controllerActionWheelOpen",
-       sZ = "controllerActionWheelAim",
-       GZ = "controllerActionWheelCommit",
-       pZ = "controllerActionWheelClose",
-       yZ = "controllerActionWheelPick";
-     let rZ = !1;
-     const NZ = () => rZ,
-       gZ = ZZ => {
-         rZ = ZZ
-       }
-   },
-   13437: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ,
-       h: () => sZ
+     var Bh = "gauge-high",
+       xh = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       Vh = "f625",
+       kh = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faGaugeHigh = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
+   },
+   11761: (hh, bh) => {
+     var Bh = "gavel",
+       xh = ["legal"],
+       Vh = "f0e3",
+       kh = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     bh.d = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L1062-L1066` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L1219-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/226.js#L1219-L1227) · [Before (L1062-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/226.js#L1062-L1066)

```diff
-     let aZ = 0;
-     const sZ = () => {
-         aZ++
-       },
-       GZ = () => aZ
+     var Bh = "gear",
+       xh = [9881, "cog"],
+       Vh = "f013",
+       kh = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     bh.definition = {
+       prefix: "fas",
+       iconName: Bh,
+       icon: [512, 512, xh, Vh, kh]
+     }, bh.faGear = bh.definition, bh.prefix = "fas", bh.iconName = Bh, bh.width = 512, bh.height = 512, bh.ligatures = xh, bh.unicode = Vh, bh.svgPathData = kh, bh.aliases = xh
```
