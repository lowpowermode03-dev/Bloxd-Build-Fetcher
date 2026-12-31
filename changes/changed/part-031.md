# Changed — Bundle Modifications Report (Part 031 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `31 / 210` (**288** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L6-L8` → after: `L249-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L249-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/210.js#L249-L280) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/210.js#L6-L8)

```diff
-       compilePagePack: () => ID,
-       prefetchCompiler: () => nD,
-       reconcileHint: () => sD
+       SHADER_PACK_BUILT_IN_PRESETS: () => cU.d,
+       SHADER_PACK_INPUTS_BINDING: () => dU.e,
+       SHADER_PACK_INPUTS_GROUP: () => dU.i,
+       SHADER_PACK_INPUTS_SIZE: () => dU.j,
+       SHADER_PACK_INPUTS_VAR: () => dU.k,
+       SHADER_PACK_MODES: () => dU.n,
+       SHADER_PACK_NOISE_BINDINGS: () => dU.p,
+       SHADER_PACK_NOISE_SIZE: () => dU.q,
+       SHADER_PACK_PROGRAMS: () => EU.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => dU.s,
+       SHADER_PACK_SKY_BINDINGS: () => dU.w,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => dU.y,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => dU.B,
+       SHADER_PACK_TEXTURES_BINDING: () => dU.F,
+       SKY_ACCESSOR: () => EU.e,
+       SKY_DEFAULT_ACCESSOR: () => EU.g,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L10-L170` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/210.js#L282-L285) · [Before (L10-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/210.js#L10-L170)

```diff
-     var cD = aD(11084),
-       mD = aD(11122),
-       kD = aD(11104),
-       TD = aD(11109),
-       vD = aD(11115);
- 
-     function nD() {
-       (0, cD.loadPageShaderPackCompiler)()
-     }
-     async function sD() {
-       const DD = await (0, cD.loadPageShaderPackCompiler)();
-       await (DD ? (0, mD.reconcileStoredShaderPackHint)(DD) : (0, mD.forgetShaderPackActiveHint)())
-     }
-     async function ID(DD) {
-       var ED;
-       const aD = await (0, cD.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var EU = aU(6637),
+       cU = aU(6630),
+       XU = aU(11246),
+       dU = aU(42968)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   11122: (DD, ED, aD) => {
+   55629: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L6-L8) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => wD,
-       forgetShaderPackActiveHint: () => BD,
-       isOtherApiVersion: () => HD,
-       isShaderPackActive: () => tD,
-       loadOwnShaderPack: () => WD,
-       pageShaderPackValidationVersion: () => QD,
-       reconcileStoredShaderPackHint: () => qD,
-       removeShaderPack: () => ND,
-       removeShaderPackIf: () => GD,
-       replaceShaderPack: () => MD,
-       restoreOwnShaderPack: () => bD,
-       saveShaderPack: () => VD,
-       shaderPackNeedsCheck: () => rD,
-       storedPackOutcome: () => KD,
-       storedShaderPackFiles: () => CD,
-       switchShaderPack: () => eD,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => DU,
+       prefetchCompiler: () => sU,
+       reconcileHint: () => hU
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L24-L33` → after: `L10-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L10-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L10-L132) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L24-L33)

```diff
-     var cD = aD(8818),
-       mD = aD(8816),
-       kD = aD(44),
-       TD = aD(6507),
-       vD = aD(1080),
-       nD = aD(6470),
-       sD = aD(11129),
-       ID = aD(11104);
-     const uD = "shaderPackOwn";
-     let yD = null;
+     var EU = aU(11217),
+       cU = aU(11263),
+       XU = aU(11237),
+       dU = aU(11252),
+       HU = aU(11259);
+ 
+     function sU() {
+       (0, EU.loadPageShaderPackCompiler)()
+     }
+     async function hU() {
+       const UU = await (0, EU.loadPageShaderPackCompiler)();
+       await (UU ? (0, cU.reconcileStoredShaderPackHint)(UU) : (0, cU.forgetShaderPackActiveHint)())
+     }
+     async function DU(UU) {
+       var pU;
+       const aU = await (0, EU.loadPageShaderPackCompiler)();
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L37-L42` → after: `L136-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L136-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L136-L141) · [Before (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L37-L42)

```diff
-         manifest: DD.manifest,
-         files: (0, cD.B)(DD.files),
-         validation: ED,
-         ...aD && {
-           listing: aD
-         }
+         headerVersion: (0, XU.pageShaderPackValidationVersion)(UU),
+         ok: 0 === pU.length,
+         errors: pU.slice(0, sU),
+         moreErrors: Math.max(0, pU.length - sU),
+         offInStrict: aU.offInStrict,
+         warnings: aU.warnings
```

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L47-L50` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L146) · [Before (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L47-L50)

```diff
-       return Object.keys(DD.files).map((ED => ({
-         path: ED,
-         source: DD.files[ED]
-       })))
+       return (0, HU.d)(UU, "validate the shader pack")
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L52-L146` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L148-L152) · [Before (L52-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L52-L146)

```diff
-     let FD = Promise.resolve();
- 
-     function jD(DD) {
-       const ED = FD.then(DD);
-       return FD = ED.catch((() => {})), ED
-     }
- 
-     function VD(DD, ED) {
-       return jD((async () => {
-         const aD = await AD(DD, ED);
-         return aD && void 0 === DD.preset && await kD.d.removeItem(uD), aD
-       }))
-     }
- 
-     function eD(DD, ED) {
-       return jD((async () => {
- ... (79 more removed lines; see GitHub link above)
+     async function VU(UU) {
+       try {
+         return await UU.requestDevice()
+       } catch (pU) {
+         return console.error("Couldn't get a WebGPU device to validate the shader pack.", pU), null
```

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L149-L177` → after: `L155-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L155-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/211.js#L155-L171) · [Before (L149-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/211.js#L149-L177)

```diff
- 
-     function HD(DD) {
-       return !(0, mD.i)(DD.manifest.apiVersion)
-     }
- 
-     function QD(DD) {
-       return yD ??= DD.Aq((0, ID.shaderPackTextures)()), yD
-     }
- 
-     function rD(DD, ED) {
-       var aD;
-       return (null === (aD = DD.validation) || void 0 === aD ? void 0 : aD.headerVersion) !== QD(ED)
-     }
- 
-     function qD(DD) {
-       return jD((async () => {
- ... (13 more removed lines; see GitHub link above)
+     async function bU(UU, pU, aU) {
+       pU.pushErrorScope("validation");
+       const EU = pU.createShaderModule({
+           code: aU.code
+         }),
+         cU = pU.popErrorScope(),
+         {
+           messages: XU
+         } = await EU.getCompilationInfo(),
+         dU = XU.filter((UU => "error" === UU.type)).map((pU => UU.mapValidationMessage(aU, pU))),
+         HU = await cU;
+       return HU && 0 === dU.length && dU.push({
+         file: null,
+         line: 0,
+         message: HU.message,
+         variants: [aU.key]
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L4-L22) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L4-L9)

```diff
-   11157: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => VD,
-       g: () => AD,
-       i: () => eD,
-       k: () => MD
+   11263: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       forgetOwnShaderPack: () => fU,
+       forgetShaderPackActiveHint: () => uU,
+       isOtherApiVersion: () => ZU,
+       isShaderPackActive: () => PU,
+       loadOwnShaderPack: () => TU,
+       pageShaderPackValidationVersion: () => xU,
+       reconcileStoredShaderPackHint: () => BU,
+       removeShaderPack: () => RU,
+       removeShaderPackIf: () => FU,
+       replaceShaderPack: () => WU,
+       restoreOwnShaderPack: () => rU,
+       saveShaderPack: () => bU,
+       shaderPackNeedsCheck: () => zU,
+       storedPackOutcome: () => IU,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L11-L24` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L24-L33) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L11-L24)

```diff
-     var cD = aD(70),
-       mD = aD(11161),
-       kD = aD(7544),
-       TD = aD(1883),
-       vD = aD(5867),
-       nD = aD(1399),
-       sD = aD.n(nD),
-       ID = aD(25),
-       uD = aD(2238),
-       yD = aD(1870),
-       SD = aD(2478),
-       CD = aD(11154),
-       FD = aD(11187),
-       jD = aD(1435);
+     var EU = aU(8907),
+       cU = aU(8898),
+       XU = aU(43),
+       dU = aU(6620),
+       HU = aU(1135),
+       sU = aU(6586),
+       hU = aU(11270),
+       DU = aU(11237);
+     const vU = "shaderPackOwn";
+     let AU = null;
```

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L26-L803` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L35-L41) · [Before (L26-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L26-L803)

```diff
-     function VD(DD) {
-       let {
-         label: ED,
-         onClick: aD,
-         checked: cD,
-         circleInfoText: mD,
-         className: vD,
-         disabled: nD,
-         note: ID
-       } = DD;
-       return (0, jD.jsxs)("div", {
-         "aria-disabled": nD || void 0,
-         "data-pad-focusable": !0,
-         className: sD()("SettingBox CheckboxContainer", {
-           [vD]: vD,
-           SettingBoxDisabled: nD
- ... (762 more removed lines; see GitHub link above)
+     function nU(UU, pU, aU) {
+       return {
+         manifest: UU.manifest,
+         files: (0, EU.x)(UU.files),
+         validation: pU,
+         ...aU && {
+           listing: aU
```

#### 4. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L809-L840` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L47-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L47-L82) · [Before (L809-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L809-L840)

```diff
-       let {
-         packUse: ED
-       } = DD;
-       const {
-         t: aD
-       } = (0, AD.H)(), {
-         webGpuUsable: cD,
-         inUse: mD,
-         busy: kD,
-         errorKey: TD,
-         use: vD
-       } = ED, nD = (0, ZD.c)(), sD = mD && !nD;
-       return (0, HD.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, HD.jsxs)(CD.m, {
-           disabled: !0 !== cD || mD || nD,
- ... (16 more removed lines; see GitHub link above)
+       return Object.keys(UU.files).map((pU => ({
+         path: pU,
+         source: UU.files[pU]
+       })))
+     }
+     let KU = Promise.resolve();
+ 
+     function VU(UU) {
+       const pU = KU.then(UU);
+       return KU = pU.catch((() => {})), pU
+     }
+ 
+     function bU(UU, pU) {
+       return VU((async () => {
+         const aU = await qU(UU, pU);
+         return aU && void 0 === UU.preset && await XU.f.removeItem(vU), aU
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L844-L916` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L86-L103) · [Before (L844-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L844-L916)

```diff
-       var DD;
-       const {
-         t: ED
-       } = (0, AD.H)(), {
-         packId: aD
-       } = (0, vD.z)(), {
-         userContext: cD,
-         isUserContextUpdating: nD
-       } = (0, WD.d)(), [sD, ID] = (0, TD.useState)(null), [SD, FD] = (0, TD.useState)(null), [VD, eD] = (0, TD.useState)(0), MD = (0, TD.useRef)(0), {
-         label: PD,
-         goBack: ND
-       } = (0, tD.j)();
-       (0, bD.b)(ND), (0, TD.useEffect)((() => {
-         if (nD || void 0 === aD) return;
-         const DD = ++MD.current;
-         FD(null), wD.b.getShaderPack(cD, aD).then((ED => {
- ... (57 more removed lines; see GitHub link above)
+       return VU((async () => {
+         await XU.f.removeItem(vU)
+       }))
+     }
+ 
+     function WU(UU, pU, aU) {
+       return VU((async () => JSON.stringify(await (0, hU.e)()) === JSON.stringify(UU) && (null === pU ? (await lU(), !0) : qU(pU, aU))))
+     }
+     async function qU(UU, pU) {
+       const aU = await XU.f.setItem(hU.c, UU);
+       return aU && YU(UU, pU), aU
+     }
+     async function lU() {
+       await XU.f.removeItem(hU.c), (0, HU.f)(null)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L920-L938` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L107-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L107-L147) · [Before (L920-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L920-L938)

```diff
-       let {
-         item: ED,
-         favourites: aD,
-         packUse: cD
-       } = DD;
-       const mD = aD.isFavourite(ED.packId);
-       return (0, HD.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [MD.featureFlags.settings.canUseShaderPacks && (0, HD.jsx)(EE, {
-           packUse: cD
-         }), (0, HD.jsx)(CD.A, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             aD.toggle(ED.packId)
-           },
-           isLiked: !0 === mD,
- ... (3 more removed lines; see GitHub link above)
+       return VU((async () => {
+         const pU = await (0, hU.e)(!0);
+         return !(null === pU || !UU(pU)) && (await lU(), !0)
+       }))
+     }
+ 
+     function PU(UU, pU) {
+       return "active" === IU(UU, pU).kind
+     }
+ 
+     function IU(UU, pU) {
+       var aU;
+       if (null === UU) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L942-L1031` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L151) · [Before (L942-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L942-L1031)

```diff
-       let {
-         item: ED,
-         ownerPreview: aD,
-         bloxdhubSlug: cD,
-         actions: mD
-       } = DD;
-       const {
-         t: kD
-       } = (0, AD.H)(), TD = (0, eD.o)(), vD = null === cD ? null : (0, nD.d)(cD);
-       return (0, HD.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [ED.description && (0, HD.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: ED.description
-         }), (0, HD.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (74 more removed lines; see GitHub link above)
+       return !(0, cU.j)(UU.manifest.apiVersion)
```

#### 8. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1035-L1060` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L155) · [Before (L1035-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L1035-L1060)

```diff
-       let {
-         label: ED,
-         time: aD,
-         now: cD
-       } = DD;
-       const {
-         t: mD,
-         selectedLanguage: kD
-       } = (0, AD.H)(), TD = new Date(aD);
-       let vD = TD.toLocaleDateString();
-       if (cD - aD <= 30 * ID.g) {
-         const DD = (0, AD.p)(kD.code, "shaderPackListing:timeAgo");
-         vD = mD("shaderPackListing:timeAgo", {
-           time: (0, ID.U)(DD, aD, cD)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return AU ??= UU.vx((0, DU.shaderPackTextures)()), AU
```

#### 9. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1079-L1121` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L158-L160) · [Before (L1079-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L1079-L1121)

```diff
-     function uD(DD, ED, aD) {
-       const mD = (0, cD.useRef)(aD);
-       mD.current = aD, (0, cD.useEffect)((() => {
-         const aD = DD.current;
-         if (!ED || null === aD) return;
-         let cD = null;
-         const kD = DD => {
-             cD = null;
-             const ED = DD.touches[0];
-             1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
-               x: ED.clientX,
-               y: ED.clientY,
-               time: DD.timeStamp,
-               target: DD.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function zU(UU, pU) {
+       var aU;
+       return (null === (aU = UU.validation) || void 0 === aU ? void 0 : aU.headerVersion) !== xU(pU)
```

#### 10. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L1123-L1165` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L162-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/212.js#L162-L177) · [Before (L1123-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/212.js#L1123-L1165)

```diff
-   },
-   11154: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD,
-       i: () => TD
-     });
-     var cD = aD(70);
-     const mD = new WeakMap,
-       kD = DD => {
-         var ED;
-         const aD = DD.closest("[data-pad-slider]");
-         return aD && null !== (ED = mD.get(aD)) && void 0 !== ED ? ED : null
-       },
-       TD = (DD, ED) => {
-         const aD = (0, cD.useRef)(ED);
-         aD.current = ED, (0, cD.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function BU(UU) {
+       return VU((async () => {
+         const pU = await (0, hU.e)(!0);
+         (null !== UU || null !== pU && null !== (0, dU.o)(pU)) && YU(pU, UU)
+       }))
+     }
+ 
+     function uU() {
+       return VU((async () => {
+         (0, HU.f)(null)
+       }))
+     }
+ 
+     function YU(UU, pU) {
+       null !== UU && PU(UU, pU) && !(0, sU.shaderPackPresetTestStopsForcing)(UU) ? (0, HU.f)(null !== (0, dU.o)(UU) ? "builtIn" : "active") : (0, HU.f)(null)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L4)

```diff
-   13811: (DD, ED, aD) => {
+   11293: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L6-L3226` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L6-L9) · [Before (L6-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L6-L3226)

```diff
-       d: () => vD
-     });
-     var cD = aD(25),
-       mD = aD(1522),
-       kD = aD(11157),
-       TD = aD(1435);
- 
-     function vD(DD) {
-       let {
-         note: ED
-       } = DD;
-       const {
-         t: aD
-       } = (0, mD.H)(), {
-         clientEscMenuOptions: vD
-       } = (0, cD.n)(["clientEscMenuOptions"]);
- ... (3205 more removed lines; see GitHub link above)
+       b: () => bU,
+       c: () => qU,
+       f: () => CU,
+       h: () => WU
```

#### 3. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3228-L3233` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L11-L16) · [Before (L3228-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3228-L3233)

```diff
-     var cD = aD(70),
-       mD = aD(11161),
-       kD = aD(7544),
-       TD = aD(1883),
-       vD = aD(5867),
-       nD = aD(1399),
+     var EU = aU(76),
+       cU = aU(11302),
+       XU = aU(7609),
+       dU = aU(1906),
+       HU = aU(5980),
+       sU = aU(1423),
```

#### 4. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3235-L3241` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L18-L24) · [Before (L3235-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3235-L3241)

```diff
-       ID = aD(25),
-       uD = aD(2238),
-       yD = aD(1870),
-       SD = aD(2478),
-       CD = aD(11154),
-       FD = aD(11187),
-       jD = aD(1435);
+       DU = aU(28),
+       vU = aU(2231),
+       AU = aU(1897),
+       nU = aU(2485),
+       MU = aU(11288),
+       KU = aU(11328),
+       VU = aU(1455);
```

#### 5. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3267` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L50) · [Before (L3267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3267)

```diff
-             children: (0, jD.jsx)(kD.d, {
+             children: (0, VU.jsx)(XU.b, {
```

#### 6. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3321` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L104) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3321)

```diff
-         rD = HD && eD && (!bD || tD) ? eD : WD,
+         zU = ZU && CU && (!rU || PU) ? CU : TU,
```

#### 7. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3324` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L107) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3324)

```diff
-           children: [`${ED}: ${yD?yD(PD):PD}`, ID && (0, jD.jsx)(TD.c, {
+           children: [`${pU}: ${AU?AU(lU):lU}`, DU && (0, VU.jsx)(dU.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3368` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L151) · [Before (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3368)

```diff
-       return (null !== (ED = String(DD).split(".")[1]) && void 0 !== ED ? ED : "").length
+       return (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length
```

#### 9. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3394` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L177) · [Before (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3394)

```diff
-         const cD = null !== (DD = null === (ED = PD.current) || void 0 === ED ? void 0 : ED.querySelector(".rangeslider")) && void 0 !== DD ? DD : null;
+         const EU = null !== (UU = null === (pU = lU.current) || void 0 === pU ? void 0 : pU.querySelector(".rangeslider")) && void 0 !== UU ? UU : null;
```

#### 10. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3444` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L227) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3444)

```diff
-       return (0, CD.i)(ND, {
+       return (0, MU.f)(RU, {
```

#### 11. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3447` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L230) · [Before (L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3447)

```diff
-           const cD = null !== MD && void 0 !== MD ? MD : Math.max(TD, Math.round((kD - aD) / 20 / TD) * TD),
+           const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
```

#### 12. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3453` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L236) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3453)

```diff
-           const cD = tD(aD + (sD ? 1 - DD : DD) * (kD - aD));
+           const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
```

#### 13. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3465` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L248) · [Before (L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3465)

```diff
-         children: (0, jD.jsx)(mD.e, {
+         children: (0, VU.jsx)(cU.b, {
```

#### 14. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3493-L3504` → after: `L276-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L276-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L276-L809) · [Before (L3493-L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3493-L3504)

```diff
-     async function MD() {
-       const DD = yD.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== ID.d.get("gameState") || (0, uD.t)() ? "confirm" : "cancel"
-       });
-       !0 === await DD.getResult() && (0, SD.reloadBloxd)()
+     async function WU() {
+       const UU = AU.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== DU.e.get("gameState") || (0, vU.s)() ? "confirm" : "cancel"
+       });
+       !0 === await UU.getResult() && (0, nU.reloadBloxd)()
+     }
+ 
+     function qU(UU) {
+       let {
+ ... (518 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3509-L3514` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L814) · [Before (L3509-L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3509-L3514)

```diff
-         label: ED,
-         options: aD,
-         value: cD,
-         onChange: mD,
-         circleInfoText: kD,
-         note: nD
+         packUse: pU
```

#### 16. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3517-L3528` → after: `L826-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L826-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L826-L833) · [Before (L3517-L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3517-L3528)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, jD.jsxs)("div", {
-           className: "SliderText",
-           children: [ED, kD && (0, jD.jsx)(TD.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: kD
-           })]
-         }), (0, jD.jsx)(vD.c, {
-           ariaLabel: ED,
-           options: aD,
-           value: cD,
-           onChange: mD
+         className: "ShaderPackUse",
+         children: [(0, ZU.jsxs)(MU.j, {
+           disabled: !0 !== EU || cU || sU,
+           loading: XU,
+           onClick: HU,
+           children: [(0, ZU.jsx)(RU.d, {
+             name: hU ? "check" : "download"
+           }), " ", aU(hU ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 17. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3530` → after: `L835-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L835-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L835-L888) · [Before (L3530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3530)

```diff
-           className: "SettingNote",
+           className: "ShaderPackUseNote",
+           children: aU("shaderPack:pausedOnIos")
+         }), !sU && !1 === EU && (0, ZU.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: aU((0, gU.i)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), dU && (0, ZU.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: aU(dU)
+         })]
+       })
+     }
+ 
+     function ap() {
+       var UU;
+       const {
+         t: pU
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3536` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1067) · [Before (L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3536)

```diff
-   13579: (DD, ED, aD) => {
+   11328: (UU, pU, aU) => {
```

#### 19. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3541-L3543` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1070) · [Before (L3541-L3543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3541-L3543)

```diff
-       i: () => eD,
-       l: () => bD,
-       o: () => yD
+       h: () => AU
```

#### 20. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3545-L3557` → after: `L1072-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1072-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1072-L1075) · [Before (L3545-L3557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3545-L3557)

```diff
-     var cD = aD(2345),
-       mD = aD(1618);
-     const kD = DD => DD >= 56320 && DD <= 57343,
-       TD = DD => DD >= 55296 && DD <= 56319,
-       vD = (DD, ED) => ED >= 2 && kD(DD.charCodeAt(ED - 1)) && TD(DD.charCodeAt(ED - 2)) ? ED - 2 : Math.max(0, ED - 1),
-       nD = (DD, ED) => {
-         let aD;
-         var cD, mD;
-         return aD = DD.start !== DD.end ? ED < 0 ? DD.start : DD.end : ED < 0 ? vD(DD.value, DD.start) : (cD = DD.value, (mD = DD.start) + 1 < cD.length && TD(cD.charCodeAt(mD)) && kD(cD.charCodeAt(mD + 1)) ? mD + 2 : Math.min(cD.length, mD + 1)), {
-           value: DD.value,
-           start: aD,
-           end: aD
-         }
+     var EU = aU(76);
+     const cU = "data-tab-swipe-ignore",
+       XU = {
+         [cU]: ""
```

#### 21. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3559-L3570` → after: `L1077-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1077-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1077-L1125) · [Before (L3559-L3570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3559-L3570)

```diff
-       sD = ["text", "search", "url", "email", "tel", "password", "number"],
-       ID = DD => !(!(0, mD.e)(DD) || DD.isContentEditable || DD.hasAttribute("data-pad-no-osk")) && (DD instanceof HTMLTextAreaElement || DD instanceof HTMLInputElement && sD.includes(DD.type)),
-       uD = DD => null !== DD.selectionStart,
-       yD = DD => {
-         var ED, aD;
-         const {
-           value: cD
-         } = DD;
-         return {
-           value: cD,
-           start: null !== (ED = DD.selectionStart) && void 0 !== ED ? ED : cD.length,
-           end: null !== (aD = DD.selectionEnd) && void 0 !== aD ? aD : cD.length
+       dU = 60,
+       HU = 2.5,
+       sU = 700,
+       hU = 24,
+       DU = `input, textarea, select, [contenteditable], [${cU}]`;
+ 
+     function vU(UU, pU) {
+       for (let aU = UU; null !== aU && aU !== pU; aU = aU.parentElement)
+         if (aU.scrollWidth > aU.clientWidth + 1) {
+           const UU = getComputedStyle(aU).overflowX;
+           if ("auto" === UU || "scroll" === UU) return !0
+         } return !1
+     }
+ 
+     function AU(UU, pU, aU) {
+       const cU = (0, EU.useRef)(aU);
+ ... (33 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3572-L3666` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1127-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1127-L1128) · [Before (L3572-L3666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3572-L3666)

```diff
-       },
-       SD = (DD, ED, aD) => {
-         if (DD.readOnly) return;
-         const mD = DD instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
-         Object.getOwnPropertyDescriptor(mD, "value").set.call(DD, ED.value), uD(DD) && DD.setSelectionRange(ED.start, ED.end), (0, cD.d)(DD, new InputEvent("input", {
-           bubbles: !0,
-           inputType: aD
-         }))
-       };
-     let CD = !1;
-     const FD = (DD, ED) => !!document.execCommand(DD, !1, ED) || (CD || (CD = !0, console.warn(`execCommand("${DD}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       jD = (DD, ED) => {
-         FD("insertText", ED) || SD(DD, function(DD, ED) {
-           let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const cD = DD.value.slice(0, DD.start),
-             mD = DD.value.slice(DD.end);
- ... (79 more removed lines; see GitHub link above)
+       }), [UU, pU])
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3668` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1130) · [Before (L3668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3668)

```diff
-   13570: (DD, ED, aD) => {
+   11288: (UU, pU, aU) => {
```

#### 24. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3677-L3818` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1133) · [Before (L3677-L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3677-L3818)

```diff
-       f: () => GD,
-       i: () => MD,
-       l: () => wD,
-       n: () => FD,
-       p: () => jD,
-       r: () => SD,
-       u: () => CD,
-       y: () => ND,
-       z: () => ID
-     });
-     var cD = aD(28),
-       mD = aD(2345),
-       kD = aD(13573),
-       TD = aD(13579),
-       vD = aD(3333),
-       nD = aD(2358);
- ... (126 more removed lines; see GitHub link above)
+       f: () => HU
```

#### 25. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3820` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1135) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3820)

```diff
-     var cD = aD(70);
+     var EU = aU(76);
```

#### 26. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3825` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1143) · [Before (L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3825)

```diff
-         return aD && null !== (ED = mD.get(aD)) && void 0 !== ED ? ED : null
+         return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
```

#### 27. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3830-L3832` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1148) · [Before (L3830-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3830-L3832)

```diff
-           if (DD.current) return ((DD, ED) => (mD.set(DD, ED), () => {
-             mD.get(DD) === ED && mD.delete(DD)
-           }))(DD.current, {
+           if (UU.current) return XU(UU.current, {
```

#### 28. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3846-L3861` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1162) · [Before (L3846-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3846-L3861)

```diff
-   13744: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => kD,
-       f: () => mD
-     });
-     let cD = null;
- 
-     function mD() {
-       cD = performance.now()
-     }
- 
-     function kD() {
-       return cD
-     }
-   },
-   13813: (DD, ED, aD) => {
+   11270: (UU, pU, aU) => {
```

#### 29. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3863-L3866` → after: `L1164-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1164-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1164-L1165) · [Before (L3863-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3863-L3866)

```diff
-       e: () => mD,
-       i: () => TD,
-       j: () => vD,
-       m: () => nD
+       c: () => cU,
+       e: () => XU
```

#### 30. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L3868-L3881` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L1167-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/213.js#L1167-L1172) · [Before (L3868-L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/213.js#L3868-L3881)

```diff
-     var cD = aD(28);
-     const mD = "touchSprintChanged";
-     let kD = !0;
- 
-     function TD() {
-       return kD
-     }
- 
-     function vD(DD) {
-       DD !== kD && (kD = DD, cD.l.Ou(mD, DD))
-     }
- 
-     function nD(DD, ED) {
-       return null !== DD && null !== ED && DD > ED
+     var EU = aU(43);
+     const cU = "shaderPack";
+     async function XU() {
+       var UU;
+       let pU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (UU = await EU.f.getItem(cU, pU)) && void 0 !== UU ? UU : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L2)

```diff
- export const ids = [214, 298];
+ export const ids = [214];
```

#### 2. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   42814: (DD, ED, aD) => {
+   13997: (UU, pU, aU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L6-L8)

```diff
-       c: () => jD,
-       f: () => SD,
-       j: () => FD
+       e: () => HU
```

#### 4. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L10-L18` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L8-L11) · [Before (L10-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L10-L18)

```diff
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(5173),
-       TD = aD(42840),
-       vD = aD(42857),
-       nD = aD(1522),
-       sD = aD(42823),
-       ID = aD(42854),
-       uD = aD(1435);
+     var EU = aU(28),
+       cU = aU(1609),
+       XU = aU(11293),
+       dU = aU(1455);
```

#### 5. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L22-L23` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L15) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L22-L23)

```diff
-         achievementKey: ED,
-         unlockedAt: aD
+         note: pU
```

#### 6. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L26-L38` → after: `L18-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L18-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L18-L31) · [Before (L26-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L26-L38)

```diff
-         t: cD,
-         selectedLanguage: mD
-       } = (0, nD.H)(), vD = (0, kD.k)(ED), yD = TD.d.getDefinition(ED);
-       if (!vD || !yD) return null;
-       const SD = null === aD ? yD.title : `${yD.title}\n${cD("achievements:unlockedOn",{date:(0,ID.c)(mD.code,aD)})}`;
-       return (0, uD.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: SD,
-         children: (0, uD.jsx)(sD.d, {
-           scope: vD.scope,
-           id: vD.name,
-           locked: !1
-         })
+         t: aU
+       } = (0, cU.J)(), {
+         clientEscMenuOptions: HU
+       } = (0, EU.o)(["clientEscMenuOptions"]);
+       return (0, dU.jsx)(XU.b, {
+         label: aU("touchSettings:actionButtons"),
+         checked: HU.touchActionButtons,
+         onClick: UU => {
+           EU.e.setClientEscMenuOptions({
+             touchActionButtons: UU
+           })
+         },
+         circleInfoText: aU("touchSettings:actionButtonsInfo"),
+         note: pU
```

#### 7. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L42-L47` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L65) · [Before (L42-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L42-L47)

```diff
-     function SD(DD) {
-       var ED;
-       let {
-         unlock: aD,
-         onPick: cD
-       } = DD;
+     function qU() {
```

#### 8. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L50-L68` → after: `L68-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L68-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L68-L126) · [Before (L50-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L50-L68)

```diff
-       } = (0, nD.H)(), kD = null === aD.achKey ? null : TD.d.getDefinition(aD.achKey);
-       if (null !== aD.achKey && !kD) return null;
-       const vD = null !== aD.achKey ? (0, uD.jsx)(yD, {
-         achievementKey: aD.achKey,
-         unlockedAt: aD.achUnlockedAt
-       }) : (0, uD.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: mD("achievements:secretTitle"),
-         children: (0, uD.jsx)(CD, {
-           scope: aD.achScope
-         })
-       });
-       return cD ? (0, uD.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (ED = null === kD || void 0 === kD ? void 0 : kD.title) && void 0 !== ED ? ED : mD("achievements:secretTitle"),
- ... (3 more removed lines; see GitHub link above)
+       } = (0, EU.J)(), {
+         joystickMode: pU,
+         touchSpeedCurve: aU,
+         autorun: cU,
+         jumpLock: XU,
+         touchEdgeGuard: dU
+       } = (0, vU.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
+       return (0, fU.jsxs)(fU.Fragment, {
+         children: [(0, fU.jsx)(MU.c, {
+           label: UU("settingsMenu:joystick"),
+           options: TU.Zb.map((pU => ({
+             value: pU,
+             label: UU(WU[pU])
+           }))),
+           value: pU,
+           onChange: UU => {
+ ... (43 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L71-L80` → after: `L133-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L133-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L133-L149) · [Before (L71-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L71-L80)

```diff
-     function CD(DD) {
-       let {
-         scope: ED
-       } = DD;
-       return (0, uD.jsx)(sD.d, {
-         scope: ED,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
+     function IU() {
+       const {
+         t: UU
+       } = (0, EU.J)(), {
+         gameState: pU
+       } = (0, vU.o)(["gameState"]), aU = (0, RU.l)((0, KU.h)("runningSpeed"), (0, KU.h)("walkingSpeed")), cU = !(0, FU.v)((0, PU.d)().hudElements, "sprint");
+       return "inGame" !== pU || aU ? (0, fU.jsx)(MU.b, {
+         label: UU("touchSettings:sprintKey"),
+         checked: cU,
+         onClick: UU => {
+           (0, FU.bb)("sprint", !UU), (0, lU.reportAnalyticsClick)({
+             id: "touch_settings.sprint_key",
+             value: UU ? "show" : "hide"
+           })
+         },
+         circleInfoText: UU("touchSettings:sprintKeyInfo")
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L83-L84` → after: `L153-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L153-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L153-L168) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L83-L84)

```diff
-     function FD(DD) {
-       return TD.d.getKnownKeys(DD)
+     function xU() {
+       const {
+         t: UU
+       } = (0, EU.J)(), {
+         clientEscMenuOptions: pU
+       } = (0, vU.o)(["clientEscMenuOptions"]);
+       return (0, ZU.e)() ? (0, fU.jsx)(MU.b, {
+         label: UU("settingsMenu:vibration"),
+         checked: pU.vibration,
+         onClick: UU => {
+           vU.e.setClientEscMenuOptions({
+             vibration: UU
+           })
+         },
+         circleInfoText: UU("settingsMenu:vibrationInfo")
+       }) : null
```

#### 11. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L89-L154` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L179-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L179-L180) · [Before (L89-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L89-L154)

```diff
-         showcase: ED,
-         compact: aD = !1,
-         showsEmptySlots: cD = !1,
-         onPick: kD
-       } = DD;
-       const nD = FD(ED);
-       return (0, uD.jsx)("div", {
-         className: mD()("AchievementShowcaseBanner", {
-           Compact: aD
-         }),
-         children: Array.from({
-           length: cD ? vD.c : nD.length
-         }, ((DD, ED) => {
-           const cD = ED < nD.length ? nD[ED] : null,
-             vD = null === cD ? null : TD.d.getDefinition(cD),
-             sD = (0, uD.jsxs)(uD.Fragment, {
- ... (50 more removed lines; see GitHub link above)
+         className: pU,
+         keepPlace: aU
```

#### 12. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L156-L165` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L182-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L182-L184) · [Before (L156-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L156-L165)

```diff
-       const mD = (0, SD.usePlayerAchievements)({
-         ...(0, SD.getPlayerAchievementsRequest)(ED),
-         achAll: !0
-       });
-       return (0, CD.jsx)(jD, {
-         name: ED.name,
-         state: mD,
-         own: aD,
-         openOnKey: cD
-       })
+       return aU ? (0, fU.jsx)("div", {
+         className: sU()(pU, "Placeholder")
+       }) : null
```

#### 13. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L170-L173` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L189-L195) · [Before (L170-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L170-L173)

```diff
-         name: ED,
-         state: aD,
-         own: cD = null,
-         openOnKey: mD = null
+         id: pU,
+         elements: aU,
+         actionButtons: cU,
+         keyNames: XU,
+         className: dU,
+         keepPlace: HU,
+         onHidden: sU
```

#### 14. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L177-L206` → after: `L199-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L199-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L199-L216) · [Before (L177-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L177-L206)

```diff
-       } = (0, kD.H)(), sD = (0, ID.d)(), SD = "loaded" === aD.status ? aD.response : null, FD = (0, nD.g)(SD, cD), {
-         snapshot: jD
-       } = FD, VD = {
-         claims: FD.claims,
-         saveShowcase: FD.saveShowcase,
-         rarities: sD,
-         friends: null
-       };
-       return (0, CD.jsxs)("div", {
-         className: "PlayerAchievementsCabinet",
-         children: [(0, CD.jsx)(yD.e, {
-           children: vD("achievements:playerAchievements", {
-             name: ED
-           })
-         }), jD && (0, CD.jsx)("div", {
-           className: "PlayerAchievementsCabinetLevel",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, EU.J)();
+       if (!LU.g[pU].hide) return (0, fU.jsx)(GU, {
+         className: dU,
+         keepPlace: HU
+       });
+       const vU = (0, FU.v)(aU, pU);
+       return (0, fU.jsx)(DU.V, {
+         className: dU,
+         ariaLabel: hU(vU ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, LU.u)(pU, cU, hU, XU)
+         }),
+         pressed: !vU,
+         onClick: () => {
+           sU(pU, !vU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L219-L220` → after: `L223-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L223-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L223-L232) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L219-L220)

```diff
-         claim: ED,
-         onClaim: aD
+         id: cU,
+         elements: XU,
+         actionButtons: dU,
+         keyNames: HU,
+         className: sU,
+         keepPlace: hU,
+         onlyWhenMoved: vU,
+         locked: AU,
+         sizeOnly: nU = !1,
+         onReset: MU
```

#### 16. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L223-L233` → after: `L235-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L235-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L235-L254) · [Before (L223-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L223-L233)

```diff
-         t: cD,
-         selectedLanguage: mD
-       } = (0, kD.H)(), TD = mD.code, vD = (0, AD.h)(ED.keys.join()), nD = ED.keys.length, sD = nD > 0, ID = (0, bD.M)(cD, TD, ED.xp);
-       let uD = null;
-       if (ED.inGames > 0) {
-         const DD = {
-           count: ED.inGames.toLocaleString(TD)
-         };
-         uD = null === ED.inGameScope ? cD(sD ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", DD) : cD(sD ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...DD,
-           game: (0, bD.w)(cD, ED.inGameScope)
+         t: KU
+       } = (0, EU.J)(), VU = nU ? 1 === (null !== (pU = null === (aU = XU[cU]) || void 0 === aU ? void 0 : aU[2]) && void 0 !== pU ? pU : 1) : (0, FU.M)(XU[cU]);
+       return vU && VU ? (0, fU.jsx)(GU, {
+         className: sU,
+         keepPlace: hU
+       }) : (0, fU.jsx)(DU.V, {
+         className: sU,
+         disabled: VU || AU,
+         ariaLabel: KU("hudLayout:resetElement", {
+           name: (0, LU.u)(cU, dU, KU, HU)
+         }),
+         analyticsClick: {
+           id: "hud_layout.reset_element",
+           value: cU
+         },
+         onClick: UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L259-L261` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L261-L268) · [Before (L259-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L259-L261)

```diff
-         player: ED,
-         isOwnProfile: aD,
-         onSettled: mD
+         id: pU,
+         actionButtons: aU,
+         keyNames: cU,
+         className: XU,
+         keepPlace: dU,
+         locked: HU,
+         lockable: sU,
+         onLocked: hU
```

#### 18. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L263-L266` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L270-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L270-L276) · [Before (L263-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L263-L266)

```diff
-       const kD = (0, SD.usePlayerAchievements)((0, SD.getPlayerAchievementsRequest)(ED)),
-         TD = (0, cD.useRef)({
-           name: ED.name,
-           state: kD
+       const {
+         t: vU
+       } = (0, EU.J)();
+       return sU || HU ? (0, fU.jsx)(DU.V, {
+         className: XU,
+         ariaLabel: vU(HU ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, LU.u)(pU, aU, vU, cU)
```

#### 19. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L268-L294` → after: `L278-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L278-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L278-L292) · [Before (L268-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L268-L294)

```diff
-         ID = TD.current,
-         uD = "loaded" === ID.state.status && ID.name !== ED.name;
-       ("loaded" === kD.status || "failed" === kD.status && !uD) && (TD.current = {
-         name: ED.name,
-         state: kD
-       });
-       const yD = TD.current.state,
-         jD = "loading" !== yD.status;
-       return (0, cD.useEffect)((() => {
-         jD && mD()
-       }), [jD, mD]), (0, CD.jsx)(GD, {
-         state: yD,
-         isOwnProfile: aD,
-         onClaim: vD.c,
-         onSeeAll: DD => {
-           ! function(DD, ED) {
- ... (11 more removed lines; see GitHub link above)
+         pressed: HU,
+         active: HU,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${HU?"unlock":"lock"}:${pU}`
+         },
+         onClick: () => {
+           hU(pU, !HU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+           name: HU ? "lock" : "lock-open"
+         })
+       }) : (0, fU.jsx)(GU, {
+         className: XU,
+         keepPlace: dU
```

#### 20. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L301-L304` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L298-L301) · [Before (L301-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L301-L304)

```diff
-         state: aD,
-         isOwnProfile: cD,
-         onClaim: mD,
-         onSeeAll: TD
+         className: pU,
+         open: aU,
+         name: cU,
+         onToggle: XU
```

#### 21. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L308-L330` → after: `L305-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L305-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L305-L321) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L308-L330)

```diff
-       } = (0, kD.H)(), nD = (0, WD.c)(), sD = "loaded" === aD.status ? aD.response.achView : void 0;
-       if (null === sD || sD && !(0, wD.k)(sD, cD)) return null;
-       const ID = "loaded" === aD.status && cD ? aD.response.achOwnClaimable : null;
-       return (0, CD.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, CD.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: vD("achievementsTab:name")
-         }), "loading" === aD.status && (0, CD.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === aD.status && (0, CD.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: vD("achievements:loadFailed")
-         }), sD && ((null !== (ED = sD.achXp) && void 0 !== ED ? ED : 0) > 0 || (0, wD.j)(sD) ? (0, CD.jsx)(tD, {
-           view: sD,
-           isOwnProfile: cD,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, EU.J)();
+       return (0, fU.jsx)(DU.V, {
+         className: pU,
+         ariaLabel: dU(aU ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: cU
+         }),
+         pressed: aU,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: aU ? "close" : "open"
+         },
+         onClick: () => {
+           XU(!aU)
+         },
+         children: (0, fU.jsx)(uU.d, {
+           name: aU ? "angle-up" : "angle-down"
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L334` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L325) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L334)

```diff
-     function tD(DD) {
+     function QU(UU, pU) {
```

#### 23. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L336-L410` → after: `L327-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L327-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L327-L329) · [Before (L336-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L336-L410)

```diff
-       let {
-         view: aD,
-         isOwnProfile: vD,
-         claim: nD,
-         onClaim: sD,
-         onSeeAll: ID
-       } = DD;
-       const {
-         t: uD,
-         selectedLanguage: yD
-       } = (0, kD.H)(), [SD, FD] = (0, cD.useState)(!1), jD = (0, eD.j)(aD.achShowcase), WD = (0, wD.i)(aD), MD = (0, wD.g)(WD.length), AD = (0, wD.c)(aD);
-       return (0, CD.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [mD.e && (0, CD.jsx)(TD.d, {
-           level: (0, mD.o)(null !== (ED = aD.achXp) && void 0 !== ED ? ED : 0),
-           totalXp: vD ? aD.achXp : void 0
- ... (59 more removed lines; see GitHub link above)
+       UU.contains(document.activeElement) && pU.focus({
+         preventScroll: !0
+       }), null === (aU = (0, NU.g)()) || void 0 === aU || aU.handOverPadFocus(UU, pU)
```

#### 24. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L427-L432` → after: `L333-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L333-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L333-L335) · [Before (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L427-L432)

```diff
-       return DD.achRecent.length > 0 || DD.achSets.some((DD => DD.achUnlocked > 0))
-     }
- 
-     function vD(DD, ED) {
-       var aD;
-       return ED || (null !== (aD = DD.achXp) && void 0 !== aD ? aD : 0) > 0 || TD(DD)
+       const pU = UU.closest("[data-hud-row]"),
+         aU = null === pU || void 0 === pU ? void 0 : pU.querySelector(".HudElementRowName");
+       pU && aU && QU(pU, aU)
```

#### 25. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L436-L451` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L339) · [Before (L436-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L436-L451)

```diff
-       let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cD.d;
-       const TD = [],
-         vD = [];
-       let nD = 0;
-       for (const cD of DD) {
-         const DD = aD.getDefinition(cD);
-         DD && aD.givesClaimAt(cD, ED) && (aD.isClaimableIn(cD, []) ? (TD.push(cD), nD += (0, mD._)(DD)) : vD.push((0, kD.k)(cD).scope))
-       }
-       if (0 === TD.length && 0 === vD.length) return null;
-       const sD = new Set(vD);
-       return {
-         keys: TD,
-         xp: nD,
-         inGames: vD.length,
-         inGameScope: 1 === sD.size ? [...sD][0] : null
-       }
+       return "joystick" === UU && !pU
```

#### 26. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L454-L455` → after: `L342-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L342-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L342-L357) · [Before (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L454-L455)

```diff
-     function sD(DD) {
-       return DD.achSets.filter((DD => DD.achScope !== mD.db && DD.achUnlocked > 0)).sort(((DD, ED) => ED.achUnlocked - DD.achUnlocked || ED.achUnlocked / ED.achTotal - DD.achUnlocked / DD.achTotal))
+     function yU() {
+       const {
+         t: UU
+       } = (0, EU.J)();
+       return (0, fU.jsx)(DU.V, {
+         className: "HudFixJoystickButton",
+         analyticsClick: {
+           id: "hud_layout.fix_joystick"
+         },
+         onClick: UU => {
+           tU(UU.currentTarget), vU.e.setClientEscMenuOptions({
+             joystickMode: "fixed_shown"
+           })
+         },
+         children: UU("hudLayout:fixJoystick")
+       })
```

#### 27. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L457` → after: `L359-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L359-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L359-L371) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L457)

```diff
-     const ID = 4;
+     var kU = aU(1673),
+       oU = aU(5932),
+       gU = aU(6508),
+       mU = aU(8500),
+       wU = aU(8516);
+     const OU = 1.65,
+       Up = .68,
+       pp = 1,
+       ap = 14,
+       Ep = /[\u2e80-\ua4cf\uac00-\ud7af\uf900-\ufaff\uff00-\uffef\u{20000}-\u{3fffd}\p{Extended_Pictographic}]/u,
+       cp = 5,
+       Xp = ["Above", "Below", "Left", "Right"],
+       dp = (UU, pU) => UU.left <= pU.left && UU.top <= pU.top && UU.right >= pU.right && UU.bottom >= pU.bottom;
```

#### 28. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L459-L460` → after: `L373-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L373-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L373-L423) · [Before (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L459-L460)

```diff
-     function uD(DD) {
-       return DD > ID + 1 ? ID : DD
+     function Hp(UU, pU, aU, EU, cU, XU, dU) {
+       var HU;
+       let sU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const hU = (pU.left + pU.right) / 2,
+         DU = (pU.top + pU.bottom) / 2,
+         vU = ([...aU].reduce(((UU, pU) => UU + (Ep.test(pU) ? pp : Up)), 0) * dU + ap) / cU,
+         AU = OU * dU / cU,
+         nU = cp / cU,
+         MU = {
+           Above: {
+             left: hU - vU / 2,
+             top: pU.top - nU - AU,
+             right: hU + vU / 2,
+             bottom: pU.top - nU
+           },
+           Below: {
+ ... (35 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L464-L495` → after: `L437-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L437-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L437-L444) · [Before (L464-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L464-L495)

```diff
-       return DD.achRecent.filter((ED => null === ED.achKey || !DD.achShowcase.includes(ED.achKey)))
-     }
-   },
-   39860: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => VD
-     });
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(70),
-       TD = aD(85),
-       vD = aD(39866),
-       nD = aD(39844),
-       sD = aD(11187),
-       ID = aD(6082),
-       uD = aD(5867),
- ... (16 more removed lines; see GitHub link above)
+       let {
+         id: pU,
+         slot: aU,
+         icon: EU,
+         label: XU,
+         hidden: dU,
+         className: HU,
+         face: hU
```

#### 30. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L497-L540` → after: `L446-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L446-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L446-L451) · [Before (L497-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L497-L540)

```diff
-       const MD = (0, kD.useRef)(null),
-         AD = null !== bD && void 0 !== bD ? bD : MD,
-         {
-           tabs: PD,
-           body: ND,
-           pageTabs: GD
-         } = (0, kD.useContext)(nD.m);
-       (0, sD.i)(ND, WD && null !== PD, (DD => {
-         const mD = ED.findIndex((DD => DD.value === aD)),
-           kD = ED[mD + DD];
-         void 0 !== kD && cD(kD.value)
-       }));
-       const tD = (0, CD.k)(yD.o),
-         KD = ED.length > 1 && (tD || wD || GD),
-         HD = GD && ED.length < 2;
-       if ((0, SD.b)(AD, {
- ... (28 more removed lines; see GitHub link above)
+       const DU = (0, cU.useRef)(null);
+       return (0, cU.useLayoutEffect)((() => {
+         hU && DU.current && (0, np.k)(DU.current, hU)
+       }), [hU]), (0, fU.jsxs)("div", {
+         className: sU()("TouchKeyHit", `TouchSlot${aU}`, HU, {
+           HudPreviewGhost: dU.has(pU)
```

#### 31. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L542-L556` → after: `L453-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L453-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L453-L468) · [Before (L542-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L542-L556)

```diff
-         children: [KD && (0, jD.jsx)(ID.c, {
-           options: QD,
-           value: aD,
-           menuClassName: "MenuBarTabsDropdownMenu",
-           keyboard: !0,
-           onChange: DD => {
-             cD(DD.value)
-           }
-         }), !KD && (0, jD.jsx)(uD.c, {
-           options: QD,
-           value: aD,
-           padTabs: "2",
-           ariaLabel: VD,
-           reselectable: eD,
-           onChange: cD
+         ...Kp(pU),
+         children: [hU && (0, fU.jsx)("div", {
+           ref: DU,
+           className: sU()("TouchKey", {
+             Labelled: hU.classList.contains("Labelled")
+           })
+         }), !hU && (0, fU.jsxs)("div", {
+           className: sU()("TouchKey", {
+             Labelled: void 0 !== XU
+           }),
+           children: [EU && (0, fU.jsx)(uU.d, {
+             name: EU
+           }), void 0 !== XU && (0, fU.jsx)("span", {
+             className: "TouchKeyLabel",
+             children: XU
+           })]
```

#### 32. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L558` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L470) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L558)

```diff
-       }), PD)
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L569-L586` → after: `L475-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L475-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L475-L486) · [Before (L569-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L569-L586)

```diff
-         attached: ED = !0,
-         onWheel: aD
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const mD = (0, cD.useRef)(aD);
-       mD.current = aD, (0, cD.useEffect)((() => {
-         if (!ED) return;
-         const aD = DD.current;
- 
-         function cD(DD) {
-           var ED;
-           null === (ED = mD.current) || void 0 === ED || ED.call(mD), Math.abs(DD.deltaY) <= Math.abs(DD.deltaX) || aD.scrollWidth <= aD.clientWidth || (DD.preventDefault(), aD.scrollLeft += DD.deltaY)
-         }
-         return aD.addEventListener("wheel", cD, {
-           passive: !1
-         }), () => {
-           aD.removeEventListener("wheel", cD)
- ... (2 more removed lines; see GitHub link above)
+         item: pU,
+         selected: aU
+       } = UU;
+       const EU = (0, cU.useRef)(null);
+       return (0, cU.useLayoutEffect)((() => {
+         EU.current && (0, np.k)(EU.current, pU)
+       }), [pU]), (0, fU.jsx)("div", {
+         ref: EU,
+         className: sU()("InvenItem", {
+           Selected: aU
+         })
+       })
```

#### 34. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L588-L608` → after: `L488-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L488-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L488-L494) · [Before (L588-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L588-L608)

```diff
-   },
-   39844: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => TD,
-       i: () => vD,
-       m: () => kD,
-       p: () => nD
-     });
-     var cD = aD(70),
-       mD = aD(85);
-     const kD = (0, cD.createContext)({
-         page: null,
-         tabs: null,
-         body: {
-           current: null
-         },
- ... (5 more removed lines; see GitHub link above)
+     const Cp = {
+       emotes: "face-smile",
+       perspective: "video",
+       settings: "gear",
+       menuChat: "comment-dots",
+       social: "user-group"
+     };
```

#### 35. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L612` → after: `L498-L501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L498-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L498-L501) · [Before (L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L612)

```diff
-         children: ED
+         id: pU,
+         hidden: aU,
+         parked: EU,
+         unslotted: cU
```

#### 36. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L614-L615` → after: `L503-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L503-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L503-L522) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L614-L615)

```diff
-       const aD = (0, cD.useContext)(kD).page;
-       return null === aD ? null : (0, mD.createPortal)(ED, aD)
+       return (0, fU.jsx)("div", {
+         className: sU()("TopRightIcon", hp.p[pU], {
+           HudPreviewGhost: aU.has(pU),
+           [sp.d]: void 0 !== EU,
+           [sp.h]: cU
+         }),
+         style: void 0 === EU ? void 0 : {
+           "--parked": EU
+         },
+         children: (0, fU.jsx)("div", {
+           className: "UiItemIcon SmallTextBold",
+           ...Kp(pU),
+           children: (0, fU.jsx)("div", {
+             className: "ScaleOnHover",
+             children: (0, fU.jsx)(uU.d, {
+               name: Cp[pU]
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L619-L624` → after: `L526-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L526-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L526-L558) · [Before (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L619-L624)

```diff
-       const ED = (0, cD.useContext)(TD);
-       (0, cD.useLayoutEffect)((() => {
-         if (DD) return ED((DD => DD + 1)), () => {
-           ED((DD => DD - 1))
-         }
-       }), [DD, ED])
+       let {
+         portraitPhone: pU,
+         hidden: aU,
+         moved: EU
+       } = UU;
+       const cU = [...FU.H].reverse(),
+         XU = cU.filter((UU => aU.has(UU) && !EU.has(UU))),
+         dU = (0, Mp.b)();
+       return (0, fU.jsx)("div", {
+         className: sU()("TopRightIcons TouchInGame", {
+           Column: pU
+         }),
+         children: cU.map((UU => {
+           const pU = XU.indexOf(UU);
+           return [(0, fU.jsx)(rp, {
+             id: UU,
+ ... (17 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L636` → after: `L563-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L563-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L563-L565) · [Before (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L636)

```diff
-         icon: ED
+         social: pU,
+         hidden: aU,
+         moved: EU
```

#### 39. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L638-L643` → after: `L567-L3153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L567-L3153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L567-L3153) · [Before (L638-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L638-L643)

```diff
-       return "string" === typeof ED ? (0, mD.jsx)(cD.e, {
-         name: ED
-       }) : (0, mD.jsx)(ED, {})
-     }
-   },
-   11187: (DD, ED, aD) => {
+       const cU = FU.W.filter((UU => pU || "social" !== UU)),
+         XU = cU.filter((UU => aU.has(UU) && !EU.has(UU)));
+       return (0, fU.jsx)("div", {
+         className: "LeftMenuButtons",
+         ...Kp("menuRow"),
+         children: cU.map((UU => {
+           const pU = XU.indexOf(UU);
+           return (0, fU.jsxs)("div", {
+             className: sU()("SecondaryButton LeftMenuButton", hp.p[UU], {
+               HudPreviewGhost: aU.has(UU),
+               [sp.d]: pU >= 0
+             }),
+             style: pU < 0 ? void 0 : {
+               "--parked": pU
+             },
+             ...Kp(UU),
+ ... (2571 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L645-L646` → after: `L3155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3155) · [Before (L645-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L645-L646)

```diff
-       e: () => kD,
-       i: () => uD
+       d: () => dU
```

#### 41. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L648-L657` → after: `L3157-L3199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3157-L3199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3157-L3199) · [Before (L648-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L648-L657)

```diff
-     var cD = aD(70);
-     const mD = "data-tab-swipe-ignore",
-       kD = {
-         [mD]: ""
-       },
-       TD = 60,
-       vD = 2.5,
-       nD = 700,
-       sD = 24,
-       ID = `input, textarea, select, [contenteditable], [${mD}]`;
+     var EU = aU(76),
+       cU = aU(1932),
+       XU = aU(1455);
+     const dU = (0, EU.forwardRef)((function(UU, pU) {
+       let {
+         icon: aU,
+         title: EU,
+         sub: dU,
+         expanded: HU,
+         onClick: sU
+       } = UU;
+       return (0, XU.jsxs)("button", {
+         ref: pU,
+         type: "button",
+         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
+         "aria-expanded": HU,
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L659-L660` → after: `L3201-L3442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3201-L3442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3201-L3442) · [Before (L659-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L659-L660)

```diff
-     function uD(DD, ED, aD) {
-       const mD = (0, cD.useRef)(aD);
+     function dU(UU) {
+       let {
+         label: pU,
+         value: aU,
+         swatches: EU,
+         customLabel: dU,
+         onChange: HU
+       } = UU;
+       const sU = !EU.some((UU => UU.colour === aU));
+       return (0, XU.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, XU.jsx)("div", {
+           className: "SliderText",
+           children: pU
+         }), (0, XU.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (226 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L663-L664` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3445) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L663-L664)

```diff
-         if (!ED || null === aD) return;
-         let cD = null;
+         if (!UU) return;
```

#### 44. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L666-L673` → after: `L3447-L3463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3447-L3463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3447-L3463) · [Before (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L666-L673)

```diff
-             cD = null;
-             const ED = DD.touches[0];
-             1 !== DD.touches.length || !(DD.target instanceof Element) || ED.clientX < sD || ED.clientX > window.innerWidth - sD || null !== DD.target.closest(ID) || (cD = {
-               x: ED.clientX,
-               y: ED.clientY,
-               time: DD.timeStamp,
-               target: DD.target
-             })
+           var pU;
+           rU.has(UU.key) && (null === (pU = IU.current) || void 0 === pU || pU.call(IU))
+         };
+         return UU.addEventListener("keyup", pU), () => {
+           UU.removeEventListener("keyup", pU)
+         }
+       }), []);
+       const ZU = (0, EU.useRef)(null),
+         xU = (0, EU.useRef)((() => {}));
+       xU.current = () => {
+         null === DU || void 0 === DU || DU(!1), null === fU || void 0 === fU || fU()
+       }, (0, EU.useLayoutEffect)((() => {
+         const UU = ZU.current,
+           pU = lU.current;
+         let aU = !1;
+         const EU = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L676-L687` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3466) · [Before (L676-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L676-L687)

```diff
-             const ED = cD;
-             if (cD = null, null === ED || DD.touches.length > 0 || DD.timeStamp - ED.time > nD) return;
-             const kD = DD.changedTouches[0],
-               sD = kD.clientX - ED.x,
-               ID = kD.clientY - ED.y;
-             Math.abs(sD) >= TD && Math.abs(sD) >= vD * Math.abs(ID) && ! function(DD, ED) {
-               for (let aD = DD; null !== aD && aD !== ED; aD = aD.parentElement)
-                 if (aD.scrollWidth > aD.clientWidth + 1) {
-                   const DD = getComputedStyle(aD).overflowX;
-                   if ("auto" === DD || "scroll" === DD) return !0
-                 } return !1
-             }(ED.target, aD) && mD.current(sD < 0 ? 1 : -1)
+             aU = Array.from(UU.touches).some((UU => UU.target instanceof Node && pU.contains(UU.target))), "touchcancel" !== UU.type || aU || EU()
```

#### 46. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L690` → after: `L3469-L3472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3469-L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3469-L3472) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L690)

```diff
-             cD = null
+             aU || document.hasFocus() || EU()
+           },
+           dU = UU => {
+             aU || UU.buttons !== 1 << [0, 2, 1][UU.button] || EU()
```

#### 47. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L692-L699` → after: `L3474-L3492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3474-L3492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3474-L3492) · [Before (L692-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L692-L699)

```diff
-         return aD.addEventListener("touchstart", kD, {
-           passive: !0
-         }), aD.addEventListener("touchend", uD, {
-           passive: !0
-         }), aD.addEventListener("touchcancel", yD, {
-           passive: !0
-         }), () => {
-           aD.removeEventListener("touchstart", kD), aD.removeEventListener("touchend", uD), aD.removeEventListener("touchcancel", yD)
+         return pU.addEventListener("touchstart", cU, !0), pU.addEventListener("touchend", cU, !0), pU.addEventListener("touchcancel", cU, !0), window.addEventListener("blur", XU), document.addEventListener("mousedown", dU, !0), () => {
+           pU.removeEventListener("touchstart", cU, !0), pU.removeEventListener("touchend", cU, !0), pU.removeEventListener("touchcancel", cU, !0), window.removeEventListener("blur", XU), document.removeEventListener("mousedown", dU, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const zU = (0, EU.useRef)(!1);
+       return (0, MU.f)(RU, {
+         adjust: UU => {
+           if (qU) return;
+           const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
+             cU = PU(pU + UU * EU * (hU ? -1 : 1));
+           cU !== pU && (null === CU || void 0 === CU || CU(), HU(cU), null === fU || void 0 === fU || fU())
+         },
+         setFraction: UU => {
+           if (qU) return;
+           const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
+           EU !== pU && (zU.current || (zU.current = !0, null === CU || void 0 === CU || CU()), HU(EU))
+ ... (3 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L701` → after: `L3494-L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3494-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3494-L3568) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L701)

```diff
-       }), [DD, ED])
+       }), (0, VU.jsx)("div", {
+         ref: lU,
+         style: {
+           display: "contents"
+         },
+         ...KU.e,
+         children: (0, VU.jsx)(cU.b, {
+           ref: ZU,
+           value: pU,
+           min: aU,
+           max: XU,
+           step: dU,
+           onChange: (UU, pU) => {
+             if ("keydown" !== pU.type) {
+               if ("mousemove" === pU.type && 0 === pU.buttons) return void ZU.current.handleEnd();
+               if (ZU.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L704` → after: `L3571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3571) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L704)

```diff
-   13822: (DD, ED, aD) => {
+   13749: (UU, pU, aU) => {
```

#### 50. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L707` → after: `L3574-L3578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3574-L3578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3574-L3578) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L707)

```diff
-       i: () => nD
+       g: () => CU,
+       h: () => AU,
+       k: () => TU,
+       o: () => fU,
+       q: () => MU
```

#### 51. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L709-L721` → after: `L3580-L3597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3580-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3580-L3597) · [Before (L709-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L709-L721)

```diff
-     var cD = aD(25),
-       mD = aD(1815),
-       kD = aD(104);
-     const TD = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+     var EU = aU(2351),
+       cU = aU(1685);
+     const XU = UU => UU >= 56320 && UU <= 57343,
+       dU = UU => UU >= 55296 && UU <= 56319,
+       HU = (UU, pU) => pU >= 2 && XU(UU.charCodeAt(pU - 1)) && dU(UU.charCodeAt(pU - 2)) ? pU - 2 : Math.max(0, pU - 1),
+       sU = function(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+         const EU = UU.value.slice(0, UU.start),
+           cU = UU.value.slice(UU.end);
+         let XU = aU < 0 ? pU.length : Math.max(0, aU - EU.length - cU.length);
+         XU > 0 && XU < pU.length && dU(pU.charCodeAt(XU - 1)) && XU--;
+         const HU = pU.slice(0, XU),
+           sU = EU.length + HU.length;
+         return {
+           value: EU + HU + cU,
+           start: sU,
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L723-L726` → after: `L3599-L3605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3599-L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3599-L3605) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L723-L726)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       hU = UU => {
+         const pU = UU.start === UU.end ? HU(UU.value, UU.start) : UU.start;
+         return {
+           value: UU.value.slice(0, pU) + UU.value.slice(UU.end),
+           start: pU,
+           end: pU
+         }
```

#### 53. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L728-L731` → after: `L3607-L3614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3607-L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3607-L3614) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       DU = (UU, pU) => {
+         let aU;
+         var EU, cU;
+         return aU = UU.start !== UU.end ? pU < 0 ? UU.start : UU.end : pU < 0 ? HU(UU.value, UU.start) : (EU = UU.value, (cU = UU.start) + 1 < EU.length && dU(EU.charCodeAt(cU)) && XU(EU.charCodeAt(cU + 1)) ? cU + 2 : Math.min(EU.length, cU + 1)), {
+           value: UU.value,
+           start: aU,
+           end: aU
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L733-L736` → after: `L3616-L3628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3616-L3628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3616-L3628) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       vU = ["text", "search", "url", "email", "tel", "password", "number"],
+       AU = UU => !(!(0, cU.h)(UU) || UU.isContentEditable || UU.hasAttribute("data-pad-no-osk")) && (UU instanceof HTMLTextAreaElement || UU instanceof HTMLInputElement && vU.includes(UU.type)),
+       nU = UU => null !== UU.selectionStart,
+       MU = UU => {
+         var pU, aU;
+         const {
+           value: EU
+         } = UU;
+         return {
+           value: EU,
+           start: null !== (pU = UU.selectionStart) && void 0 !== pU ? pU : EU.length,
+           end: null !== (aU = UU.selectionEnd) && void 0 !== aU ? aU : EU.length
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L738-L741` → after: `L3630-L3641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3630-L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3630-L3641) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       KU = (UU, pU, aU) => {
+         if (UU.readOnly) return;
+         const cU = UU instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
+         Object.getOwnPropertyDescriptor(cU, "value").set.call(UU, pU.value), nU(UU) && UU.setSelectionRange(pU.start, pU.end), (0, EU.h)(UU, new InputEvent("input", {
+           bubbles: !0,
+           inputType: aU
+         }))
+       };
+     let VU = !1;
+     const bU = (UU, pU) => !!document.execCommand(UU, !1, pU) || (VU || (VU = !0, console.warn(`execCommand("${UU}") failed; the on-screen keyboard is setting the value directly`)), !1),
+       CU = (UU, pU) => {
+         bU("insertText", pU) || KU(UU, sU(MU(UU), pU, UU.maxLength), "insertText")
```

#### 56. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L743-L746` → after: `L3643-L3644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3643-L3644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3643-L3644) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       rU = UU => {
+         bU("delete") || KU(UU, hU(MU(UU)), "deleteContentBackward")
```

#### 57. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L748-L751` → after: `L3646-L3649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3646-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3646-L3649) · [Before (L748-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       TU = (UU, pU) => {
+         if (!nU(UU)) return;
+         const aU = DU(MU(UU), pU);
+         UU.setSelectionRange(aU.start, aU.end)
```

#### 58. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L753-L756` → after: `L3651-L3652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3651-L3652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3651-L3652) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       fU = UU => {
+         nU(UU) && 0 === UU.selectionStart && 0 === UU.selectionEnd && UU.setSelectionRange(UU.value.length, UU.value.length)
```

#### 59. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L758-L765` → after: `L3654-L3702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3654-L3702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3654-L3702) · [Before (L758-L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L758-L765)

```diff
-     };
- 
-     function vD() {
-       return (0, kD.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const nD = new class {
-       constructor(DD) {
-         this.deps = DD, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+   },
+   13972: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => sU,
+       h: () => XU,
+       l: () => dU,
+       m: () => cU,
+       o: () => HU
+     });
+     var EU = aU(2794);
+     const cU = "controllerPadShopOpen",
+       XU = UU => EU.s.includes(UU),
+       dU = UU => Object.values(UU).some((UU => !1 !== UU.canBuy && !UU.isRewardedAd)),
+       HU = (UU, pU, aU) => {
+         var EU, cU, dU, HU;
+         const sU = UU.filter((UU => !XU(UU))),
+ ... (33 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L767` → after: `L3704-L3839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3704-L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3704-L3839) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L767)

```diff
-       play(DD, ED) {
+   },
+   13742: (UU, pU, aU) => {
+     aU.d(pU, {
+       C: () => qU,
+       D: () => lU,
+       H: () => bU,
+       I: () => hU,
+       J: () => vU,
+       d: () => CU,
+       h: () => FU,
+       i: () => WU,
+       j: () => fU,
+       k: () => KU,
+       l: () => VU,
+       m: () => nU,
+       o: () => MU,
+ ... (120 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L769-L774` → after: `L3841-L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3841-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3841-L3849) · [Before (L769-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L769-L774)

```diff
-         if (!this.deps.enabled()) return;
-         const cD = TD[DD],
-           mD = null !== ED && void 0 !== ED ? ED : cD.pattern;
-         if (null === mD) return void console.warn("No vibration pattern for", DD);
-         const kD = this.deps.now();
-         kD - this.lastAnyAt < 40 && cD.priority < this.playingPriority || kD - (null !== (aD = this.lastAt.get(DD)) && void 0 !== aD ? aD : -1 / 0) < cD.minGapMs || kD < this.playingUntil && cD.priority < this.playingPriority || (this.lastAt.set(DD, kD), this.lastAnyAt = kD, this … [truncated]
+         return null !== (pU = [...UU.querySelectorAll("[data-pad-back]")].find(HU.p)) && void 0 !== pU ? pU : null
+       },
+       FU = UU => {
+         const pU = RU(UU);
+         return !!pU && (CU(pU), !0)
+       },
+       PU = UU => {
+         var pU, aU, EU, cU;
+         return null !== (pU = null !== (aU = null !== (EU = UU.getAttribute("data-pad-key")) && void 0 !== EU ? EU : UU.getAttribute("href")) && void 0 !== aU ? aU : null === (cU = UU.querySelector("a[href]")) || void 0 === cU ? void 0 : cU.getAttribute("href")) && void 0 !== pU  … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L776-L778` → after: `L3851-L3865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3851-L3865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3851-L3865) · [Before (L776-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L776-L778)

```diff
-     }({
-       vibrate: DD => {
-         navigator.vibrate([...DD])
+   },
+   11288: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU,
+       f: () => HU
+     });
+     var EU = aU(76);
+     const cU = new WeakMap,
+       XU = (UU, pU) => (cU.set(UU, pU), () => {
+         cU.get(UU) === pU && cU.delete(UU)
+       }),
+       dU = UU => {
+         var pU;
+         const aU = UU.closest("[data-pad-slider]");
+         return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
```

#### 63. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L780-L782` → after: `L3867-L3882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3867-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3867-L3882) · [Before (L780-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L780-L782)

```diff
-       now: () => performance.now(),
-       enabled: () => vD() && cD.d.get("isTouchScreen") && cD.d.get("clientEscMenuOptions").vibration && !(0, mD.f)()
-     })
+       HU = (UU, pU) => {
+         const aU = (0, EU.useRef)(pU);
+         aU.current = pU, (0, EU.useEffect)((() => {
+           if (UU.current) return XU(UU.current, {
+             adjust: UU => {
+               aU.current.adjust(UU)
+             },
+             setFraction: UU => {
+               aU.current.setFraction(UU)
+             },
+             endDrag: () => {
+               aU.current.endDrag()
+             }
+           })
+         }), [UU])
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L784` → after: `L3884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3884) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L784)

```diff
-   40229: (DD, ED, aD) => {
+   13930: (UU, pU, aU) => {
```

#### 65. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L786` → after: `L3886-L3904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3886-L3904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3886-L3904) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L786)

```diff
-       e: () => cD
+       c: () => XU,
+       g: () => cU
+     });
+     let EU = null;
+ 
+     function cU() {
+       EU = performance.now()
+     }
+ 
+     function XU() {
+       return EU
+     }
+   },
+   13999: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => cU,
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L788` → after: `L3906-L3920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R3906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L3906-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/214.js#L3906-L3920) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/214.js#L788)

```diff
-     const cD = 10
+     var EU = aU(31);
+     const cU = "touchSprintChanged";
+     let XU = !0;
+ 
+     function dU() {
+       return XU
+     }
+ 
+     function HU(UU) {
+       UU !== XU && (XU = UU, EU.n.Ov(cU, UU))
+     }
+ 
+     function sU(UU, pU) {
+       return null !== UU && null !== pU && UU > pU
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/215.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17)

#### 1. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/215.js#L4)

```diff
-   11196: (DD, ED, aD) => {
+   13883: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/215.js#L6-L11) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/215.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => mD
+       e: () => bU,
+       h: () => KU,
+       l: () => VU,
+       p: () => MU,
+       t: () => nU,
+       u: () => AU
```

#### 3. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L8` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/215.js#L13-L21) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/215.js#L8)

```diff
-     var cD = aD(4202);
+     aU(76);
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(789),
+       dU = aU(3799),
+       HU = aU(1609),
+       sU = aU(5915),
+       hU = aU(13888),
+       DU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L11` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/215.js#L24) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/215.js#L11)

```diff
-       return cD.g.toBuffer(DD)
+       return (0, hU.p)(UU, XU.j, hU.c, hU.e, hU.f)
```

#### 5. `bundles/bloxd.io/chunks/js/215.js` (Changed code · before: `L13` → after: `L26-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-b756e5d194d08555a116998e2474da14903009d83d987eb2beb73cfc86e77f17) · [After (L26-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/215.js#L26-L1585) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/215.js#L13)

```diff
-   }
+ 
+     function AU(UU) {
+       const pU = [];
+       for (let EU = 0; EU < XU.j; EU++) {
+         var aU;
+         pU.push(null !== (aU = UU[EU]) && void 0 !== aU ? aU : null)
+       }
+       return pU
+     }
+ 
+     function nU(UU) {
+       return UU.findIndex((UU => null !== UU))
+     }
+ 
+     function MU(UU) {
+       let {
+ ... (1544 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/216.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/216.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc)

#### 1. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L2)

```diff
- export const ids = [216];
+ export const ids = [216, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L4-L131) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L4)

```diff
-   11204: (DD, ED, aD) => {
+   43054: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => VU,
+       f: () => nU,
+       j: () => KU
+     });
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(5320),
+       dU = aU(43069),
+       HU = aU(43092),
+       sU = aU(1609),
+       hU = aU(43058),
+       DU = aU(43085),
+       vU = aU(1455);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L6-L13` → after: `L133-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L133-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L133-L473) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L6-L13)

```diff
-       BloxdDiscordSDK: () => jD,
-       DiscordLoginCancelledError: () => FD,
-       discordPopupTimeoutMs: () => CD
-     });
-     var cD = aD(412),
-       mD = aD(721),
-       kD = aD(1456),
-       TD = aD(1477),
+       PlayerProfileAchievements: () => PU,
+       default: () => FU
+     });
+     aU(43047);
+     var EU = aU(76),
+       cU = aU(42606),
+       XU = aU(1609),
+       dU = aU(45488),
+       HU = aU(45490),
+       sU = aU(45499),
+       hU = aU(1897),
+       DU = aU(45423),
+       vU = aU(45519),
+       AU = aU(1702),
+       nU = aU(43099),
+       MU = aU(1455);
+ ... (325 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L15-L24` → after: `L475-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L475-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L475-L760) · [Before (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L15-L24)

```diff
-       nD = aD(1530),
-       sD = aD(44),
-       ID = aD(433),
-       uD = aD(2641),
-       yD = aD(1870),
-       SD = aD(1537);
-     const CD = 6e5;
-     class FD extends Error {
-       constructor() {
-         super(...arguments), this.name = kD.discordLoginCancelledErrorName
+       XU = aU(76),
+       dU = aU(89),
+       HU = aU(40119),
+       sU = aU(40102),
+       hU = aU(11328),
+       DU = aU(6170),
+       vU = aU(5980),
+       AU = aU(1473),
+       nU = aU(40127),
+       MU = aU(1199),
+       KU = aU(6185),
+       VU = aU(1455);
+ 
+     function bU(UU) {
+       let {
+         tabs: pU,
+ ... (270 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L26-L37` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L762-L769) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L26-L37)

```diff
-     }
-     class jD {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const DD = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (ED => {
-           var aD;
-           if (ED.origin !== DD || "oauth_authentication_discord" !== (null === (aD = ED.data) || void 0 === aD ? void 0 : aD.type)) return;
-           if ("string" !== typeof ED.data.code || !ED.data.code) return void this.failPopup(new FD("Discord authentication was cancelled on Discord"));
-           const cD = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === cD || void 0 === cD || cD(ED.data.code)
-         }))
+     };
+ 
+     function HU() {
+       return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const sU = new class {
+       constructor(UU) {
+         this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 6. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L39-L40` → after: `L771-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L771-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L771-L778) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       play(UU, pU) {
+         var aU;
+         if (!this.deps.enabled()) return;
+         const EU = dU[UU],
+           cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
+         if (null === cU) return void console.warn("No vibration pattern for", UU);
+         const XU = this.deps.now();
+         XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/216.js` (Changed code · before: `L42-L145` → after: `L780-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adcR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f03494e5b42cc1b4308525318fec1817ca1175a95f2a4c3aae36ed3af35a5adc) · [After (L780-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/216.js#L780-L792) · [Before (L42-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/216.js#L42-L145)

```diff
-       failPopup(DD) {
-         var ED;
-         const aD = this.popupWindowPromiseReject;
-         null === (ED = this.popupWindow) || void 0 === ED || ED.close(), this.resetPopupState(), null === aD || void 0 === aD || aD(DD)
-       }
-       openDiscordOAuthWindow() {
-         const DD = SD.e.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${DD}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((DD, ED) => {
-           yD.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
- ... (88 more removed lines; see GitHub link above)
+     }({
+       vibrate: UU => {
+         navigator.vibrate([...UU])
+       },
+       now: () => performance.now(),
+       enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
+     })
+   },
+   40494: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU
+     });
+     const EU = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/217.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/217.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0)

#### 1. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/217.js#L4)

```diff
-   11222: (DD, ED, aD) => {
+   11336: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/217.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/217.js#L6-L7)

```diff
-       e: () => vD,
-       i: () => nD
+       encodeBinaryMessageWithMetricsCookies: () => cU
```

#### 3. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L9-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/217.js#L8) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/217.js#L9-L12)

```diff
-     var cD = aD(1834),
-       mD = aD(104);
-     const kD = "AW-16469618203",
-       TD = !(0, mD.isMobileApp)() && !cD.d;
+     var EU = aU(4291);
```

#### 4. `bundles/bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L193` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0b14b51a65ce56d9b0a35a2276eaeac794274dafedc561765de56544bd2e75f0) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/217.js#L10-L11) · [Before (L14-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/217.js#L14-L193)

```diff
-     function vD() {
-       TD && window.gtag("config", kD)
-     }
- 
-     function nD() {
-       TD && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${kD}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   11213: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       BloxdFirebaseSdk: () => SD
-     });
-     var cD = aD(1222),
-       mD = aD(6422),
- ... (164 more removed lines; see GitHub link above)
+     function cU(UU) {
+       return EU.l.toBuffer(UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/218.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/218.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b)

#### 1. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L4)

```diff
-   11228: (DD, ED, aD) => {
+   11361: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => AD
+       BloxdDiscordSDK: () => VU,
+       DiscordLoginCancelledError: () => KU,
+       discordPopupTimeoutMs: () => MU
```

#### 3. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L89` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L10-L24) · [Before (L8-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L8-L89)

```diff
-     var cD = aD(11230),
-       mD = aD(721),
-       kD = aD(433),
-       TD = aD(2478),
-       vD = aD(1815),
-       nD = aD(25),
-       sD = aD(1537),
-       ID = aD(128),
-       uD = aD(1522),
-       yD = aD(1559),
-       SD = aD(3274);
-     const CD = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (66 more removed lines; see GitHub link above)
+     var EU = aU(434),
+       cU = aU(777),
+       XU = aU(1484),
+       dU = aU(1504),
+       HU = aU.n(dU),
+       sU = aU(1577),
+       hU = aU(43),
+       DU = aU(455),
+       vU = aU(2631),
+       AU = aU(1897),
+       nU = aU(1580);
+     const MU = 6e5;
+     class KU extends Error {
+       constructor() {
+         super(...arguments), this.name = XU.discordLoginCancelledErrorName
```

#### 4. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L94-L95` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L28-L37) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L94-L95)

```diff
-       constructor(DD, ED, aD) {
-         this.fetchCount = DD, this.subscribeToCount = ED, this.onChange = aD, this.count = null
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const UU = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (pU => {
+           var aU;
+           if (pU.origin !== UU || "oauth_authentication_discord" !== (null === (aU = pU.data) || void 0 === aU ? void 0 : aU.type)) return;
+           if ("string" !== typeof pU.data.code || !pU.data.code) return void this.failPopup(new KU("Discord authentication was cancelled on Discord"));
+           const EU = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === EU || void 0 === EU || EU(pU.data.code)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L97-L101` → after: `L39-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L39-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L39-L67) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L97-L101)

```diff
-       async start() {
-         this.subscribeToCount((DD => {
-           this.set(DD)
-         })).catch((DD => {
-           console.error("Failed to follow the Discord Activity's participants:", DD)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(UU) {
+         var pU;
+         const aU = this.popupWindowPromiseReject;
+         null === (pU = this.popupWindow) || void 0 === pU || pU.close(), this.resetPopupState(), null === aU || void 0 === aU || aU(UU)
+       }
+       openDiscordOAuthWindow() {
+         const UU = nU.d.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${UU}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((UU, pU) => {
+           AU.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L104-L105` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L114-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L114-L128) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L104-L105)

```diff
-           const DD = await this.fetchCount();
-           null === this.count && (this.count = DD)
+           const EU = await HU()((async () => {
+             try {
+               return await (0, XU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: pU
+               }, {
+                 retries: 0
+               }, UU.getMetricsCookies())
+             } catch (aU) {
+               if (bU(aU)) throw new(HU().AbortError)(aU);
+               (0, vU.h)(aU)
+             }
+           }), {
+             retries: 3
+           });
+           aU = EU.accessToken, hU.d.setItem(this.bloxdDiscordRefreshTokenKey, EU.refreshToken)
```

#### 7. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L107` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L130-L135) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", DD)
+           if (bU(EU)) return hU.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, vU.e)(EU)) throw EU;
+           return console.error("Failed to refresh Discord access token:", EU), null
+         }
+         return {
+           accessToken: aU
```

#### 8. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L110-L114` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L138-L139) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L110-L114)

```diff
-       getCount() {
-         return this.count
-       }
-       set(DD) {
-         DD !== this.count && (this.count = DD, this.onChange())
+       signOut() {
+         this.failPopup(new KU("Signed out of Discord during login")), hU.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/bloxd.io/chunks/js/218.js` (Changed code · before: `L117-L395` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17bR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-7754c8ef792e4380ca084db77cd0ba11db099ad977f03ee7bcde0d4cb7edb17b) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/218.js#L142-L144) · [Before (L117-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/218.js#L117-L395)

```diff
-     var bD = aD(2645);
-     class WD {
-       constructor(DD) {
-         this.discordSdk = DD
-       }
-       async getSkus() {
-         const {
-           skus: DD
-         } = await (0, bD.h)("getSkus", this.discordSdk.commands.getSkus()), ED = yD.g.get().getCurrentLanguageCode();
-         return DD.map((DD => {
-           let {
-             id: aD,
-             price: mD
-           } = DD;
-           return {
-             id: aD,
- ... (263 more removed lines; see GitHub link above)
+ 
+     function bU(UU) {
+       return UU instanceof EU.c && 435 === UU.httpCode && !(0, vU.e)(UU)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/219.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/219.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217)

#### 1. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L4)

```diff
-   11230: (DD, ED, aD) => {
+   11373: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6-L9)

```diff
-       e: () => Jk,
-       f: () => Oa,
-       j: () => VT,
-       k: () => pa
+       d: () => HU,
+       f: () => sU
```

#### 3. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L11-L5277` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L9-L12) · [Before (L11-L5277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L11-L5277)

```diff
-     var cD = {};
-     aD.r(cD), aD.d(cD, {
-       e: () => Xc,
-       i: () => xc,
-       f: () => Lc,
-       k: () => Gc,
-       o: () => Nc,
-       r: () => Im,
-       w: () => Qc,
-       s: () => rc,
-       y: () => Sm,
-       z: () => cm,
-       D: () => ym,
-       H: () => tc,
-       J: () => Kc,
-       M: () => km,
- ... (5251 more removed lines; see GitHub link above)
+     var EU = aU(1865),
+       cU = aU(106);
+     const XU = "AW-16469618203",
+       dU = !(0, cU.isMobileApp)() && !EU.c;
```

#### 4. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5279-L5292` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L14-L15) · [Before (L5279-L5292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5279-L5292)

```diff
-     function Um(DD, ED, aD) {
-       let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const mD = tc.extend({
-         cmd: Wa(ED),
-         data: aD
-       });
-       return async aD => {
-         const kD = await DD({
-           cmd: ED,
-           args: aD,
-           transfer: cD(aD)
-         });
-         return mD.parse(kD).data
-       }
+     function HU() {
+       dU && window.gtag("config", XU)
```

#### 5. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5295-L5400` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L18-L21) · [Before (L5295-L5400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5295-L5400)

```diff
-     function pm(DD) {
-       let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const aD = Pc[DD].response,
-         cD = tc.extend({
-           cmd: Wa(DD),
-           data: aD
-         });
-       return aD => async mD => {
-         const kD = await aD({
-           cmd: DD,
-           args: mD,
-           transfer: ED(mD)
-         });
-         return cD.parse(kD).data
-       }
-     }
- ... (90 more removed lines; see GitHub link above)
+     function sU() {
+       dU && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5402-L5404` → after: `L23-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L23-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L23-L41) · [Before (L5402-L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5402-L5404)

```diff
-     const Gk = ["log", "warn", "debug", "info", "error"];
-     var tk = {
-       randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
+   },
+   11367: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       BloxdFirebaseSdk: () => BU
+     });
+     var EU = aU(1243),
+       cU = aU(6545),
+       XU = aU(11373),
+       dU = aU(116),
+       HU = aU(106),
+       sU = aU(2395),
+       hU = aU(3013);
+     const DU = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5406-L5637` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L43-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L43-L49) · [Before (L5406-L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5406-L5637)

```diff
-     let Kk;
-     const Hk = new Uint8Array(16);
-     const Qk = [];
-     for (let WT = 0; WT < 256; ++WT) Qk.push((WT + 256).toString(16).slice(1));
- 
-     function rk(DD, ED, aD) {
-       if (tk.randomUUID && !ED && !DD) return tk.randomUUID();
-       const cD = (DD = DD || {}).random ?? DD.rng?.() ?? function() {
-         if (!Kk) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           Kk = crypto.getRandomValues.bind(crypto)
-         }
-         return Kk(Hk)
-       }();
-       if (cD.length < 16) throw new Error("Random bytes length must be >= 16");
-       return cD[6] = 15 & cD[6] | 64, cD[8] = 63 & cD[8] | 128,
- ... (216 more removed lines; see GitHub link above)
+     var vU = aU(1690),
+       AU = aU(945),
+       nU = aU(2700),
+       MU = aU(2042),
+       KU = aU(2052),
+       VU = aU(2044),
+       bU = aU(1821);
```

#### 8. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5640-L5649` → after: `L52-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L52-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L52-L60) · [Before (L5640-L5649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5640-L5649)

```diff
-       var aD, cD, mD, kD, TD, vD, nD, sD, ID = DD.constructor,
-         uD = ID.precision;
-       if (!DD.s || !ED.s) return ED.s || (ED = new ID(DD)), Lk ? vT(ED, uD) : ED;
-       if (nD = DD.d, sD = ED.d, TD = DD.e, mD = ED.e, nD = nD.slice(), kD = TD - mD) {
-         for (kD < 0 ? (cD = nD, kD = -kD, vD = sD.length) : (cD = sD, mD = TD, vD = nD.length), kD > (vD = (TD = Math.ceil(uD / 7)) > vD ? TD + 1 : vD + 1) && (kD = vD, cD.length = 1), cD.reverse(); kD--;) cD.push(0);
-         cD.reverse()
-       }
-       for ((vD = nD.length) - (kD = sD.length) < 0 && (kD = vD, cD = sD, sD = nD, nD = cD), aD = 0; kD;) aD = (nD[--kD] = nD[kD] + sD[kD] + aD) / Yk | 0, nD[kD] %= Yk;
-       for (aD && (nD.unshift(aD), ++mD), vD = nD.length; 0 == nD[--vD];) nD.pop();
-       return ED.d = nD, ED.e = mD, Lk ? vT(ED, uD) : ED
+       setTimeout((() => {
+         (UU.endsWith("_1in100") ? Math.random() < .01 : bU.e || !UU.endsWith("_1in10")) && (0, KU.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: "login_at_start",
+           durationMs: (0, VU.d)(pU, AU.Bb),
+           elementValue: UU,
+           ...(0, MU.d)()
+         })
+       }), 0)
```

#### 9. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5653` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L64-L67) · [Before (L5653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5653)

```diff
-       if (DD !== ~~DD || DD < ED || DD > aD) throw Error(ik + DD)
+       setTimeout((() => {
+         const EU = (0, nU.e)(UU);
+         CU(null !== EU ? `start_gone_${EU}` : aU() ? "start_gone_came_back" : "start_gone_no_sign_out", pU)
+       }), 5e3)
```

#### 10. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5657-L5807` → after: `L72-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L72-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L72-L95) · [Before (L5657-L5807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5657-L5807)

```diff
-       var ED, aD, cD, mD = DD.length - 1,
-         kD = "",
-         TD = DD[0];
-       if (mD > 0) {
-         for (kD += TD, ED = 1; ED < mD; ED++)(aD = 7 - (cD = DD[ED] + "").length) && (kD += mT(aD)), kD += cD;
-         (aD = 7 - (cD = (TD = DD[ED]) + "").length) && (kD += mT(aD))
-       } else if (0 === TD) return "0";
-       for (; TD % 10 === 0;) TD /= 10;
-       return kD + TD
-     }
-     gk.absoluteValue = gk.abs = function() {
-       var DD = new this.constructor(this);
-       return DD.s && (DD.s = 1), DD
-     }, gk.comparedTo = gk.cmp = function(DD) {
-       var ED, aD, cD, mD, kD = this;
-       if (DD = new kD.constructor(DD), kD.s !== DD.s) return kD.s || -DD.s;
- ... (135 more removed lines; see GitHub link above)
+       const pU = UU,
+         {
+           reloadAndSetCurrentUserOrClear: aU,
+           directlySetCurrentUser: EU,
+           _onStorageEvent: cU
+         } = pU;
+       if ([aU, EU, cU].some((UU => "function" !== typeof UU))) return void CU("start_names_missing_1in100", 0);
+       const XU = Date.now(),
+         dU = performance.now();
+       let HU = null,
+         sU = !1,
+         hU = !1,
+         DU = null;
+       (0, TU.s)(vU.Y);
+       const AU = () => (DU ??= (0, TU.f)(vU.Y), DU);
+       async function nU(aU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5809-L5840` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L97-L98) · [Before (L5809-L5840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5809-L5840)

```diff
-       } else if (kD < 0) throw Error(xk + "NaN");
-       return kD = kD < 0 && 1 & DD.d[Math.max(ED, aD)] ? -1 : 1, vD.s = 1, Lk = !1, mD = DD.times(kT(vD, cD + 12)), Lk = !0, (mD = ET(mD)).s = kD, mD
-     }, gk.toPrecision = function(DD, ED) {
-       var aD, cD, mD = this,
-         kD = mD.constructor;
-       return void 0 === DD ? cD = sT(mD, (aD = aT(mD)) <= kD.toExpNeg || aD >= kD.toExpPos) : (Ok(DD, 1, Xk), void 0 === ED ? ED = kD.rounding : Ok(ED, 0, 8), cD = sT(mD = vT(new kD(mD), DD, ED), DD <= (aD = aT(mD)) || aD <= kD.toExpNeg, DD)), cD
-     }, gk.toSignificantDigits = gk.tosd = function(DD, ED) {
-       var aD = this.constructor;
-       return void 0 === DD ? (DD = aD.precision, ED = aD.rounding) : (Ok(DD, 1, Xk), void 0 === ED ? ED = aD.rounding : Ok(ED, 0, 8)), vT(new aD(this), DD, ED)
-     }, gk.toString = gk.valueOf = gk.val = gk.toJSON = gk[Symbol.for("nodejs.util.inspect.custom")] = function() {
-       var DD = this,
-         ED = aT(DD),
-         aD = DD.constructor;
-       return sT(DD, ED <= aD.toExpNeg || ED >= aD.toExpPos)
-     };
-     var DT = function() {
- ... (16 more removed lines; see GitHub link above)
+         if (WU(DU) !== HU) return null !== DU ? CU(null === aU ? "start_kept_login" : DU.uid === aU.uid ? "start_renewed_1in10" : "start_other_player", hU) : null !== aU ? rU(XU, hU, (() => null !== UU.currentUser)) : CU("start_refused_1in10", hU), void await MU(DU, DU);
+         null !== HU && CU(null === aU ? "start_refused_1in10" : "start_unchanged_1in100", hU), await MU(aU, DU)
```

#### 12. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5842-L5866` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L100-L109) · [Before (L5842-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5842-L5866)

```diff
- 
-       function aD(DD, ED, aD) {
-         for (var cD = 0; aD--;) DD[aD] -= cD, cD = DD[aD] < ED[aD] ? 1 : 0, DD[aD] = cD * Yk + DD[aD] - ED[aD];
-         for (; !DD[0] && DD.length > 1;) DD.shift()
-       }
-       return function(cD, mD, kD, TD) {
-         var vD, nD, sD, ID, uD, yD, SD, CD, FD, jD, VD, eD, bD, WD, wD, MD, AD, PD, ND = cD.constructor,
-           GD = cD.s == mD.s ? 1 : -1,
-           tD = cD.d,
-           KD = mD.d;
-         if (!cD.s) return new ND(cD);
-         if (!mD.s) throw Error(xk + "Division by zero");
-         for (nD = cD.e - mD.e, AD = KD.length, wD = tD.length, CD = (SD = new ND(GD)).d = [], sD = 0; KD[sD] == (tD[sD] || 0);) ++sD;
-         if (KD[sD] > (tD[sD] || 0) && --nD, (eD = null == kD ? kD = ND.precision : TD ? kD + (aT(cD) - aT(mD)) + 1 : kD) < 0) return new ND(0);
-         if (eD = eD / 7 + 2 | 0, sD = 0, 1 == AD)
-           for (ID = 0, KD = KD[0], eD++;
- ... (9 more removed lines; see GitHub link above)
+       async function MU(aU, cU) {
+         const XU = pU.persistenceManager;
+         if (WU(aU) === WU(cU)) {
+           XU.setCurrentUser = async () => {}, XU.removeCurrentUser = async () => {};
+           try {
+             await EU.call(UU, aU)
+           } finally {
+             delete XU.setCurrentUser, delete XU.removeCurrentUser
+           }
+         } else await EU.call(UU, aU)
```

#### 13. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5868-L5883` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L111-L116) · [Before (L5868-L5883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5868-L5883)

```diff
-     }();
- 
-     function ET(DD, ED) {
-       var aD, cD, mD, kD, TD, vD = 0,
-         nD = 0,
-         sD = DD.constructor,
-         ID = sD.precision;
-       if (aT(DD) > 16) throw Error(zk + aT(DD));
-       if (!DD.s) return new sD(Rk);
-       for (null == ED ? (Lk = !1, TD = ID) : TD = ED, kD = new sD(.03125); DD.abs().gte(.1);) DD = DD.times(kD), nD += 5;
-       for (TD += Math.log(lk(2, nD)) / Math.LN10 * 2 + 5 | 0, aD = cD = mD = new sD(Rk), sD.precision = TD;;) {
-         if (cD = vT(cD.times(DD), TD), aD = aD.times(++vD), dk((kD = mD.plus(DT(cD, aD, TD))).d).slice(0, TD) === dk(mD.d).slice(0, TD)) {
-           for (; nD--;) mD = vT(mD.times(mD), TD);
-           return sD.precision = ID, null == ED ? (Lk = !0, vT(mD, ID)) : mD
-         }
-         mD = kD
+       pU.reloadAndSetCurrentUserOrClear = async pU => {
+         HU = WU(pU), await aU.call(UU, pU)
+       }, pU._onStorageEvent = async () => {
+         hU || AU() ? await cU.call(UU) : sU = !0
+       }, pU.directlySetCurrentUser = async aU => {
+         pU.directlySetCurrentUser = EU, hU = !0, await (AU() ? EU.call(UU, aU) : nU(aU))
```

#### 14. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5888-L5889` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L121) · [Before (L5888-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5888-L5889)

```diff
-       for (var ED = 7 * DD.e, aD = DD.d[0]; aD >= 10; aD /= 10) ED++;
-       return ED
+       return null === UU ? null : JSON.stringify(UU.toJSON())
```

#### 15. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5893-L5931` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L127-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L127-L134) · [Before (L5893-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5893-L5931)

```diff
-       if (ED > DD.LN10.sd()) throw Lk = !0, aD && (DD.precision = aD), Error(xk + "LN10 precision limit exceeded");
-       return vT(new DD(DD.LN10), ED)
-     }
- 
-     function mT(DD) {
-       for (var ED = ""; DD--;) ED += "0";
-       return ED
-     }
- 
-     function kT(DD, ED) {
-       var aD, cD, mD, kD, TD, vD, nD, sD, ID, uD = 1,
-         yD = DD,
-         SD = yD.d,
-         CD = yD.constructor,
-         FD = CD.precision;
-       if (yD.s < 1) throw Error(xk + (yD.s ? "NaN" : "-Infinity"));
- ... (23 more removed lines; see GitHub link above)
+       const EU = "helper_loaded" === UU && pU <= 1e3;
+       EU && !bU.e || (0, KU.reportClientAnalyticsEvent)({
+         type: "milestone",
+         milestone: "sign_in_helper_wait",
+         durationMs: (0, VU.d)(pU, AU.Bb),
+         elementValue: `${EU?"helper_loaded_1in10":UU}:${aU}`,
+         ...(0, MU.d)()
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5933-L5948` → after: `L136-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L136-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L136-L150) · [Before (L5933-L5948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5933-L5948)

```diff
- 
-     function vT(DD, ED, aD) {
-       var cD, mD, kD, TD, vD, nD, sD, ID, uD = DD.d;
-       for (TD = 1, kD = uD[0]; kD >= 10; kD /= 10) TD++;
-       if ((cD = ED - TD) < 0) cD += 7, mD = ED, sD = uD[ID = 0];
-       else {
-         if ((ID = Math.ceil((cD + 1) / 7)) >= (kD = uD.length)) return DD;
-         for (sD = kD = uD[ID], TD = 1; kD >= 10; kD /= 10) TD++;
-         mD = (cD %= 7) - 7 + TD
-       }
-       if (void 0 !== aD && (vD = sD / (kD = lk(10, TD - mD - 1)) % 10 | 0, nD = ED < 0 || void 0 !== uD[ID + 1] || sD % kD, nD = aD < 4 ? (vD || nD) && (0 == aD || aD == (DD.s < 0 ? 3 : 2)) : vD > 5 || 5 == vD && (4 == aD || nD || 6 == aD && (cD > 0 ? mD > 0 ? sD / lk(10, TD - mD … [truncated]
-       if (0 == cD ? (uD.length = ID, kD = 1, ID--) : (uD.length = ID + 1, kD = lk(10, 7 - cD), uD[ID] = mD > 0 ? (sD / lk(10, TD - mD) % lk(10, mD) | 0) * kD : 0), nD)
-         for (;;) {
-           if (0 == ID) {
-             (uD[0] += kD) == Yk && (uD[0] = 1, ++DD.e);
-             break
+     var FU = aU(1572),
+       PU = aU(1182),
+       IU = aU(2467);
+     class ZU {
+       constructor(UU, pU) {
+         this.resolver = void 0, this.instance = null, this.loaded = !1, this.startedWithout = !1;
+         const aU = UU,
+           EU = this;
+         this.resolver = class extends aU {
+           constructor() {
+             super(), this.isStart = this._shouldInitProactively, EU.instance = this
+           }
+           async _initialize(UU) {
+             const aU = super._initialize(UU).then((UU => (EU.loaded = !0, UU)));
+             return this.isStart ? (this.isStart = !1, void(EU.startedWithout = await xU(aU, UU, pU))) : await aU
```

#### 17. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5972-L5976` → after: `L154-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L154-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L154-L161) · [Before (L5972-L5976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5972-L5976)

```diff
-       for (ID && (aD = nD, nD = uD, uD = aD, ED.s = -ED.s), vD = nD.length, mD = uD.length - vD; mD > 0; --mD) nD[vD++] = 0;
-       for (mD = uD.length; mD > TD;) {
-         if (nD[--mD] < uD[mD]) {
-           for (kD = mD; kD && 0 === nD[--kD];) nD[kD] = Yk - 1;
-           --nD[kD], nD[mD] += Yk
+       async ready(UU) {
+         if (this.loaded) return;
+         const pU = this.instance._initialize(UU);
+         if (this.startedWithout && (0, HU.isWebKit)()) throw pU.catch((() => {})), new IU.b(new Error("Not loaded at the tap"));
+         try {
+           await (0, PU.l)(pU, 4500, "Timed out")
+         } catch (aU) {
+           throw new IU.b(aU)
```

#### 18. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5991-L5993` → after: `L165-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L165-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L165-L183) · [Before (L5991-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5991-L5993)

```diff
- 
-     function IT(DD, ED) {
-       if (DD.length > ED) return DD.length = ED, !0
+     async function xU(UU, pU, aU) {
+       const EU = performance.now(),
+         cU = UU.then((() => "helper_loaded"), (() => "helper_failed")),
+         XU = (0, TU.c)(vU.vb, {
+           timeoutMs: 2500
+         }),
+         dU = await (0, FU.t)(cU, 2500),
+         HU = performance.now() - EU,
+         sU = zU(pU, aU);
+       if (null !== dU) return sU.then((UU => {
+         RU(dU, HU, UU)
+       })), !1;
+       const hU = cU.then((() => !1)),
+         DU = Promise.all([sU, XU]).then((UU => {
+           let [pU, aU] = UU;
+           const EU = "login_none" === pU && !aU;
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L5995-L6005` → after: `L185-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L185-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L185-L192) · [Before (L5995-L6005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L5995-L6005)

```diff
- 
-     function uT(DD) {
-       if (!DD || "object" !== typeof DD) throw Error(xk + "Object expected");
-       var ED, aD, cD, mD = ["precision", 1, Xk, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (ED = 0; ED < mD.length; ED += 3)
-         if (void 0 !== (cD = DD[aD = mD[ED]])) {
-           if (!(fk(cD) === cD && cD >= mD[ED + 1] && cD <= mD[ED + 2])) throw Error(ik + aD + ": " + cD);
-           this[aD] = cD
-         } if (void 0 !== (cD = DD[aD = "LN10"])) {
-         if (cD != Math.LN10) throw Error(ik + aD + ": " + cD);
-         this[aD] = new this(cD)
+     async function zU(UU, pU) {
+       let {
+         persistenceManager: aU
+       } = UU;
+       try {
+         return "undefined" === typeof indexedDB || aU.persistence instanceof pU ? null === await aU.getCurrentUser() ? "login_none" : "login_saved" : "login_unread"
+       } catch (EU) {
+         return console.warn("Couldn't read the saved login:", EU), "login_unread"
```

#### 20. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6009-L6387` → after: `L195-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L195-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L195-L201) · [Before (L6009-L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6009-L6387)

```diff
-     var yT = function DD(ED) {
-       var aD, cD, mD;
- 
-       function kD(DD) {
-         var ED = this;
-         if (!(ED instanceof kD)) return new kD(DD);
-         if (ED.constructor = kD, DD instanceof kD) return ED.s = DD.s, ED.e = DD.e, void(ED.d = (DD = DD.d) ? DD.slice() : DD);
-         if ("number" === typeof DD) {
-           if (0 * DD !== 0) throw Error(ik + DD);
-           if (DD > 0) ED.s = 1;
-           else {
-             if (!(DD < 0)) return ED.s = 0, ED.e = 0, void(ED.d = [0]);
-             DD = -DD, ED.s = -1
-           }
-           return DD === ~~DD && DD < 1e7 ? (ED.e = 0, void(ED.d = [DD])) : TT(ED, DD.toString())
-         }
- ... (363 more removed lines; see GitHub link above)
+     class BU {
+       constructor() {}
+       static async setup() {
+         try {
+           return await BU.setupInternal()
+         } catch (UU) {
+           return console.error("Failed to setup Firebase SDK:", UU), null
```

#### 21. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6390-L6480` → after: `L204-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L204-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L204-L290) · [Before (L6390-L6480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6390-L6480)

```diff
- 
-       function NE(DD) {
-         var ED = -1,
-           aD = DD ? DD.length : 0;
-         for (this.__data__ = new PE; ++ED < aD;) this.add(DD[ED])
-       }
- 
-       function GE(DD) {
-         this.__data__ = new AE(DD)
-       }
- 
-       function tE(DD, ED) {
-         var aD = Da(DD) || dE(DD) ? function(DD, ED) {
-             for (var aD = -1, cD = Array(DD); ++aD < DD;) cD[aD] = ED(aD);
-             return cD
-           }(DD.length, String) : [],
- ... (75 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const UU = await Promise.all([aU.e(347), aU.e(346)]).then((() => aU(44862))),
+           pU = await Promise.all([aU.e(347), aU.e(348)]).then((() => aU(44892))),
+           vU = await Promise.all([aU.e(347), aU.e(349)]).then((() => aU(44900))),
+           AU = UU.initializeApp({
+             ...DU,
+             measurementId: cU.bloxdGa4MeasurementId
+           });
+         (0, cU.setUpGtag)(), window.gtag("config", cU.bloxdGa4MeasurementId), (0, cU.markBloxdGa4Configured)(), (0, XU.d)();
+         const nU = pU.getAnalytics(AU),
+           MU = {
+             portal: dU.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         pU.setUserProperties(nU, MU);
+         const KU = (0, HU.isMobileApp)() ? null : new ZU(vU.browserPopupRedirectResolver, vU.indexedDBLocalPersistence),
+ ... (71 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6482-L6487` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L292-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L292-L298) · [Before (L6482-L6487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6482-L6487)

```diff
-         return aD.set(DD, ED), this
-       };
-       var HE = function(DD, ED, aD) {
-         for (var cD = -1, mD = Object(DD), kD = aD(DD), TD = kD.length; TD--;) {
-           var vD = kD[++cD];
-           if (!1 === ED(mD[vD], vD, mD)) break
+         async function IU(UU, pU) {
+           const aU = await sU.appBridge.request(`${UU}.${pU}`, {});
+           if (null === aU) return null;
+           const EU = "google" === UU ? vU.GoogleAuthProvider.credential(aU.idToken) : CU.credential({
+             idToken: aU.idToken
+           });
+           return (await vU.signInWithCredential(VU, EU)).user
```

#### 23. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6489-L6553` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L300-L302) · [Before (L6489-L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6489-L6553)

```diff
-         return DD
-       };
- 
-       function QE(DD, ED) {
-         return DD && HE(DD, ED, sa)
-       }
- 
-       function rE(DD, ED) {
-         for (var aD = 0, cD = (ED = lE(ED, DD) ? [ED] : oE(ED)).length; null != DD && aD < cD;) DD = DD[pE(ED[aD++])];
-         return aD && aD == cD ? DD : void 0
-       }
- 
-       function qE(DD, ED) {
-         return null != DD && ED in Object(DD)
-       }
- 
- ... (49 more removed lines; see GitHub link above)
+         class xU extends BU {
+           setUserProperties(UU) {
+             pU.setUserProperties(nU, UU)
```

#### 24. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6555-L6639` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L304-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L304-L308) · [Before (L6555-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6555-L6639)

```diff
-           return !!GD && (ID || (ID = new GE), function(DD, ED, aD, cD, mD, kD) {
-             var TD = 2 & mD,
-               vD = sa(DD),
-               nD = vD.length,
-               sD = sa(ED),
-               ID = sD.length;
-             if (nD != ID && !TD) return !1;
-             for (var uD = nD; uD--;) {
-               var yD = vD[uD];
-               if (!(TD ? yD in ED : OD.call(ED, yD))) return !1
-             }
-             var SD = kD.get(DD);
-             if (SD && kD.get(ED)) return SD == ED;
-             var CD = !0;
-             kD.set(DD, ED), kD.set(ED, DD);
-             for (var FD = TD; ++uD < nD;) {
- ... (69 more removed lines; see GitHub link above)
+           onIdTokenChanged(UU) {
+             vU.onIdTokenChanged(VU, UU)
+           }
+           canSignIn(UU) {
+             return null !== (0, hU.d)(UU)
```

#### 25. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6641-L6646` → after: `L310-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L310-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L310-L317) · [Before (L6641-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6641-L6646)

```diff
-         }(DD) : function(DD) {
-           return lE(DD) ? (ED = pE(DD), function(DD) {
-             return null == DD ? void 0 : DD[ED]
-           }) : function(DD) {
-             return function(ED) {
-               return rE(ED, DD)
+           async signInWithPopup(UU) {
+             const pU = (0, hU.d)(UU);
+             if (null === pU) return console.warn(`The app can't sign in with ${UU}; check canSignIn first`), null;
+             try {
+               return await IU(pU, "signIn")
+             } catch (aU) {
+               if (aU instanceof lU.e && "timeout" === aU.code) return null;
+               throw (0, qU.reportClientError)("login_failed", aU, `app_${pU}`), aU
```

#### 26. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6688-L6693` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L320-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L320-L328) · [Before (L6688-L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6688-L6693)

```diff
-           if (yD) {
-             if (!xD(ED, (function(DD, ED) {
-                 if (!yD.has(ED) && (SD === DD || aD(SD, DD, cD, mD, kD))) return yD.add(ED)
-               }))) {
-               uD = !1;
-               break
+           async getCurrentUser(UU) {
+             const pU = await WU(UU);
+             if (null !== pU) return pU;
+             const aU = (0, hU.d)(UU);
+             if (null === aU) return null;
+             try {
+               return await IU(aU, "getCurrentUser")
+             } catch (EU) {
+               return console.error(`Failed to get the current ${UU} user from the app:`, EU), null
```

#### 27. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6695-L6697` → after: `L330-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L330-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L330-L341) · [Before (L6695-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6695-L6697)

```diff
-           } else if (SD !== CD && !aD(SD, CD, cD, mD, kD)) {
-             uD = !1;
-             break
+           }
+           rememberCurrentUser() {
+             return FU()
+           }
+           async getCurrentUserEmail(UU) {
+             return await RU(UU)
+           }
+           async signOut(UU) {
+             const pU = (0, hU.d)(UU);
+             null !== pU && sU.appBridge.request(`${pU}.signOut`, {}).catch((pU => {
+               console.error(`Failed to sign out of ${UU} in the app:`, pU)
+             })), null !== await WU(UU) && await vU.signOut(VU)
```

#### 28. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6700-L6815` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L344) · [Before (L6700-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6700-L6815)

```diff
-         return kD.delete(DD), kD.delete(ED), uD
-       }
- 
-       function xE(DD, ED) {
-         var aD = DD.__data__;
-         return function(DD) {
-           var ED = typeof DD;
-           return "string" == ED || "number" == ED || "symbol" == ED || "boolean" == ED ? "__proto__" !== DD : null === DD
-         }(ED) ? aD["string" == typeof ED ? "string" : "hash"] : aD.map
-       }
- 
-       function iE(DD, ED) {
-         var aD = function(DD, ED) {
-           return null == DD ? void 0 : DD[ED]
-         }(DD, ED);
-         return JE(aD) ? aD : void 0
- ... (100 more removed lines; see GitHub link above)
+         return (0, HU.isMobileApp)() ? (await sU.appBridge.ready, new xU) : new PU
```

#### 29. `bundles/bloxd.io/chunks/js/219.js` (Changed code · before: `L6817-L6867` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6032c21b94fcedcd93d6bfcf902a7da20de3ab6d5310f794f102ea418bfcf217) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/219.js#L346) · [Before (L6817-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/219.js#L6817-L6867)

```diff
- 
-       function aa(DD) {
-         var ED = ma(DD) ? dD.call(DD) : "";
-         return ED == ID || "[object GeneratorFunction]" == ED
-       }
- 
-       function ca(DD) {
-         return "number" == typeof DD && DD > -1 && DD % 1 == 0 && DD <= cD
-       }
- 
-       function ma(DD) {
-         var ED = typeof DD;
-         return !!DD && ("object" == ED || "function" == ED)
-       }
- 
-       function ka(DD) {
- ... (35 more removed lines; see GitHub link above)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/220.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/220.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc)

#### 1. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L4)

```diff
-   11239: (DD, ED, aD) => {
+   11375: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => SD,
-       MsnSdkAdaptor: () => VD
+       BloxdDiscordActivitySdk: () => lU
```

#### 3. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L9-L98` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L8-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L8-L49) · [Before (L9-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L9-L98)

```diff
-     var cD = aD(1809),
-       mD = aD(1497),
-       kD = aD(2450),
-       TD = aD(7200),
-       vD = aD(433),
-       nD = aD(2445),
-       sD = aD(1862);
-     const ID = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let uD = null;
- 
-     function yD() {
-       return uD ??= async function() {
-         await (0, mD.e)(ID, {}, !1);
-         for (let DD = 0; DD < 50 && !window.$msstart; DD++) await (0, vD.S)(100)
-       }(), uD
-     }
- ... (74 more removed lines; see GitHub link above)
+     var EU = aU(11378),
+       cU = aU(777),
+       XU = aU(455),
+       dU = aU(2485),
+       HU = aU(1846),
+       sU = aU(28),
+       hU = aU(1580),
+       DU = aU(125),
+       vU = aU(1609),
+       AU = aU(1628),
+       nU = aU(3328);
+     const MU = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L101-L110` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L52-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L52-L55) · [Before (L101-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L101-L110)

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
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 5. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L112-L114` → after: `L57-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L57-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L57-L180) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L112-L114)

```diff
-     class VD extends cD.b {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     async function VU() {
+       const UU = (0, HU.b)(),
+         {
+           verb: pU,
+           title: aU
+         } = await bU(UU.requestedGameNameWithVariation);
+       if ((0, HU.i)(UU)) return {
+         primary: `${pU} in a Discord World`
+       };
+       const EU = `${pU} in ${aU}`;
+       return (0, XU.I)(UU.lobbyName) ? {
+         primary: EU
+       } : {
+         primary: EU,
+         secondary: `Lobby ${UU.lobbyName}`
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L117-L152` → after: `L183-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L183-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L183-L386) · [Before (L117-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L117-L152)

```diff
-         return await yD(), new VD
-       }
-       playVideoAd(DD, ED) {
-         this.playVideoOrRewarded("video", DD, DD)
-       }
-       playRewarded(DD, ED) {
-         this.playVideoOrRewarded("rewarded", DD, ED)
-       }
-       canShowBloxdAd(DD) {
-         for (const ED in jD)
-           if (DD.adId in jD[ED]) return !1;
-         return !0
-       }
-       async renderBanner(DD) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,TD.c)(DD)}: msn placement is already showing so not requesting`);
-         const ED = jD[DD.adType][DD.adId];
- ... (20 more removed lines; see GitHub link above)
+         console.log("Setting up Discord SDK with client id", hU.d.discordClientID);
+         const UU = new EU.d(hU.d.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let pU = !1;
+         setTimeout((() => {
+           pU || (console.warn("Discord SDK took too long to initialize"), (0, dU.reloadBloxd)())
+         }), 15e3), await UU.ready(), pU = !0;
+         const aU = new lU(UU);
+         return aU.isMobilePlatform() ? (aU.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           aU.applyDiscordSafeAreaNotch()
+         }))) : await aU.encourageHardwareAcceleration(), aU
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (188 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L154-L162` → after: `L388-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L388-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L388-L393) · [Before (L154-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L154-L162)

```diff
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, TD.c)(DD),
-             request: cD,
-             renderPromise: window.$msstart.showDisplayAdsAsync(ED).then((() => {
-               if (console.log(`AD ${(0,TD.c)(DD)}: Successfully request msn banner ad`), !cD.isBeingCleared)
-                 for (const ED of aD)(0, kD.c)(DD, "shown", ED)
-             })).catch((ED => {
-               console.log(`AD ${(0,TD.c)(DD)}: Error while requesting msn banner ad`, ED)
-             }))
+         sU.e.set({
+           notchSize: {
+             top: pU("top", window.innerHeight),
+             right: Math.max(pU("right", window.innerWidth), 7),
+             bottom: 0,
+             left: pU("left", window.innerWidth)
```

#### 8. `bundles/bloxd.io/chunks/js/220.js` (Changed code · before: `L164-L224` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fcR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-8d02f98dc877a38ad9f7274635c177c5d8e0a587cba68b6f8221499c1254e0fc) · [After (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/220.js#L395-L396) · [Before (L164-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/220.js#L164-L224)

```diff
-         } else console.warn(`AD ${(0,TD.c)(DD)}: couldn't find an msn unit that fit screen size`)
-       }
-       async clearBanner(DD) {
-         null !== this.currentlyShowingBannerPlacement && (0, TD.c)(DD) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,TD.c)(DD)}: Attempting to clear msn banner ads for banner`, DD), await this.clearAllBannerAds())
-       }
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
-         } catch (DD) {
-           console.log("AD: Error while clearing all msn banner ads", DD)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-         }
-       }
-       playVideoOrRewarded(DD, ED, aD) {
- ... (45 more removed lines; see GitHub link above)
+         })
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/221.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928)

#### 1. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/221.js#L4)

```diff
-   11247: (DD, ED, aD) => {
+   11378: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/221.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/221.js#L6-L7)

```diff
-       EmptyBannerSdkAdaptor: () => kD,
-       UnusedBannerSdkAdaptor: () => TD
+       d: () => tX,
+       h: () => UE,
+       i: () => Pd,
+       m: () => ma
```

#### 3. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L9-L11` → after: `L11-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L11-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/221.js#L11-L512) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/221.js#L9-L11)

```diff
-     var cD = aD(2453),
-       mD = aD(1809);
-     class kD extends mD.b {
+     var EU = {};
+     aU.r(EU), aU.d(EU, {
+       b: () => SE,
+       f: () => eE,
+       e: () => jE,
+       h: () => IE,
+       l: () => PE,
+       n: () => vc,
+       s: () => BE,
+       p: () => uE,
+       v: () => Mc,
+       x: () => Xc,
+       B: () => nc,
+       E: () => ZE,
+       G: () => xE,
+       I: () => Hc,
+ ... (486 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/221.js` (Changed code · before: `L13-L44` → after: `L514-L4072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f9cb0cdadd6ebe34ceae285ecc911f3056158fcfb2d31e5298a1b49b0c653928) · [After (L514-L4072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/221.js#L514-L4072) · [Before (L13-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/221.js#L13-L44)

```diff
-         super(), this.wrapperDepth = DD, this.name = "emptybanners", this.slots = new WeakMap
-       }
-       renderBanner(DD) {
-         var ED;
-         const aD = document.getElementById(DD.divId);
-         if (null === aD) return void console.warn(`AD ${DD.divId}: no slot for the empty box`);
-         this.slots.set(DD, aD);
-         ! function(DD, ED, aD) {
-           let {
-             width: cD,
-             height: mD
-           } = ED, kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-           const TD = document.createElement("iframe");
-           TD.style.cssText = `display:block;width:${cD}px;height:${mD}px;border:0`, aD(TD);
-           let vD = document.createElement("div");
-           vD.append(TD);
- ... (16 more removed lines; see GitHub link above)
+         this.spa = this.safeParseAsync, this._def = UU, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+       }
+       get description() {
+         return this._def.description
+       }
+       _getType(UU) {
+         return nU(UU.data)
+       }
+       _getOrReturnCtx(UU, pU) {
+         return pU || {
+           common: UU.parent.common,
+           data: UU.data,
+           parsedType: nU(UU.data),
+           schemaErrorMap: this._def.errorMap,
+           path: UU.path,
+           parent: UU.parent
+ ... (3543 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/222.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/222.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783)

#### 1. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/222.js#L4)

```diff
-   11253: (DD, ED, aD) => {
+   11386: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/222.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/222.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => kD
+       BloxdMsnAccountSdk: () => nU,
+       MsnSdkAdaptor: () => bU
```

#### 3. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L13` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L9-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/222.js#L9-L26) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/222.js#L8-L13)

```diff
-     var cD = aD(1809),
-       mD = aD(1497);
-     class kD extends cD.b {
-       constructor(DD) {
-         super(), this.setOnEndCb = DD, this.name = "gamedistribution"
-       }
+     var EU = aU(1840),
+       cU = aU(1531),
+       XU = aU(2448),
+       dU = aU(7283),
+       HU = aU(455),
+       sU = aU(2441),
+       hU = aU(1888);
+     let DU = null;
+ 
+     function vU() {
+       return DU ??= AU(), DU
+     }
+     async function AU() {
+       await (0, cU.d)("https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js", {}, !1);
+       for (let UU = 0; UU < 50 && !window.$msstart; UU++) await (0, HU.N)(100)
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L15-L46` → after: `L28-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L28-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/222.js#L28-L191) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/222.js#L15-L46)

```diff
-         let DD;
-         let ED;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: aD => {
-             const cD = () => {
-               ED && (window.adCompleteSoResume(), ED = !1), DD && (DD(), DD = null)
-             };
-             switch (aD.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), ED = !1, DD ? (DD(), DD = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), ED = !0;
- ... (16 more removed lines; see GitHub link above)
+         if (null !== (0, sU.c)()) return new nU;
+         try {
+           await Promise.race([vU(), (0, HU.N)(1e4).then((() => {
+             throw new Error("Not loaded after 10000ms")
+           }))])
+         } catch (UU) {
+           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", UU), null
+         }
+         return window.$msstart ? new nU : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
+       }
+       async getSignedInUser() {
+         const UU = (0, sU.c)();
+         if (null !== UU) return UU;
+         try {
+           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, HU.N)(1e4).then((() => {
+             throw new Error("No answer after 10000ms")
+ ... (148 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/222.js` (Changed code · before: `L48-L65` → after: `L193-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-3bcbac8c7ba6a74f67b74726197715de04c40b5b32a446edd2b88a3cc659c783) · [After (L193-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/222.js#L193-L224) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/222.js#L48-L65)

```diff
-           }
-         }, await (0, mD.e)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new kD((ED => {
-           DD = ED
-         }))
-       }
-       playVideoAd(DD, ED) {
-         this.setOnEndCb(DD), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(DD) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(DD.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, DD.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: DD.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), aU()
+         } else EU(`AD: Can't play MSN ${UU} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function CU(UU) {
+       let pU, aU;
+       switch (UU.placement) {
+         case "top":
+           pU = (window.innerWidth - UU.width) / 2, aU = MU;
+           break;
+         case "right":
+           pU = window.innerWidth - UU.width - MU, aU = window.innerHeight / 2 - UU.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/223.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/223.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e)

#### 1. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L4-L6` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/223.js#L4-L22) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/223.js#L4-L6)

```diff
-   11261: (DD, ED, aD) => {
-     aD.r(ED), aD.d(ED, {
-       CoolMathGamesSdkAdaptor: () => kD
+   11391: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       let {
+         width: EU,
+         height: cU
+       } = pU, XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const dU = document.createElement("iframe");
+       dU.style.cssText = `display:block;width:${EU}px;height:${cU}px;border:0`, aU(dU);
+       let HU = document.createElement("div");
+       HU.append(dU);
+       for (let sU = 0; sU < XU; sU++) {
+         const UU = document.createElement("div");
+         UU.append(HU), HU = UU
+       }
+       UU.replaceChildren(HU)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L16` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/223.js#L24-L28) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/223.js#L8-L16)

```diff
-     var cD = aD(1809),
-       mD = aD(1497);
-     class kD extends cD.b {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+     var cU = aU(2452),
+       XU = aU(1840);
+     class dU extends XU.e {
+       constructor(UU) {
+         super(), this.wrapperDepth = UU, this.name = "emptybanners", this.slots = new WeakMap
```

#### 3. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L18-L21` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/223.js#L30-L37) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/223.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const DD = document.getElementsByClassName("ads-popup");
-         for (const ED of DD) ED instanceof HTMLElement && (ED.style.position = "fixed")
+       renderBanner(UU) {
+         var pU;
+         const aU = document.getElementById(UU.divId);
+         if (null === aU) return void console.warn(`AD ${UU.divId}: no slot for the empty box`);
+         this.slots.set(UU, aU);
+         EU(aU, null !== (pU = "responsive" === UU.dims ? (0, cU.m)(UU.width, UU.height) : null) && void 0 !== pU ? pU : UU, (UU => {
+           UU.title = "Empty ad place", UU.tabIndex = -1, UU.style.pointerEvents = "none", UU.style.background = "rgba(128, 128, 128, 0.35)"
+         }), this.wrapperDepth)
```

#### 4. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L23-L24` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/223.js#L39-L41) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/223.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       clearBanner(UU) {
+         var pU;
+         null === (pU = this.slots.get(UU)) || void 0 === pU || pU.replaceChildren()
```

#### 5. `bundles/bloxd.io/chunks/js/223.js` (Changed code · before: `L26-L27` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26eR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-59fba3e5612d1f3d852c0f1d2bc99d6d8bc9a289a4e5caf2be883716e536f26e) · [After (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/223.js#L43-L46) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/223.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, mD.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, mD.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new kD
+     }
+     class HU extends XU.e {
+       canShowBloxdAd() {
+         return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/224.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/224.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a)

#### 1. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L4)

```diff
-   11265: (DD, ED, aD) => {
+   11399: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L6)

```diff
-       AdMobSdkAdaptor: () => BD
+       GameDistributionSdkAdaptor: () => XU
```

#### 3. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L8-L31` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L8-L12) · [Before (L8-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L8-L31)

```diff
-     var cD = aD(1809),
-       mD = aD(25),
-       kD = aD(7880),
-       TD = aD(2388),
-       vD = aD(2429),
-       nD = aD(875),
-       sD = aD(11270),
-       ID = aD(2048),
-       uD = aD(2057),
-       yD = aD(2053);
- 
-     function SD(DD, ED, aD) {
-       try {
-         (0, uD.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: DD,
- ... (8 more removed lines; see GitHub link above)
+     var EU = aU(1840),
+       cU = aU(1531);
+     class XU extends EU.e {
+       constructor(UU) {
+         super(), this.setOnEndCb = UU, this.name = "gamedistribution"
```

#### 4. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L33-L195` → after: `L14-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L14-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L14-L52) · [Before (L33-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L33-L195)

```diff
-     }
-     const CD = new Set(["busy", "unsupported", "notInApp"]);
-     const FD = [];
-     let jD = !1;
- 
-     function VD(DD) {
-       const ED = FD.find((ED => ED.requestName === DD));
-       void 0 === ED || ED.opened || (ED.opened = !0, SD("app_ad_opened", performance.now() - ED.requestedAtMs))
-     }
- 
-     function eD(DD, ED, aD, cD, mD) {
-       const kD = performance.now();
-       queueMicrotask((() => {
-         ! function(DD, ED, aD, cD, mD, kD) {
-           SD("app_ad_requested", aD, DD), jD || (jD = !0, (0, TD.observeAppRequestProgress)(VD));
-           const nD = {
- ... (147 more removed lines; see GitHub link above)
+       static async setup() {
+         let UU;
+         let pU;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: aU => {
+             const EU = () => {
+               pU && (window.adCompleteSoResume(), pU = !1), UU && (UU(), UU = null)
+             };
+             switch (aU.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), pU = !1, UU ? (UU(), UU = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L55-L56) · [Before (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L198-L200)

```diff
-       static async setup() {
-         const DD = "mobileIos" === WD.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${DD}`), new BD(DD)
+       playVideoAd(UU, pU) {
+         this.setOnEndCb(UU), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L58-L59) · [Before (L202-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L202-L273)

```diff
-       muteGameDuring(DD) {
-         return this.fullScreenAdsInFlight++, mD.d.set({
-           soundOnFromAd: !1
-         }), DD.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (mD.d.set({
-             soundOnFromAd: !0
-           }), kD.c.recoverAudio())
-         }))
-       }
-       playRewarded(DD, ED) {
-         const aD = this.adUnitIds.rewarded,
-           cD = TD.appBridge.request("ads.showRewarded", {
-             placementId: aD
-           });
-         eD("rewarded", "ads.showRewarded", cD, this.muteGameDuring(cD).then((aD => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/224.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57aR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-bba9acb318f5a7cf254e55539f4d7804f9c4a32b9a3951fd5e21ed41c595c57a) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/224.js#L62-L64) · [Before (L276-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/224.js#L276-L326)

```diff
-         var ED;
-         const aD = (0, wD.c)(DD),
-           cD = this.adUnitIds.banners[aD];
-         if (void 0 === cD) return;
-         const mD = document.getElementById(DD.divId);
-         if (!mD) return console.warn(`AD ${aD}: AdMob renderBanner called but div ${DD.divId} is not in DOM`), void this.clearKeptBanner(DD);
-         const kD = mD.getBoundingClientRect(),
-           vD = window.innerWidth,
-           nD = window.innerHeight;
-         if (0 === vD || 0 === nD) return console.warn(`AD ${aD}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(DD);
-         const sD = (0, KD.f)(DD.alias, kD.width, kD.height);
-         if (0 === sD.length) {
-           console.log(`AD ${aD}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${kD.width}x${kD.height} slot`);
-           const DD = this.bannerPlacementByBloxdId.get(aD);
-           return void(void 0 !== DD && this.dropBanner(aD, DD))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(UU.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, UU.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: UU.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((UU => console.info(UU)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/225.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/225.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789)

#### 1. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L4)

```diff
-   11282: (DD, ED, aD) => {
+   11404: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => kD
+       CoolMathGamesSdkAdaptor: () => XU
```

#### 3. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L8-L10)

```diff
-     var cD = aD(1809),
-       mD = aD(1497);
-     class kD extends cD.b {
+     var EU = aU(1840),
+       cU = aU(1531);
+     class XU extends EU.e {
```

#### 4. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L12-L24) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L12)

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
+         const UU = document.getElementsByClassName("ads-popup");
+         for (const pU of UU) pU instanceof HTMLElement && (pU.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L27) · [Before (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(DD) {
-           window.adsbygoogle.push(DD)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, mD.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new kD
+         return await (0, cU.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, cU.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new XU
```

#### 6. `bundles/bloxd.io/chunks/js/225.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-0fd59852005800ab825081ee03e4fe3fc792872fafec7d51a732fb3737e2d789) · [After (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/225.js#L30-L36) · [Before (L30-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/225.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let aD = !1;
-         const cD = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), aD = !0, DD()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === ED ? "start" : "next",
-           name: ED,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(cD), window.adStartSoPause(null, {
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
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), UU()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/226.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/226.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65)

#### 1. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L4)

```diff
-   11291: (DD, ED, aD) => {
+   11411: (UU, pU, aU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L6)

```diff
-       AditudeSdkAdaptor: () => TD
+       AdMobSdkAdaptor: () => GU
```

#### 3. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L8-L9` → after: `L8-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L8-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L8-L172) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L8-L9)

```diff
-     var cD = aD(1809),
-       mD = aD(1497);
+     var EU = aU(1840),
+       cU = aU(28),
+       XU = aU(8e3),
+       dU = aU(2395),
+       HU = aU(2426),
+       sU = aU(945),
+       hU = aU(11416),
+       DU = aU(2042),
+       vU = aU(2052),
+       AU = aU(2044);
+ 
+     function nU(UU, pU, aU) {
+       try {
+         (0, vU.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: UU,
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L11-L12` → after: `L174-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L174-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L174-L197) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L11-L12)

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

#### 5. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L14-L16` → after: `L199-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L199-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L199-L220) · [Before (L14-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L14-L16)

```diff
-     class TD extends cD.b {
-       constructor() {
-         super(), this.name = "aditude"
+     class GU extends EU.e {
+       constructor(UU) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const pU = this.unsettledInterstitials[0];
+           var aU;
+           "ads.showInterstitial" !== UU || void 0 === pU || pU.opened || (pU.opened = !0, null === (aU = pU.onCovers) || void 0 === aU || aU.call(pU))
+         })), dU.appBridge.on("ads.bannerStatus", (UU => {
+           let {
+             placementId: pU,
+             shown: aU,
+             error: EU
+           } = UU;
+           const cU = this.loadsAwaitingAnswer.delete(pU),
+             XU = this.isPlacementUp(pU);
+           if (this.answers.answered(pU, {
+               answersLoad: cU,
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L19-L24` → after: `L223-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L223-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L223-L233) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, mD.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new TD
-       }
-       playVideoAd(DD, ED) {
-         this.playVideoOrRewarded("video", DD, DD)
+         const UU = "mobileIos" === WU.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${UU}`), new GU(UU)
+       }
+       muteGameDuring(UU) {
+         return this.fullScreenAdsInFlight++, cU.e.set({
+           soundOnFromAd: !1
+         }), UU.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (cU.e.set({
+             soundOnFromAd: !0
+           }), XU.b.recoverAudio())
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L27` → after: `L236-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L236-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L236-L297) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", DD, ED)
+         const aU = this.adUnitIds.rewarded,
+           EU = dU.appBridge.request("ads.showRewarded", {
+             placementId: aU
+           });
+         rU("rewarded", "ads.showRewarded", EU, this.muteGameDuring(EU).then((aU => {
+           let {
+             rewarded: EU
+           } = aU;
+           EU ? UU() : pU()
+         }), (UU => {
+           console.warn(`AD ${aU}: AdMob rewarded failed:`, UU), pU()
+         })), (UU => {
+           let {
+             rewarded: pU
+           } = UU;
+           return pU ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L43-L48` → after: `L301-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L301-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L301-L328) · [Before (L43-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L43-L48)

```diff
-         let mD = !1;
-         const TD = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", mD = !0
-           },
-           vD = (DD, ED) => {
-             console.error(`AD: Error while playing Aditude video ad: ${DD}:`, ED), TD(), aD()
+         const aU = (0, qU.c)(UU),
+           EU = this.adUnitIds.banners[aU];
+         if (void 0 === EU) return;
+         const cU = document.getElementById(UU.divId);
+         if (!cU) return console.warn(`AD ${aU}: AdMob renderBanner called but div ${UU.divId} is not in DOM`), void this.clearKeptBanner(UU);
+         const XU = cU.getBoundingClientRect(),
+           HU = window.innerWidth,
+           sU = window.innerHeight;
+         if (0 === HU || 0 === sU) return console.warn(`AD ${aU}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(UU);
+         const hU = (0, zU.f)(UU.alias, XU.width, XU.height);
+         if (0 === hU.length) {
+           console.log(`AD ${aU}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${XU.width}x${XU.height} slot`);
+           const UU = this.bannerPlacementByBloxdId.get(aU);
+           return void(void 0 !== UU && this.dropBanner(aU, UU))
+         }
+         const DU = this.bannerPlacementByBloxdId.get(aU) === EU,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/226.js` (Changed code · before: `L50-L79` → after: `L330-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-5bcfffbf20f413dc970a521ea17b3aee1ea462ed374254fd9351669328b9ec65) · [After (L330-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/226.js#L330-L394) · [Before (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/226.js#L50-L79)

```diff
-         if (console.log(`AD: Requesting Aditude ${DD} ad`), void 0 === (null === (cD = window.tude) || void 0 === cD ? void 0 : cD.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${DD} ad playing`), void vD("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: kD[DD],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((aD => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), aD.on("playerClose", ((aD, cD) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${DD} ad`), TD(), ED()
-               })).on("adPrefetchError", ((DD, ED) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), vD("Prefetch error", ED)
-               })).on("adError", ((DD, ED) => {
-                 console.log("AD: Inside Aditude player.on adError"), vD("Generic error", ED)
-               }));
- ... (14 more removed lines; see GitHub link above)
+         this.keptBloxdIds.delete(aU), this.bannerPlacementByBloxdId.set(aU, EU), this.renderedDivByBloxdId.set(aU, UU.divId), this.loadedUnitByBloxdId.set(aU, nU), console.log(`AD ${aU}: AdMob renderBanner placementId=${EU}${vU?" (kept ad)":""} unit=${nU.width}x${nU.height} box=` … [truncated]
+           placementId: EU,
+           ...KU,
+           sizes: hU
+         })
+       }
+       clearBanner(UU) {
+         const pU = (0, qU.c)(UU),
+           aU = this.bannerPlacementByBloxdId.get(pU);
+         if (void 0 === aU) return;
+         const EU = this.renderedDivByBloxdId.get(pU);
+         EU === UU.divId ? (console.log(`AD ${pU}: AdMob clearBanner placementId=${aU}`), this.dropBanner(pU, aU)) : console.log(`AD ${pU}: AdMob clearBanner for ${UU.divId} ignored: the slot's banner is ${EU}'s`)
+       }
+       dropBanner(UU, pU) {
+         this.answers.closed(pU, this.loadsAwaitingAnswer.has(pU)), this.bannerPlacementByBloxdId.delete(UU), this.renderedDivByBloxdId.delete(UU), this.loadedUnitByBloxdId.delete(UU), this.keptBloxdIds.delete(UU), this.bannerFirstResponseSeen.delete(pU), this.filledPlacements.del … [truncated]
+           placementId: pU
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/227.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/227.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c)

#### 1. `bundles/bloxd.io/chunks/js/227.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-f78886e0c43ac7f001bb49cab333d5d2b37f178aa0ec8dc795abf8bdd6c4af2c) · [After (L4-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/227.js#L4-L51) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/227.js#L5-L3063)

```diff
-   11316: (DD, ED, aD) => {
-     var cD = aD(11319);
-     ED.d = {
-       prefix: cD.prefix,
-       iconName: cD.iconName,
-       icon: [cD.width, cD.height, cD.aliases, cD.unicode, cD.svgPathData]
-     }, ED.g = ED.d, cD.prefix, cD.iconName, cD.width, cD.height, cD.aliases, cD.unicode, cD.svgPathData, cD.aliases
-   },
-   11324: (DD, ED) => {
-     var aD = "alarm-clock",
-       cD = [9200],
-       mD = "f34e",
-       kD = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     ED.e = {
-       prefix: "fas",
-       iconName: aD,
- ... (3043 more removed lines; see GitHub link above)
+   11426: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       AdsenseForGamesSdkAdaptor: () => XU
+     });
+     var EU = aU(1840),
+       cU = aU(1531);
+     class XU extends EU.e {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(UU) {
+           window.adsbygoogle.push(UU)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/228.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/228.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba)

#### 1. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/228.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/228.js#L4-L28)

```diff
-   13044: (DD, ED) => {
-     var aD = "youtube",
-       cD = [61802],
-       mD = "f167",
-       kD = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     ED.d = {
-       prefix: "fab",
-       iconName: aD,
-       icon: [576, 512, cD, mD, kD]
-     }, ED.f = ED.d
-   },
-   42405: (DD, ED) => {
-     var aD = "anchor",
-       cD = [9875],
-       mD = "f13d",
-       kD = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   11430: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       AditudeSdkAdaptor: () => dU
```

#### 2. `bundles/bloxd.io/chunks/js/228.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84baR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-06bab55f92aa6c8fc97051758445809a0325dbc447db653b4048ba48846f84ba) · [After (L8-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/228.js#L8-L80) · [Before (L30-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/228.js#L30-L281)

```diff
-     var aD = "bolt",
-       cD = [9889, "zap"],
-       mD = "f0e7",
-       kD = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     ED.definition = {
-       prefix: "fas",
-       iconName: aD,
-       icon: [448, 512, cD, mD, kD]
-     }, ED.faBolt = ED.definition, ED.prefix = "fas", ED.iconName = aD, ED.width = 448, ED.height = 512, ED.ligatures = cD, ED.unicode = mD, ED.svgPathData = kD, ED.aliases = cD
-   },
-   11566: (DD, ED) => {
-     var aD = "circle",
-       cD = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       mD = "f111",
-       kD = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     ED.c = {
- ... (236 more removed lines; see GitHub link above)
+     var EU = aU(1840),
+       cU = aU(1531);
+     const XU = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class dU extends EU.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, cU.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new dU
+       }
+       playVideoAd(UU, pU) {
+ ... (57 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/229.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/229.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0)

#### 1. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L5-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L5-L56) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L4-L11)

```diff
-   13695: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => VD,
-       e: () => FD,
-       h: () => jD,
-       k: () => CD,
-       l: () => SD,
-       p: () => yD
+   11456: (UU, pU, aU) => {
+     var EU = aU(11465);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.e = pU.c, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   11474: (UU, pU) => {
+     var aU = "alarm-clock",
+       EU = [9200],
+       cU = "f34e",
+       XU = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L13-L138` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L58-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L58-L136) · [Before (L13-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L13-L138)

```diff
-     aD(70);
-     var cD = aD(1399),
-       mD = aD.n(cD),
-       kD = aD(727),
-       TD = aD(3786),
-       vD = aD(1522),
-       nD = aD(5801),
-       sD = aD(13697),
-       ID = aD(1435);
- 
-     function uD(DD) {
-       return (0, sD.C)(DD, kD.n, sD.i, sD.k, sD.o)
-     }
- 
-     function yD(DD) {
-       const ED = [];
- ... (110 more removed lines; see GitHub link above)
+     var aU = "angles-up",
+       EU = ["angle-double-up"],
+       cU = "f102",
+       XU = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faAnglesUp = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11497: (UU, pU) => {
+     var aU = "archway",
+       EU = [],
+       cU = "f557",
+       XU = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     pU.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L140-L330` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L138-L166) · [Before (L140-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L140-L330)

```diff
-     var cD = aD(70),
-       mD = aD(7689),
-       kD = aD(1454),
-       TD = aD(2e3),
-       vD = aD(28),
-       nD = aD(7131),
-       sD = aD(3786),
-       ID = aD(727),
-       uD = aD(2772),
-       yD = aD(2820),
-       SD = aD(1522),
-       CD = aD(25),
-       FD = aD(2238),
-       jD = aD(13695),
-       VD = aD(13704),
-       eD = aD(13697),
- ... (175 more removed lines; see GitHub link above)
+     var aU = "arrow-up-right-from-square",
+       EU = ["external-link"],
+       cU = "f08e",
+       XU = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowUpRightFromSquare = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11545: (UU, pU, aU) => {
+     var EU = aU(11549);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L332-L335` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L168-L176) · [Before (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L332-L335)

```diff
-     var cD = aD(2748);
-     const mD = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       kD = DD => "string" === typeof DD.icon && "" !== DD.icon && "string" === typeof DD.keycode && mD.test(DD.keycode),
-       TD = DD => "Space" === DD ? "_" : cD.j[DD]
+     var aU = "arrows-left-right",
+       EU = ["arrows-h"],
+       cU = "f07e",
+       XU = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faArrowsLeftRight = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 5. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L337-L339` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L178-L180) · [Before (L337-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L337-L339)

```diff
-   13704: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => mD
+   11565: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 6. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L341-L345` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L182-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L182-L190) · [Before (L341-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L341-L345)

```diff
-     var cD = aD(25);
- 
-     function mD() {
-       return !cD.d.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var aU = "arrows-rotate",
+       EU = [128472, "refresh", "sync"],
+       cU = "f021",
+       XU = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowsRotate = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 7. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L347-L355` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L192-L194) · [Before (L347-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L347-L355)

```diff
-   13737: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => uD,
-       c: () => FD,
-       e: () => CD,
-       h: () => bD,
-       l: () => jD,
-       m: () => eD,
-       p: () => VD
+   11549: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 8. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L357-L528` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L196-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L196-L240) · [Before (L357-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L357-L528)

```diff
-     var cD = aD(70),
-       mD = aD(4969),
-       kD = aD(28),
-       TD = aD(25),
-       vD = aD(13739),
-       nD = aD(13731),
-       sD = aD(905),
-       ID = aD(5769);
-     const uD = 2e3,
-       yD = 2,
-       SD = 8;
- 
-     function CD(DD, ED) {
-       let {
-         lowPriority: aD = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var aU = "arrows-up-down-left-right",
+       EU = ["arrows"],
+       cU = "f047",
+       XU = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowsUpDownLeftRight = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11568: (UU, pU) => {
+     var aU = "award",
+       EU = [],
+       cU = "f559",
+       XU = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     pU.d = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L530-L557` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L242-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L242-L318) · [Before (L530-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L530-L557)

```diff
-     const cD = 14,
-       mD = 6,
-       kD = (cD + mD) / 2,
-       TD = 200,
-       vD = TD / 2,
-       nD = TD / 2 - 1,
-       sD = mD / cD * (TD / 2),
-       ID = (DD, ED) => -Math.PI / 2 + 2 * DD * Math.PI / ED,
-       uD = (DD, ED, aD) => {
-         const cD = 2 * Math.PI / aD;
-         return (Math.round((Math.atan2(ED, DD) + Math.PI / 2) / cD) % aD + aD) % aD
-       },
-       yD = .5,
-       SD = (DD, ED, aD) => Math.hypot(DD.x, DD.y) < yD ? aD : uD(DD.x, DD.y, ED),
-       CD = (DD, ED, aD, cD, mD) => {
-         const kD = Math.PI / ED,
- ... (12 more removed lines; see GitHub link above)
+     var aU = "bars",
+       EU = ["navicon"],
+       cU = "f0c9",
+       XU = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBars = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11584: (UU, pU) => {
+     var aU = [128716],
+       EU = "f236",
+       cU = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     pU.e = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L559-L655` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L320-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L320-L375) · [Before (L559-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L559-L655)

```diff
-     var cD = aD(70),
-       mD = aD(25),
-       kD = aD(13731),
-       TD = aD(13737),
-       vD = aD(5769),
-       nD = aD(13695),
-       sD = aD(13739),
-       ID = aD(2381);
-     const uD = 150,
-       yD = 1e3;
- 
-     function SD() {
-       const DD = (0, ID.l)("wheelClosedDraw");
-       return "zero" === DD || "off" === DD ? DD : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var aU = "bolt",
+       EU = [9889, "zap"],
+       cU = "f0e7",
+       XU = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBolt = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11629: (UU, pU) => {
+     var aU = "bookmark",
+       EU = [128278, 61591],
+       cU = "f02e",
+       XU = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     pU.d = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L657-L674` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L377-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L377-L452) · [Before (L657-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L657-L674)

```diff
-     var cD = aD(70),
-       mD = aD(13664),
-       kD = aD(4967);
- 
-     function TD() {
-       const DD = (0, kD.l)("shopInfo"),
-         [, ED] = (0, cD.useState)((() => (0, mD.e)(DD)));
-       return (0, kD.k)("shopInfo", (DD => {
-         ED((0, mD.e)(DD))
-       })), !(0, mD.e)(DD)
-     }
-   },
-   13635: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD,
-       i: () => TD,
- ... (2 more removed lines; see GitHub link above)
+     var aU = "camera",
+       EU = [62258, "camera-alt"],
+       cU = "f030",
+       XU = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCamera = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11652: (UU, pU, aU) => {
+     var EU = aU(11658);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L676-L718` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L454-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L454-L532) · [Before (L676-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L676-L718)

```diff
-     var cD = aD(13637);
-     const mD = DD => {
-         const ED = [];
-         DD.holdingGun && ED.push({
-           kind: "reload"
-         }), DD.touchscreenActionButton && ED.push({
-           kind: "touchButton",
-           label: DD.touchscreenActionButton
-         });
-         for (const kD of null !== (aD = null === (mD = DD.customButtons) || void 0 === mD ? void 0 : mD.filter(cD.f)) && void 0 !== aD ? aD : []) {
-           var aD, mD;
-           ED.push({
-             kind: "customButton",
-             id: kD.id,
-             icon: kD.icon,
-             description: kD.description
- ... (27 more removed lines; see GitHub link above)
+     var aU = "cart-shopping",
+       EU = [128722, "shopping-cart"],
+       cU = "f07a",
+       XU = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [640, 512, EU, cU, XU]
+     }, pU.faCartShopping = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 640, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11690: (UU, pU) => {
+     var aU = "check",
+       EU = [10003, 10004],
+       cU = "f00c",
+       XU = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     pU.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L720-L741` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L534-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L534-L542) · [Before (L720-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L720-L741)

```diff
-     var cD = aD(70),
-       mD = aD(28),
-       kD = aD(2e3),
-       TD = aD(13635),
-       vD = aD(13640);
-     let nD = null;
-     const sD = () => nD,
-       ID = DD => {
-         (0, TD.j)(nD, DD) || (nD = DD, mD.l.Ou(vD.d, nD))
-       },
-       uD = () => {
-         const [DD, ED] = (0, cD.useState)(sD);
-         return (0, kD.e)(vD.d, ED), DD
-       };
-     let yD = !1;
-     const SD = DD => {
- ... (6 more removed lines; see GitHub link above)
+     var aU = "circle-info",
+       EU = ["info-circle"],
+       cU = "f05a",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCircleInfo = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 14. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L743-L751` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L544-L546) · [Before (L743-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L743-L751)

```diff
-   13640: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => kD,
-       d: () => cD,
-       e: () => mD,
-       f: () => vD,
-       g: () => nD,
-       i: () => sD,
-       k: () => TD
+   11723: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 15. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L753-L766` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L548-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L548-L571) · [Before (L753-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L753-L766)

```diff
-     const cD = "controllerActionHintChanged",
-       mD = "controllerActionWheelHintChanged",
-       kD = "controllerOpenChat",
-       TD = "controllerSneakToggledChanged",
-       vD = "controllerAttackLatchedChanged",
-       nD = "controllerDropStackHoldChanged",
-       sD = "controllerPickBlockHintChanged"
-   },
-   13584: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => TD,
-       d: () => kD,
-       f: () => nD,
-       h: () => vD
+     var aU = "circle-plus",
+       EU = ["plus-circle"],
+       cU = "f055",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCirclePlus = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11725: (UU, pU) => {
+     var aU = "circle-xmark",
+       EU = [61532, "times-circle", "xmark-circle"],
+       cU = "f057",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     pU.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L768-L792` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L573-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L573-L581) · [Before (L768-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L768-L792)

```diff
-     var cD = aD(2e3),
-       mD = aD(1953);
-     const kD = "controllerInventoryCursorChanged",
-       TD = {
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
+     var aU = "clock-rotate-left",
+       EU = ["history"],
+       cU = "f1da",
+       XU = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faClockRotateLeft = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 17. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L794-L802` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L583-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L583-L670) · [Before (L794-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L794-L802)

```diff
-   13581: (DD, ED, aD) => {
-     aD.d(ED, {
-       d: () => yD,
-       f: () => vD,
-       g: () => nD,
-       h: () => TD,
-       l: () => kD,
-       p: () => ID,
-       t: () => uD
+   11744: (UU, pU) => {
+     var aU = "cloud-bolt",
+       EU = [127785, "thunderstorm"],
+       cU = "f76c",
+       XU = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     pU.d = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.g = pU.d
+   },
+   11753: (UU, pU) => {
+     var aU = "cloud-fog",
+       EU = [127787, "fog"],
+       cU = "f74e",
+       XU = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L804-L828` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L672-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L672-L680) · [Before (L804-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L804-L828)

```diff
-     let cD = null;
-     const mD = new Set,
-       kD = DD => (cD = DD, () => {
-         if (cD === DD) {
-           cD = null;
-           for (const DD of mD) DD()
-         }
-       }),
-       TD = DD => (mD.add(DD), () => {
-         mD.delete(DD)
-       }),
-       vD = () => cD,
-       nD = () => null !== cD;
-     let sD = null;
-     const ID = DD => {
-         sD = DD
- ... (9 more removed lines; see GitHub link above)
+     var aU = "comment-dots",
+       EU = [128172, 62075, "commenting"],
+       cU = "f4ad",
+       XU = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCommentDots = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 19. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L830-L833` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L682-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L682-L714) · [Before (L830-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L830-L833)

```diff
-   13586: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD,
-       h: () => TD
+   11793: (UU, pU) => {
+     var aU = "comment-smile",
+       EU = [],
+       cU = "f4b4",
+       XU = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.e = pU.c
+   },
+   11801: (UU, pU, aU) => {
+     var EU = aU(11786);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L835-L859` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L716-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L716-L884) · [Before (L835-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L835-L859)

```diff
-     var cD = aD(70);
-     const mD = new WeakMap,
-       kD = DD => {
-         var ED, aD;
-         return null !== (ED = null === (aD = mD.get(DD)) || void 0 === aD ? void 0 : aD.current) && void 0 !== ED ? ED : null
-       },
-       TD = (DD, ED) => {
-         const aD = (0, cD.useRef)(ED);
-         aD.current = ED;
-         const kD = (0, cD.useRef)(null);
-         (0, cD.useEffect)((() => {
-           const ED = DD.current,
-             cD = kD.current;
-           ED !== cD && (cD && mD.get(cD) === aD && mD.delete(cD), kD.current = ED, ED && mD.set(ED, aD))
-         })), (0, cD.useEffect)((() => () => {
-           const DD = kD.current;
- ... (9 more removed lines; see GitHub link above)
+     var aU = "computer-mouse",
+       EU = [128433, "mouse"],
+       cU = "f8cc",
+       XU = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faComputerMouse = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11824: (UU, pU) => {
+     var aU = "cookie",
+       EU = [127850],
+       cU = "f563",
+       XU = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     pU.c = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L861-L871` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L886-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L886-L894) · [Before (L861-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L861-L871)

```diff
-     aD(28);
-     var cD = aD(2765),
-       mD = aD(1953),
-       kD = aD(1934);
-     const TD = DD => {
-         var ED, aD;
-         return (0, kD.j)() && null !== (ED = null === (aD = (0, mD.d)()) || void 0 === aD ? void 0 : aD.getGlyphForNoaAction(DD)) && void 0 !== ED ? ED : null
-       },
-       vD = "controllerGlyph:",
-       nD = DD => DD.startsWith(vD);
-     kD.c, cD.e, cD.d
+     var aU = "ellipsis",
+       EU = ["ellipsis-h"],
+       cU = "f141",
+       XU = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faEllipsis = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 22. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L873-L877` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L896-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L896-L986) · [Before (L873-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L873-L877)

```diff
-   13084: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => TD,
-       f: () => nD,
-       g: () => kD
+   11934: (UU, pU, aU) => {
+     var EU = aU(11927);
+     pU.e = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.g = pU.e, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   11936: (UU, pU) => {
+     var aU = "exclamation",
+       EU = [10069, 10071, 61738],
+       cU = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [128, 512, EU, "21", cU]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L879-L939` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L988-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L988-L1011) · [Before (L879-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L879-L939)

```diff
-     const cD = (DD, ED) => {
-         var aD, cD;
-         return null !== (aD = DD && (null === (cD = Object.getOwnPropertyDescriptor(DD, ED)) || void 0 === cD ? void 0 : cD.get)) && void 0 !== aD ? aD : null
-       },
-       mD = DD => {
-         const ED = DD.vendorName;
-         return "string" === typeof ED ? ED : void 0
-       },
-       kD = DD => {
-         const ED = DD;
-         return {
-           index: ED.index,
-           id: ED.id,
-           connected: ED.connected,
-           mapping: ED.mapping,
-           buttons: Array.from(ED.buttons, (DD => ({
- ... (45 more removed lines; see GitHub link above)
+     var aU = "face-dizzy",
+       EU = ["dizzy"],
+       cU = "f567",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFaceDizzy = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11990: (UU, pU) => {
+     var aU = "face-raised-eyebrow",
+       EU = [],
+       cU = "e388",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     pU.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L941-L979` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1013-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1013-L1044) · [Before (L941-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L941-L979)

```diff
-     const cD = {
-         min: .1,
-         max: .3
-       },
-       mD = 1e3,
-       kD = 100;
-     class TD {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(DD, ED) {
-         const aD = null === this.lastMs ? 0 : Math.min(Math.max(0, ED - this.lastMs), kD);
-         this.lastMs = ED;
-         const TD = Math.hypot(DD.x, DD.y);
-         if (TD >= cD.max) return this.anchor = null, void(this.returning = !0);
-         TD >= cD.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var aU = "face-smile",
+       EU = [128578, "smile"],
+       cU = "f118",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFaceSmile = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12001: (UU, pU) => {
+     var aU = "face-worried",
+       EU = [],
+       cU = "e3a3",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     pU.c = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L981-L1020` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1046-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1046-L1074) · [Before (L981-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L981-L1020)

```diff
-     const cD = DD => ({
-         pressed: DD,
-         value: DD ? 1 : 0
-       }),
-       mD = DD => {
-         const ED = ED => {
-             var aD;
-             return null !== (aD = DD.buttons[ED]) && void 0 !== aD ? aD : cD(!1)
-           },
-           aD = ED => {
-             var aD;
-             return null !== (aD = DD.axes[ED]) && void 0 !== aD ? aD : 0
-           },
-           mD = DD.axes.length > 9,
-           kD = mD ? (DD => {
-             const ED = 0 !== DD;
- ... (24 more removed lines; see GitHub link above)
+     var aU = "feather-pointed",
+       EU = ["feather-alt"],
+       cU = "f56b",
+       XU = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFeatherPointed = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12021: (UU, pU, aU) => {
+     var EU = aU(12023);
+     pU.b = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1022-L1035` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1076-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1076-L1084) · [Before (L1022-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1022-L1035)

```diff
-     let cD = null;
-     const mD = function(DD) {
-         const ED = {
-           cycle: DD,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return cD = ED, () => {
-           cD === ED && (cD = null)
-         }
-       },
-       kD = () => {
-         var DD;
-         return null !== (DD = cD) && void 0 !== DD && DD.canCycle() ? cD.cycle : null
-       }
+     var aU = "file-lines",
+       EU = [128441, 128462, 61686, "file-alt", "file-text"],
+       cU = "f15c",
+       XU = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faFileLines = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 27. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1037-L1045` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1086-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1086-L1192) · [Before (L1037-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1037-L1045)

```diff
-   13721: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => mD,
-       g: () => TD,
-       i: () => kD,
-       j: () => cD,
-       l: () => vD,
-       m: () => sD,
-       o: () => ID
+   12040: (UU, pU, aU) => {
+     var EU = aU(12023);
+     pU.e = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.g = pU.e, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   12049: (UU, pU) => {
+     var aU = "film",
+       EU = [127902, 62368, "film-alt", "film-simple"],
+       cU = "f008",
+       XU = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1047-L1061` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1194-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1194-L1217) · [Before (L1047-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1047-L1061)

```diff
-     const cD = "controllerActionWheelOpen",
-       mD = "controllerActionWheelAim",
-       kD = "controllerActionWheelCommit",
-       TD = "controllerActionWheelClose",
-       vD = "controllerActionWheelPick";
-     let nD = !1;
-     const sD = () => nD,
-       ID = DD => {
-         nD = DD
-       }
-   },
-   13713: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => kD,
-       c: () => mD
+     var aU = "gauge-high",
+       EU = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       cU = "f625",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faGaugeHigh = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12116: (UU, pU) => {
+     var aU = "gavel",
+       EU = ["legal"],
+       cU = "f0e3",
+       XU = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     pU.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1063-L1067` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1219-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1219-L1227) · [Before (L1063-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1063-L1067)

```diff
-     let cD = 0;
-     const mD = () => {
-         cD++
-       },
-       kD = () => cD
+     var aU = "gear",
+       EU = [9881, "cog"],
+       cU = "f013",
+       XU = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faGear = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 30. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1069-L1076` → after: `L1229-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1229-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1229-L1318) · [Before (L1069-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1069-L1076)

```diff
-   13600: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => nD,
-       g: () => mD,
-       j: () => TD,
-       n: () => kD,
-       r: () => cD,
-       v: () => sD
+   12121: (UU, pU) => {
+     var aU = [128142],
+       EU = "f3a5",
+       cU = "M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: "gem",
+       icon: [512, 512, aU, EU, cU]
+     }, pU.e = pU.c
+   },
+   12126: (UU, pU) => {
+     var aU = "gift",
+       EU = [127873],
+       cU = "f06b",
+       XU = "M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39 … [truncated]
+     pU.e = {
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1078-L1090` → after: `L1320-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1320-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1320-L1480) · [Before (L1078-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1078-L1090)

```diff
-     const cD = "controllerQuickChatWheelOpen",
-       mD = "controllerQuickChatWheelAim",
-       kD = "controllerQuickChatWheelCommit",
-       TD = "controllerQuickChatWheelClose";
-     let vD = !1;
-     const nD = () => vD,
-       sD = DD => {
-         vD = DD
-       }
-   },
-   13731: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => jD
+     var aU = "hand-fist",
+       EU = [9994, "fist-raised"],
+       cU = "f6de",
+       XU = "M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faHandFist = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12364: (UU, pU) => {
+     var aU = "hand-holding-box",
+       EU = [],
+       cU = "f47b",
+       XU = "M224 121.7L224 0 176 0c-26.5 0-48 21.5-48 48l0 160c0 26.5 21.5 48 48 48l224 0c26.5 0 48-21.5 48-48l0-160c0-26.5-21.5-48-48-48l-48 0 0 121.7c0 3.5-2.8 6.3-6.3 6.3-1.1 0-2.2-.3-3.1-.8l-46.6-26.6c-4.9-2.8-11-2.8-15.9 0l-46.6 26.6c-1 .5-2 .8-3.1 .8-3.5 0-6.3-2.8-6.3-6.3zM … [truncated]
+     pU.b = {
+ ... (145 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1092-L1174` → after: `L1482-L3052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L1482-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L1482-L3052) · [Before (L1092-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1092-L1174)

```diff
-     var cD = aD(1645),
-       mD = aD(1618),
-       kD = aD(13084),
-       TD = aD(1960),
-       vD = aD(13076),
-       nD = aD(1965),
-       sD = aD(13093),
-       ID = aD(1268);
-     const uD = 2e3,
-       yD = 300,
-       SD = .25,
-       CD = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       FD = ["pointermove", "touchmove"];
- 
-     function jD() {
-       let DD = performance.now();
- ... (67 more removed lines; see GitHub link above)
+     var aU = "hourglass",
+       EU = [9203, 62032, "hourglass-empty"],
+       cU = "f254",
+       XU = "M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faHourglass = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12247: (UU, pU) => {
+     var aU = "hourglass-clock",
+       EU = [],
+       cU = "e41b",
+       XU = "M32 32C32 14.3 46.3 0 64 0L384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 17.9 17.9c-14.4 16.5-26 35.6-34.1 56.4l-29-29-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11 118 0c6 23.3 16.3 45 30 64L64 512c-17.7 0-32-14.3-32-32s14.3-32 32- … [truncated]
+     pU.c = {
+ ... (1555 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1176` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L3054-L3055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L3054-L3055) · [Before (L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1176)

```diff
-       e: () => TD
+       d: () => cU,
+       g: () => XU
```

#### 34. `bundles/bloxd.io/chunks/js/229.js` (Changed code · before: `L1178-L1195` → after: `L3057-L3064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0R3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-6089dbb42ca45be92683ad80e934605edf15e796f816cdcec75f469d6e083df0) · [After (L3057-L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/229.js#L3057-L3064) · [Before (L1178-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/229.js#L1178-L1195)

```diff
-     var cD = aD(13670),
-       mD = aD(433),
-       kD = aD(806);
- 
-     function TD(DD) {
-       var ED, aD;
-       if ((0, mD.L)(DD)) return !0;
-       const TD = null !== (ED = null === (aD = kD.siteUsedData[kD.siteUsed]) || void 0 === aD ? void 0 : aD.adConfig.showRewardedAds) && void 0 !== ED && ED;
-       for (const mD in DD) {
-         const ED = DD[mD];
-         if (null !== ED && void 0 !== ED && ED.items)
-           for (const DD in ED.items)
-             if ((0, cD.m)(ED.items[DD], TD)) return !1
-       }
-       return !0
-     }
- ... (2 more removed lines; see GitHub link above)
+     var EU = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       cU = EU,
+       XU = EU
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/230.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/230.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26)

#### 1. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/230.js#L4-L28) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/230.js#L4-L12)

```diff
-   43128: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => jD,
-       e: () => eD,
-       f: () => SD,
-       i: () => WD,
-       k: () => yD,
-       o: () => bD,
-       q: () => VD
+   13188: (UU, pU) => {
+     var aU = "youtube",
+       EU = [61802],
+       cU = "f167",
+       XU = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     pU.b = {
+       prefix: "fab",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.d = pU.b
+   },
+   42620: (UU, pU) => {
+     var aU = "anchor",
+       EU = [9875],
+       cU = "f13d",
+       XU = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L30-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/230.js#L30-L141) · [Before (L14-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/230.js#L14-L97)

```diff
-     var cD = aD(40062),
-       mD = aD(4997),
-       kD = aD(5e3),
-       TD = aD(13602),
-       vD = aD(2e3),
-       nD = aD(7410),
-       sD = aD(70),
-       ID = aD(85),
-       uD = aD(1435);
- 
-     function yD() {
-       var DD;
-       return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
-         children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var aU = "bolt",
+       EU = [9889, "zap"],
+       cU = "f0e7",
+       XU = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBolt = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11708: (UU, pU) => {
+     var aU = "circle",
+       EU = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       cU = "f111",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     pU.b = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L99-L118` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L143-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/230.js#L143-L252) · [Before (L99-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/230.js#L99-L118)

```diff
-     var cD = aD(7705),
-       mD = aD(7689);
- 
-     function kD(DD) {
-       let {
-         children: ED,
-         showing: aD,
-         globallyUniqueKey: kD,
-         alwaysMountChildren: TD = !1,
-         doGameplayStartStopOnShow: vD = !0,
-         keepsMovement: nD = !1
-       } = DD;
-       return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
-     }
-   },
-   43139: (DD, ED, aD) => {
- ... (4 more removed lines; see GitHub link above)
+     var aU = "plus",
+       EU = [10133, 61543, "add"],
+       cU = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, "2b", cU]
+     }, pU.faPlus = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = "2b", pU.svgPathData = cU, pU.aliases = EU
+   },
+   12744: (UU, pU) => {
+     var aU = "snowflake",
+       EU = [10052, 10054],
+       cU = "f2dc",
+       XU = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     pU.d = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/230.js` (Changed code · before: `L120-L604` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-4bd4fe37b1a176a3896fdf77583aed9993fc7a5995d50ce66eed1d0741c67e26) · [After (L254-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/230.js#L254-L281) · [Before (L120-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/230.js#L120-L604)

```diff
-     var cD = aD(70);
- 
-     function mD(DD) {
-       return vD(DD, nD)
-     }
- 
-     function kD(DD) {
-       return vD(DD, sD)
-     }
- 
-     function TD(DD) {
-       return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
-     }
- 
-     function vD(DD, ED) {
-       const [, aD] = (0, cD.useState)(null);
- ... (469 more removed lines; see GitHub link above)
+     var aU = "wifi",
+       EU = ["wifi-3", "wifi-strong"],
+       cU = "f1eb",
+       XU = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faWifi = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   13036: (UU, pU) => {
+     var aU = "wrench",
+       EU = [128295],
+       cU = "f0ad",
+       XU = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     pU.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/231.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/231.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26)

#### 1. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L4-L6)

```diff
-   43128: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => jD,
+   43370: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => VU,
+       d: () => CU,
```

#### 2. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L9-L10) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L8-L9)

```diff
-       f: () => SD,
-       i: () => WD,
+       g: () => TU,
+       j: () => AU,
```

#### 3. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L11-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L12-L22) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L11-L22)

```diff
-       o: () => bD,
-       q: () => VD
-     });
-     var cD = aD(40062),
-       mD = aD(4997),
-       kD = aD(5e3),
-       TD = aD(13602),
-       vD = aD(2e3),
-       nD = aD(7410),
-       sD = aD(70),
-       ID = aD(85),
-       uD = aD(1435);
+       l: () => bU
+     });
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+       hU = aU(76),
+       DU = aU(89),
+       vU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L26-L27)

```diff
-       return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
-         children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
+       return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
+         children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
```

#### 5. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L36-L37)

```diff
-       (0, vD.i)(mD.g, (0, mD.D)());
-       const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
+       (0, HU.e)(cU.h, (0, cU.B)());
+       const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L40-L41)

```diff
-         aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
-       }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
+         aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
+       }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L51)

```diff
-       return ED || (ED = new nD.d, CD.set(DD, ED)), ED
+       return pU || (pU = new sU.b, MU.set(UU, pU)), pU
```

#### 8. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L61)

```diff
-         id: `clientGameHud-${ED}`,
+         id: `clientGameHud-${pU}`,
```

#### 9. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L69)

```diff
-       return (0, nD.h)(FD(DD))
+       return (0, sU.d)(KU(UU))
```

#### 10. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L80)

```diff
-     const bD = new nD.d;
+     const rU = new sU.b;
```

#### 11. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L83)

```diff
-       const DD = (0, nD.h)(bD);
+       const UU = (0, sU.d)(rU);
```

#### 12. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L87)

```diff
-           "--top-hud-floor": `${DD}px`
+           "--top-hud-floor": `${UU}px`
```

#### 13. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L95-L100)

```diff
-   40062: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD
-     });
-     var cD = aD(7705),
-       mD = aD(7689);
+   40325: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU
+     });
+     var EU = aU(7820),
+       cU = aU(7807);
```

#### 14. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L111-L116` → after: `L111-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L111-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L111-L161) · [Before (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L111-L116)

```diff
-       return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
-     }
-   },
-   13602: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD,
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
+     }
+   },
+   43388: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU,
+       d: () => cU,
+       g: () => XU
+     });
+     var EU = aU(76);
+ 
+     function cU(UU) {
+       return HU(UU, sU)
+     }
+ 
+     function XU(UU) {
+ ... (35 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L134-L136` → after: `L179-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L179-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L179-L211) · [Before (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L134-L136)

```diff
-   66229: (DD, ED, aD) => {
-     aD.d(ED, {
-       c: () => nD,
+   66706: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
+     });
+     const EU = 1e3;
+ 
+     function cU(UU, pU) {
+       const aU = performance.now() + UU;
+       return 0 !== pU && Math.abs(aU - pU) < EU ? pU : aU
+     }
+   },
+   66714: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(2820),
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L138` → after: `L213-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L213-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L213-L462) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L138)

```diff
-       h: () => vD,
+       j: () => rU,
+       l: () => WU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(1932),
+       HU = aU(1651),
+       sU = aU(7462),
+       hU = aU(1473),
+       DU = aU(43388),
+       vU = aU(1199),
+       AU = aU(28),
+       nU = aU(1609),
+       MU = aU(31),
+       KU = aU(66721),
+ ... (234 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L142-L150` → after: `L466-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L466-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L466-L543) · [Before (L142-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L142-L150)

```diff
-       s: () => ID
-     });
-     const cD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       mD = [0, 1, 2, 0, 2, 3],
-       kD = [4, 5];
- 
-     function TD(DD, ED, aD, cD, mD) {
-       for (let TD = 0; TD < 6; TD++) kD.includes(TD) === mD && SD(DD, ED, aD, cD, TD)
-     }
+       u: () => vU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(2820),
+       HU = aU(3787),
+       sU = aU(1651),
+       hU = aU(1639),
+       DU = aU(1455);
+ 
+     function vU() {
+       const UU = (0, dU.l)("hiddenPlayerNames");
+       return (0, EU.useCallback)((pU => "" === pU ? "" : (0, hU.d)(pU, UU)), [UU])
+     }
+ 
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L153-L184` → after: `L546-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L546-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L546-L584) · [Before (L153-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L153-L184)

```diff
-       for (let mD = 0; mD < 6; mD++) SD(DD, ED, aD, cD, mD)
-     }
- 
-     function nD(DD, ED, aD, cD, mD) {
-       for (let kD = 0; kD < 3; kD++) {
-         const [TD, nD] = [(kD + 1) % 3, (kD + 2) % 3];
-         for (const sD of [-1, 1])
-           for (const ID of [-1, 1]) {
-             const uD = [aD[0], aD[1], aD[2]];
-             uD[TD] += sD * cD[TD] / 2, uD[nD] += ID * cD[nD] / 2;
-             const yD = [mD, mD, mD];
-             yD[kD] = cD[kD] + mD, vD(DD, ED, uD, yD)
-           }
-       }
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+       const hU = (0, EU.useRef)(sU);
+       hU.current = sU, (0, EU.useLayoutEffect)((() => {
+         if (!UU) return;
+         const {
+           offsetVar: pU,
+           gapRem: EU,
+           find: sU,
+           watch: DU
+         } = aU, vU = UU => {
+           const aU = null === UU ? "" : `${UU}px`;
+           document.body.style.getPropertyValue(pU) !== aU && (document.body.style.setProperty(pU, aU), XU.n.Ov(cU.f))
+         }, AU = new ResizeObserver((() => {
+           KU()
+         }));
+         AU.observe(UU);
+         let nU = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L186` → after: `L586-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L586-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L586-L603) · [Before (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L186)

```diff
-     }
+       }), [UU, pU, aU])
+     }
+   },
+   66721: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+     });
+     var EU = aU(7462),
+       cU = aU(66725);
+     const XU = {
+       offsetVar: "--clientGameToastsOffset",
+       gapRem: .6,
+       find: UU => {
+         const pU = document.querySelector(EU.k);
+         return pU && (0, EU.B)(pU, UU) ? pU : null
+       },
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/231.js` (Changed code · before: `L189-L490` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-cfc80624b504e772fb7f409eb26f6c0222d327a13403e6cc71459257101d6e26) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/231.js#L606-L607) · [Before (L189-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/231.js#L189-L490)

```diff
-       const cD = [ED[0] - DD[0], ED[1] - DD[1], ED[2] - DD[2]],
-         mD = [(DD[0] + ED[0]) / 2, (DD[1] + ED[1]) / 2, (DD[2] + ED[2]) / 2],
-         kD = [];
-       for (let TD = 0; TD < 3; TD++) {
-         const vD = (TD + 1) % 3,
-           nD = (TD + 2) % 3;
-         for (const sD of [DD[vD], ED[vD]])
-           for (const ID of [DD[nD], ED[nD]]) {
-             const DD = [0, 0, 0],
-               ED = [aD, aD, aD];
-             DD[TD] = mD[TD], ED[TD] = cD[TD] + aD, DD[vD] = sD, DD[nD] = ID, kD.push([DD, ED])
-           }
-       }
-       return kD
-     }
- 
- ... (286 more removed lines; see GitHub link above)
+       (0, cU.d)(UU, pU, XU, aU && (UU => {
+         aU(null !== UU && (0, EU.I)(UU.part, UU.rect))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/232.js` (1snwdh.321deb68 → emduab.0f45d2ca)

- **File**: `bundles/bloxd.io/chunks/js/232.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608)

#### 1. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L4-L6)

```diff
-   43128: (DD, ED, aD) => {
-     aD.d(ED, {
-       b: () => jD,
+   43370: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => VU,
+       d: () => CU,
```

#### 2. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L8-L9` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L9-L10) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L8-L9)

```diff
-       f: () => SD,
-       i: () => WD,
+       g: () => TU,
+       j: () => AU,
```

#### 3. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L11-L22` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L12-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L12-L22) · [Before (L11-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L11-L22)

```diff
-       o: () => bD,
-       q: () => VD
-     });
-     var cD = aD(40062),
-       mD = aD(4997),
-       kD = aD(5e3),
-       TD = aD(13602),
-       vD = aD(2e3),
-       nD = aD(7410),
-       sD = aD(70),
-       ID = aD(85),
-       uD = aD(1435);
+       l: () => bU
+     });
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+       hU = aU(76),
+       DU = aU(89),
+       vU = aU(1455);
```

#### 4. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L26-L27)

```diff
-       return (0, vD.i)(mD.g, (0, mD.D)()), (0, uD.jsx)(uD.Fragment, {
-         children: null === (DD = (0, mD.D)()) || void 0 === DD ? void 0 : DD.content
+       return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
+         children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
```

#### 5. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L36-L37)

```diff
-       (0, vD.i)(mD.g, (0, mD.D)());
-       const nD = null === (ED = (0, mD.D)()) || void 0 === ED ? void 0 : ED.menu;
+       (0, HU.e)(cU.h, (0, cU.B)());
+       const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
```

#### 6. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L40-L41)

```diff
-         aD || (null === nD || void 0 === nD || null === (DD = nD.onClose) || void 0 === DD || DD.call(nD), (0, kD.q)())
-       }), [aD, nD]), (0, sD.useEffect)((() => aD ? (0, TD.f)(kD.w, kD.e) : void 0), [aD]), (0, uD.jsx)(cD.e, {
+         aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
+       }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
```

#### 7. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L51) · [Before (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L51)

```diff
-       return ED || (ED = new nD.d, CD.set(DD, ED)), ED
+       return pU || (pU = new sU.b, MU.set(UU, pU)), pU
```

#### 8. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L61)

```diff
-         id: `clientGameHud-${ED}`,
+         id: `clientGameHud-${pU}`,
```

#### 9. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L69)

```diff
-       return (0, nD.h)(FD(DD))
+       return (0, sU.d)(KU(UU))
```

#### 10. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L80) · [Before (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L80)

```diff
-     const bD = new nD.d;
+     const rU = new sU.b;
```

#### 11. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L83) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L83)

```diff
-       const DD = (0, nD.h)(bD);
+       const UU = (0, sU.d)(rU);
```

#### 12. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L87)

```diff
-           "--top-hud-floor": `${DD}px`
+           "--top-hud-floor": `${UU}px`
```

#### 13. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L95-L100)

```diff
-   40062: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD
-     });
-     var cD = aD(7705),
-       mD = aD(7689);
+   40325: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU
+     });
+     var EU = aU(7820),
+       cU = aU(7807);
```

#### 14. `bundles/bloxd.io/chunks/js/232.js` (Changed code · before: `L111-L116` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/bloxd.io/emduab.0f45d2ca#diff-94489a3353a4ec3cbb29ea6ef404e5e748ca8fe058e812843a379f81cd2e1608) · [After (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/232.js#L111-L116) · [Before (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/bloxd.io/chunks/js/232.js#L111-L116)

```diff
-       return (0, mD.c)(!0, aD, kD, nD), (0, cD.d)(vD, aD), aD || TD ? ED : null
-     }
-   },
-   13602: (DD, ED, aD) => {
-     aD.d(ED, {
-       e: () => kD,
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
+     }
+   },
+   13782: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU,
```
