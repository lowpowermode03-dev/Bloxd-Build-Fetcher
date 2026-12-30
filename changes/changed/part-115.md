# Changed — Bundle Modifications Report (Part 115 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `115 / 182` (**265** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 114](part-114.md) · [Part 116 →](part-116.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/343.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/343.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392)

#### 2. `bundles/preprod.bloxd.io/chunks/js/343.js` (Changed code · before: `L651-L1231` → after: `L9-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fffe035b5d4bdff81ca00eb92e5f9a0df39458033b935d0561a784b094bf7392) · [After (L9-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/343.js#L9-L37) · [Before (L651-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/343.js#L651-L1231)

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
-       Rb = new kh.e("app", "Firebase", Zb);
-     class nb {
-       constructor(hh, bh, Bh) {
-         this._isDeleted = !1, this._options = Object.assign({}, hh), this._config = Object.assign({}, bh), this._name = bh.name, this._automaticDataCollectionEnabled = bh.automaticDataCollectionEnabled, this._container = Bh, this.container.IBh(new xh.g("app", (() => this), "PUBLI … [truncated]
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/344.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/344.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14)

#### 1. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/344.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/344.js#L1)

```diff
- /*! For license information please see vzkonn.344.d28a5555.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.344.00f18d86.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/344.js#L5) · [Before (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/344.js#L5)

```diff
-   44365: (hh, bh, Bh) => {
+   44322: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L18` → after: `L7-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L7-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/344.js#L7-L24) · [Before (L7-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/344.js#L7-L18)

```diff
-       getAnalytics: () => Pb,
-       getGoogleAnalyticsClientId: () => Mb,
-       initializeAnalytics: () => rb,
-       isSupported: () => Ub,
-       logEvent: () => BB,
-       setAnalyticsCollectionEnabled: () => hB,
-       setConsent: () => xB,
-       setCurrentScreen: () => Ab,
-       setDefaultEventParameters: () => bB,
-       setUserId: () => Eb,
-       setUserProperties: () => ub,
-       settings: () => Gb
+       FirebaseError: () => am.b,
+       SDK_VERSION: () => am.c,
+       _DEFAULT_ENTRY_NAME: () => am.f,
+       _addComponent: () => am.i,
+       _addOrOverwriteComponent: () => am.j,
+       _apps: () => am.k,
+       _clearComponents: () => am.m,
+       _components: () => am.q,
+       _getProvider: () => am.u,
+       _registerComponent: () => am.y,
+       _removeServiceInstance: () => am.z,
+       deleteApp: () => am.C,
+       getApp: () => am.F,
+       getApps: () => am.E,
+       initializeApp: () => am.I,
+       onLog: () => am.M,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/344.js` (Changed code · before: `L20-L1039` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-265805c56a9f0838a49e0e5fd3bb801320a32e5a11ba56155a1a07d7dfb67a14) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/344.js#L26-L27) · [Before (L20-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/344.js#L20-L1039)

```diff
-     var xh = Bh(44341),
-       Vh = Bh(44359),
-       kh = Bh(44351),
-       Oh = Bh(44348);
-     let vh, Zh;
-     const Rh = new WeakMap,
-       nh = new WeakMap,
-       oh = new WeakMap,
-       Wh = new WeakMap,
-       Th = new WeakMap;
-     let Hh = {
-       get(hh, bh, Bh) {
-         if (hh instanceof IDBTransaction) {
-           if ("done" === bh) return nh.get(hh);
-           if ("objectStoreNames" === bh) return hh.objectStoreNames || oh.get(hh);
-           if ("store" === bh) return Bh.objectStoreNames[1] ? void 0 : Bh.objectStore(Bh.objectStoreNames[0])
- ... (1004 more removed lines; see GitHub link above)
+     var am = Qm(44329);
+     (0, am.O)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/345.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/345.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L1) · [Before (L1)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L1)

```diff
- /*! For license information please see vzkonn.345.126c96d5.chunk.js.LICENSE.txt */
+ /*! For license information please see f61kqq.345.4821c853.chunk.js.LICENSE.txt */
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L5-L3059` → after: `L5-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L5-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L93) · [Before (L5-L3059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L5-L3059)

```diff
-     44367: (hh, bh, Bh) => {
-         Bh.r(bh), Bh.d(bh, {
-           ActionCodeOperation: () => Wh,
-           ActionCodeURL: () => Mb,
-           AuthCredential: () => qb,
-           AuthErrorCodes: () => Xh,
-           EmailAuthCredential: () => yb,
-           EmailAuthProvider: () => ub,
-           FacebookAuthProvider: () => xB,
-           FactorId: () => Zh,
-           GithubAuthProvider: () => kB,
-           GoogleAuthProvider: () => VB,
-           OAuthCredential: () => rb,
-           OAuthProvider: () => BB,
-           OperationType: () => oh,
-           PhoneAuthCredential: () => Ab,
- ... (3039 more removed lines; see GitHub link above)
+   44343: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       A: () => em,
+       C: () => pm,
+       G: () => bm,
+       I: () => Dm,
+       L: () => Sm,
+       N: () => Pm,
+       P: () => tm,
+       S: () => Vm,
+       U: () => um,
+       W: () => sm,
+       Z: () => dm,
+       ab: () => Jm,
+       b: () => Fm,
+       d: () => km,
+ ... (73 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3147-L3173` → after: `L96-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L96-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L96-L116) · [Before (L3147-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3147-L3173)

```diff
-           }
-           async _set(hh, bh) {
-             return this._withPendingWrite((async () => (await this._withRetries((Bh => Nx(Bh, hh, bh))), this.localCache[hh] = bh, this.notifyServiceWorker(hh))))
-           }
-           async _get(hh) {
-             const bh = await this._withRetries((bh => async function(hh, bh) {
-               const Bh = Sx(hh, !1).get(bh),
-                 xh = await new Jx(Bh).toPromise();
-               return void 0 === xh ? null : xh.value
-             }(bh, hh)));
-             return this.localCache[hh] = bh, bh
-           }
-           async _remove(hh) {
-             return this._withPendingWrite((async () => (await this._withRetries((bh => gx(bh, hh))), delete this.localCache[hh], this.notifyServiceWorker(hh))))
-           }
-           async _poll() {
- ... (11 more removed lines; see GitHub link above)
+             return xm.join("")
+           }(this.decodeStringToByteArray(mm, xm))
+         },
+         decodeStringToByteArray(mm, xm) {
+           this.init_();
+           const Qm = xm ? this.charToByteMapWebSafe_ : this.charToByteMap_,
+             am = [];
+           for (let Xm = 0; Xm < mm.length;) {
+             const xm = Qm[mm.charAt(Xm++)],
+               nm = Xm < mm.length ? Qm[mm.charAt(Xm)] : 0;
+             ++Xm;
+             const gm = Xm < mm.length ? Qm[mm.charAt(Xm)] : 64;
+             ++Xm;
+             const Ym = Xm < mm.length ? Qm[mm.charAt(Xm)] : 64;
+             if (++Xm, null == xm || null == nm || null == gm || null == Ym) throw new Om;
+             const cm = xm << 2 | nm >> 4;
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3175-L3335` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L118) · [Before (L3175-L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3175-L3335)

```diff
-               of hh) Bh.add(xh), JSON.stringify(this.localCache[xh]) !== JSON.stringify(Vh) && (this.notifyListeners(xh, Vh), bh.push(xh));
-             for (const xh of Object.keys(this.localCache)) this.localCache[xh] && !Bh.has(xh) && (this.notifyListeners(xh, null), bh.push(xh));
-             return bh
-           }
-           notifyListeners(hh, bh) {
-             this.localCache[hh] = bh;
-             const Bh = this.listeners[hh];
-             if (Bh)
-               for (const xh of Array.from(Bh)) xh(bh)
-           }
-           startPolling() {
-             this.stopPolling(), this.pollTimer = setInterval((async () => this._poll()), 800)
-           }
-           stopPolling() {
-             this.pollTimer && (clearInterval(this.pollTimer), this.pollTimer = null)
-           }
- ... (145 more removed lines; see GitHub link above)
+             }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3337` → after: `L120-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L120-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L120-L160) · [Before (L3337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3337)

```diff
-           render() {
+           return am
+         },
+         init_() {
+           if (!this.byteToCharMap_) {
+             this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
+             for (let mm = 0; mm < this.ENCODED_VALS.length; mm++) this.byteToCharMap_[mm] = this.ENCODED_VALS.charAt(mm), this.charToByteMap_[this.byteToCharMap_[mm]] = mm, this.byteToCharMapWebSafe_[mm] = this.ENCODED_VALS_WEBSAFE.charAt(mm), this.charToByteMapWebSafe_[this.byte … [truncated]
+           }
+         }
+       };
+     class Om extends Error {
+       constructor() {
+         super(...arguments), this.name = "DecodeBase64StringError"
+       }
+     }
+     const nm = function(mm) {
+         return function(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3339` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L162) · [Before (L3339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3339)

```diff
-               this.assertNotDestroyed()
+               mm = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3341` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L164) · [Before (L3341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3341)

```diff
-               return Promise.reject(hh)
+               return
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3343-L3352` → after: `L166-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L166-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L166-L267) · [Before (L3343-L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3343-L3352)

```diff
-             return this.renderPromise || (this.renderPromise = this.makeRenderPromise().catch((hh => {
-               throw this.renderPromise = null, hh
-             }))), this.renderPromise
-           }
-           _reset() {
-             this.assertNotDestroyed(), null !== this.widgetId && this.getAssertedRecaptcha().reset(this.widgetId)
-           }
-           clear() {
-             this.assertNotDestroyed(), this.destroyed = !0, this._recaptchaLoader.clearedOneInstance(), this.isInvisible || this.container.childNodes.forEach((hh => {
-               this.container.removeChild(hh)
+             const xm = mm && gm(mm[1]);
+             return xm && JSON.parse(xm)
+           })()
+         } catch (mm) {
+           return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${mm}`)
+         }
+       },
+       Km = mm => {
+         var xm, Qm;
+         return null === (Qm = null === (xm = cm()) || void 0 === xm ? void 0 : xm.emulatorHosts) || void 0 === Qm ? void 0 : Qm[mm]
+       },
+       ym = () => {
+         var mm;
+         return null === (mm = cm()) || void 0 === mm ? void 0 : mm.config
+       },
+       em = mm => {
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3354-L3427` → after: `L269-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L269-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L269-L369) · [Before (L3354-L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3354-L3427)

```diff
-           }
-           validateStartingState() {
-             Qh(!this.parameters.sitekey, this.auth, "argument-error"), Qh(this.isInvisible || !this.container.hasChildNodes(), this.auth, "argument-error"), Qh("undefined" !== typeof document, this.auth, "operation-not-supported-in-this-environment")
-           }
-           makeTokenCallback(hh) {
-             return bh => {
-               if (this.tokenChangeListeners.forEach((hh => hh(bh))), "function" === typeof hh) hh(bh);
-               else if ("string" === typeof hh) {
-                 const Bh = Qx()[hh];
-                 "function" === typeof Bh && Bh(bh)
-               }
-             }
-           }
-           assertNotDestroyed() {
-             Qh(!this.destroyed, this.auth, "internal-error")
-           }
- ... (58 more removed lines; see GitHub link above)
+           }(am, xm) : "Error",
+           Om = `${this.serviceName}: ${Xm} (${Qm}).`;
+         return new Zm(Qm, Om, xm)
+       }
+     }
+     const om = /\{\$([^}]+)}/g;
+ 
+     function Sm(mm) {
+       for (const xm in mm)
+         if (Object.prototype.hasOwnProperty.call(mm, xm)) return !1;
+       return !0
+     }
+ 
+     function Tm(mm, xm) {
+       if (mm === xm) return !0;
+       const Qm = Object.keys(mm),
+ ... (85 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3429-L3536` → after: `L371-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L371-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L371-L483) · [Before (L3429-L3536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3429-L3536)

```diff
-             let kh;
-             if (Qh("string" === typeof Vh, hh, "argument-error"), Qh(Bh.type === yx, hh, "argument-error"), kh = "string" === typeof bh ? {
-                 phoneNumber: bh
-               } : bh, "session" in kh) {
-               const bh = kh.session;
-               if ("phoneNumber" in kh) {
-                 Qh("enroll" === bh.type, hh, "internal-error");
-                 const Bh = await
-                 function(hh, bh) {
-                   return qh(hh, "POST", "/v2/accounts/mfaEnrollment:start", sh(hh, bh))
-                 }(hh, {
-                   idToken: bh.credential,
-                   phoneEnrollmentInfo: {
-                     phoneNumber: kh.phoneNumber,
-                     recaptchaToken: Vh
-                   }
- ... (92 more removed lines; see GitHub link above)
+             this.finalError ? am.error(this.finalError) : am.complete()
+           } catch (mm) {}
+         })), this.observers.push(am), Xm
+       }
+       unsubscribeOne(mm) {
+         void 0 !== this.observers && void 0 !== this.observers[mm] && (delete this.observers[mm], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
+       }
+       forEachObserver(mm) {
+         if (!this.finalized)
+           for (let xm = 0; xm < this.observers.length; xm++) this.sendOne(xm, mm)
+       }
+       sendOne(mm, xm) {
+         this.task.then((() => {
+           if (void 0 !== this.observers && void 0 !== this.observers[mm]) try {
+             xm(this.observers[mm])
+           } catch (Qm) {
+ ... (97 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3538-L3595` → after: `L485-L502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L485-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L485-L502) · [Before (L3538-L3595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3538-L3595)

```diff
-             return hh && (bh.idToken = hh), bh
-           }
-         }
- 
-         function VV(hh) {
-           return wB(hh.auth, new xV(hh), hh.bypassAuthState)
-         }
- 
-         function kV(hh) {
-           const {
-             auth: bh,
-             user: Bh
-           } = hh;
-           return Qh(Bh, bh, "internal-error"), mB(Bh, new xV(hh), hh.bypassAuthState)
-         }
-         async function OV(hh) {
- ... (42 more removed lines; see GitHub link above)
+           mm.addEventListener("complete", Xm), mm.addEventListener("error", Om), mm.addEventListener("abort", Om)
+         }));
+         cm.set(mm, xm)
+       }(mm), xm = mm, (nm || (nm = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((mm => xm instanceof mm)) ? new Proxy(mm, Fm) : mm);
+       var xm
+     }
+ 
+     function Dm(mm) {
+       if (mm instanceof IDBRequest) return function(mm) {
+         const xm = new Promise(((xm, Qm) => {
+           const am = () => {
+               mm.removeEventListener("success", Xm), mm.removeEventListener("error", Om)
+             },
+             Xm = () => {
+               xm(Dm(mm.result)), am()
+             },
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3597-L3600` → after: `L504-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L504-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L504-L860) · [Before (L3597-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3597-L3600)

```diff
-             try {
-               this.resolve(await this.getIdpTask(Oh)(vh))
-             } catch (Zh) {
-               this.reject(Zh)
+           mm.addEventListener("success", Xm), mm.addEventListener("error", Om)
+         }));
+         return xm.then((xm => {
+           xm instanceof IDBCursor && Ym.set(xm, mm)
+         })).catch((() => {})), em.set(xm, mm), xm
+       }(mm);
+       if (ym.has(mm)) return ym.get(mm);
+       const xm = Vm(mm);
+       return xm !== mm && (ym.set(mm, xm), em.set(xm, mm)), xm
+     }
+     const um = mm => em.get(mm);
+     const Pm = ["get", "getKey", "getAll", "getAllKeys", "count"],
+       tm = ["put", "add", "delete", "clear"],
+       Jm = new Map;
+ 
+     function Am(mm, xm) {
+ ... (341 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3602-L3618` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L862-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L862-L864) · [Before (L3602-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3602-L3618)

```diff
-           }
-           onError(hh) {
-             this.reject(hh)
-           }
-           getIdpTask(hh) {
-             switch (hh) {
-               case "signInViaPopup":
-               case "signInViaRedirect":
-                 return VV;
-               case "linkViaPopup":
-               case "linkViaRedirect":
-                 return OV;
-               case "reauthViaPopup":
-               case "reauthViaRedirect":
-                 return kV;
-               default:
- ... (1 more removed lines; see GitHub link above)
+             return {
+               heartbeatsToSend: Qm,
+               unsentEntries: am
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3620-L3707` → after: `L866-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L866-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L866-L897) · [Before (L3620-L3707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3620-L3707)

```diff
-           }
-           resolve(hh) {
-             ph(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.resolve(hh), this.unregisterAndCleanUp()
-           }
-           reject(hh) {
-             ph(this.pendingPromise, "Pending promise was never set"), this.pendingPromise.reject(hh), this.unregisterAndCleanUp()
-           }
-           unregisterAndCleanUp() {
-             this.eventManager && this.eventManager.unregisterConsumer(this), this.pendingPromise = null, this.cleanUp()
-           }
-         }
-         const ZV = new Sh(2e3, 1e4);
-         async function RV(hh, bh, Bh) {
-           const xh = Sb(hh);
-           ih(hh, bh, hB);
-           const Vh = BV(xh, Bh);
- ... (72 more removed lines; see GitHub link above)
+           }(this._heartbeatsCache.heartbeats),
+           am = (0, Om.k)(JSON.stringify({
+             version: 2,
+             heartbeats: xm
+           }));
+         return this._heartbeatsCache.lastSentHeartbeatDate = mm, Qm.length > 0 ? (this._heartbeatsCache.heartbeats = Qm, await this.Txm.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Txm.overwrite(this._heartbeatsCache)), am
+       }
+     }
+ 
+     function Sx() {
+       return (new Date).toISOString().substring(0, 10)
+     }
+     class Tx {
+       constructor(mm) {
+         this.app = mm, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3711` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L900-L901) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3711)

```diff
-             return this.bypassAuthState || HV.set(this.auth._key(), (() => Promise.resolve(null))), hh()
+           }(this.app) || {
+             heartbeats: []
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3775-L3831` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L904-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L904-L905) · [Before (L3775-L3831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3775-L3831)

```diff
-         async function YV(hh, bh) {
-           let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-           const xh = Sb(hh),
-             Vh = BV(xh, bh),
-             kh = new tV(xh, Vh, Bh),
-             Oh = await kh.execute();
-           return Oh && !Bh && (delete Oh.user._redirectEventId, await xh._persistUserIfCurrent(Oh.user), await xh._setRedirectUser(null, bh)), Oh
-         }
-         async function QV(hh) {
-           const bh = ix(`${hh.uid}:::`);
-           return hh._redirectEventId = bh, await hh.auth._setRedirectUser(hh), await hh.auth._persistUserIfCurrent(hh), bh
-         }
-         class LV {
-           constructor(hh) {
-             this.auth = hh, this.cachedEventUids = new Set, this.consumers = new Set, this.queuedRedirectEvent = null, this.hasHandledPotentialRedirect = !1, this.lastProcessedEventTime = Date.now()
-           }
- ... (41 more removed lines; see GitHub link above)
+         return {
+           heartbeats: []
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3833-L3835` → after: `L907-L915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L907-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L907-L915) · [Before (L3833-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3833-L3835)

```diff
- 
-         function pV(hh) {
-           return [hh.type, hh.eventId, hh.sessionId, hh.tenantId].filter((hh => hh)).join("-")
+       }
+       async overwrite(mm) {
+         var xm;
+         if (await this._canUseIndexedDBPromise) {
+           const Qm = await this.read();
+           return Zx(this.app, {
+             lastSentHeartbeatDate: null !== (xm = mm.lastSentHeartbeatDate) && void 0 !== xm ? xm : Qm.lastSentHeartbeatDate,
+             heartbeats: mm.heartbeats
+           })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3837-L3843` → after: `L917-L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L917-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L917-L925) · [Before (L3837-L3843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3837-L3843)

```diff
- 
-         function dV(hh) {
-           let {
-             type: bh,
-             error: Bh
-           } = hh;
-           return "unknown" === bh && "auth/no-auth-event" === (null === Bh || void 0 === Bh ? void 0 : Bh.code)
+       }
+       async add(mm) {
+         var xm;
+         if (await this._canUseIndexedDBPromise) {
+           const Qm = await this.read();
+           return Zx(this.app, {
+             lastSentHeartbeatDate: null !== (xm = mm.lastSentHeartbeatDate) && void 0 !== xm ? xm : Qm.lastSentHeartbeatDate,
+             heartbeats: [...Qm.heartbeats, ...mm.heartbeats]
+           })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3845-L3855` → after: `L927-L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L927-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L927-L975) · [Before (L3845-L3855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3845-L3855)

```diff
-         const IV = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,
-           JV = /^https?/;
-         async function SV(hh) {
-           if (hh.config.emulator) return;
-           const {
-             authorizedDomains: bh
-           } = await async function(hh) {
-             return qh(hh, "GET", "/v1/projects", arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
-           }(hh);
-           for (const xh of bh) try {
-             if (aV(xh)) return
+       }
+     }
+ 
+     function rx(mm) {
+       return (0, Om.k)(JSON.stringify({
+         version: 2,
+         heartbeats: mm
+       })).length
+     }
+     var dx;
+     dx = "", Ox(new am.h("platform-logger", (mm => new Zm(mm)), "PRIVATE")), Ox(new am.h("heartbeat", (mm => new ox(mm)), "PRIVATE")), Dx(km, om, dx), Dx(km, om, "esm2017"), Dx("fire-js", "")
+   },
+   44337: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+       h: () => Xm
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3917-L3960` → after: `L978-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L978-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L978-L1017) · [Before (L3917-L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3917-L3960)

```diff
-         const qV = new Sh(5e3, 15e3),
-           zV = {
-             style: {
-               position: "absolute",
-               top: "-100px",
-               width: "1px",
-               height: "1px"
-             },
-             "aria-hidden": "true",
-             tabindex: "-1"
-           },
-           cV = new Map([
-             ["identitytoolkit.googleapis.com", "p"],
-             ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
-             ["test-identitytoolkit.sandbox.googleapis.com", "t"]
-           ]);
- ... (28 more removed lines; see GitHub link above)
+         return this.instancesDeferred.get(xm).promise
+       }
+       getImmediate(mm) {
+         var xm;
+         const Qm = this.normalizeInstanceIdentifier(null === mm || void 0 === mm ? void 0 : mm.identifier),
+           am = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.optional) && void 0 !== xm && xm;
+         if (!this.isInitialized(Qm) && !this.shouldAutoInitialize()) {
+           if (am) return null;
+           throw Error(`Service ${this.name} is not available`)
+         }
+         try {
+           return this.getOrInitializeService({
+             instanceIdentifier: Qm
+           })
+         } catch (Xm) {
+           if (am) return null;
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3964-L3995` → after: `L1021-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1021-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L1021-L1071) · [Before (L3964-L3995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3964-L3995)

```diff
- 
-         function GV(hh, bh, Bh) {
-           let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 500,
-             kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 600;
-           const Oh = Math.max((window.screen.availHeight - kh) / 2, 0).toString(),
-             vh = Math.max((window.screen.availWidth - Vh) / 2, 0).toString();
-           let Zh = "";
-           const Rh = Object.assign(Object.assign({}, jV), {
-               width: Vh.toString(),
-               height: kh.toString(),
-               top: Oh,
-               left: vh
-             }),
-             nh = (0, xh.R)().toLowerCase();
-           Bh && (Zh = Tb(nh) ? "_blank" : Bh), ob(nh) && (bh = bh || "http://localhost", Rh.scrollbars = "yes");
-           const oh = Object.entries(Rh).reduce(((hh, bh) => {
- ... (16 more removed lines; see GitHub link above)
+       }
+       clearInstance() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
+         this.instancesDeferred.delete(mm), this.instancesOptions.delete(mm), this.instances.delete(mm)
+       }
+       async delete() {
+         const mm = Array.from(this.instances.values());
+         await Promise.all([...mm.filter((mm => "INTERNAL" in mm)).map((mm => mm.INTERNAL.delete())), ...mm.filter((mm => "_delete" in mm)).map((mm => mm._delete()))])
+       }
+       isComponentSet() {
+         return null != this.component
+       }
+       isInitialized() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Om;
+         return this.instances.has(mm)
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L3997-L4018` → after: `L1073-L1222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1073-L1222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L1073-L1222) · [Before (L3997-L4018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L3997-L4018)

```diff
-           return new eV(Wh)
-         }
-         const yV = "__/auth/handler",
-           PV = "emulator/auth/handler",
-           rV = encodeURIComponent("fac");
-         async function UV(hh, bh, Bh, kh, Oh, vh) {
-             Qh(hh.config.authDomain, hh, "auth-domain-config-required"), Qh(hh.config.apiKey, hh, "invalid-api-key");
-             const Zh = {
-               apiKey: hh.config.apiKey,
-               appName: hh.name,
-               authType: Bh,
-               redirectUrl: kh,
-               v: Vh.h,
-               eventId: Oh
-             };
-             if (bh instanceof hB) {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getOrInitializeService(mm) {
+         let {
+           instanceIdentifier: xm,
+           options: Qm = {}
+         } = mm, am = this.instances.get(xm);
+         if (!am && this.component && (am = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (Xm = xm, Xm === Om ? void 0 : Xm),
+             options: Qm
+           }), this.instances.set(xm, am), this.instancesOptions.set(xm, Qm), this.invokeOnInitCallbacks(am, xm), this.component.onInstanceCreated)) try {
+           this.component.onInstanceCreated(this.container, xm, am)
+         } catch (nm) {}
+         var Xm;
+         return am || null
+       }
+       normalizeInstanceIdentifier() {
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/345.js` (Changed code · before: `L4020-L4026` → after: `L1224-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365eR1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-01c4d426ae7437ed2410681830ced804ba47f653bf34b972b8d254adbfb9365e) · [After (L1224-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/345.js#L1224-L1237) · [Before (L4020-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/345.js#L4020-L4026)

```diff
-             hh.tenantId && (Zh.tid = hh.tenantId);
-             const Rh = Zh;
-             for (const xh of Object.keys(Rh)) void 0 === Rh[xh] && delete Rh[xh];
-             const nh = await hh._getAppCheckToken(),
-               oh = nh ? `#${rV}=${encodeURIComponent(nh)}` : "";
-             return `${function(hh){let{config:bh}=hh;if(!bh.emulator)return`
-             https: //${bh.authDomain}/${yV}`;return ah(bh,PV)}(hh)}?${(0,xh.lb)(Rh).slice(1)}${oh}`}const AV="webStorageSupport";const MV=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=lx,this._completeRedirect … [truncated]
+           })).filter((mm => mm)).join(" ");
+           Qm >= (null !== am && void 0 !== am ? am : xm.logLevel) && mm({
+             level: Xm[Qm].toLowerCase(),
+             message: Ym,
+             args: nm,
+             type: xm.name
+           })
+         }
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const mm in modules) Object.freeze(modules[mm]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/346.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/346.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L5) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L4)

```diff
-   44371: (hh, bh, Bh) => {
+   44352: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L6-L9` → after: `L7-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L7-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L7-L18) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => oh,
-       hashEmailForVenatus: () => nh,
-       normaliseEmailForVenatus: () => Rh,
-       startVenatusHashedEmailId: () => Wh
+       getAnalytics: () => qx,
+       getGoogleAnalyticsClientId: () => Rx,
+       initializeAnalytics: () => zx,
+       isSupported: () => Lx,
+       logEvent: () => aQ,
+       setAnalyticsCollectionEnabled: () => xQ,
+       setConsent: () => XQ,
+       setCurrentScreen: () => Cx,
+       setDefaultEventParameters: () => QQ,
+       setUserId: () => Hx,
+       setUserProperties: () => mQ,
+       settings: () => Wx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L11-L21` → after: `L20-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L20-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L20-L188) · [Before (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L11-L21)

```diff
-     var xh = Bh(1046),
-       Vh = Bh(1167),
-       kh = Bh(1738),
-       Oh = Bh(6715),
-       vh = Bh(23),
-       Zh = Bh(1391);
- 
-     function Rh(hh) {
-       const bh = hh.trim().toLowerCase(),
-         Bh = bh.lastIndexOf("@");
-       return "gmail.com" !== bh.slice(Bh + 1) ? bh : `${bh.slice(0,Bh).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     var am = Qm(44329),
+       Xm = Qm(44345),
+       Om = Qm(44343),
+       nm = Qm(44337);
+     let gm, Ym;
+     const cm = new WeakMap,
+       Km = new WeakMap,
+       ym = new WeakMap,
+       em = new WeakMap,
+       Fm = new WeakMap;
+     let bm = {
+       get(mm, xm, Qm) {
+         if (mm instanceof IDBTransaction) {
+           if ("done" === xm) return Km.get(mm);
+           if ("objectStoreNames" === xm) return mm.objectStoreNames || ym.get(mm);
+           if ("store" === xm) return Qm.objectStoreNames[1] ? void 0 : Qm.objectStore(Qm.objectStoreNames[0])
+ ... (153 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L24-L25` → after: `L191-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L191-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L191-L803) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L24-L25)

```diff
-       const bh = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Rh(hh)));
-       return (0, Oh.e)(new Uint8Array(bh))
+       const xm = await mm();
+       return xm.status >= 500 && xm.status < 600 ? mm() : xm
+     }
+ 
+     function Bm(mm) {
+       return new Promise((xm => {
+         setTimeout(xm, mm)
+       }))
+     }
+     const pm = /^[cdef][\w-]{21}$/;
+ 
+     function lm() {
+       try {
+         const mm = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(mm), mm[0] = 112 + mm[0] % 16;
+         const xm = function(mm) {
+ ... (597 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L28-L41` → after: `L806-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L806-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L806-L914) · [Before (L28-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L28-L41)

```diff
-       constructor(hh, bh, Bh) {
-         this.firebaseSdk = hh, this.setHashedEmail = bh, this.clearHashedEmail = Bh, this.sentHash = null, this.latestUpdate = 0
-       }
-       async onLogin(hh) {
-         const bh = ++this.latestUpdate,
-           Bh = (0, xh.h)(Vh.h, hh) ? await this.emailOf(hh) : null,
-           kh = null === Bh ? null : await nh(Bh);
-         bh === this.latestUpdate && kh !== this.sentHash && (this.sentHash = kh, null === kh ? this.clearHashedEmail() : this.setHashedEmail(kh))
-       }
-       async emailOf(hh) {
-         var bh, Bh;
-         const xh = null !== (bh = await (null === (Bh = await this.firebaseSdk()) || void 0 === Bh ? void 0 : Bh.getCurrentUserEmail(hh))) && void 0 !== bh ? bh : null;
-         return null === xh && console.warn(`AD: The ${hh} login has no email to hash for Venatus`), xh
-       }
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(mm) {
+         this.listeners.push(mm)
+       }
+       abort() {
+         this.listeners.forEach((mm => mm()))
+       }
+     }
+     let sx, Gx;
+ 
+     function fx(mm) {
+       Gx = mm
+     }
+ 
+ ... (93 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L45-L47` → after: `L918-L963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L918-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L918-L963) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L45-L47)

```diff
-       const hh = new oh((() => kh.bloxdSdkManager.firebase()), (hh => {
-           window.__VM.push(((bh, Bh) => {
-             Bh.Instances.userIdentityManager.setUserHashedUserEmail(hh), console.log("AD: Gave Venatus the hashed email ID", hh)
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, am.F)();
+       mm = (0, Om.C)(mm);
+       const xm = (0, am.u)(mm, Vx);
+       return xm.isInitialized() ? xm.getImmediate() : zx(mm)
+     }
+ 
+     function zx(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qm = (0, am.u)(mm, Vx);
+       if (Qm.isInitialized()) {
+         const mm = Qm.getImmediate();
+         if ((0, Om.u)(xm, Qm.getOptions())) return mm;
+         throw tx.create("already-initialized")
+       }
+       return Qm.initialize({
+         options: xm
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L49-L51` → after: `L965-L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L965-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L965-L1012) · [Before (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L49-L51)

```diff
-         }), (() => {
-           window.__VM.push(((hh, bh) => {
-             bh.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+         }))
+       }(px, wx[mm.app.options.appId])
+     }
+ 
+     function Hx(mm, xm, Qm) {
+       mm = (0, Om.C)(mm), async function(mm, xm, Qm, am) {
+         if (am && am.global) return mm("set", {
+           user_id: Qm
+         }), Promise.resolve();
+         mm("config", await xm, {
+           update: !0,
+           user_id: Qm
+         })
+       }(px, wx[mm.app.options.appId], xm, Qm).catch((mm => ux.error(mm)))
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/346.js` (Changed code · before: `L53-L61` → after: `L1014-L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508efR1014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d57de951928b5b14ba6d1d1c1f88b06691ff96a7e06e2d5a3a77e700b4e508ef) · [After (L1014-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/346.js#L1014-L1039) · [Before (L53-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/346.js#L53-L61)

```diff
-         })),
-         bh = bh => {
-           hh.onLogin(bh.type).catch((hh => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", hh)
-           }))
-         },
-         Bh = Zh.userContextManager.peekCurrentUserContext();
-       null !== Bh && bh(Bh), vh.i.subscribe("userContextUpdated", bh)
-     }
+         }
+       }(px, wx[mm.app.options.appId], xm, Qm, am).catch((mm => ux.error(mm)))
+     }
+ 
+     function XQ(mm) {
+       px ? px("consent", "update", mm) : fx(mm)
+     }
+     const OQ = "@firebase/analytics",
+       nQ = "0.10.0";
+     (0, am.y)(new nm.h(Vx, ((mm, xm) => {
+       let {
+         options: Qm
+       } = xm;
+       return jx(mm.getProvider("app").getImmediate(), mm.getProvider("installations-internal").getImmediate(), Qm)
+     }), "PUBLIC")), (0, am.y)(new nm.h("analytics-internal", (function(mm) {
+       try {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/347.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/347.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84)

#### 1. `bundles/preprod.bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L1435` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-6fcc510fef0e71b626dbd5d11e4d41f1d43e50479af14d93c4ccae22518d8f84) · [After (L5-L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/347.js#L5-L4026) · [Before (L4-L1435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/347.js#L4-L1435)

```diff
-   44382: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       Ad: () => Fh,
-       Bb: () => Vh,
-       Cc: () => rb,
-       Cg: () => wB,
-       D: () => Ih,
-       Dc: () => xb,
-       De: () => eB,
-       Df: () => vx,
-       Ed: () => gh,
-       Eg: () => rB,
-       F: () => dh,
-       Fb: () => Xh,
-       Fe: () => TB,
-       Fg: () => KB,
- ... (1416 more removed lines; see GitHub link above)
+     44361: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           ActionCodeOperation: () => em,
+           ActionCodeURL: () => Rx,
+           AuthCredential: () => Ex,
+           AuthErrorCodes: () => um,
+           EmailAuthCredential: () => jx,
+           EmailAuthProvider: () => mQ,
+           FacebookAuthProvider: () => XQ,
+           FactorId: () => Ym,
+           GithubAuthProvider: () => nQ,
+           GoogleAuthProvider: () => OQ,
+           OAuthCredential: () => zx,
+           OAuthProvider: () => aQ,
+           OperationType: () => ym,
+           PhoneAuthCredential: () => Cx,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/348.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/348.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934)

#### 1. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L9) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L4-L8)

```diff
-   44414: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Zh,
-       c: () => vh,
-       f: () => Oh
+   44370: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       VenatusHashedEmailId: () => ym,
+       hashEmailForVenatus: () => Km,
+       normaliseEmailForVenatus: () => cm,
+       startVenatusHashedEmailId: () => em
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L10-L12` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L11-L16) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L10-L12)

```diff
-     var xh = Bh(44417),
-       Vh = Bh(8389),
-       kh = Bh(44424);
+     var am = Qm(1059),
+       Xm = Qm(1165),
+       Om = Qm(1733),
+       nm = Qm(6875),
+       gm = Qm(23),
+       Ym = Qm(1397);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L15` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L19-L21) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L15)

```diff
-       return hh.payloadKind === Vh.Bc.Msgpack ? (0, xh.e)(hh.payload) : void 0
+       const xm = mm.trim().toLowerCase(),
+         Qm = xm.lastIndexOf("@");
+       return "gmail.com" !== xm.slice(Qm + 1) ? xm : `${xm.slice(0,Qm).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L17-L19` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L23-L25) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L17-L19)

```diff
- 
-     function vh(hh, bh) {
-       if (bh.payloadKind === Vh.Bc.Bytes || bh.payloadKind === Vh.Bc.MsgpackBin) return (0, kh.e)(hh, bh.payload)
+     async function Km(mm) {
+       const xm = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(cm(mm)));
+       return (0, nm.e)(new Uint8Array(xm))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L21-L45` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L27-L40) · [Before (L21-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L21-L45)

```diff
- 
-     function Zh(hh) {
-       return null !== hh && "object" === typeof hh
-     }
-   },
-   44431: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => oh,
-       d: () => Wh,
-       e: () => Th,
-       f: () => nh,
-       j: () => fh
-     });
-     var xh = Bh(8389),
-       Vh = Bh(42340);
-     const kh = new Map,
- ... (9 more removed lines; see GitHub link above)
+     class ym {
+       constructor(mm, xm, Qm) {
+         this.firebaseSdk = mm, this.setHashedEmail = xm, this.clearHashedEmail = Qm, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(mm) {
+         const xm = ++this.latestUpdate,
+           Qm = (0, am.g)(Xm.m, mm) ? await this.emailOf(mm) : null,
+           Om = null === Qm ? null : await Km(Qm);
+         xm === this.latestUpdate && Om !== this.sentHash && (this.sentHash = Om, null === Om ? this.clearHashedEmail() : this.setHashedEmail(Om))
+       }
+       async emailOf(mm) {
+         var xm, Qm;
+         const am = null !== (xm = await (null === (Qm = await this.firebaseSdk()) || void 0 === Qm ? void 0 : Qm.getCurrentUserEmail(mm))) && void 0 !== xm ? xm : null;
+         return null === am && console.warn(`AD: The ${mm} login has no email to hash for Venatus`), am
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/348.js` (Changed code · before: `L50-L1136` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c6ad60b922c421629adbe62bcd8080a5dcdfa3feeb7f31f11ade25895763934) · [After (L45-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/348.js#L45-L60) · [Before (L50-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/348.js#L50-L1136)

```diff
-       return 0 !== Zh
-     }
- 
-     function Wh(hh) {
-       return Oh.add(hh), () => {
-         Oh.delete(hh)
-       }
-     }
- 
-     function Th(hh) {
-       return vh.add(hh), () => {
-         vh.delete(hh)
-       }
-     }
-     const Hh = "A raw message listener threw";
- 
- ... (1071 more removed lines; see GitHub link above)
+       const mm = new ym((() => Om.bloxdSdkManager.firebase()), (mm => {
+           window.__VM.push(((xm, Qm) => {
+             Qm.Instances.userIdentityManager.setUserHashedUserEmail(mm), console.log("AD: Gave Venatus the hashed email ID", mm)
+           }))
+         }), (() => {
+           window.__VM.push(((mm, xm) => {
+             xm.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         xm = xm => {
+           mm.onLogin(xm.type).catch((mm => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", mm)
+           }))
+         },
+         Qm = Ym.userContextManager.peekCurrentUserContext();
+       null !== Qm && xm(Qm), gm.k.subscribe("userContextUpdated", xm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L4)

```diff
-   44712: (hh, bh, Bh) => {
+   44376: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L7` → after: `L88-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L88-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L88-L95) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L7)

```diff
-       f: () => Kh,
+       fe: () => xx,
+       ff: () => MQ,
+       gc: () => Qx,
+       gd: () => am,
+       hb: () => mQ,
+       hd: () => om,
+       hf: () => lQ,
+       hg: () => RQ,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L9` → after: `L97-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L97-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L97-L109) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L9)

```diff
-       k: () => fh,
+       j: () => Im,
+       je: () => mx,
+       kb: () => Lm,
+       kc: () => Vx,
+       kg: () => IQ,
+       l: () => cQ,
+       lb: () => Rx,
+       ld: () => gx,
+       lf: () => pQ,
+       lg: () => EQ,
+       mb: () => Hx,
+       me: () => Mm,
+       mg: () => tQ,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L11` → after: `L111-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L111-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L111-L145) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L11)

```diff
-       o: () => Th
+       nb: () => zm,
+       nf: () => va,
+       oc: () => qm,
+       od: () => Dm,
+       pb: () => Cx,
+       pc: () => fm,
+       pd: () => Vm,
+       pg: () => WQ,
+       q: () => gm,
+       qc: () => nx,
+       qd: () => bm,
+       qe: () => Am,
+       rb: () => Em,
+       re: () => ym,
+       rf: () => oQ,
+       sc: () => Pm,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L13-L17` → after: `L147-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L147-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L147-L236) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L13-L17)

```diff
-     const xh = 4,
-       Vh = 1e4;
-     let kh = 0,
-       Oh = 0,
-       vh = 0,
+     const am = -2147483648,
+       Xm = 12,
+       Om = 12,
+       nm = 4095,
+       gm = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       Ym = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L19-L22` → after: `L238-L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L238-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L238-L920) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L19-L22)

```diff
-       Rh = 0,
-       nh = 0,
-       oh = !1;
-     const Wh = [];
+       um = 4294967295,
+       Pm = 4,
+       tm = 123,
+       Jm = -2147483648,
+       Am = {
+         Off: 0,
+         All: 1,
+         Filter: 2
+       },
+       Zm = 51,
+       km = 5,
+       om = 4294967295,
+       Sm = 4294967295,
+       Tm = 128,
+       rm = ["Workbench", "Furnace", "Artisan Bench", "Potion Table", "Salvaging Table", "Enchanting Table"],
+       dm = 16,
+ ... (667 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L25` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L923) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L25)

```diff
-       Wh.push(hh), Hh()
+       return KQ.buffer !== mm.buffer && (KQ = new Uint8Array(mm.buffer)), KQ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L28-L45` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L926-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L926-L929) · [Before (L28-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L28-L45)

```diff
-     function Hh() {
-       if (!oh) {
-         oh = !0;
-         try {
-           for (; nh < xh && Wh.length > 0;) {
-             const hh = Wh.shift();
-             nh++;
-             let bh = !1;
-             const Bh = () => {
-                 bh || (bh = !0, clearTimeout(xh), nh--, Hh())
-               },
-               xh = setTimeout(Bh, Vh);
-             hh(Bh)
-           }
-         } finally {
-           oh = !1
- ... (2 more removed lines; see GitHub link above)
+     function eQ(mm, xm, Qm) {
+       const am = mm.yy(66, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L48-L50` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L932-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L932-L935) · [Before (L48-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L48-L50)

```diff
-     function th(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       kh += Bh, Oh += Bh * hh, vh += Bh * bh
+     function FQ(mm, xm, Qm) {
+       const am = mm.yy(67, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L53-L54` → after: `L938-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L938-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L938-L941) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L53-L54)

```diff
-     function fh() {
-       Zh++
+     function bQ(mm, xm, Qm) {
+       const am = mm.yy(68, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L57-L58` → after: `L944-L948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L944-L948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L944-L948) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L57-L58)

```diff
-     function Xh() {
-       Rh++
+     function VQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(69, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint8(Xm + 0, Qm), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L61-L68` → after: `L951-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L951-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L951-L955) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L61-L68)

```diff
-     function Kh() {
-       return {
-         keptImages: kh,
-         keptImageKiB: Math.round(Oh / 1024),
-         keptDecodedKiB: Math.round(vh / 1024),
-         imageRedecodes: Zh,
-         imageRedecodeFailures: Rh
-       }
+     function DQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(128, xm, 4 + Xm.length);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint8(Om + 0, Qm), nm.setUint16(Om + 2, am, !0), yQ(nm).set(Xm, nm.byteOffset + Om + 4), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L70-L116` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L957-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L957-L961) · [Before (L70-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L70-L116)

```diff
-   },
-   44604: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Ch,
-       f: () => Wh,
-       j: () => mh,
-       l: () => lh,
-       p: () => wh,
-       t: () => ih
-     });
-     var xh = Bh(872),
-       Vh = Bh(19),
-       kh = Bh(23),
-       Oh = Bh(6490),
-       vh = Bh(1594),
-       Zh = Bh(39642),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function uQ(mm, xm, Qm) {
+       const am = mm.yy(131, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setInt32(am + 0, Qm, !0), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L119-L122` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L964-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L964-L967) · [Before (L119-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L119-L122)

```diff
-     function mh(hh) {
-       const bh = (0, Oh.j)(),
-         [Bh, xh] = Kh().size(bh);
-       return (0, Oh.h)(Bh, xh, bh, hh.n)
+     function PQ(mm, xm, Qm) {
+       const am = mm.yy(132, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L125-L131` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L970-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L970-L973) · [Before (L125-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L125-L131)

```diff
-     function wh(hh) {
-       var bh, Bh, xh, Vh;
-       const kh = (0, Oh.j)(),
-         [Zh, Rh] = Kh().size(kh);
-       if (Zh <= 0 || Rh <= 0) return null;
-       const nh = (0, Oh.h)(Zh, Rh, kh, Wh().n);
-       return (0, Oh.g)(hh, nh), hh.style.left = `${null!==(bh=null===(Bh=fh)||void 0===Bh?void 0:Bh.rect.left)&&void 0!==bh?bh:0}px`, hh.style.top = `${null!==(xh=null===(Vh=fh)||void 0===Vh?void 0:Vh.rect.top)&&void 0!==xh?xh:0}px`, (0, vh.Rb)(hh.style, fh), nh
+     function tQ(mm, xm, Qm) {
+       const am = mm.yy(133, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L134-L135` → after: `L976-L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L976-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L976-L979) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L134-L135)

```diff
-     function lh(hh) {
-       fh = hh, Kh(), (0, vh.Lb)(Hh.style, hh, ""), Xh()
+     function JQ(mm, xm, Qm) {
+       const am = mm.yy(144, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint8(am + 0, Qm), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L138-L139` → after: `L982-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L982-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L982-L1044) · [Before (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L138-L139)

```diff
-     function Ch(hh, bh) {
-       hh.style.imageRendering = (0, Oh.F)(bh.pixelated)
+     function AQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(145, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setInt32(Om + 0, Qm, !0), nm.setInt32(Om + 4, am, !0), nm.setInt32(Om + 8, Xm, !0), !0
+     }
+ 
+     function ZQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(256, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint16(Xm + 0, Qm, !0), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     }
+ 
+     function kQ(mm, xm, Qm) {
+       const am = mm.yy(258, xm, 4);
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L143-L150` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1048) · [Before (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L143-L150)

```diff
-       const Bh = (0, kh.m)("appManagerUpdated|clientEscMenuOptions", (() => {
-           Ch(hh, Wh()), bh()
-         })),
-         xh = (0, Zh.M)(bh),
-         Vh = (0, Rh.r)(bh);
-       return Kh(), th.add(bh), () => {
-         Bh(), xh(), Vh(), th.delete(bh)
-       }
+       return !(mm.yy(325, xm, 0) < 0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L208-L267` → after: `L1051-L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1051-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1051-L1056) · [Before (L208-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L208-L267)

```diff
-     function Qh(hh) {
-       Yh = hh
-     }
-     async function Lh(hh, bh, Bh) {
-       const xh = Yh,
-         Vh = null === xh ? 0 : performance.now();
-       let kh, Oh = 0;
-       try {
-         const bh = new Blob([hh.slice()], {
-             type: "image/png"
-           }),
-           Vh = createImageBitmap(bh, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: Bh
-           });
- ... (44 more removed lines; see GitHub link above)
+     function GQ(mm, xm, Qm, am, Xm, Om) {
+       const nm = mm.yy(384, xm, 16);
+       if (nm < 0) return !1;
+       const gm = mm.view;
+       return gm.setUint32(nm + 0, Qm, !0), gm.setUint32(nm + 4, am, !0), gm.setFloat32(nm + 8, Xm, !0), gm.setFloat32(nm + 12, Om, !0), !0
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L269-L298` → after: `L1058-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1058-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1058-L1064) · [Before (L269-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L269-L298)

```diff
-     function ah(hh) {
-       if ("undefined" === typeof window) return null;
-       const bh = new URLSearchParams(window.location.search).get(hh);
-       if (null !== bh) return bh;
-       try {
-         return window.localStorage.getItem(hh)
-       } catch {
-         return null
-       }
-     }
- 
-     function Nh() {
-       var hh;
-       if (void 0 === (null === (hh = dh) || void 0 === hh ? void 0 : hh.mbh) || (0, nh.k)()) return !1;
-       const bh = ah("labImageLevels");
-       return "on" === bh || "off" === bh ? "on" === bh : (0, Wh.c)()
- ... (14 more removed lines; see GitHub link above)
+     function fQ(mm, xm, Qm, am, Xm, Om, nm) {
+       const gm = mm.yy(385, xm, 36 + nm.length);
+       if (gm < 0) return !1;
+       const Ym = mm.view;
+       Ym.setUint32(gm + 0, Qm, !0), Ym.setUint32(gm + 4, am, !0);
+       for (let cm = 0; cm < 3; cm++) Ym.setFloat64(gm + 8 + 8 * cm, Xm[cm], !0);
+       return Ym.setUint32(gm + 32, Om, !0), yQ(Ym).set(nm, Ym.byteOffset + gm + 36), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L301-L302` → after: `L1067-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1067-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1067-L1074) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L301-L302)

```diff
-     function sh(hh) {
-       return Nh() ? qh(hh()) : null
+     function hQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+       const cm = mm.yy(386, xm, 56 + Ym.length);
+       if (cm < 0) return !1;
+       const Km = mm.view;
+       Km.setUint32(cm + 0, Qm, !0), Km.setUint8(cm + 4, am);
+       for (let ym = 0; ym < 4; ym++) Km.setFloat32(cm + 8 + 4 * ym, Xm[ym], !0);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 24 + 8 * ym, Om[ym], !0);
+       return Km.setUint32(cm + 48, nm, !0), Km.setUint32(cm + 52, gm, !0), yQ(Km).set(Ym, Km.byteOffset + cm + 56), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L305-L322` → after: `L1077-L1087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1077-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1077-L1087) · [Before (L305-L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L305-L322)

```diff
-     function qh(hh) {
-       var bh;
-       let {
-         width: Bh,
-         height: xh,
-         texels: Vh
-       } = hh;
-       if (void 0 === (null === (bh = dh) || void 0 === bh ? void 0 : bh.mbh)) return null;
-       const kh = Jh++;
-       return dh.mbh(kh, Bh, xh, Vh), {
-         id: kh,
-         width: Bh,
-         height: xh
-       }
-     }
-     const zh = new Map,
- ... (2 more removed lines; see GitHub link above)
+     function UQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
+       const cm = mm.yy(387, xm, 56);
+       if (cm < 0) return !1;
+       const Km = mm.view;
+       Km.setUint32(cm + 0, Qm, !0), Km.setUint16(cm + 4, am, !0), Km.setUint8(cm + 6, Xm);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat64(cm + 8 + 8 * ym, Om[ym], !0);
+       for (let ym = 0; ym < 2; ym++) Km.setFloat32(cm + 32 + 4 * ym, nm[ym], !0);
+       Km.setFloat32(cm + 40, gm, !0);
+       for (let ym = 0; ym < 3; ym++) Km.setFloat32(cm + 44 + 4 * ym, Ym[ym], !0);
+       return !0
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L324-L330` → after: `L1089-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1089-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1089-L1113) · [Before (L324-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L324-L330)

```diff
-     function jh(hh) {
-       var bh;
-       if (dh = hh, null !== hh) {
-         null === (bh = hh.TE) || void 0 === bh || bh.call(hh, yh), Nh() && (0, kh.w)();
-         for (const [bh, Bh] of Ih) eh(hh, bh, Bh);
-         Ih.clear()
-       }
+     function NQ(mm, xm, Qm) {
+       const am = mm.yy(388, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
+     }
+ 
+     function wQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(389, xm, 8);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setInt32(Xm + 0, Qm, !0), Om.setFloat32(Xm + 4, am, !0), !0
+     }
+ 
+     function IQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(390, xm, 8);
+       if (Xm < 0) return !1;
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L334` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1117-L1119) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L334)

```diff
-       Sh.has(bh) && void 0 !== hh.yE ? hh.yE(bh, Bh) : hh.XE(bh, Bh)
+       const am = mm.yy(392, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L337-L338` → after: `L1122-L1126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1122-L1126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1122-L1126) · [Before (L337-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L337-L338)

```diff
-     function Gh(hh, bh) {
-       dh ? eh(dh, hh, bh) : Ih.set(hh, bh)
+     function pQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(393, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint32(Om + 0, Qm, !0), nm.setUint16(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L341-L343` → after: `L1129-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1129-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1129-L1137) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L341-L343)

```diff
-     function yh(hh) {
-       const bh = Sh.get(hh);
-       void 0 !== bh && (bh.wanted = !0, Ph(hh, bh))
+     function lQ(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym, em) {
+       const Fm = mm.yy(394, xm, 60 + em.length);
+       if (Fm < 0) return !1;
+       const bm = mm.view;
+       bm.setUint32(Fm + 0, Qm, !0), bm.setUint16(Fm + 4, am, !0), bm.setUint8(Fm + 6, Xm), bm.setUint8(Fm + 7, Om);
+       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat64(Fm + 8 + 8 * Vm, nm[Vm], !0);
+       bm.setFloat32(Fm + 32, gm, !0), bm.setInt32(Fm + 36, Ym, !0);
+       for (let Vm = 0; Vm < 3; Vm++) bm.setFloat32(Fm + 40 + 4 * Vm, cm[Vm], !0);
+       return bm.setFloat32(Fm + 52, Km, !0), bm.setFloat32(Fm + 56, ym, !0), yQ(bm).set(em, bm.byteOffset + Fm + 60), !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L346-L390` → after: `L1140-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1140-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1140-L1158) · [Before (L346-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L346-L390)

```diff
-     function Ph(hh, bh) {
-       if (bh.trying || !bh.wanted || Sh.get(hh) !== bh) return;
-       const Bh = function(hh) {
-         const bh = null === hh.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
-           Bh = bh && hh.failures >= wh && hh.failures % 2 === 0 ? "image" : "blob";
-         if (hh.unsettled[Bh] < Kh) return Bh;
-         const xh = "image" === Bh ? "blob" : "image";
-         return ("blob" === xh || bh) && hh.unsettled[xh] < Kh ? xh : null
-       }(bh);
-       null !== Bh ? (bh.trying = !0, (0, oh.o)((xh => {
-         Sh.get(hh) === bh && bh.wanted ? function(hh, bh, Bh, xh) {
-           bh.unsettled[Bh]++;
-           let Vh = !1;
-           const kh = setTimeout((() => {
-               vh(new Error(`unsettled after ${Xh} ms`))
-             }), Xh),
- ... (29 more removed lines; see GitHub link above)
+     function MQ(mm, xm, Qm) {
+       const am = mm.yy(398, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setUint32(am + 0, Qm, !0), !0
+     }
+ 
+     function iQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(399, xm, 12);
+       if (Om < 0) return !1;
+       const nm = mm.view;
+       return nm.setUint32(Om + 0, Qm, !0), nm.setUint32(Om + 4, am, !0), nm.setFloat32(Om + 8, Xm, !0), !0
+     }
+ 
+     function WQ(mm, xm, Qm) {
+       const am = mm.yy(400, xm, 128);
+       if (am < 0) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L394-L397` → after: `L1162-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1162-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1162-L1164) · [Before (L394-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L394-L397)

```diff
-       const xh = dh;
-       if (void 0 === (null === xh || void 0 === xh ? void 0 : xh.wbh)) return null;
-       const Vh = Jh++;
-       return xh.wbh(Vh, bh, Bh, hh), Vh
+       const am = mm.yy(448, xm, 4);
+       if (am < 0) return !1;
+       return mm.view.setFloat32(am + 0, Qm, !0), !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L401-L491` → after: `L1168-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1168-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1168-L1253) · [Before (L401-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L401-L491)

```diff
-       const Vh = Jh++;
-       if ((0, nh.k)()) {
-         const kh = hh.width * hh.height * 4;
-         Sh.set(Vh, {
-           bytes: bh,
-           rederive: Bh,
-           decodedBytes: kh,
-           url: xh,
-           orientation: "none",
-           wanted: !1,
-           trying: !1,
-           unsettled: {
-             blob: 0,
-             image: 0
-           },
-           blocked: !1,
- ... (75 more removed lines; see GitHub link above)
+       const Xm = mm.yy(450, xm, 12);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       for (let nm = 0; nm < 2; nm++) Om.setFloat32(Xm + 0 + 4 * nm, Qm[nm], !0);
+       return Om.setUint8(Xm + 8, am), !0
+     }
+ 
+     function zQ(mm, xm, Qm, am) {
+       const Xm = mm.yy(452, xm, 8);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setFloat32(Xm + 0, Qm, !0), Om.setUint8(Xm + 4, am), !0
+     }
+ 
+     function LQ(mm, xm, Qm, am, Xm) {
+       const Om = mm.yy(454, xm, 4);
+ ... (70 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L495-L496` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1257) · [Before (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L495-L496)

```diff
-       const Bh = ch.get(bh);
-       void 0 !== Bh && (!Bh.holders.delete(hh) || Bh.holders.size > 0) || bb(bh)
+       return !(mm.yy(576, xm, 0) < 0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L499-L501` → after: `L1260-L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1260-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1260-L1267) · [Before (L499-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L499-L501)

```diff
-     function hb(hh) {
-       const bh = ch.get(hh);
-       void 0 !== bh && bh.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${hh} is shared: releaseHeldImage releases it once its last holder does`) : bb(hh)
+     function ga(mm, xm, Qm, am, Xm, Om) {
+       const nm = mm.yy(577, xm, 36 + Om.length);
+       if (nm < 0) return !1;
+       const gm = mm.view;
+       gm.setUint8(nm + 0, Qm);
+       for (let Ym = 0; Ym < 16; Ym++) gm.setUint8(nm + 4 + 1 * Ym, am[Ym]);
+       for (let Ym = 0; Ym < 16; Ym++) gm.setUint8(nm + 20 + 1 * Ym, Xm[Ym]);
+       return yQ(gm).set(Om, gm.byteOffset + nm + 36), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L504-L514` → after: `L1270-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L1270-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/349.js#L1270-L1430) · [Before (L504-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/349.js#L504-L514)

```diff
-     function bb(hh) {
-       var bh;
-       const Bh = ch.get(hh);
-       void 0 !== Bh && (ch.delete(hh), zh.get(Bh.key) === Bh && zh.delete(Bh.key)),
-         function(hh) {
-           const bh = Sh.get(hh);
-           void 0 !== bh && (Sh.delete(hh), (0, oh.n)(bh.bytes.byteLength, bh.decodedBytes, -1))
-         }(hh);
-       const xh = Ih.get(hh);
-       if (xh) return xh.close(), void Ih.delete(hh);
-       null === (bh = dh) || void 0 === bh || bh.f6(hh)
+     function Ya(mm, xm, Qm, am) {
+       const Xm = mm.yy(578, xm, 4 + am.length);
+       if (Xm < 0) return !1;
+       const Om = mm.view;
+       return Om.setUint8(Xm + 0, Qm), yQ(Om).set(am, Om.byteOffset + Xm + 4), !0
+     }
+ 
+     function va(mm, xm, Qm, am, Xm, Om, nm, gm) {
+       const Ym = mm.yy(579, xm, 36);
+       if (Ym < 0) return !1;
+       const cm = mm.view;
+       return cm.setFloat64(Ym + 0, Qm, !0), cm.setFloat64(Ym + 8, am, !0), cm.setFloat64(Ym + 16, Xm, !0), cm.setFloat64(Ym + 24, Om, !0), cm.setUint16(Ym + 32, nm, !0), cm.setUint8(Ym + 34, gm), !0
+     }
+     class ca {
+       constructor(mm, xm) {
+         this.core = mm, this.afterCall = xm
+ ... (145 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L94) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L4)

```diff
-   44799: (hh, bh, Bh) => {
+   44409: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Ym,
+       f: () => gm,
+       j: () => nm
+     });
+     var am = Qm(44412),
+       Xm = Qm(8528),
+       Om = Qm(44421);
+ 
+     function nm(mm) {
+       return mm.payloadKind === Xm.oc.Msgpack ? (0, am.d)(mm.payload) : void 0
+     }
+ 
+     function gm(mm, xm) {
+       if (xm.payloadKind === Xm.oc.Bytes || xm.payloadKind === Xm.oc.MsgpackBin) return (0, Om.e)(mm, xm.payload)
+ ... (75 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L10-L15` → after: `L99-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L99-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L99-L272) · [Before (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L10-L15)

```diff
-     var xh = Bh(2647),
-       Vh = Bh(1587),
-       kh = Bh(44411),
-       Oh = Bh(44414),
-       vh = Bh(44431);
-     const Zh = new class {
+     const am = new TextDecoder;
+ 
+     function Xm(mm) {
+       const xm = new Om(mm),
+         Qm = xm.value();
+       if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
+       return Qm
+     }
+     class Om {
+       constructor(mm) {
+         this.bytes = mm, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(mm.buffer, mm.byteOffset, mm.byteLength)
+       }
+       value() {
+         const mm = this.u8();
+         if (mm <= 127) return mm;
+         if (mm >= 224) return mm - 256;
+ ... (158 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L17-L37` → after: `L274-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L274-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L274-L387) · [Before (L17-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L17-L37)

```diff
-         this.members = new Map
-       }
-       apply(hh) {
-         const bh = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const xh of hh.WO) {
-           let hh = this.members.get(xh.HO);
-           if (hh || (hh = {
-               name: null,
-               settings: {}
-             }, this.members.set(xh.HO, hh), bh.added.push(xh.HO)), null !== xh.tO && (hh.name = xh.tO), null !== xh.fO || xh.XO.length > 0) {
-             const Bh = null === xh.fO ? {} : JSON.parse(xh.fO);
-             Object.assign(hh.settings, Bh);
- ... (5 more removed lines; see GitHub link above)
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(mm, xm) {
+         if (xm > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof mm) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(mm ? 195 : 194);
+           case "number":
+             return void this.number(mm);
+           case "bigint":
+             return void this.bigint(mm);
+ ... (98 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L39-L47` → after: `L389-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L389-L402) · [Before (L39-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L39-L47)

```diff
-         }
-         for (const xh of hh.KO) {
-           const hh = this.members.get(xh);
-           var Bh;
-           if (hh) this.members.delete(xh), bh.removed.push({
-             playerId: xh,
-             name: null !== (Bh = hh.name) && void 0 !== Bh ? Bh : void 0
-           })
-         }
+           return mm
+         }
+         return Xm.decode(this.buf.subarray(xm, Qm))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(mm) {
+         const xm = this.take(mm);
+         return this.buf.slice(xm, xm + mm)
+       }
+       index(mm) {
+         const xm = this.long();
+         if (!(xm >= 0 && xm < mm)) throw new RangeError(`avro: index ${xm} of ${mm}`);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L50-L123` → after: `L405-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L405-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L405-L418) · [Before (L50-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L50-L123)

```diff
-       has(hh) {
-         return this.members.has(hh)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(hh) {
-         var bh, Bh;
-         return null !== (bh = null === (Bh = this.members.get(hh)) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : void 0
-       }
-       getSettings(hh) {
-         var bh;
-         return null === (bh = this.members.get(hh)) || void 0 === bh ? void 0 : bh.settings
-       }
-       getSetting(hh, bh) {
-         var Bh;
- ... (58 more removed lines; see GitHub link above)
+       xy(mm) {
+         const xm = [];
+         for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
+           Qm = this.block(Qm);
+           for (let am = 0; am < Qm; am++) xm.push(mm(this))
+         }
+         return xm
+       }
+       map(mm) {
+         const xm = {};
+         for (let Qm = this.long(); 0 !== Qm; Qm = this.long()) {
+           Qm = this.block(Qm);
+           for (let am = 0; am < Qm; am++) {
+             xm[this.str()] = mm(this)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L125-L144` → after: `L420-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L420-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L420-L455) · [Before (L125-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L125-L144)

```diff
-           of bh) Rh[hh] = {
-           ...Rh[hh],
-           [Bh]: xh
-         };
-         Th({
-           kind: "cosmetics",
-           updates: bh
-         })
-       }
-     })), (0, vh.d)((() => {
-       Zh.clear(), Rh = {}, xh.e.clear(), Th({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, vh.e)((() => {
-       Zh.clear(), Th({
- ... (4 more removed lines; see GitHub link above)
+         }
+         return xm
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(mm) {
+         let xm = mm;
+         if (xm < 0 && (xm = -xm, this.long()), xm > this.buf.length - this.at) throw new RangeError(`avro: block of ${xm} items in ${this.buf.length-this.at} bytes`);
+         return xm
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const mm = this.long();
+ ... (20 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L146-L148` → after: `L457-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L457-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L457-L484) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L146-L148)

```diff
-   56069: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       packetTapSource: () => Wh
+   44401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       $: () => Ym,
+       B: () => Fm,
+       F: () => Sm,
+       G: () => om,
+       J: () => Zm,
+       L: () => Km,
+       M: () => ym,
+       Q: () => Tm,
+       U: () => bm,
+       W: () => tm,
+       Y: () => Vm,
+       bb: () => dm,
+       c: () => Am,
+       e: () => Dm,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L150-L274` → after: `L486-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L486-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/350.js#L486-L1136) · [Before (L150-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/350.js#L150-L274)

```diff
-     var xh = Bh(2678),
-       Vh = Bh(44382),
-       kh = Bh(8378),
-       Oh = Bh(44799),
-       vh = Bh(42390),
-       Zh = Bh(19),
-       Rh = (Bh(1748), Bh(42815), Bh(8389));
- 
-     function nh(hh) {
-       const bh = hh.host(),
-         Bh = [],
-         xh = [NaN, NaN, NaN];
-       let kh = Number.MAX_SAFE_INTEGER,
-         Oh = !1;
-       if (null !== bh && void 0 !== bh && bh.isCoreRunning)
-         if (bh.api.readPosition(bh.api.localId, xh)) {
- ... (109 more removed lines; see GitHub link above)
+     const am = 2,
+       Xm = 12,
+       Om = 27,
+       nm = 40,
+       gm = 52,
+       Ym = 59,
+       cm = 63,
+       Km = 83,
+       ym = 84,
+       em = 89,
+       Fm = 91,
+       bm = 93,
+       Vm = 94,
+       Dm = 95,
+       um = 97,
+       Pm = 101,
+ ... (635 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4-L9` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L10) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/351.js#L4-L9)

```diff
-   44847: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       iconPackKib: () => Wh,
-       loadIconPack: () => Zh,
-       packedBlockTexture: () => nh,
-       packedItemSprite: () => oh
+   44659: (mm, xm, Qm) => {
+     function am(mm) {
+       return "string" === typeof mm ? mm : mm.key
+     }
+     Qm.d(xm, {
+       c: () => Xm,
+       e: () => am
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L15-L34` → after: `L359-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L359-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/351.js#L359-L452) · [Before (L15-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/351.js#L15-L34)

```diff
-       vh = new Set;
- 
-     function Zh() {
-       const hh = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return kh ??= (async () => {
-         const bh = await fetch(`${Bh.p}${hh}`, {
-           priority: "low"
-         });
-         if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
-         const kh = await bh.blob(),
-           Oh = new DataView(await kh.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           vh = JSON.parse(await kh.slice(4, 4 + Oh).text());
-         let Zh = 4 + Oh;
-         const Rh = hh => {
-             const bh = new Map;
-             for (const [Bh, xh] of hh) bh.set(Bh, {
- ... (4 more removed lines; see GitHub link above)
+       pm = new Map;
+     let lm = null;
+ 
+     function Mm(mm) {
+       var xm;
+       if (dm = mm, null !== mm) {
+         null === (xm = mm.dW) || void 0 === xm || xm.call(mm, jm), Um() && (0, Om.A)();
+         for (const [xm, Qm] of sm) im(mm, xm, Qm);
+         sm.clear()
+       }
+     }
+ 
+     function im(mm, xm, Qm) {
+       fm.has(xm) && void 0 !== mm.iW ? mm.iW(xm, Qm) : mm.UW(xm, Qm)
+     }
+ 
+ ... (78 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L36-L49` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L454-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/351.js#L454-L532) · [Before (L36-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/351.js#L36-L49)

```diff
-           nh = Rh(vh.blocks),
-           oh = Rh(vh.items);
-         if (Zh !== kh.size) throw new Error(`its header lists ${Zh} bytes of its ${kh.size}`);
-         return xh = kh, Vh = {
-           blocks: nh,
-           items: oh
-         }, !0
-       })().catch((hh => (kh = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", hh), !1))), kh
-     }
- 
-     function Rh(hh, bh, Bh) {
-       if (null === Bh) return null;
-       const kh = `${hh}/${bh}`;
-       if (null === xh || null === Vh) return vh.add(kh), Bh;
+           blocked: !1,
+           failures: 0
+         }), (0, ym.o)(xm.byteLength, Om)
+       }
+       return Wm(Xm, mm), Xm
+     }
+     async function Rm(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : am.C,
+         Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       if (Om && "string" === typeof xm && function() {
+           if (null === lm) {
+             if ("undefined" === typeof window) return !1;
+             lm = "off" !== hm("labAtlasReuse")
+           }
+ ... (63 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L51-L67` → after: `L534-L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L534-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/351.js#L534-L552) · [Before (L51-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/351.js#L51-L67)

```diff
-       if (void 0 !== Zh) return Zh;
-       const Rh = Vh[hh].get(bh);
-       if (void 0 === Rh || vh.has(kh)) return Bh;
-       const nh = URL.createObjectURL(xh.slice(Rh.start, Rh.end, "image/png"));
-       return Oh.set(kh, nh), nh
-     }
- 
-     function nh(hh, bh) {
-       return Rh("blocks", hh, bh)
-     }
- 
-     function oh(hh, bh) {
-       return Rh("items", hh, bh)
-     }
- 
-     function Wh() {
- ... (1 more removed lines; see GitHub link above)
+       void 0 !== Qm && (!Qm.holders.delete(mm) || Qm.holders.size > 0) || Qx(xm)
+     }
+ 
+     function xx(mm) {
+       const xm = pm.get(mm);
+       void 0 !== xm && xm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : Qx(mm)
+     }
+ 
+     function Qx(mm) {
+       var xm;
+       const Qm = pm.get(mm);
+       void 0 !== Qm && (pm.delete(mm), Bm.get(Qm.key) === Qm && Bm.delete(Qm.key)),
+         function(mm) {
+           const xm = fm.get(mm);
+           void 0 !== xm && (fm.delete(mm), (0, ym.o)(xm.bytes.byteLength, xm.decodedBytes, -1))
+         }(mm);
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44978: (hh, bh, Bh) => {
+   44746: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L6)

```diff
-       e: () => zb
+       b: () => em,
+       e: () => Ym,
+       h: () => Km
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L8-L109` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L10-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L36) · [Before (L8-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L109)

```diff
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(1326),
-       Oh = Bh.n(kh),
-       vh = Bh(5052),
-       Zh = Bh(42566),
-       Rh = Bh(1467),
-       nh = Bh(39557),
-       oh = Bh(2260),
-       Wh = Bh(44987),
-       Th = Bh(44920),
-       Hh = Bh(1924),
-       th = Bh(1815),
-       fh = Bh(1835),
-       Xh = Bh(44996),
-       Kh = Bh(44911),
- ... (86 more removed lines; see GitHub link above)
+     var am = Qm(2703),
+       Xm = Qm(1586),
+       Om = Qm(44401),
+       nm = Qm(44409),
+       gm = Qm(44428);
+     const Ym = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(mm) {
+         const xm = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const am of mm.KX) {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L111-L142` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L38-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L38-L45) · [Before (L111-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L111-L142)

```diff
-           })]
-         })]
-       })
-     }
- 
-     function Jh(hh, bh, Bh, xh) {
-       return xh ? Bh ? hh("achievements:otherFriendsHaveOne") : hh("achievements:otherFriendsHaveMany", {
-         count: bh
-       }) : Bh ? hh("achievements:friendsHaveOne") : hh("achievements:friendsHaveMany", {
-         count: bh
-       })
-     }
- 
-     function Sh(hh) {
-       let {
-         friend: bh
- ... (16 more removed lines; see GitHub link above)
+           }
+         }
+         for (const am of mm.VX) {
+           const mm = this.members.get(am);
+           var Qm;
+           if (mm) this.members.delete(am), xm.removed.push({
+             playerId: am,
+             name: null !== (Qm = mm.name) && void 0 !== Qm ? Qm : void 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L161-L186` → after: `L50-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L50-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L50-L60) · [Before (L161-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L161-L186)

```diff
-     }
-     var Nh = Bh(42527),
-       gh = Bh(44915),
-       Fh = Bh(44966),
-       sh = Bh(44902),
-       qh = Bh(44928),
-       zh = Bh(42561),
-       ch = Bh(1546);
- 
-     function Dh(hh) {
-       let {
-         badge: bh,
-         snapshot: Bh,
-         context: Vh,
-         shownKey: kh,
-         onShowTier: vh,
- ... (10 more removed lines; see GitHub link above)
+       has(mm) {
+         return this.members.has(mm)
+       }
+       ids() {
+         return [...this.members.keys()]
+       }
+       getName(mm) {
+         var xm, Qm;
+         return null !== (xm = null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : void 0
+       }
+       getSettings(mm) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L188-L382` → after: `L62-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L62-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L62-L72) · [Before (L188-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L188-L382)

```diff
-         null === kh || Fh.current || (null === (hh = Sh.current) || void 0 === hh || hh.focus());
-         Fh.current = !1
-       }), [kh]), (0, dh.jsxs)(ch.c, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: Jh,
-         className: Oh()("AchievementCabinetDetail", (0, Kh.f)(mh.difficulty), {
-           MoreBelow: ah
-         }),
-         children: [(0, dh.jsx)(Hh.R, {
-           className: "AchievementCabinetDetailClose",
-           ariaLabel: Wh("notifications:close"),
-           onClick: Zh,
-           children: (0, dh.jsx)(fh.b, {
-             name: "xmark"
- ... (179 more removed lines; see GitHub link above)
+         return null === (xm = this.members.get(mm)) || void 0 === xm ? void 0 : xm.settings
+       }
+       getSetting(mm, xm) {
+         var Qm;
+         return null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.settings[xm]
+       }
+       clear() {
+         this.members.clear()
+       }
+     };
+     let cm = {};
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L385-L417` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L75) · [Before (L385-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L385-L417)

```diff
-       let {
-         badge: bh,
-         snapshot: Bh,
-         save: Vh
-       } = hh;
-       const {
-         t: kh
-       } = (0, Rh.D)(), [Oh, vh] = (0, xh.useState)(!1), nh = (0, Fh.c)(), [oh, Wh] = (0, xh.useState)(null), Xh = hh => (0, Th.c)(bh, hh), Kh = Bh.showcase.some(Xh), mh = !Kh && Bh.showcase.length >= Zh.d;
-       return (0, dh.jsxs)(dh.Fragment, {
-         children: [(0, dh.jsx)(th.f, {
-           tooltipInner: kh("achievements:showcaseFull"),
-           hideTooltip: !mh,
-           children: (0, dh.jsxs)(Hh._, {
-             className: "AchievementCabinetDetailAction",
-             active: Kh,
-             disabled: mh || Oh || nh,
- ... (17 more removed lines; see GitHub link above)
+       return cm[mm]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L419-L489` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L77) · [Before (L419-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L419-L489)

```diff
-     var Ph = Bh(133);
-     const rh = (0, xh.memo)((function(hh) {
-       let {
-         badge: bh,
-         rarities: Bh,
-         picked: xh,
-         onPick: Vh,
-         dragProps: kh,
-         endsIn: vh = null,
-         caption: Zh = null
-       } = hh;
-       const {
-         t: nh,
-         selectedLanguage: oh
-       } = (0, Rh.D)(), {
-         face: Wh
- ... (55 more removed lines; see GitHub link above)
+     const ym = new Xm.e;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L492-L558` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L80) · [Before (L492-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L492-L558)

```diff
-       let {
-         snapshot: bh,
-         set: Bh,
-         badges: xh,
-         summary: Vh,
-         retiresAtMs: kh,
-         nowMs: vh,
-         rarities: Zh,
-         picked: nh,
-         onPick: oh,
-         dragProps: Wh,
-         sectionRef: Th
-       } = hh;
-       const {
-         t: Hh,
-         selectedLanguage: th
- ... (51 more removed lines; see GitHub link above)
+       return ym.add(mm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L562-L581` → after: `L84-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L84-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L84-L88) · [Before (L562-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L562-L581)

```diff
-       let {
-         groups: bh,
-         rarities: Bh,
-         picked: xh,
-         onPick: Vh,
-         dragProps: kh
-       } = hh;
-       const {
-         t: Oh,
-         selectedLanguage: vh
-       } = (0, Rh.D)();
-       return (0, dh.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, dh.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, dh.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+       ym.callEach(mm, "a roster listener")
+     }(0, gm.k)(Om.Q, (mm => {
+       const xm = (0, nm.f)(Om.Q, mm);
+       if (void 0 === xm) return;
+       const Qm = xm.KX.some((mm => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L583-L584` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L90-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L90-L91) · [Before (L583-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L583-L584)

```diff
-             set: Zh,
-             badges: Rh
+             yX: xm,
+             eX: Qm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L586-L620` → after: `L93-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L93-L94) · [Before (L586-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L586-L620)

```diff
-           return (0, dh.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [Zh && (0, dh.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, zh.t)(Oh, Zh.scope)
-             }), (0, dh.jsx)(ch.c, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: Rh.map((hh => {
-                 const bh = (0, gh.p)(hh.face.definition);
-                 return (0, dh.jsx)(rh, {
-                   badge: hh,
-                   rarities: Bh,
-                   picked: hh === xh,
-                   onPick: Vh,
- ... (19 more removed lines; see GitHub link above)
+           return null !== Qm && Ym.has(xm) && Ym.getName(xm) !== Qm
+         })),
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L622-L741` → after: `L96-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L96-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L96-L109) · [Before (L622-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L622-L741)

```diff
-           before: vh,
-           after: Zh
-         } = (0, oh.k)(Vh, "x", kh),
-         Rh = (hh, bh) => {
-           const Bh = Vh.current,
-             xh = hh * Bh.clientWidth * .75,
-             kh = (0, oh.g)(Bh, "x", Bh.scrollLeft + xh),
-             Oh = hh < 0 ? Bh.firstElementChild : Bh.lastElementChild;
-           (hh < 0 ? !kh.before : !kh.after) && Oh instanceof HTMLElement && document.activeElement === bh && bh.matches(":focus-visible") && Oh.focus({
-             preventScroll: !0
-           }), Bh.scrollBy({
-             left: xh,
-             behavior: "smooth"
-           })
-         };
-       return (0, dh.jsxs)("div", {
- ... (104 more removed lines; see GitHub link above)
+           added: Xm,
+           removed: gm,
+           settingChanges: cm
+         } = Ym.apply(xm),
+         Km = new Set;
+       for (const am of cm)
+         for (const mm in am.settings) Km.add(mm);
+       const ym = Qm || Xm.length > 0 || gm.length > 0;
+       (ym || Km.has("hideNameSeed")) && function() {
+         const mm = new Map;
+         for (const xm of Ym.ids()) {
+           const Qm = Ym.getName(xm),
+             am = Ym.getSetting(xm, "hideNameSeed");
+           void 0 !== Qm && void 0 !== am && null !== am && mm.set(Qm, am)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L743-L927` → after: `L111-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L111-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L111-L123) · [Before (L743-L927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L743-L927)

```diff
-       }), [hh, bh, Bh, kh]), {
-         spaceRef: Vh,
-         closing: Oh,
-         release: vh,
-         onShelvesScroll: Zh
-       }
-     }
- 
-     function ob(hh, bh, Bh) {
-       const xh = [...hh];
-       return Bh < xh.length ? [xh[bh], xh[Bh]] = [xh[Bh], xh[bh]] : xh.push(...xh.splice(bh, 1)), xh
-     }
- 
-     function Wb(hh, bh, Bh) {
-       let xh;
-       if ("shelf" === bh.from) {
- ... (169 more removed lines; see GitHub link above)
+         am.e.replaceAll(mm)
+       }(), Fm({
+         kind: "roster",
+         members: ym,
+         settings: Km
+       })
+     })), (0, gm.k)(Om.F, (mm => {
+       const xm = (0, nm.f)(Om.F, mm);
+       if (void 0 !== xm) {
+         for (const {
+             LQ: mm,
+             CQ: Qm,
+             RQ: am
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L929-L1050` → after: `L125-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L125-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L125-L128) · [Before (L929-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L929-L1050)

```diff
-         },
-         Ch = hh => {
-           const bh = function(hh, bh) {
-             switch (bh.type) {
-               case "press": {
-                 if ("idle" !== hh.phase) return Cb(hh, lb);
-                 const {
-                   pointerId: Bh,
-                   x: xh,
-                   y: Vh
-                 } = bh;
-                 return Cb({
-                   phase: "pending",
-                   pointerId: Bh,
-                   startX: xh,
-                   startY: Vh,
- ... (106 more removed lines; see GitHub link above)
+           of xm) cm[mm] = {
+           ...cm[mm],
+           [Qm]: am
+         };
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1052` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L130-L131) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1052)

```diff
-           type: "cancel"
+           kind: "cosmetics",
+           updates: xm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1065-L1669` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L134-L137) · [Before (L1065-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1065-L1669)

```diff
-     }
- 
-     function ab(hh, bh, Bh) {
-       const [Vh, kh] = (0, xh.useState)(null), [Oh, vh] = (0, xh.useState)(null), [Zh, Rh] = (0, xh.useState)((() => window.matchMedia("(pointer: fine)").matches)), nh = (0, xh.useRef)(void 0), oh = (0, xh.useCallback)((() => {
-         clearTimeout(nh.current), kh(null), vh(null)
-       }), []), Wh = function(hh, bh) {
-         const Bh = (0, xh.useRef)(bh);
-         Bh.current = bh;
-         const Vh = (0, xh.useRef)(null),
-           kh = (0, xh.useCallback)((() => {
-             var hh;
-             null === (hh = Vh.current) || void 0 === hh || hh.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, xh.useEffect)((() => kh), [kh]);
- ... (589 more removed lines; see GitHub link above)
+     })), (0, gm.e)((() => {
+       Ym.clear(), cm = {}, am.e.clear(), Fm({
+         kind: "reset",
+         resume: !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1671-L1711` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L139-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L139-L142) · [Before (L1671-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1671-L1711)

```diff
-     }));
- 
-     function fh(hh) {
-       let {
-         view: bh
-       } = hh;
-       const {
-         t: Bh,
-         selectedLanguage: xh
-       } = (0, Oh.D)(), Vh = null === bh.unlockedAt;
-       return (0, Wh.jsxs)(vh.c, {
-         level: 2,
-         surface: Vh ? "panel" : "card",
-         className: kh()("AchievementRow", {
-           Locked: Vh
-         }),
- ... (25 more removed lines; see GitHub link above)
+     })), (0, gm.i)((() => {
+       Ym.clear(), Fm({
+         kind: "reset",
+         resume: !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1713-L1809` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L144) · [Before (L1713-L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1713-L1809)

```diff
-     }
-   },
-   44951: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => nh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(42090),
-       Oh = Bh(1467),
-       vh = Bh(1835),
-       Zh = Bh(42561),
-       Rh = Bh(1364);
- 
-     function nh(hh) {
-       let {
- ... (81 more removed lines; see GitHub link above)
+     }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1811-L1814` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L146-L148) · [Before (L1811-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1811-L1814)

```diff
-   44966: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => oh,
-       c: () => nh
+   55930: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       packetTapSource: () => em
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1816-L1821` → after: `L150-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L150-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L150-L156) · [Before (L1816-L1821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1816-L1821)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1965),
-       kh = Bh(1391),
-       Oh = Bh(42568);
-     let vh = 0;
-     const Zh = new Set;
+     var am = Qm(2724),
+       Xm = Qm(44376),
+       Om = Qm(8514),
+       nm = Qm(44746),
+       gm = Qm(42310),
+       Ym = Qm(16),
+       cm = (Qm(1747), Qm(42745), Qm(8528));
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1824-L1850` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L159-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L159-L177) · [Before (L1824-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1824-L1850)

```diff
-       vh = hh;
-       for (const bh of Zh) bh()
-     }
- 
-     function nh() {
-       const [hh, bh] = (0, xh.useState)(vh > 0);
-       return (0, xh.useEffect)((() => {
-         const hh = () => {
-           bh(vh > 0)
-         };
-         return hh(), Zh.add(hh), () => {
-           Zh.delete(hh)
-         }
-       }), []), hh
-     }
-     async function oh(hh) {
- ... (11 more removed lines; see GitHub link above)
+       const xm = mm.host(),
+         Qm = [],
+         am = [NaN, NaN, NaN];
+       let Om = Number.MAX_SAFE_INTEGER,
+         nm = !1;
+       if (null !== xm && void 0 !== xm && xm.isCoreRunning)
+         if (xm.api.readPosition(xm.api.localId, am)) {
+           nm = xm.chunks.isLoaded(am[0], am[1], am[2]);
+           const mm = xm.api.apiView;
+           Om = Math.max(Math.abs(Xm.u.localVel(mm, 0, 0)), Math.abs(Xm.u.localVel(mm, 0, 1)), Math.abs(Xm.u.localVel(mm, 0, 2))), nm || Qm.push("the player's chunk isn't stored")
+         } else Qm.push("the local player hasn't spawned");
+       else Qm.push("no game session");
+       const gm = mm.header();
+       let Km = !0;
+       if (mm.rendererBound()) {
+         var ym, em;
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1852-L1865` → after: `L179-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L179-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L179-L190) · [Before (L1852-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1852-L1865)

```diff
-     }
-   },
-   45012: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Oh,
-       f: () => kh
-     });
-     var xh = Bh(5049);
- 
-     function Vh(hh, bh) {
-       let Bh = 0;
-       for (const kh in hh.unlocks) {
-         var Vh;
-         (null === (Vh = (0, xh.q)(kh)) || void 0 === Vh ? void 0 : Vh.scope) === bh && Bh++
+       const Fm = nm ? 0 : 1;
+       return {
+         gameState: Ym.e.get("gameState"),
+         playerChunkReady: nm,
+         pendingChunks: Fm,
+         pendingByQueue: {
+           playerChunk: Fm
+         },
+         sceneReady: Km,
+         notReady: Qm,
+         playerPosition: am,
+         playerSpeed: Om
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1871-L2063` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L204-L206) · [Before (L1871-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L1871-L2063)

```diff
-       const {
-         creatorSet: bh
-       } = hh, Bh = [];
-       if (bh) {
-         const {
-           scope: kh,
-           name: Oh
-         } = bh.game, vh = bh.achievements.map((bh => {
-           const Bh = (0, xh.i)(kh, bh.id),
-             Vh = Object.hasOwn(hh.unlocks, Bh) ? hh.unlocks[Bh] : null,
-             Oh = Object.hasOwn(hh.counters, Bh) ? hh.counters[Bh] : 0;
-           return {
-             key: Bh,
-             scope: kh,
-             id: bh.id,
-             title: bh.title,
- ... (177 more removed lines; see GitHub link above)
+       const xm = () => {
+           const mm = (0, gm.g)();
+           return null !== mm && void 0 !== mm && mm.isCoreRunning ? mm : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2065-L2073` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L208) · [Before (L2065-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2065-L2073)

```diff
-         Th = async hh => {
-           if (hh.length > 0) {
-             const Bh = await bh.claim(hh);
-             Wh((hh => ({
-               ...hh,
-               claimed: [...hh.claimed, ...Bh]
-             })))
-           }
-         };
+         Qm = [0, 0, 0];
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2075-L2078` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L210-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L210-L221) · [Before (L2075-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2075-L2078)

```diff
-         snapshot: oh,
-         saveShowcase: async hh => {
-           const Bh = await bh.saveShowcase(hh);
-           Wh((hh => ({
+         loadState: () => {
+           const Qm = Km({
+               host: gm.g,
+               ...mm
+             }),
+             am = xm(),
+             [Om, nm, Ym] = Qm.playerPosition;
+           let cm = 0;
+           if (am && Number.isFinite(Om) && Number.isFinite(nm) && Number.isFinite(Ym))
+             for (const [mm, xm, gm] of ym) am.chunks.isLoaded(Om + mm * Xm.I, nm + xm * Xm.I, Ym + gm * Xm.I) || cm++;
+           else cm = 1;
+           return {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2080-L2081` → after: `L223-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L223-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L223-L233) · [Before (L2080-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2080-L2081)

```diff
-             showcase: Bh
-           })))
+             pendingChunks: cm,
+             pendingByQueue: {
+               ...Qm.pendingByQueue,
+               toRequest: cm,
+               pending: 0
+             }
+           }
+         },
+         ticksRun: () => {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = mm.header()) || void 0 === Qm ? void 0 : Qm.tickIndex) && void 0 !== xm ? xm : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2083-L2087` → after: `L235-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L235-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L235-L242) · [Before (L2083-L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2083-L2087)

```diff
-         claims: {
-           claim: Th,
-           claimAll: () => {
-             var hh;
-             return Th(null !== (hh = null === oh || void 0 === oh ? void 0 : oh.claimable) && void 0 !== hh ? hh : [])
+         pose: () => {
+           const mm = xm();
+           if (null === mm || void 0 === mm || !mm.api.readPosition(mm.api.localId, Qm)) return null;
+           const am = mm.api.apiView;
+           return {
+             p: [Qm[0], Qm[1], Qm[2]],
+             h: Xm.u.heading(am, 0),
+             pi: Xm.u.pitch(am, 0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2135-L2141` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L245-L249) · [Before (L2135-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2135-L2141)

```diff
-         mh = hh => {
-           var bh;
-           const xh = Bh.current,
-             Vh = Rh.current.get(hh);
-           void 0 !== Vh && (!0 !== (null === (bh = Xh.current) || void 0 === bh ? void 0 : bh.call(Xh, Vh)) && (null === Vh.previousElementSibling ? xh.scrollTop = 0 : Vh.scrollIntoView({
-             block: "start"
-           })), Th.current = xh.scrollTop)
+         eye: () => {
+           const mm = xm();
+           if (!mm) return null;
+           const Qm = mm.api.apiView;
+           return [Xm.u.Amm(Qm, 0, 0), Xm.u.Amm(Qm, 0, 1), Xm.u.Amm(Qm, 0, 2)]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2143-L2144` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L251-L253) · [Before (L2143-L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2143-L2144)

```diff
-         wh = () => {
-           null !== Wh.current && mh(Wh.current)
+         look: mm => {
+           const Qm = xm();
+           return !!Qm && (Qm.clientApi.turnCamera([mm[0], mm[1], mm[2]], 0), !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2146-L2158` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L255-L258) · [Before (L2146-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2146-L2158)

```diff
-         lh = () => {
-           const hh = Bh.current,
-             xh = hh.getBoundingClientRect().top,
-             Vh = bh.map((hh => {
-               var bh, Bh;
-               return (null !== (bh = null === (Bh = Rh.current.get(hh)) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect().top) && void 0 !== bh ? bh : 1 / 0) - xh
-             })),
-             kh = null === vh && hh.scrollTop + hh.clientHeight >= hh.scrollHeight - 1;
-           th(bh[function(hh, bh) {
-             if (bh) return hh.length - 1;
-             const Bh = hh.findLastIndex((hh => hh <= 1));
-             return Math.max(0, Bh)
-           }(Vh, kh)])
+         move: mm => {
+           var Qm;
+           const am = xm();
+           return null !== (Qm = null === am || void 0 === am ? void 0 : am.padMove(mm.x, mm.y, mm.speed, mm.headingOffset, mm.padBits, 0)) && void 0 !== Qm && Qm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2160-L2179` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L260-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L260-L262) · [Before (L2160-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2160-L2179)

```diff
-         Ch = () => {
-           null !== Wh.current && (Kh(null), lh())
-         };
-       (0, xh.useLayoutEffect)((() => {
-         null === Wh.current || bh.includes(Wh.current) || Ch()
-       })), (0, xh.useLayoutEffect)((() => {
-         const hh = Wh.current;
-         null !== hh && (null === vh || bh.indexOf(vh) < bh.indexOf(hh)) && mh(hh)
-       }), [Oh]), (0, xh.useEffect)((() => {
-         const hh = new ResizeObserver(wh);
-         return hh.observe(Bh.current), hh.observe(Vh.current), () => {
-           hh.disconnect()
-         }
-       }), []);
-       const ih = (0, xh.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         blockAt: (mm, Qm, am) => {
+           const Xm = xm();
+           return Xm ? Xm.chunks.qY(mm, Qm, am) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2181-L2186` → after: `L264-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L264-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L264-L268) · [Before (L2181-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2181-L2186)

```diff
-         placeHeld: wh,
-         sectionRef: hh => {
-           let bh = ih.current.get(hh);
-           return void 0 === bh && (bh = bh => {
-             bh ? Rh.current.set(hh, bh) : Rh.current.delete(hh)
-           }, ih.current.set(hh, bh)), bh
+         roomPlayers: () => nm.e.ids().length,
+         otherPlayerNames: () => {
+           var mm;
+           const Qm = null === (mm = xm()) || void 0 === mm ? void 0 : mm.api.localId;
+           return nm.e.ids().filter((mm => +mm !== Qm)).map((mm => nm.e.getName(mm))).filter((mm => !!mm))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L2188-L2201` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/352.js#L270-L273) · [Before (L2188-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/352.js#L2188-L2201)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === Wh.current ? lh() : Math.abs(Bh.current.scrollTop - Th.current) > 1 && Ch()
-           },
-           onClick: hh => {
-             var bh;
-             null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
-           },
-           onFocus: hh => {
-             var bh;
-             const Bh = null === Wh.current ? null : Rh.current.get(Wh.current);
-             !Bh || Bh.contains(hh.target) || null !== (bh = kh.current) && void 0 !== bh && bh.contains(hh.target) || Ch()
-           }
-         }
+         clientOption: mm => am.d.values[mm],
+         onTicks: mm => (0, Om.r)((xm => {
+           xm > 0 && mm()
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   45020: (hh, bh, Bh) => {
+   44795: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L9)

```diff
-       AchievementsMenuBody: () => ph,
-       AchievementsTabCount: () => lh,
-       AchievementsTabShown: () => Qh,
-       default: () => ih
+       iconPackKib: () => em,
+       loadIconPack: () => Ym,
+       packedBlockTexture: () => Km,
+       packedItemSprite: () => ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L11-L29` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L15) · [Before (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L29)

```diff
-     Bh(42515);
-     var xh = Bh(52),
-       Vh = Bh(429),
-       kh = Bh(1334),
-       Oh = Bh(1467),
-       vh = Bh(1950),
-       Zh = Bh(44890),
-       Rh = Bh(44888),
-       nh = Bh(44978),
-       oh = Bh(44996),
-       Wh = Bh(44951),
-       Th = Bh(45002),
-       Hh = Bh(44958),
-       th = Bh(42568),
-       fh = Bh(45023),
-       Xh = Bh(39554),
- ... (3 more removed lines; see GitHub link above)
+     let am = null,
+       Xm = null,
+       Om = null;
+     const nm = new Map,
+       gm = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L32-L46` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L18-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L18-L43) · [Before (L32-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L32-L46)

```diff
-       var hh, bh;
-       const {
-         t: Bh,
-         selectedLanguage: xh
-       } = (0, Oh.D)(), {
-         claimable: Vh
-       } = (0, Rh.d)(), kh = (0, Rh.g)(), vh = (0, th.usePlayerAchievements)(kh ? null : Hh.d), Zh = (0, Hh.g)("loaded" === vh.status ? vh.response : null, null), nh = kh ? Vh.length : null !== (hh = null === (bh = Zh.snapshot) || void 0 === bh ? void 0 : bh.claimable.length) && v … [truncated]
-       return 0 === nh ? null : (0, mh.jsx)("span", {
-         className: "AchievementsTabCount",
-         role: "img",
-         "aria-label": Bh("achievements:toClaim", {
-           count: nh.toLocaleString(oh)
-         }),
-         children: nh > wh ? `${wh.toLocaleString(oh)}+` : nh.toLocaleString(oh)
-       })
+       const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return Om ??= (async () => {
+         const xm = await fetch(`${Qm.p}${mm}`, {
+           priority: "low"
+         });
+         if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
+         const Om = await xm.blob(),
+           nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           gm = JSON.parse(await Om.slice(4, 4 + nm).text());
+         let Ym = 4 + nm;
+         const cm = mm => {
+             const xm = new Map;
+             for (const [Qm, am] of mm) xm.set(Qm, {
+               start: Ym,
+               end: Ym + am
+             }), Ym += am;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L59-L82` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L46-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L46-L63) · [Before (L59-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L59-L82)

```diff
-     function ih() {
-       const hh = (0, Rh.d)(),
-         bh = !0 === hh.hidden;
-       (0, xh.useEffect)((() => {
-         bh && kh.f.openPage(Vh.o.SETTINGS)
-       }), [bh]);
-       const Bh = (0, Rh.g)(),
-         Oh = (0, Th.f)(),
-         [Zh] = (0, xh.useState)(fh.g);
-       (0, xh.useEffect)((() => {
-         (0, vh.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, fh.e)()
-       }), []);
-       const nh = (0, th.usePlayerAchievements)(Bh ? null : Hh.d),
-         oh = (0, Hh.g)("loaded" === nh.status ? nh.response : null, Hh.b);
- ... (8 more removed lines; see GitHub link above)
+     function cm(mm, xm, Qm) {
+       if (null === Qm) return null;
+       const Om = `${mm}/${xm}`;
+       if (null === am || null === Xm) return gm.add(Om), Qm;
+       const Ym = nm.get(Om);
+       if (void 0 !== Ym) return Ym;
+       const cm = Xm[mm].get(xm);
+       if (void 0 === cm || gm.has(Om)) return Qm;
+       const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
+       return nm.set(Om, Km), Km
+     }
+ 
+     function Km(mm, xm) {
+       return cm("blocks", mm, xm)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L86-L189` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/353.js#L67) · [Before (L86-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/353.js#L86-L189)

```diff
-       const {
-         t: hh
-       } = (0, Oh.D)();
-       return (0, mh.jsx)(Xh.d, {
-         className: "AchievementsMenu",
-         children: (0, mh.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, mh.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: (0, mh.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: hh("achievements:loadFailed")
-             })
-           })
-         })
-       })
- ... (88 more removed lines; see GitHub link above)
+       return null === am ? 0 : Math.round(am.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   45031: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       BloxdInformation: () => Hh
+   44945: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Bx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L13` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L20) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L13)

```diff
-     var xh = Bh(7724),
-       Vh = Bh(1467),
-       kh = Bh(52),
-       Oh = Bh(87),
-       vh = Bh(1924),
-       Zh = Bh(810),
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(1349),
+       nm = Qm.n(Om),
+       gm = Qm(5268),
+       Ym = Qm(42465),
+       cm = Qm(1469),
+       Km = Qm(39549),
+       ym = Qm(2325),
+       em = Qm(44947),
+       Fm = Qm(44875),
+       bm = Qm(1934),
+       Vm = Qm(1809),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L15-L17` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L22-L26) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L15-L17)

```diff
-       nh = Bh(1364);
-     const oh = (0, kh.lazy)((() => Promise.all([Bh.e(192), Bh.e(712)]).then((() => Bh(10785))))),
-       Wh = (0, kh.lazy)((() => Bh.e(195).then((() => Bh(10803)))));
+       um = Qm(44953),
+       Pm = Qm(44864),
+       tm = Qm(428),
+       Jm = Qm(123);
+     const Am = 5;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L19` → after: `L28-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L28-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L28-L74) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L19)

```diff
-     function Th() {
+     function Zm(mm, xm) {
+       return null !== xm && mm.achName.toLowerCase() === xm.toLowerCase()
+     }
+     var km = Qm(3947),
+       om = Qm(3780),
+       Sm = Qm(1394),
+       Tm = Qm(2196),
+       rm = Qm(44955),
+       dm = Qm(1375);
+ 
+     function sm(mm) {
+       let {
+         friends: xm,
+         achievementKey: Qm,
+         companion: Xm
+       } = mm;
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L21-L52` → after: `L76-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L76-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L76-L142) · [Before (L21-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L21-L52)

```diff
-         className: "LegalText",
-         children: [(0, nh.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, nh.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, nh.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, nh.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, nh.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
-         }), (0, nh.jsx)("h3", {
- ... (16 more removed lines; see GitHub link above)
+         className: "AchievementFriendsLine",
+         children: [(0, dm.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, dm.jsx)(Dm.d, {
+             name: "user-group"
+           }), Gm(Om, om.toLocaleString(gm.code), 1 === om, Vm.others)]
+         }), tm.length > 0 && (0, dm.jsxs)("span", {
+           className: nm()("AchievementFriendsLineNames", {
+             AchievementFriendsLineEveryone: null !== Pm
+           }),
+           children: [tm.map((mm => (0, dm.jsx)(fm, {
+             friend: mm
+           }, mm.achName))), km > 0 && (0, dm.jsx)("button", {
+             type: "button",
+             className: "AchievementFriendsLineMore",
+             disabled: em === Qm,
+ ... (51 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L54-L58` → after: `L144-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L144-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L144-L203) · [Before (L54-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L54-L58)

```diff
-         }), (0, nh.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, nh.jsx)("p", {
-           children: (0, nh.jsx)("b", {
-             children: "Q: What is out of scope?"
+         },
+         children: xm.achName
+       })
+     }
+ 
+     function hm(mm) {
+       return {
+         isError: !1,
+         name: mm.achName,
+         urlId: mm.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: tm.b,
+         location: {
+           status: "offline"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L60-L71` → after: `L205-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L205-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L205-L235) · [Before (L60-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L60-L71)

```diff
-         }), (0, nh.jsxs)("p", {
-           children: ["A:", (0, nh.jsxs)("ul", {
-             children: [(0, nh.jsx)("li", {
-               children: "Social engineering / phishing"
-             }), (0, nh.jsx)("li", {
-               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
-             }), (0, nh.jsx)("li", {
-               children: "Use of stolen credentials"
-             }), (0, nh.jsx)("li", {
-               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
-             }), (0, nh.jsx)("li", {
-               children: "Non-security related bugs - please report in #report-a-bug in our discord"
+         }), (0, dm.jsxs)("div", {
+           ref: fm,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, dm.jsx)(Um.e, {
+             className: "AchievementCabinetDetailIcon",
+             scope: tm.scope,
+             id: tm.id,
+             locked: Am,
+             hidden: tm.hidden
+           }), (0, dm.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, dm.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, Bm.G)(em, tm)
+             }), (0, dm.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L74-L79` → after: `L238-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L238-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L238-L282) · [Before (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L74-L79)

```diff
-         }), (0, nh.jsx)("p", {
-           children: (0, nh.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, nh.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         }), (Zm || null !== om) && (0, dm.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [Zm, null !== om && (0, dm.jsx)(Wm, {
+             text: om
+           })]
+         }), (0, dm.jsx)(Mm, {
+           view: tm
+         }), Sm && (0, dm.jsx)(Em.c, {
+           rarity: Sm
+         }), null !== tm.companion && (0, dm.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, dm.jsx)(Dm.d, {
+             name: "user-group"
+           }), em("achievements:earnedWith", {
+             name: tm.companion
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L84` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L287-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L287-L290) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L84)

```diff
-     function Hh() {
+     function Mm(mm) {
+       let {
+         view: xm
+       } = mm;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L86-L94` → after: `L292-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L292-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L292-L378) · [Before (L86-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L86-L94)

```diff
-         t: hh
-       } = (0, Vh.D)(), [bh, Bh] = (0, kh.useState)("partnersAndCredits"), Hh = {
-         partnersAndCredits: {
-           title: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits"),
-           content: (0, nh.jsxs)(nh.Fragment, {
-             children: [(0, nh.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: Oh.featureFlags.usePartnerLinks ? hh("homePage:partnersAndCredits") : hh("homePage:credits")
-             }), Oh.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+         t: Qm,
+         selectedLanguage: am
+       } = (0, cm.A)();
+       return null !== xm.unlockedAt ? (0, dm.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: xm.undated ? Qm("achievements:earned") : Qm("achievements:unlockedOn", {
+           date: (0, Bm.e)(am.code, xm.unlockedAt)
+         })
+       }) : xm.hidden ? (0, dm.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: Qm("achievements:secretProgress")
+       }) : xm.progress && (0, dm.jsx)(Im.d, {
+         value: xm.progress.value,
+         target: xm.progress.target
+       })
+     }
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L96-L103` → after: `L380-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L380-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L380-L411) · [Before (L96-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L96-L103)

```diff
-         },
-         bloxdIngameRules: {
-           title: hh("homePage:bloxdIngameRules"),
-           content: (0, nh.jsxs)(nh.Fragment, {
-             children: [(0, nh.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: hh("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         })
+       })
+     }
+ 
+     function jm(mm) {
+       let {
+         badge: xm,
+         snapshot: Qm,
+         save: Xm
+       } = mm;
+       const {
+         t: Om
+       } = (0, cm.A)(), [nm, gm] = (0, am.useState)(!1), Km = (0, wm.d)(), [ym, em] = (0, am.useState)(null), um = mm => (0, Fm.c)(xm, mm), Pm = Qm.showcase.some(um), tm = !Pm && Qm.showcase.length >= Ym.g;
+       return (0, dm.jsxs)(dm.Fragment, {
+         children: [(0, dm.jsx)(Vm.g, {
+           tooltipInner: Om("achievements:showcaseFull"),
+ ... (16 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L106-L110` → after: `L448-L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L448-L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L448-L578) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L106-L110)

```diff
-         privacyPolicy: {
-           title: hh("homePage:privacyPolicy"),
-           content: (0, nh.jsx)(kh.Suspense, {
-             fallback: (0, nh.jsx)(xh.c, {}),
-             children: (0, nh.jsx)(oh, {})
+         children: [(0, dm.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, dm.jsx)(Um.e, {
+             scope: em.scope,
+             id: em.id,
+             locked: null === em.unlockedAt,
+             hidden: em.hidden,
+             lockBadge: !1
+           }), Dm && (0, dm.jsx)("span", {
+             className: nm()("AchievementCabinetBadgeClaim", {
+               Here: Dm.here
+             })
+           }), gm && (0, dm.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, Bm.F)(Km, ym.code, gm)
+           }), bm && (0, dm.jsx)("span", {
+ ... (115 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L112-L117` → after: `L580-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L580-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L580-L634) · [Before (L112-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L112-L117)

```diff
-         },
-         termsOfService: {
-           title: hh("homePage:termsOfService"),
-           content: (0, nh.jsx)(kh.Suspense, {
-             fallback: (0, nh.jsx)(xh.c, {}),
-             children: (0, nh.jsx)(Wh, {})
+         }), xm.map((mm => {
+           var xm;
+           let {
+             set: Ym,
+             badges: cm
+           } = mm;
+           return (0, dm.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [Ym && (0, dm.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, Bm.y)(nm, Ym.scope)
+             }), (0, dm.jsx)(pm.e, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: cm.map((mm => {
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L120-L122` → after: `L682-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L682-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L682-L741) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L120-L122)

```diff
-         securityExploitBounties: {
-           title: hh("homePage:securityExploitBounties"),
-           content: (0, nh.jsx)(Th, {})
+         children: (0, dm.jsx)(Dm.d, {
+           name: xm < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+     var Xx = Qm(44964);
+     const Ox = "Held";
+ 
+     function nx(mm) {
+       return mm.classList.contains(Ox)
+     }
+ 
+     function gx(mm) {
+       mm.classList.remove(Ox), mm.style.flexBasis = ""
+     }
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L125-L131` → after: `L787-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L787-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L787-L1184) · [Before (L125-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L125-L131)

```diff
-       return (0, nh.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, nh.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(Hh).map((xh => (0, nh.jsx)(vh._, {
-             active: bh === xh,
-             onClick: () => {
+ 
+     function Zx(mm, xm) {
+       return {
+         state: mm,
+         effect: xm
+       }
+     }
+ 
+     function kx(mm) {
+       return Zx(Jx, "dragging" === mm.phase ? {
+         type: "cancel"
+       } : "pending" === mm.phase ? {
+         type: "release"
+       } : Ax)
+     }
+ 
+ ... (382 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L133-L142` → after: `L1186-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L1186-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L1186-L1333) · [Before (L133-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L133-L142)

```diff
-             },
-             children: hh(Hh[xh].title)
-           }, xh))), Oh.featureFlags.usePartnerLinks && (0, nh.jsx)(nh.Fragment, {
-             children: (0, nh.jsxs)(vh._, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, nh.jsx)(Rh.b, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+             }))
+           },
+           onDragEnd: ym
+         })), [Pm, Ym, um, ym]),
+         Jm = (0, am.useMemo)((() => {
+           const mm = new WeakMap;
+           return xm => {
+             let Qm = mm.get(xm);
+             return void 0 === Qm && (Qm = tm({
+               from: "shelf",
+               badge: xm
+             }), mm.set(xm, Qm)), Qm
+           }
+         }), [tm]);
+       return {
+         shelfBadge: mm => null !== xm && null !== mm.face.unlockedAt ? Jm(mm) : void 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L145-L147` → after: `L1407-L1415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR1407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L1407-L1415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L1407-L1415) · [Before (L145-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L145-L147)

```diff
-         }), (0, nh.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: Hh[bh].content
+         });
+       return (0, dm.jsxs)("div", {
+         ref: Zm,
+         className: nm()("AchievementCabinetView", {
+           SheetOpen: qm && null !== gx
+         }),
+         children: [!bm && (0, dm.jsx)(Qx, {
+           tabs: vx,
+           onPick: yx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L149-L150` → after: `L1417-L1493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR1417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L1417-L1493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/354.js#L1417-L1493) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/354.js#L149-L150)

```diff
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", Zh.siteUsed, " | SubSiteUsed: ", Zh.subsiteUsed]
+           className: "AchievementCabinetPanes",
+           children: [(0, dm.jsxs)("div", {
+             ...Em.off(),
+             ref: Jm,
+             className: "AchievementCabinetShelvesColumn",
+             children: [sm && ex, (0, dm.jsx)("div", {
+               ...cx.scrollerProps,
+               onScroll: () => {
+                 ax.onShelvesScroll(), cx.scrollerProps.onScroll()
+               },
+               ref: Pm,
+               className: nm()("AchievementCabinetShelves", {
+                 MoreBelow: fm
+               }),
+               children: (0, dm.jsxs)("div", {
+                 ref: tm,
+ ... (61 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   45035: (hh, bh, Bh) => {
+   44972: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       blankPhotoCode: () => Zh,
-       reportBlankPhoto: () => Rh
+       AchievementsMenuBody: () => rm,
+       AchievementsTabCount: () => Am,
+       AchievementsTabShown: () => Sm,
+       default: () => km
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L13` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L29) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/355.js#L9-L13)

```diff
-     var xh = Bh(2419),
-       Vh = Bh(1594),
-       kh = Bh(87),
-       Oh = Bh(944),
-       vh = Bh(7361);
+     Qm(42402);
+     var am = Qm(54),
+       Xm = Qm(454),
+       Om = Qm(1351),
+       nm = Qm(1469),
+       gm = Qm(1969),
+       Ym = Qm(44834),
+       cm = Qm(44831),
+       Km = Qm(44945),
+       ym = Qm(44953),
+       em = Qm(44917),
+       Fm = Qm(44955),
+       bm = Qm(44926),
+       Vm = Qm(42472),
+       Dm = Qm(44975),
+       um = Qm(39542),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L15-L16` → after: `L31-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L31-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/355.js#L31-L82) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/355.js#L15-L16)

```diff
-     function Zh(hh, bh, Bh, xh, Vh) {
-       return `${hh}-${bh}-${null===Bh?"noloss":Bh>=xh?"loss_photo":`loss_${(0,vh.g)(xh-Bh)}`}-${Vh}`
+     function Am() {
+       var mm, xm;
+       const {
+         t: Qm,
+         selectedLanguage: am
+       } = (0, nm.A)(), {
+         claimable: Xm
+       } = (0, cm.f)(), Om = (0, cm.i)(), gm = (0, Vm.usePlayerAchievements)(Om ? null : bm.d), Ym = (0, bm.e)("loaded" === gm.status ? gm.response : null, null), Km = Om ? Xm.length : null !== (mm = null === (xm = Ym.snapshot) || void 0 === xm ? void 0 : xm.claimable.length) && v … [truncated]
+       return 0 === Km ? null : (0, tm.jsx)("span", {
+         className: "AchievementsTabCount",
+         role: "img",
+         "aria-label": Qm("achievements:toClaim", {
+           count: Km.toLocaleString(ym)
+         }),
+         children: Km > Jm ? `${Jm.toLocaleString(ym)}+` : Km.toLocaleString(ym)
+       })
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L19-L24` → after: `L85-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L85-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/355.js#L85-L189) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/355.js#L19-L24)

```diff
-     function Rh(hh, bh, Bh, vh) {
-       var Rh, nh;
-       const oh = (0, kh.getOperatingSystem)(),
-         Wh = "ios" === oh ? `ios_${(0,Oh.e)()}` : oh,
-         Th = Zh(null !== (Rh = null === (nh = (0, Vh.Jb)().gameRender()) || void 0 === nh ? void 0 : nh.renderer) && void 0 !== Rh ? Rh : "unknown", Wh, vh, Bh, bh);
-       (0, xh.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${hh} times on ${(0,kh.getBrowserName)()}, then ${bh}`), Th)
+     function om() {
+       const {
+         t: mm
+       } = (0, nm.A)();
+       return (0, tm.jsx)(um.d, {
+         className: "AchievementsMenu",
+         children: (0, tm.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, tm.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, tm.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: mm("achievements:loadFailed")
+             })
+           })
+         })
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   45694: (hh, bh, Bh) => {
+   44981: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => ih,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => fh,
-       chromiumMajorOf: () => mh,
-       pageGpuClass: () => wh,
-       resetStaleWebGpuOff: () => Ch,
-       scheduleWebGpuOffReset: () => Qh,
-       webGpuOffResetSkip: () => Kh
+       BloxdInformation: () => bm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L14-L42` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L17) · [Before (L14-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L14-L42)

```diff
-     var xh = Bh(429),
-       Vh = Bh(2218),
-       kh = Bh(925),
-       Oh = Bh(87),
-       vh = Bh(810),
-       Zh = Bh(777),
-       Rh = Bh(785),
-       nh = Bh(34),
-       oh = Bh(765),
-       Wh = Bh(6528),
-       Th = Bh(1020),
-       Hh = Bh(1018),
-       th = Bh(42209);
-     const fh = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
- ... (13 more removed lines; see GitHub link above)
+     var am = Qm(7907),
+       Xm = Qm(1469),
+       Om = Qm(54),
+       nm = Qm(89),
+       gm = Qm(1934),
+       Ym = Qm(822),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = (0, Om.lazy)((() => Promise.all([Qm.e(193), Qm.e(714)]).then((() => Qm(10970))))),
+       em = (0, Om.lazy)((() => Qm.e(196).then((() => Qm(10988)))));
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L44-L86` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L19-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L19-L81) · [Before (L44-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L44-L86)

```diff
-     function Kh(hh) {
-       if (hh.override()) return "override";
-       if (hh.heldBack()) return "webgl_holdback";
-       const bh = hh.os();
-       if ("ios" === bh) return "ios";
-       if ("windows" === bh) {
-         const bh = hh.chromiumMajor();
-         if (null !== bh && bh <= Xh) return "win_old_chromium"
-       }
-       if (!0 === hh.stored(oh.S)) return "intel_gen9";
-       const Bh = hh.stored(oh.U);
-       if (!0 === Bh || hh.oldIntelSeen()) return "old_intel";
-       const xh = hh.stored(oh.P);
-       if ("string" === typeof xh || !0 === xh) return "gpu_class_verdict";
-       if (!0 === hh.stored(oh._)) return "webgl_family";
-       const Vh = hh.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function Fm() {
+       return (0, Km.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Km.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, Km.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, Km.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, Km.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, Km.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L90-L110` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L85-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L85-L95) · [Before (L90-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L90-L110)

```diff
-       var hh;
-       const bh = (0, Zh.o)();
-       return "windows" === (0, Oh.getOperatingSystem)() ? null === bh ? null : (0, kh.q)(bh) : (0, kh.p)(null !== (hh = null === bh || void 0 === bh ? void 0 : bh.vendor) && void 0 !== hh ? hh : "")
-     }
-     const lh = 2592e6;
- 
-     function Ch() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, th.N)(),
-           heldBack: () => Th.e,
-           os: Oh.getOperatingSystem,
-           chromiumMajor: () => {
-             var hh;
-             const bh = null === (hh = navigator.userAgentData) || void 0 === hh ? void 0 : hh.brands;
-             return mh(navigator.userAgent, bh)
-           },
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, Xm.A)(), [xm, Qm] = (0, Om.useState)("partnersAndCredits"), bm = {
+         partnersAndCredits: {
+           title: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits"),
+           content: (0, Km.jsxs)(Km.Fragment, {
+             children: [(0, Km.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits")
+             }), nm.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L112-L129` → after: `L97-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L97-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L97-L122) · [Before (L112-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L112-L129)

```diff
-         bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Bh = nh.e.getItem(xh.Vc);
-       if (null !== Bh) return function(hh, bh) {
-         if ("object" !== typeof hh || null === hh) return null;
-         const {
-           at: Bh,
-           reset: xh
-         } = hh;
-         if (!0 !== xh || "number" !== typeof Bh || !Number.isFinite(Bh) || bh - Bh >= lh) return null;
-         return `after:${(0,Hh.h)(bh-Bh)}`
-       }(Bh, bh);
-       const Vh = !1 === nh.e.getItem(xh.Nc) && "nostamp" === (0, Hh.i)(!1, bh);
-       if (Vh) {
-         let bh;
-         try {
-           bh = Kh(hh)
- ... (2 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: mm("homePage:bloxdIngameRules"),
+           content: (0, Km.jsxs)(Km.Fragment, {
+             children: [(0, Km.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: mm("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+           })
+         },
+         privacyPolicy: {
+           title: mm("homePage:privacyPolicy"),
+           content: (0, Km.jsx)(Om.Suspense, {
+             fallback: (0, Km.jsx)(am.d, {}),
+             children: (0, Km.jsx)(ym, {})
+           })
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L139-L155` → after: `L125-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L125-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/356.js#L125-L152) · [Before (L139-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/356.js#L139-L155)

```diff
-       return nh.e.setItem(xh.Vc, kh), Vh ? "reset" : null
-     }
-     const ih = 2e4;
-     let Yh = !1;
- 
-     function Qh() {
-       Yh || (Yh = !0, setTimeout((() => {
-         try {
-           const hh = Ch();
-           null !== hh && (0, Vh.h)({
-             id: "device.webgpu_off_reset",
-             value: hh
-           })
-         } catch (hh) {
-           console.error("The WebGPU setting's off reset failed", hh)
-         }
- ... (1 more removed lines; see GitHub link above)
+       return (0, Km.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, Km.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(bm).map((am => (0, Km.jsx)(gm._, {
+             active: xm === am,
+             onClick: () => {
+               Qm(am)
+             },
+             children: mm(bm[am].title)
+           }, am))), nm.featureFlags.usePartnerLinks && (0, Km.jsx)(Km.Fragment, {
+             children: (0, Km.jsxs)(gm._, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, Km.jsx)(cm.d, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   45762: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       reportOffGameLoss: () => Hh
+   44985: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       blankPhotoCode: () => Ym,
+       reportBlankPhoto: () => cm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L22` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/357.js#L9-L13) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L22)

```diff
-     var xh = Bh(2450),
-       Vh = Bh(7378),
-       kh = Bh(7361),
-       Oh = Bh(34),
-       vh = Bh(1189),
-       Zh = Bh(6785),
-       Rh = Bh(2419),
-       nh = Bh(933);
-     const oh = 5,
-       Wh = "offGameLosses";
-     const Th = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var am = Qm(2469),
+       Xm = Qm(1588),
+       Om = Qm(89),
+       nm = Qm(950),
+       gm = Qm(7530);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L24-L59` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/357.js#L15-L16) · [Before (L24-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/357.js#L24-L59)

```diff
-     function Hh(hh) {
-       var bh;
-       const Bh = (0, vh.B)(),
-         kh = function() {
-           const hh = Oh.g.getItem(Wh);
-           return "string" === typeof(null === hh || void 0 === hh ? void 0 : hh.visit) && "number" === typeof hh.losses ? {
-             visit: hh.visit,
-             losses: hh.losses
-           } : null
-         }(),
-         Hh = "lost" === hh.what,
-         fh = Hh ? Bh : null !== (bh = null === kh || void 0 === kh ? void 0 : kh.visit) && void 0 !== bh ? bh : null;
-       if (null === fh) return;
-       const Xh = ((null === kh || void 0 === kh ? void 0 : kh.visit) === fh ? kh.losses : 0) + (Hh ? 1 : 0);
-       if (Hh && Oh.g.setItem(Wh, {
-           visit: fh,
- ... (20 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, am, Xm) {
+       return `${mm}-${xm}-${null===Qm?"noloss":Qm>=am?"loss_photo":`loss_${(0,gm.i)(am-Qm)}`}-${Xm}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L62-L63` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/357.js#L19-L24) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/357.js#L62-L63)

```diff
-     function th(hh) {
-       return "lost" === hh.what && void 0 !== hh.browserMessage ? (0, kh.q)(!1, hh.browserMessage, "destroyed" === hh.reason) : ""
+     function cm(mm, xm, Qm, gm) {
+       var cm, Km;
+       const ym = (0, Om.getOperatingSystem)(),
+         em = "ios" === ym ? `ios_${(0,nm.c)()}` : ym,
+         Fm = Ym(null !== (cm = null === (Km = (0, Xm.vb)().gameRender()) || void 0 === Km ? void 0 : Km.renderer) && void 0 !== cm ? cm : "unknown", em, gm, Qm, xm);
+       (0, am.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Om.getBrowserName)()}, then ${xm}`), Fm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   54835: (hh, bh, Bh) => {
+   45620: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/358.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/358.js#L6)

```diff
-       default: () => xh
+       RESET_AFTER_PICK_MS: () => km,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => Dm,
+       chromiumMajorOf: () => tm,
+       pageGpuClass: () => Jm,
+       resetStaleWebGpuOff: () => Zm,
+       scheduleWebGpuOffReset: () => Sm,
+       webGpuOffResetSkip: () => Pm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L9-L63` → after: `L28-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L28-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/358.js#L28-L155) · [Before (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/358.js#L9-L63)

```diff
-       welcome: Bh.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Bh.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Bh.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Bh.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Bh.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Bh.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Bh.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Bh.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Bh.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Bh.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Bh.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Bh.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Bh.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Bh.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Bh.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: Bh.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         Zc: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       um = 134;
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L7)

```diff
-   55170: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       harnessPackFiles: () => Oh,
-       harnessPresetPack: () => vh
+   45676: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       reportOffGameLoss: () => bm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L9-L15` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L17) · [Before (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/359.js#L9-L15)

```diff
-     const xh = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function Vh(hh) {
-       return [{
-         path: "pack.wgsl",
-         source: (await hh).default
-       }]
-     }
+     var am = Qm(2501),
+       Xm = Qm(7541),
+       Om = Qm(7530),
+       nm = Qm(32),
+       gm = Qm(1189),
+       Ym = Qm(6936),
+       cm = Qm(2469),
+       Km = Qm(941);
+     const ym = 5,
+       em = "offGameLosses";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L17-L51` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/359.js#L19-L21) · [Before (L17-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/359.js#L17-L51)

```diff
-       water: () => Vh(Promise.resolve().then((function() {
-         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw hh.code = "MODULE_NOT_FOUND", hh
-       }))),
-       sway: () => Vh(Promise.resolve().then((function() {
-         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw hh.code = "MODULE_NOT_FOUND", hh
-       }))),
-       crack: () => Vh(Promise.resolve().then((function() {
-         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw hh.code = "MODULE_NOT_FOUND", hh
-       }))),
-       vivid: () => Vh(Promise.resolve().then((function() {
-         var hh = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw hh.code = "MODULE_NOT_FOUND", hh
-       }))),
- ... (19 more removed lines; see GitHub link above)
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L55-L58` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L25-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/359.js#L25-L59) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/359.js#L55-L58)

```diff
-       return "swizzle" === hh ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: xh
-       }]) : kh[hh]()
+       var xm;
+       const Qm = (0, gm.s)(),
+         Om = function() {
+           const mm = nm.i.getItem(em);
+           return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
+             visit: mm.visit,
+             losses: mm.losses
+           } : null
+         }(),
+         bm = "lost" === mm.what,
+         Dm = bm ? Qm : null !== (xm = null === Om || void 0 === Om ? void 0 : Om.visit) && void 0 !== xm ? xm : null;
+       if (null === Dm) return;
+       const um = ((null === Om || void 0 === Om ? void 0 : Om.visit) === Dm ? Om.losses : 0) + (bm ? 1 : 0);
+       if (bm && nm.i.setItem(em, {
+           visit: Dm,
+           losses: um
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L60-L67` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/359.js#L61-L63) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/359.js#L60-L67)

```diff
-     async function vh() {
-       const [{
-         checkShaderPackPreset: hh
-       }, {
-         loadShaderPackPreset: bh,
-         toStoredPreset: xh
-       }] = await Promise.all([Bh.e(360).then((() => Bh(55173))), Bh.e(202).then((() => Bh(10911)))]);
-       return hh(new URLSearchParams(location.search)), xh(await bh("low"), null, "low")
+ 
+     function Vm(mm) {
+       return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Om.u)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   55173: (hh, bh, Bh) => {
+   54682: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/360.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/360.js#L6-L7)

```diff
-       checkShaderPackPreset: () => Vh,
-       parseShaderPack: () => kh
+       default: () => am
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L35` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L63) · [Before (L9-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/360.js#L9-L35)

```diff
-     var xh = Bh(6290);
- 
-     function Vh(hh) {
-       if (!hh.has("shaderPackPreset")) return;
-       if (null === (0, xh.p)(hh)) throw new Error(`Unknown shaderPackPreset "${hh.get("shaderPackPreset")}" - use ${xh.c.join(", ")}`);
-       const bh = (0, xh.i)(hh);
-       if (void 0 !== bh) throw new Error(`shaderPackPreset= runs its own pack: drop ${bh}`)
-     }
- 
-     function kh(hh) {
-       var bh;
-       const Bh = hh.get("shaderPackUrl"),
-         Vh = null !== (bh = hh.get("shaderPackMode")) && void 0 !== bh ? bh : "strict";
-       if (null === Bh) {
-         if (hh.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
- ... (11 more removed lines; see GitHub link above)
+     const am = {
+       welcome: Qm.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Qm.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Qm.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Qm.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Qm.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Qm.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Qm.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Qm.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Qm.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Qm.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Qm.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Qm.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Qm.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Qm.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Qm.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/361.js#L4)

```diff
-   55206: (hh, bh, Bh) => {
+   55005: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/361.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/361.js#L6-L9)

```diff
-       fetchAndDecode: () => vh,
-       gunzipped: () => Oh,
-       moduleBuild: () => kh,
-       reportDataLoadFailureLater: () => Zh
+       harnessPackFiles: () => nm,
+       harnessPresetPack: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L11-L12` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L9-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/361.js#L9-L52) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/361.js#L11-L12)

```diff
-     var xh = Bh(423);
-     const Vh = "[bloxd-wasm-client]";
+     const am = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Xm(mm) {
+       return [{
+         path: "pack.wgsl",
+         source: (await mm).default
+       }]
+     }
+     const Om = {
+       water: () => Xm(Promise.resolve().then((function() {
+         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw mm.code = "MODULE_NOT_FOUND", mm
+       }))),
+       sway: () => Xm(Promise.resolve().then((function() {
+         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw mm.code = "MODULE_NOT_FOUND", mm
+       }))),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L15-L23` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/361.js#L55-L58) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/361.js#L15-L23)

```diff
-       const bh = {
-         wasm: "unknown",
-         client: String(xh.c)
-       };
-       try {
-         var Bh;
-         bh.wasm = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.nT()) && void 0 !== Bh ? Bh : bh.wasm
-       } catch {}
-       return bh
+       return "swizzle" === mm ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: am
+       }]) : Om[mm]()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L25-L67` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/361.js#L60-L67) · [Before (L25-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/361.js#L25-L67)

```diff
-     async function Oh(hh) {
-       if (hh.length < 2 || 31 !== hh[0] || 139 !== hh[1]) return hh;
-       if ("undefined" === typeof DecompressionStream) {
-         const {
-           ungzip: bh
-         } = await Bh.e(332).then((() => Bh(43112)));
-         return bh(hh)
-       }
-       const bh = new Blob([hh]).stream().pipeThrough(new DecompressionStream("gzip"));
-       return new Uint8Array(await new Response(bh).arrayBuffer())
-     }
-     async function vh(hh, bh) {
-       let Bh;
-       try {
-         Bh = await hh()
-       } catch (xh) {
- ... (27 more removed lines; see GitHub link above)
+     async function gm() {
+       const [{
+         checkShaderPackPreset: mm
+       }, {
+         loadShaderPackPreset: xm,
+         toStoredPreset: am
+       }] = await Promise.all([Qm.e(362).then((() => Qm(55009))), Qm.e(203).then((() => Qm(11086)))]);
+       return mm(new URLSearchParams(location.search)), am(await xm("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L4)

```diff
-   55235: (hh, bh, Bh) => {
+   55009: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L6)

```diff
-       default: () => xx
+       checkShaderPackPreset: () => Xm,
+       parseShaderPack: () => Om
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L458` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L9) · [Before (L8-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L458)

```diff
-     var xh = Bh(55242),
-       Vh = Bh(55287),
-       kh = Bh(55290),
-       Oh = Bh(52),
-       vh = Bh(66),
-       Zh = Bh(55300),
-       Rh = Bh(55304),
-       nh = Bh(8351),
-       oh = Bh(55311),
-       Wh = Bh(2601),
-       Th = Bh(55318),
-       Hh = Bh(55328),
-       th = Bh.n(Hh),
-       fh = Bh(55293),
-       Xh = Bh(55297),
-       Kh = Bh(1937),
- ... (435 more removed lines; see GitHub link above)
+     var am = Qm(6485);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L461-L474` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L12-L15) · [Before (L461-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L461-L474)

```diff
-       var bh;
-       return JSON.stringify(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.map((hh => {
-         let {
-           callback: bh,
-           state: Bh,
-           runs: xh,
-           errors: Vh,
-           ms: kh,
-           fresh: Oh,
-           perSecond: vh,
-           agoMs: Zh
-         } = hh;
-         return [bh, Bh, xh, Vh, Hb(kh), Oh, Tb(vh), null === Zh ? null : tb(Zh)]
-       }))) && void 0 !== bh ? bh : null)
+       if (!mm.has("shaderPackPreset")) return;
+       if (null === (0, am.s)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${am.c.join(", ")}`);
+       const xm = (0, am.k)(mm);
+       if (void 0 !== xm) throw new Error(`shaderPackPreset= runs its own pack: drop ${xm}`)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L479-L628` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L20-L24) · [Before (L479-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L479-L628)

```diff
-       let {
-         source: Bh,
-         now: xh
-       } = hh;
-       const {
-         activity: Vh,
-         runs: kh
-       } = Bh.getState();
-       return null === Vh || "notStarted" === (null === (bh = (0, Rb.k)(kh)) || void 0 === bh ? void 0 : bh.verdict) ? null : function(hh, bh) {
-         const Bh = Math.max(1, hh.windowMs / 1e3);
-         return hh.callbacks.filter((hh => {
-           let {
-             callback: bh
-           } = hh;
-           return bh !== ob.h
-         })).map((hh => {
- ... (134 more removed lines; see GitHub link above)
+       const Qm = mm.get("shaderPackUrl"),
+         Xm = null !== (xm = mm.get("shaderPackMode")) && void 0 !== xm ? xm : "strict";
+       if (null === Qm) {
+         if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L630-L935` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L26-L31) · [Before (L630-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L630-L935)

```diff
-       return dh.e.set(Zh, !0)
-     }
- 
-     function sb(hh) {
-       return ph.B.define({
-         create: bh => Fb(bh, hh),
-         update: (bh, Bh) => Bh.state.field(db) !== Bh.startState.field(db, !1) || Bh.docChanged || (0, qh.qb)(Bh.state) !== (0, qh.qb)(Bh.startState) ? Fb(Bh.state, hh) : bh,
-         provide: hh => dh.j.Cb.from(hh)
-       })
-     }
-     var qb = Bh(55284);
-     const zb = "#e45649",
-       cb = "#383a42",
-       Db = "#696c77",
-       jb = "#986801",
-       eb = "#e5e5e6",
- ... (290 more removed lines; see GitHub link above)
+       if ("lite" !== mm.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (! function(mm) {
+           return "strict" === mm || "allow" === mm
+         }(Xm)) throw new Error(`Unknown shaderPackMode "${Xm}" - use strict or allow`);
+       const Om = (0, am.m)(mm);
+       if (void 0 !== Om) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Om.trim()}`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L937-L939` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/362.js#L33-L34) · [Before (L937-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/362.js#L937-L939)

```diff
-         line: hh.slice(0, kh).split("\n").length,
-         index: kh,
-         end: kh + Vh[0][0].length
+         url: Qm,
+         mode: Xm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L9) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L12)

```diff
-   55242: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => ab,
-       c: () => Yb,
-       e: () => Kb,
-       i: () => Zh,
-       k: () => Nb,
-       l: () => Rh,
-       m: () => Wb
+   55031: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       fetchAndDecode: () => gm,
+       gunzipped: () => nm,
+       moduleBuild: () => Om,
+       reportDataLoadFailureLater: () => Ym
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L14963` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L11-L12) · [Before (L14-L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L14963)

```diff
-     var xh = Bh(55245),
-       Vh = Bh(55253),
-       kh = Bh(55272);
-     class Oh {
-       constructor(hh, bh, Bh, xh) {
-         this.state = hh, this.pos = bh, this.explicit = Bh, this.view = xh, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(hh) {
-         let bh = (0, kh.qb)(this.state).resolveInner(this.pos, -1);
-         for (; bh && hh.indexOf(bh.name) < 0;) bh = bh.parent;
-         return bh ? {
-           from: bh.from,
-           to: this.pos,
-           text: this.state.sliceDoc(bh.from, this.pos),
-           type: bh.type
-         } : null
- ... (14934 more removed lines; see GitHub link above)
+     var am = Qm(451);
+     const Xm = "[bloxd-wasm-client]";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14966-L15223` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L15-L17) · [Before (L14966-L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L14966-L15223)

```diff
-       let bh = Object.create(null);
-       for (let Bh in hh) {
-         let xh = hh[Bh];
-         Array.isArray(xh) || (xh = [xh]);
-         for (let hh of Bh.split(" "))
-           if (hh) {
-             let Bh = [],
-               Vh = 2,
-               kh = hh;
-             for (let bh = 0;;) {
-               if ("..." == kh && bh > 0 && bh + 3 == hh.length) {
-                 Vh = 1;
-                 break
-               }
-               let xh = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(kh);
-               if (!xh) throw new RangeError("Invalid path: " + hh);
- ... (242 more removed lines; see GitHub link above)
+       const xm = {
+         wasm: "unknown",
+         client: String(am.c)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15225-L15370` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L19-L23) · [Before (L15225-L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15225-L15370)

```diff
-     for (let Jh in Ih) {
-       let hh = Ih[Jh];
-       hh instanceof kh && (hh.name = Jh)
-     }
-     oh([{
-       tag: Ih.link,
-       class: "tok-link"
-     }, {
-       tag: Ih.heading,
-       class: "tok-heading"
-     }, {
-       tag: Ih.emphasis,
-       class: "tok-emphasis"
-     }, {
-       tag: Ih.strong,
-       class: "tok-strong"
- ... (130 more removed lines; see GitHub link above)
+       try {
+         var Qm;
+         xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
+       } catch {}
+       return xm
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15372-L15440` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L25-L31) · [Before (L15372-L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15372-L15440)

```diff
-     const th = 50;
- 
-     function fh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh.selection.eW,
-         xh = Bh.map((hh => Hh(bh, hh.from).block));
-       if (!xh.every((hh => hh))) return null;
-       let Vh = Bh.map(((hh, Bh) => function(hh, bh, Bh, xh) {
-         let Vh, kh, {
-             open: Oh,
-             close: vh
-           } = bh,
-           Zh = hh.sliceDoc(Bh - th, Bh),
-           Rh = hh.sliceDoc(xh, xh + th),
-           nh = /\s*$/.exec(Zh)[0].length,
-           oh = /^\s*/.exec(Rh)[0].length,
-           Wh = Zh.length - nh;
- ... (53 more removed lines; see GitHub link above)
+     async function nm(mm) {
+       if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
+       if ("undefined" === typeof DecompressionStream) {
+         const {
+           ungzip: xm
+         } = await Qm.e(334).then((() => Qm(43068)));
+         return xm(mm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15442` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L33-L34) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15442)

```diff
-       return null
+       const xm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
+       return new Uint8Array(await new Response(xm).arrayBuffer())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15444-L15492` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L36-L40) · [Before (L15444-L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15444-L15492)

```diff
- 
-     function Xh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh.selection.eW,
-         xh = [],
-         Vh = -1;
-       hh: for (let {
-           from: kh,
-           to: Oh
-         }
-         of Bh) {
-         let hh, Bh = xh.length,
-           vh = 1e9;
-         for (let Zh = kh; Zh <= Oh;) {
-           let Bh = bh.doc.lineAt(Zh);
-           if (void 0 == hh && (hh = Hh(bh, Bh.from).line, !hh)) continue hh;
-           if (Bh.from > Vh && (kh == Oh || Oh > Bh.from)) {
- ... (33 more removed lines; see GitHub link above)
+     async function gm(mm, xm) {
+       let Qm;
+       try {
+         Qm = await mm()
+       } catch (am) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15494-L15495` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L42-L43) · [Before (L15494-L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15494-L15495)

```diff
-           changes: Bh,
-           selection: bh.selection.map(Bh, 1)
+           stage: "fetch",
+           error: am
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15498-L15514` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L46-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L46-L49) · [Before (L15498-L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15498-L15514)

```diff
-       if (1 != hh && xh.some((hh => hh.comment >= 0))) {
-         let hh = [];
-         for (let {
-             line: bh,
-             comment: Bh,
-             token: Vh
-           }
-           of xh)
-           if (Bh >= 0) {
-             let xh = bh.from + Bh,
-               kh = xh + Vh.length;
-             " " == bh.text[kh - bh.from] && kh++, hh.push({
-               from: xh,
-               to: kh
-             })
-           } return {
- ... (1 more removed lines; see GitHub link above)
+       try {
+         return xm(Qm) ? null : {
+           stage: "decode",
+           error: null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15516-L15583` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L51) · [Before (L15516-L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15516-L15583)

```diff
-       }
-       return null
-     }
-     const Kh = Oh.e.define(),
-       mh = Oh.e.define(),
-       wh = Oh.m.define(),
-       lh = Oh.m.define({
-         combine: hh => (0, Oh.N)(hh, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (hh, bh) => bh
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (hh, bh) => (Bh, xh) => hh(Bh, xh) || bh(Bh, xh)
-         })
- ... (52 more removed lines; see GitHub link above)
+       } catch (am) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15585-L15598` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L53-L54) · [Before (L15585-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15585-L15598)

```diff
-           changes: null === (hh = this.changes) || void 0 === hh ? void 0 : hh.toJSON(),
-           mapped: null === (bh = this.mapped) || void 0 === bh ? void 0 : bh.toJSON(),
-           startSelection: null === (Bh = this.startSelection) || void 0 === Bh ? void 0 : Bh.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((hh => hh.toJSON()))
-         }
-       }
-       static fromJSON(hh) {
-         return new dh(hh.changes && Oh.ChangeSet.fromJSON(hh.changes), [], hh.mapped && Oh.f.fromJSON(hh.mapped), hh.startSelection && Oh.j.fromJSON(hh.startSelection), hh.selectionsAfter.map(Oh.j.fromJSON))
-       }
-       static fromTransaction(hh, bh) {
-         let Bh = Sh;
-         for (let xh of hh.startState.facet(wh)) {
-           let bh = xh(hh);
-           bh.length && (Bh = Bh.concat(bh))
+           stage: "decode",
+           error: am
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15608-L16121` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L60) · [Before (L15608-L16121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L15608-L16121)

```diff
-       let Vh = bh + 1 > Bh + 20 ? bh - Bh - 1 : 0,
-         kh = hh.slice(Vh, bh);
-       return kh.push(xh), kh
-     }
- 
-     function Jh(hh, bh) {
-       return hh.length ? bh.length ? hh.concat(bh) : hh : bh
-     }
-     const Sh = [],
-       ah = 200;
- 
-     function Nh(hh, bh) {
-       if (hh.length) {
-         let Bh = hh[hh.length - 1],
-           xh = Bh.selectionsAfter.slice(Math.max(0, Bh.selectionsAfter.length - ah));
-         return xh.length && xh[xh.length - 1].eq(bh) ? hh : (xh.push(bh), Ih(hh, hh.length - 1, 1e9, Bh.setSelAfter(xh)))
- ... (498 more removed lines; see GitHub link above)
+       Promise.all([Qm.e(107), Qm.e(310), Qm.e(153), Qm.e(173)]).then((() => Qm(42237))).then((Qm => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L16123-L16124` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L62) · [Before (L16123-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L16123-L16124)

```diff
-           state: Bh,
-           dispatch: xh
+           reportDataLoadFailure: Xm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L16126-L16184` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L64-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/363.js#L64-L66) · [Before (L16126-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/363.js#L16126-L16184)

```diff
-         if (Bh.readOnly) return !1;
-         let Vh = Bh.changeByRange((bh => {
-           let {
-             from: xh,
-             to: Vh
-           } = bh, kh = Bh.doc.lineAt(xh), vh = !hh && xh == Vh && function(hh, bh) {
-             if (/\(\)|\[\]|\{\}/.test(hh.sliceDoc(bh - 1, bh + 1))) return {
-               from: bh,
-               to: bh
-             };
-             let Bh, xh = (0, Zh.qb)(hh).resolveInner(bh),
-               Vh = xh.childBefore(bh),
-               kh = xh.childAfter(bh);
-             return Vh && kh && Vh.to <= bh && kh.from >= bh && (Bh = Vh.type.prop(Rh.e.closedBy)) && Bh.indexOf(kh.name) > -1 && hh.doc.lineAt(Vh.to).from == hh.doc.lineAt(kh.from).from && !/\S/.test(hh.sliceDoc(Vh.to, kh.from)) ? {
-               from: Vh.to,
-               to: kh.from
- ... (43 more removed lines; see GitHub link above)
+         Xm(mm, xm, am, Om)
+       }), (xm => {
+         console.warn(`${Xm} ${mm} didn't load, and the report couldn't be sent`, am.error, xm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L28)

```diff
-   55245: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Kb,
-       f: () => Sh,
-       ChangeSet: () => ah,
-       g: () => Ib,
-       j: () => Dh,
-       k: () => Nb,
-       m: () => Gh,
-       p: () => Jh,
-       q: () => Vb,
-       t: () => Db,
-       s: () => jb,
-       v: () => Fb,
-       z: () => lb,
-       B: () => Eh,
- ... (9 more removed lines; see GitHub link above)
+   55069: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Oa
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L30-L40` → after: `L8-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L8-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L60) · [Before (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L30-L40)

```diff
-     let xh = [],
-       Vh = [];
- 
-     function kh(hh) {
-       if (hh < 768) return !1;
-       for (let bh = 0, Bh = xh.length;;) {
-         let kh = bh + Bh >> 1;
-         if (hh < xh[kh]) Bh = kh;
-         else {
-           if (!(hh >= Vh[kh])) return !0;
-           bh = kh + 1
+     var am = Qm(55078),
+       Xm = Qm(55119),
+       Om = Qm(55123),
+       nm = Qm(54),
+       gm = Qm(63),
+       Ym = Qm(55142),
+       cm = Qm(55150),
+       Km = Qm(8491),
+       ym = Qm(55154),
+       em = Qm(2653),
+       Fm = Qm(55161),
+       bm = Qm(55175),
+       Vm = Qm.n(bm),
+       Dm = Qm(55132),
+       um = Qm(55139),
+       Pm = Qm(1949),
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L42` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L62-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L62-L71) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L42)

```diff
-         if (bh == Bh) return !1
+         return mm
+       }
+       eq(mm) {
+         return this.colour === mm.colour && this.playerName === mm.playerName && this.showName === mm.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L47-L52` → after: `L177-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L177-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L177-L212) · [Before (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L47-L52)

```diff
-       return hh >= 127462 && hh <= 127487
-     }(() => {
-       let hh = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let bh = 0, Bh = 0; bh < hh.length; bh++)(bh % 2 ? Vh : xh).push(Bh += hh[bh])
-     })();
-     const vh = 8205;
+       return mm.field(mx)
+     }
+     const ax = dm.J.define(),
+       Xx = ["CodeLineFlash", "CodeLineFlashAgain"].map((mm => sm.c.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${mm} 1500ms ease-out`
+         }
+       }))),
+       Ox = [dm.K.define({
+         create: () => sm.c.none,
+         update(mm, xm) {
+           let Qm = mm.map(xm.changes);
+           for (const am of xm.effects)
+             if (am.is(ax)) {
+               const mm = Xx[Qm.iter().value === Xx[0] ? 1 : 0];
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L55` → after: `L215-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L215-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L215-L286) · [Before (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Rh : nh)(hh, bh, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const Qm = (0, nm.useRef)(null);
+       (0, nm.useEffect)((() => {
+         var mm;
+         (null === (mm = Qm.current) || void 0 === mm ? void 0 : mm.path) !== xm && (Qm.current = null)
+       }), [xm]);
+       const am = mm => {
+         var am;
+         const Xm = Qm.current;
+         if (null === mm || void 0 === mm || !mm.dom.isConnected || !Xm || Xm.path !== xm) return;
+         Qm.current = null;
+         const {
+           RK: nm
+         } = Xm;
+         if (nm && null !== nm.text && performance.now() - nm.at < nx) {
+           const xm = function(mm, xm) {
+             if (mm === xm) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L58-L74` → after: `L291-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L291-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L291-L353) · [Before (L58-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L58-L74)

```diff
-     function Rh(hh, bh, Bh) {
-       if (bh == hh.length) return bh;
-       bh && Wh(hh.charCodeAt(bh)) && Th(hh.charCodeAt(bh - 1)) && bh--;
-       let xh = oh(hh, bh);
-       for (bh += Hh(xh); bh < hh.length;) {
-         let Vh = oh(hh, bh);
-         if (xh == vh || Vh == vh || Bh && kh(Vh)) bh += Hh(Vh), xh = Vh;
-         else {
-           if (!Oh(Vh)) break;
-           {
-             let Bh = 0,
-               xh = bh - 2;
-             for (; xh >= 0 && Oh(oh(hh, xh));) Bh++, xh -= 2;
-             if (Bh % 2 == 0) break;
-             bh += 2
-           }
- ... (1 more removed lines; see GitHub link above)
+     function cx(mm, xm) {
+       const {
+         t: Qm
+       } = (0, vx.A)();
+       (0, km.d)("CodeEditorInsertText", (am => {
+         let {
+           text: Xm,
+           focus: Om
+         } = am;
+         const nm = mm.current,
+           gm = null !== nm && void 0 !== nm && nm.dom.isConnected ? function(mm, xm) {
+             if (!Qx(mm)) return null;
+             const {
+               from: Qm,
+               to: am
+             } = mm.selection.main, Xm = Qm + xm.length;
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L76` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L355-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L355-L357) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L76)

```diff
-       return bh
+       if ("FunctionDeclaration" === mm.name || "VariableDeclaration" === mm.name) return mm.getChildren("VariableDefinition");
+       const Xm = "ExpressionStatement" === mm.name ? null === (Qm = mm.getChild("AssignmentExpression")) || void 0 === Qm ? void 0 : Qm.firstChild : null;
+       return "VariableName" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) ? [Xm] : "MemberExpression" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) && "globalThis." === xm(Xm.from, Xm.from + 11) && Xm.lastChild ? [Xm.lastChild] : []
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L79-L83` → after: `L362-L377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L362-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L362-L377) · [Before (L79-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L79-L83)

```diff
-     function nh(hh, bh, Bh) {
-       for (; bh > 0;) {
-         let xh = Rh(hh, bh - 2, Bh);
-         if (xh < bh) return xh;
-         bh--
+     function bx(mm) {
+       return mm >= 10 ? 5 * Math.round(mm / 5) : Math.max(1, Math.round(mm))
+     }
+ 
+     function Vx(mm) {
+       return mm < 10 ? Math.round(10 * mm) / 10 : mm < 1e3 ? Math.round(mm) : 100 * Math.round(mm / 100)
+     }
+ 
+     function Dx(mm) {
+       const xm = Math.floor(mm / 1e3);
+       return xm < 60 ? {
+         unit: "s",
+         count: xm
+       } : {
+         unit: "min",
+         count: Math.floor(xm / 60)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L89-L92` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L384) · [Before (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L89-L92)

```diff
-       let Bh = hh.charCodeAt(bh);
-       if (!Th(Bh) || bh + 1 == hh.length) return Bh;
-       let xh = hh.charCodeAt(bh + 1);
-       return Wh(xh) ? xh - 56320 + (Bh - 55296 << 10) + 65536 : Bh
+       return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), mm, xm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L95-L96` → after: `L387-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L387-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L387-L441) · [Before (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L95-L96)

```diff
-     function Wh(hh) {
-       return hh >= 56320 && hh < 57344
+     function Jx() {
+       return Px.g.get().getCurrentLanguageCode() === Px.d.ENGLISH ? ux.n : new Map
+     }
+ 
+     function Ax(mm, xm) {
+       let {
+         agoMs: Qm
+       } = mm;
+       if (null === Qm || Qm < 1e3) return xm("codeEditorWhatRan:justNow");
+       const {
+         unit: am,
+         count: Xm
+       } = Dx(Qm);
+       return xm("s" === am ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(Xm)
+       })
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L100` → after: `L462-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L462-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L462-L475) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L100)

```diff
-       return hh >= 55296 && hh < 56320
+       var xm;
+       return JSON.stringify(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
+         let {
+           callback: xm,
+           state: Qm,
+           runs: am,
+           errors: Xm,
+           ms: Om,
+           fresh: nm,
+           perSecond: gm,
+           agoMs: Ym
+         } = mm;
+         return [xm, Qm, am, Xm, Vx(Om), nm, bx(gm), null === Ym ? null : Dx(Ym)]
+       }))) && void 0 !== xm ? xm : null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L104` → after: `L479-L518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L479-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L479-L518) · [Before (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L104)

```diff
-       return hh < 65536 ? 1 : 2
+       var xm;
+       let {
+         source: Qm,
+         now: am
+       } = mm;
+       const {
+         activity: Xm,
+         runs: Om
+       } = Qm.getState();
+       return null === Xm || "notStarted" === (null === (xm = (0, Kx.h)(Om)) || void 0 === xm ? void 0 : xm.verdict) ? null : function(mm, xm) {
+         const Qm = Math.max(1, mm.windowMs / 1e3);
+         return mm.callbacks.filter((mm => {
+           let {
+             callback: xm
+           } = mm;
+           return xm !== ex.h
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L106-L138` → after: `L520-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L520-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L520-L528) · [Before (L106-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L106-L138)

```diff
-     class th {
-       lineAt(hh) {
-         if (hh < 0 || hh > this.length) throw new RangeError(`Invalid position ${hh} in document of length ${this.length}`);
-         return this.lineInner(hh, !1, 1, 0)
-       }
-       line(hh) {
-         if (hh < 1 || hh > this.lines) throw new RangeError(`Invalid line number ${hh} in ${this.lines}-line document`);
-         return this.lineInner(hh, !0, 1, 0)
-       }
-       replace(hh, bh, Bh) {
-         [hh, bh] = Yh(this, hh, bh);
-         let xh = [];
-         return this.decompose(0, hh, xh, 2), Bh.length && Bh.decompose(0, Bh.length, xh, 3), this.decompose(bh, this.length, xh, 1), Xh.from(xh, this.length - (bh - hh) + Bh.length)
-       }
-       append(hh) {
-         return this.replace(this.length, this.length, hh)
- ... (17 more removed lines; see GitHub link above)
+ 
+     function hx(mm) {
+       return sm.l.fromClass(class {
+         constructor(xm) {
+           this.view = xm, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gx(xm.state.field(sx)), this.unsubscribe = mm.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), Tx)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L140-L154` → after: `L530-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L530-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L530-L537) · [Before (L140-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L140-L154)

```diff
-       }
-       iter() {
-         return new wh(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new lh(this, hh, bh)
-       }
-       iterLines(hh, bh) {
-         let Bh;
-         if (null == hh) Bh = this.iter();
-         else {
-           null == bh && (bh = this.lines + 1);
-           let xh = this.line(hh).from;
-           Bh = this.iterRange(xh, Math.max(xh, bh == this.lines + 1 ? this.length : bh <= 1 ? 0 : this.line(bh - 1).to))
+         refresh() {
+           let xm = fx(mm);
+           const Qm = this.view.state.field(sx);
+           null === xm && null !== Qm ? (this.clearedAt ??= mm.now(), mm.now() - this.clearedAt < rx && (xm = Qm)) : this.clearedAt = null;
+           const am = Gx(xm);
+           am !== this.shown && (this.shown = am, this.view.dispatch({
+             effects: dx.of(xm)
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L156-L159` → after: `L539-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L539-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L539-L546) · [Before (L156-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L156-L159)

```diff
-         return new Ch(Bh)
-       }
-       toString() {
-         return this.sliceString(0)
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class Ux extends sm.p {
+       constructor(mm, xm) {
+         super(), this.text = mm, this.className = xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L161-L163` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L548-L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L548-L549) · [Before (L161-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L161-L163)

```diff
-       toJSON() {
-         let hh = [];
-         return this.flatten(hh), hh
+       eq(mm) {
+         return mm.text === this.text && mm.className === this.className
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L165-L168` → after: `L551-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L551-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L551-L553) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L165-L168)

```diff
-       constructor() {}
-       static of (hh) {
-         if (0 == hh.length) throw new RangeError("A document must have at least one line");
-         return 1 != hh.length || hh[0] ? hh.length <= 32 ? new fh(hh) : Xh.from(fh.split(hh, [])) : th.empty
+       toDOM() {
+         const mm = document.createElement("span");
+         return mm.className = this.className, mm.textContent = this.text, mm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L171-L178` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L556-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L556-L558) · [Before (L171-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L171-L178)

```diff
-     class fh extends th {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(hh) {
-           let bh = -1;
-           for (let Bh of hh) bh += Bh.length + 1;
-           return bh
-         }(hh);
-         super(), this.text = hh, this.length = bh
+     class Nx extends sm.p {
+       constructor(mm, xm) {
+         super(), this.title = mm, this.text = xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L180-L181` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L560-L561) · [Before (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+       eq(mm) {
+         return mm.title === this.title && mm.text === this.text
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L183-L184` → after: `L563-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L563-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L563-L567) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L183-L184)

```diff
-       get children() {
-         return null
+       toDOM() {
+         const mm = document.createElement("div");
+         mm.className = "WhatRanWaitingBox";
+         const xm = document.createElement("strong");
+         return xm.textContent = this.title, mm.append(xm, ` ${this.text}`), mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L186-L191` → after: `L569-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L569-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L569-L594) · [Before (L186-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L186-L191)

```diff
-       lineInner(hh, bh, Bh, xh) {
-         for (let Vh = 0;; Vh++) {
-           let kh = this.text[Vh],
-             Oh = xh + kh.length;
-           if ((bh ? Bh : Oh) >= hh) return new ih(xh, Oh, Bh, kh);
-           xh = Oh + 1, Bh++
+     }
+ 
+     function wx(mm) {
+       let {
+         state: xm,
+         fresh: Qm,
+         errors: am
+       } = mm;
+       return `WhatRan-${xm}${Qm?" WhatRanFresh":""}${am>0?" WhatRanErrors":""}`
+     }
+ 
+     function Ix(mm, xm) {
+       let {
+         translate: Qm,
+         plainWords: am
+       } = xm;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L193-L221` → after: `L596-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L596-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L596-L628) · [Before (L193-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L193-L221)

```diff
-       }
-       decompose(hh, bh, Bh, xh) {
-         let Vh = hh <= 0 && bh >= this.length ? this : new fh(mh(this.text, hh, bh), Math.min(bh, this.length) - Math.max(0, hh));
-         if (1 & xh) {
-           let hh = Bh.pop(),
-             bh = Kh(Vh.text, hh.text.slice(), 0, Vh.length);
-           if (bh.length <= 32) Bh.push(new fh(bh, hh.length + Vh.length));
-           else {
-             let hh = bh.length >> 1;
-             Bh.push(new fh(bh.slice(0, hh)), new fh(bh.slice(hh)))
-           }
-         } else Bh.push(Vh)
-       }
-       replace(hh, bh, Bh) {
-         if (!(Bh instanceof fh)) return super.replace(hh, bh, Bh);
-         [hh, bh] = Yh(this, hh, bh);
- ... (13 more removed lines; see GitHub link above)
+         of
+         function(mm, xm, Qm) {
+           const am = new Map;
+           for (let Xm = mm.topNode.firstChild; null !== Xm; Xm = Xm.nextSibling)
+             for (const mm of yx(Xm, xm)) {
+               const Om = xm(mm.from, mm.to);
+               Qm.has(Om) && (am.delete(Om), am.set(Om, {
+                 callback: Om,
+                 from: Xm.from,
+                 to: Xm.to
+               }))
+             }
+           return [...am.values()]
+         }((0, Bm.gb)(mm), nm, new Set(Om.keys()))) {
+         const xm = Om.get(cm),
+           am = wx(xm),
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L238-L258` → after: `L633-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L633-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L633-L718) · [Before (L238-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L238-L258)

```diff
-     class Xh extends th {
-       constructor(hh, bh) {
-         super(), this.children = hh, this.length = bh, this.lines = 0;
-         for (let Bh of hh) this.lines += Bh.lines
-       }
-       lineInner(hh, bh, Bh, xh) {
-         for (let Vh = 0;; Vh++) {
-           let kh = this.children[Vh],
-             Oh = xh + kh.length,
-             vh = Bh + kh.lines - 1;
-           if ((bh ? vh : Oh) >= hh) return kh.lineInner(hh, bh, Bh, xh);
-           xh = Oh + 1, Bh = vh + 1
-         }
-       }
-       decompose(hh, bh, Bh, xh) {
-         for (let Vh = 0, kh = 0; kh <= bh && Vh < this.children.length; Vh++) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Ex(mm) {
+       return dm.K.define({
+         create: xm => Ix(xm, mm),
+         update: (xm, Qm) => Qm.state.field(sx) !== Qm.startState.field(sx, !1) || Qm.docChanged || (0, Bm.gb)(Qm.state) !== (0, Bm.gb)(Qm.startState) ? Ix(Qm.state, mm) : xm,
+         provide: mm => sm.g.hx.from(mm)
+       })
+     }
+     var Bx = Qm(55115);
+     const px = "#e45649",
+       lx = "#383a42",
+       Mx = "#696c77",
+       ix = "#986801",
+       Wx = "#e5e5e6",
+       jx = "#fafafa",
+       qx = "#eaeaeb",
+ ... (70 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L262-L273` → after: `L721-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L721-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L721-L824) · [Before (L262-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L262-L273)

```diff
-       }
-       replace(hh, bh, Bh) {
-         if ([hh, bh] = Yh(this, hh, bh), Bh.lines < this.lines)
-           for (let xh = 0, Vh = 0; xh < this.children.length; xh++) {
-             let kh = this.children[xh],
-               Oh = Vh + kh.length;
-             if (hh >= Vh && bh <= Oh) {
-               let vh = kh.replace(hh - Vh, bh - Vh, Bh),
-                 Zh = this.lines - kh.lines + vh.lines;
-               if (vh.lines < Zh >> 4 && vh.lines > Zh >> 6) {
-                 let Vh = this.children.slice();
-                 return Vh[xh] = vh, new Xh(Vh, this.length - (bh - hh) + Bh.length)
+       }, {
+         dark: !1
+       }),
+       Cx = Bm.d.define([{
+         tag: Bx.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [Bx.k.name, Bx.k.deleted, Bx.k.character, Bx.k.propertyName, Bx.k.macroName],
+         color: px
+       }, {
+         tag: [Bx.k.function(Bx.k.variableName), Bx.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [Bx.k.color, Bx.k.constant(Bx.k.name), Bx.k.standard(Bx.k.name)],
+         color: ix
+       }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L275` → after: `L826-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L826-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L826-L849) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L275)

```diff
-               return super.replace(Vh, Oh, vh)
+               of aQ) {
+               if (!Qm && "explain" !== Xm) continue;
+               const nm = document.createElement("button");
+               nm.type = "button", nm.textContent = Om, "change" !== Xm && (nm.title = mQ.d, nm.dataset.asksAi = "true"), nm.addEventListener("mousedown", (mm => {
+                 mm.preventDefault()
+               })), nm.addEventListener("click", (() => {
+                 const Qm = mm.state.selection.main;
+                 if (Qm.empty) return;
+                 const am = {
+                   action: Xm,
+                   path: xm,
+                   fromLine: mm.state.doc.lineAt(Qm.from).number,
+                   toLine: mm.state.doc.lineAt(Qm.to > Qm.from && mm.state.doc.lineAt(Qm.to).from === Qm.to ? Qm.to - 1 : Qm.to).number,
+                   text: mm.state.sliceDoc(Qm.from, Qm.to)
+                 };
+                 hm.k.LK("WorldCodeAiSelection", am), mm.dispatch({
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L317-L323` → after: `L853-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L853-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L853-L861) · [Before (L317-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L317-L323)

```diff
-         let xh = Math.max(32, Bh >> 5),
-           Vh = xh << 1,
-           kh = xh >> 1,
-           Oh = [],
-           vh = 0,
-           Zh = -1,
-           Rh = [];
+       }(Qm, mm, xm)))]
+     }
+     var OQ = Qm(42996);
+     const nQ = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
+       gQ = {
+         n: "\n",
+         t: "\t",
+         r: "\r"
+       };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L325-L330` → after: `L863-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L863-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L863-L880) · [Before (L325-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L325-L330)

```diff
-         function nh(hh) {
-           let bh;
-           if (hh.lines > Vh && hh instanceof Xh)
-             for (let Bh of hh.children) nh(Bh);
-           else hh.lines > kh && (vh > kh || !vh) ? (oh(), Oh.push(hh)) : hh instanceof fh && vh && (bh = Rh[Rh.length - 1]) instanceof fh && hh.lines + bh.lines <= 32 ? (vh += hh.lines, Zh += hh.length + 1, Rh[Rh.length - 1] = new fh(bh.text.concat(hh.text), bh.length + 1 + hh.le … [truncated]
-         }
+     function YQ(mm, xm) {
+       const Qm = mm[xm];
+       let am = "",
+         Xm = !1,
+         Om = xm + 1;
+       for (; Om < mm.length && mm[Om] !== Qm && ("`" === Qm || "\n" !== mm[Om]);)
+         if ("\\" !== mm[Om]) "`" === Qm && "$" === mm[Om] && "{" === mm[Om + 1] && (Xm = !0), Xm || (am += mm[Om]), Om++;
+         else {
+           var nm;
+           const xm = null !== (nm = mm[Om + 1]) && void 0 !== nm ? nm : "";
+           var gm;
+           Xm || (am += null !== (gm = gQ[xm]) && void 0 !== gm ? gm : xm), Om += 2
+         } return {
+         end: Om + 1,
+         text: am,
+         dynamic: Xm
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L332-L333` → after: `L882-L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L882-L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L882-L919) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L332-L333)

```diff
-         function oh() {
-           0 != vh && (Oh.push(1 == Rh.length ? Rh[0] : Xh.from(Rh, Zh)), Zh = -1, vh = Rh.length = 0)
+     function vQ(mm) {
+       const xm = [],
+         Qm = new Map,
+         am = [];
+       let Xm = 1,
+         Om = 0;
+       for (; Om < mm.length;) {
+         const gm = mm[Om];
+         if ("\n" === gm) Xm++, Om++;
+         else if ("/" === gm && "/" === mm[Om + 1]) Om = mm.indexOf("\n", Om), Om = -1 === Om ? mm.length : Om;
+         else if ("/" === gm && "*" === mm[Om + 1]) {
+           const xm = mm.indexOf("*/", Om + 2),
+             Qm = -1 === xm ? mm.length : xm + 2;
+           Xm += mm.slice(Om, Qm).split("\n").length - 1, Om = Qm
+         } else if ("'" === gm || '"' === gm || "`" === gm) {
+           const {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L335-L336` → after: `L921-L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L921-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L921-L925) · [Before (L335-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L335-L336)

```diff
-         for (let Wh of hh) nh(Wh);
-         return oh(), 1 == Oh.length ? Oh[0] : new Xh(Oh, bh)
+       }
+       return {
+         code: mm,
+         logCalls: xm,
+         closingBrace: Qm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L341-L346` → after: `L930-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L930-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L930-L940) · [Before (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L341-L346)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let Vh = 0, kh = 0, Oh = !0; kh < hh.length && Vh <= xh; kh++) {
-         let vh = hh[kh],
-           Zh = Vh + vh.length;
-         Zh >= Bh && (Zh > xh && (vh = vh.slice(0, xh - Vh)), Vh < Bh && (vh = vh.slice(Bh - Vh)), Oh ? (bh[bh.length - 1] += vh, Oh = !1) : bh.push(vh)), Vh = Zh + 1
+       const Qm = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${am=xm,am.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var am;
+       const Xm = [...mm.matchAll(Qm)];
+       if (1 !== Xm.length) return;
+       const {
+         index: Om
+       } = Xm[0];
+       return {
+         line: mm.slice(0, Om).split("\n").length,
+         index: Om,
+         end: Om + Xm[0][0].length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L351-L352` → after: `L944-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L944-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L944-L946) · [Before (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L351-L352)

```diff
-     function mh(hh, bh, Bh) {
-       return Kh(hh, [""], bh, Bh)
+     function KQ(mm, xm) {
+       var Qm;
+       return null === (Qm = cQ(mm, xm)) || void 0 === Qm ? void 0 : Qm.line
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L354-L380` → after: `L948-L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L948-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L948-L957) · [Before (L354-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L354-L380)

```diff
-     th.empty = new fh([""], 0);
-     class wh {
-       constructor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = bh, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [hh], this.offsets = [bh > 0 ? 1 : (hh instanceof fh ? hh.text.length : hh.children.length) << 1]
-       }
-       nextInner(hh, bh) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Bh = this.nodes.length - 1,
-             xh = this.nodes[Bh],
-             Vh = this.offsets[Bh],
-             kh = Vh >> 1,
-             Oh = xh instanceof fh ? xh.text.length : xh.children.length;
-           if (kh == (bh > 0 ? Oh : 0)) {
-             if (0 == Bh) return this.done = !0, this.value = "", this;
-             bh > 0 && this.offsets[Bh - 1]++, this.nodes.pop(), this.offsets.pop()
- ... (11 more removed lines; see GitHub link above)
+ 
+     function yQ(mm, xm) {
+       const Qm = cQ(mm.code, xm);
+       if (!Qm) return;
+       const am = mm.code.indexOf("\n", mm.code.indexOf("\n", Qm.end) + 1),
+         Xm = -1 === am ? mm.code.length : am;
+       for (const [Om, nm] of mm.closingBrace)
+         if (Om >= Qm.end && Om < Xm) return {
+           from: Om,
+           to: nm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L388-L408` → after: `L960-L974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L960-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L960-L974) · [Before (L388-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L388-L408)

```diff
-     class lh {
-       constructor(hh, bh, Bh) {
-         this.value = "", this.done = !1, this.cursor = new wh(hh, bh > Bh ? -1 : 1), this.pos = bh > Bh ? hh.length : 0, this.from = Math.min(bh, Bh), this.to = Math.max(bh, Bh)
-       }
-       nextInner(hh, bh) {
-         if (bh < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         hh += Math.max(0, bh < 0 ? this.pos - this.to : this.from - this.pos);
-         let Bh = bh < 0 ? this.pos - this.from : this.to - this.pos;
-         hh > Bh && (hh = Bh), Bh -= hh;
-         let {
-           value: xh
-         } = this.cursor.next(hh);
-         return this.pos += (xh.length + hh) * bh, this.value = xh.length <= Bh ? xh : bh < 0 ? xh.slice(xh.length - Bh) : xh.slice(0, Bh), this.done = !this.value, this
-       }
-       next() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function eQ(mm, xm, Qm, am) {
+       const Xm = new Map;
+       for (const nm of new Set([...am, Qm])) {
+         const xm = yQ(mm, nm);
+         xm && Xm.set(nm, xm)
+       }
+       if (Qm !== ex.h && !Xm.has(Qm)) return;
+       const Om = mm.logCalls.filter((mm => {
+         if (null !== mm.literal && !xm.startsWith(`"${mm.literal}`)) return !1;
+         for (const [xm, am] of Xm)
+           if (xm !== Qm && mm.pos > am.from && mm.pos < am.to) return !1;
+         return !0
+       }));
+       return 1 === Om.length ? Om[0].line : void 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L410-L425` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L976-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L976-L980) · [Before (L410-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L410-L425)

```diff
-     class Ch {
-       constructor(hh) {
-         this.inner = hh, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: bh,
-             lineBreak: Bh,
-             value: xh
-           } = this.inner.next(hh);
-         return bh && this.afterBreak ? (this.value = "", this.afterBreak = !1) : bh ? (this.done = !0, this.value = "") : Bh ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = xh, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function FQ(mm) {
+       var xm;
+       const Qm = mm.runs.at(-1);
+       return "pending" === (null === Qm || void 0 === Qm ? void 0 : Qm.verdict) ? null : null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L427-L438` → after: `L982-L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L982-L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L982-L984) · [Before (L427-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (th.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, wh.prototype[Symbol.iterator] = lh.prototype[Symbol.iterator] = Ch.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class ih {
-       constructor(hh, bh, Bh, xh) {
-         this.from = hh, this.to = bh, this.number = Bh, this.text = xh
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function bQ(mm, xm) {
+       return "notStarted" === mm.kind || "notStarted" !== (null === xm || void 0 === xm ? void 0 : xm.verdict) && ("error" === mm.kind || "log" === mm.kind)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L442` → after: `L988-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L988-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L988-L1002) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L442)

```diff
-       return [bh = Math.max(0, Math.min(hh.length, bh)), Math.max(bh, Math.min(hh.length, Bh))]
+       const am = (0, ex.m)(mm.kind);
+       return {
+         line: xm,
+         kind: am ? "error" : "log",
+         anchor: Qm,
+         ...void 0 !== mm.callback ? {
+           callback: mm.callback
+         } : {},
+         text: am ? (0, OQ.e)(mm.text).text : mm.text,
+         raw: mm.text,
+         count: mm.count,
+         lastAt: mm.lastAt,
+         emptyValue: am && /\b(?:undefined|null)\b/.test(mm.text),
+         entryIds: [mm.id]
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L445-L446` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1005-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1005-L1006) · [Before (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L445-L446)

```diff
-     function Qh(hh, bh) {
-       return Zh(hh, bh, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function DQ(mm) {
+       return ("error" === mm.kind ? 2 : 0) + ("line" === mm.anchor ? 1 : 0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L449-L451` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1009) · [Before (L449-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L449-L451)

```diff
-     function Lh(hh, bh) {
-       let Bh = hh.charCodeAt(bh);
-       if (!((xh = Bh) >= 55296 && xh < 56320) || bh + 1 == hh.length) return Bh;
+     function uQ(mm, xm, Qm, am) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L453-L456` → after: `L1011-L1047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1011-L1047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1011-L1047) · [Before (L453-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L453-L456)

```diff
-       let Vh = hh.charCodeAt(bh + 1);
-       return function(hh) {
-         return hh >= 56320 && hh < 57344
-       }(Vh) ? Vh - 56320 + (Bh - 55296 << 10) + 65536 : Bh
+       const Om = mm.runs.at(-1),
+         nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.callbacks) && void 0 !== Xm ? Xm : [],
+         gm = new Map,
+         Ym = mm => {
+           const xm = gm.get(mm.line);
+           gm.set(mm.line, xm ? function(mm, xm) {
+             const [Qm, am] = DQ(xm) > DQ(mm) || DQ(xm) === DQ(mm) && xm.lastAt >= mm.lastAt ? [xm, mm] : [mm, xm];
+             return {
+               ...Qm,
+               count: Qm.kind === am.kind ? Qm.count + am.count : Qm.count,
+               lastAt: Math.max(Qm.lastAt, am.lastAt),
+               entryIds: [...Qm.entryIds, ...am.entryIds]
+             }
+           }(xm, mm) : mm)
+         };
+       let cm;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L459-L460` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1050-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1050-L1051) · [Before (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L459-L460)

```diff
-     function ph(hh) {
-       return hh <= 65535 ? String.fromCharCode(hh) : (hh -= 65536, String.fromCharCode(55296 + (hh >> 10), 56320 + (1023 & hh)))
+     function PQ(mm, xm) {
+       return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${mm}`, xm)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L463-L464` → after: `L1054-L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1054-L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1054-L1056) · [Before (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L463-L464)

```diff
-     function dh(hh) {
-       return hh < 65536 ? 1 : 2
+     function tQ(mm, xm, Qm) {
+       const am = document.createElement(mm);
+       return am.className = xm, Qm.appendChild(am), am
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L472` → after: `L1060-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1060-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1060-L1122) · [Before (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L472)

```diff
-         this.sections = hh
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const xm = tQ("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = tQ("strong", "cm-codeNotePopoverTitle", xm);
+         const Qm = tQ("button", "cm-codeNotePopoverClose", xm);
+         Qm.type = "button", Qm.textContent = "\xd7", Qm.setAttribute("aria-label", PQ("close")), Qm.addEventListener("mousedown", (mm => {
+           mm.preventDefault()
+         })), Qm.addEventListener("click", mm), this.value = tQ("pre", "cm-codeNotePopoverValue", this.dom), this.count = tQ("div", "cm-codeNotePopoverCount", this.dom), this.where = tQ("div", "cm-codeNotePopoverWhere", this.dom), this.stale = tQ("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(mm) {
+         var xm;
+         const Qm = "error" === mm.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", Qm), this.title.textContent = Qm ? mm.text : PQ("logTitle"), this.value.hidden = Qm, this.value.textContent = Qm ? "" : mm.text, this.count.hidden = mm.count < 2, this.count.textContent = PQ(Qm ? "happened" : "printed", … [truncated]
+           count: String(mm.count)
+         }), this.where.textContent = PQ(function(mm) {
+           return "log" === mm.kind ? "whereLog" : "callback" === mm.anchor ? "whereCallback" : mm.emptyValue ? "whereEmpty" : "whereLine"
+         }(mm), {
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L474-L564` → after: `L1124-L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1124-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1124-L1144) · [Before (L474-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L474-L564)

```diff
-       get length() {
-         let hh = 0;
-         for (let bh = 0; bh < this.sections.length; bh += 2) hh += this.sections[bh];
-         return hh
-       }
-       get newLength() {
-         let hh = 0;
-         for (let bh = 0; bh < this.sections.length; bh += 2) {
-           let Bh = this.sections[bh + 1];
-           hh += Bh < 0 ? this.sections[bh] : Bh
-         }
-         return hh
-       }
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
- ... (75 more removed lines; see GitHub link above)
+       eq(mm) {
+         const [xm, Qm] = [this.note, mm.note];
+         return xm.line === Qm.line && xm.kind === Qm.kind && xm.anchor === Qm.anchor && xm.text === Qm.text && xm.count === Qm.count && xm.stale === Qm.stale
+       }
+       toDOM() {
+         const {
+           note: mm
+         } = this, xm = document.createElement("span");
+         xm.className = `cm-codeNoteChip cm-codeNote-${mm.kind}`, xm.classList.toggle("cm-codeNoteSomewhere", "callback" === mm.anchor), xm.classList.toggle("cm-codeNoteStale", mm.stale), xm.setAttribute("role", "button"), xm.title = mm.text;
+         const Qm = document.createElement("span");
+         if (Qm.className = "cm-codeNoteChipText", Qm.textContent = function(mm) {
+             return "log" === mm.kind ? mm.text : (0, OQ.e)(mm.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
+           }(mm), xm.appendChild(Qm), mm.count > 1) {
+           const Qm = document.createElement("span");
+           Qm.className = "cm-codeNoteChipCount", Qm.textContent = `\xd7${mm.count}`, xm.appendChild(Qm)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L567-L693` → after: `L1147-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1147-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1147-L1149) · [Before (L567-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L567-L693)

```diff
-     class ah extends Sh {
-       constructor(hh, bh) {
-         super(hh), this.inserted = bh
-       }
-       apply(hh) {
-         if (this.length != hh.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return Fh(this, ((bh, Bh, xh, Vh, kh) => hh = hh.replace(xh, xh + (Bh - bh), kh)), !1), hh
-       }
-       mapDesc(hh) {
-         return sh(this, hh, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(hh) {
-         let bh = this.sections.slice(),
-           Bh = [];
-         for (let xh = 0, Vh = 0; xh < bh.length; xh += 2) {
-           let kh = bh[xh],
- ... (111 more removed lines; see GitHub link above)
+     class sQ extends sm.j {
+       constructor(mm) {
+         super(), this.note = mm
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L695-L696` → after: `L1151-L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1151-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1151-L1153) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L695-L696)

```diff
-       static createSet(hh, bh) {
-         return new ah(hh, bh)
+       eq(mm) {
+         var xm, Qm, am, Xm, Om, nm;
+         return (null === (xm = this.note) || void 0 === xm ? void 0 : xm.kind) === (null === (Qm = mm.note) || void 0 === Qm ? void 0 : Qm.kind) && (null === (am = this.note) || void 0 === am ? void 0 : am.anchor) === (null === (Xm = mm.note) || void 0 === Xm ? void 0 : Xm.anchor … [truncated]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L698-L713` → after: `L1155-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1155-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1155-L1160) · [Before (L698-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L698-L713)

```diff
-     }
- 
-     function Nh(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == bh && Bh <= 0) return;
-       let Vh = hh.length - 2;
-       Vh >= 0 && Bh <= 0 && Bh == hh[Vh + 1] ? hh[Vh] += bh : Vh >= 0 && 0 == bh && 0 == hh[Vh] ? hh[Vh + 1] += Bh : xh ? (hh[Vh] += bh, hh[Vh + 1] += Bh) : hh.push(bh, Bh)
-     }
- 
-     function gh(hh, bh, Bh) {
-       if (0 == Bh.length) return;
-       let xh = bh.length - 2 >> 1;
-       if (xh < hh.length) hh[hh.length - 1] = hh[hh.length - 1].append(Bh);
-       else {
-         for (; hh.length < xh;) hh.push(th.empty);
-         hh.push(Bh)
+       toDOM() {
+         const mm = document.createElement("span"),
+           {
+             note: xm
+           } = this;
+         return mm.className = xm ? `cm-codeNoteDot cm-codeNote-${xm.kind}` : "cm-codeNoteDot", mm.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === xm || void 0 === xm ? void 0 : xm.anchor)), mm.classList.toggle("cm-codeNoteStale", !0 === (null === xm || void 0 == … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L718-L731` → after: `L1165-L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1165-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1165-L1242) · [Before (L718-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L718-L731)

```diff
-       let xh = hh.inserted;
-       for (let Vh = 0, kh = 0, Oh = 0; Oh < hh.sections.length;) {
-         let vh = hh.sections[Oh++],
-           Zh = hh.sections[Oh++];
-         if (Zh < 0) Vh += vh, kh += vh;
-         else {
-           let Rh = Vh,
-             nh = kh,
-             oh = th.empty;
-           for (; Rh += vh, nh += Zh, Zh && xh && (oh = oh.append(xh[Oh - 2 >> 1])), !(Bh || Oh == hh.sections.length || hh.sections[Oh + 1] < 0);) vh = hh.sections[Oh++], Zh = hh.sections[Oh++];
-           bh(Vh, Rh, kh, nh, oh), Vh = Rh, kh = nh
-         }
-       }
-     }
+       var am;
+       if (!xm.errors && !xm.logs) return [];
+       const Xm = null !== (am = kQ.get(Qm)) && void 0 !== am ? am : new Map;
+       kQ.set(Qm, Xm);
+       const Om = dm.K.define({
+           create(am) {
+             const Om = Qm.getState(),
+               nm = FQ(Om),
+               gm = Xm.get(mm),
+               Ym = {
+                 ran: am.doc,
+                 changes: dm.ChangeSet.empty(am.doc.length),
+                 lostEdits: !1
+               };
+             let cm = Ym;
+             gm && gm.runKey === nm && (cm = gm.changes.apply(gm.ran).eq(am.doc) ? gm : {
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L733-L768` → after: `L1244-L1259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1244-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1244-L1259) · [Before (L733-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L733-L768)

```diff
-     function sh(hh, bh, Bh) {
-       let xh = [],
-         Vh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         kh = new zh(hh),
-         Oh = new zh(bh),
-         vh = 0;
-       for (let Zh = -1;;) {
-         if (++vh > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (kh.done && Oh.len || Oh.done && kh.len) throw new Error("Mismatched change set lengths");
-         if (-1 == kh.ins && -1 == Oh.ins) {
-           let hh = Math.min(kh.len, Oh.len);
-           Nh(xh, hh, -1), kh.forward(hh), Oh.forward(hh)
-         } else if (Oh.ins >= 0 && (kh.ins < 0 || Zh == kh.i || 0 == kh.off && (Oh.len < kh.len || Oh.len == kh.len && !Bh))) {
-           let hh = Oh.len;
-           for (Nh(xh, Oh.ins, -1); hh;) {
-             if (++vh > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (20 more removed lines; see GitHub link above)
+       function gm(mm) {
+         let xm = nm.get(mm);
+         return xm || (xm = xm => {
+           const Qm = new JQ((() => {
+               xm.dispatch({
+                 effects: SQ.of(null)
+               })
+             })),
+             am = xm => {
+               const am = xm.field(Om).placed.find((xm => xm.line === mm));
+               am && Qm.show(am)
+             };
+           return am(xm.state), {
+             dom: Qm.dom,
+             update: mm => {
+               am(mm.state)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L773-L877` → after: `L1275-L1277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1275-L1277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1275-L1277) · [Before (L773-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L773-L877)

```diff
-       }
-     }
- 
-     function qh(hh, bh) {
-       let Bh = [],
-         xh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         Vh = new zh(hh),
-         kh = new zh(bh),
-         Oh = 0;
-       for (let vh = !1;;) {
-         if (++Oh > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (Vh.done && kh.done) return xh ? ah.createSet(Bh, xh) : Sh.create(Bh);
-         if (0 == Vh.ins) Nh(Bh, Vh.len, 0, vh), Vh.next();
-         else if (0 != kh.len || kh.done) {
-           if (Vh.done || kh.done) throw new Error("Mismatched change set lengths");
-           {
- ... (89 more removed lines; see GitHub link above)
+         update(xm) {
+           const Qm = xm.state.field(Om);
+           (xm.docChanged || xm.viewportChanged || xm.startState.field(Om) !== Qm) && (this.hx = this.chips()), xm.docChanged && this.schedule(), Xm.set(mm, Qm)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L879-L921` → after: `L1279-L1281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1279-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1279-L1281) · [Before (L879-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L879-L921)

```diff
-       }
-       static fromJSON(hh) {
-         if (!hh || "number" != typeof hh.anchor || "number" != typeof hh.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return Dh.range(hh.anchor, hh.head)
-       }
-       static create(hh, bh, Bh) {
-         return new ch(hh, bh, Bh)
-       }
-     }
-     class Dh {
-       constructor(hh, bh) {
-         this.eW = hh, this.mainIndex = bh
-       }
-       map(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return hh.empty ? this : Dh.create(this.eW.map((Bh => Bh.map(hh, bh))), this.mainIndex)
- ... (27 more removed lines; see GitHub link above)
+         destroy() {
+           var mm;
+           window.clearTimeout(null !== (mm = this.timer) && void 0 !== mm ? mm : void 0), this.unsubscribe()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L923-L938` → after: `L1283-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1283-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1283-L1299) · [Before (L923-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L923-L938)

```diff
-       }
-       static fromJSON(hh) {
-         if (!hh || !Array.isArray(hh.eW) || "number" != typeof hh.main || hh.main >= hh.eW.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new Dh(hh.eW.map((hh => ch.fromJSON(hh))), hh.main)
-       }
-       static single(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
-         return new Dh([Dh.range(hh, bh)], 0)
-       }
-       static create(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == hh.length) throw new RangeError("A selection needs at least one range");
-         for (let Bh = 0, xh = 0; xh < hh.length; xh++) {
-           let Vh = hh[xh];
-           if (Vh.empty ? Vh.from <= Bh : Vh.from < Bh) return Dh.normalized(hh.slice(), bh);
-           Bh = Vh.to
+         chips() {
+           const {
+             state: mm
+           } = this.view, xm = [... function(mm, xm, Qm) {
+             const am = mm.filter(xm).sort(((mm, xm) => DQ(xm) - DQ(mm) || mm.line - xm.line));
+             return new Set(am.slice(0, Qm))
+           }(mm.field(Om).placed, (xm => {
+             const {
+               from: Qm,
+               to: am
+             } = mm.doc.line(xm.lineNow);
+             return this.view.yxm.some((mm => mm.from <= am && mm.to >= Qm))
+           }), AQ)].map((xm => sm.c.widget({
+             widget: new dQ(xm, this.toggle),
+             side: 1
+           }).range(mm.doc.line(xm.lineNow).to)));
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L940-L963` → after: `L1301-L1304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1301-L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1301-L1304) · [Before (L940-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L940-L963)

```diff
-         return new Dh(hh, bh)
-       }
-       static cursor(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Bh = arguments.length > 2 ? arguments[2] : void 0,
-           xh = arguments.length > 3 ? arguments[3] : void 0;
-         return ch.create(hh, hh, (0 == bh ? 0 : bh < 0 ? 8 : 16) | (null == Bh ? 7 : Math.min(6, Bh)) | (null !== xh && void 0 !== xh ? xh : 16777215) << 6)
-       }
-       static range(hh, bh, Bh, xh, Vh) {
-         let kh = (null !== Bh && void 0 !== Bh ? Bh : 16777215) << 6 | (null == xh ? 7 : Math.min(6, xh));
-         return Vh || hh == bh || (Vh = bh < hh ? 1 : -1), bh < hh ? ch.create(bh, hh, 48 | kh) : ch.create(hh, bh, (Vh ? Vh < 0 ? 8 : 16 : 0) | kh)
-       }
-       static normalized(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Bh = hh[bh];
-         hh.sort(((hh, bh) => hh.from - bh.from)), bh = hh.indexOf(Bh);
- ... (8 more removed lines; see GitHub link above)
+         schedule() {
+           null === this.timer && (this.timer = window.setTimeout((() => {
+             this.timer = null, this.refresh()
+           }), ZQ))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L965-L1034` → after: `L1306-L1345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1306-L1345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1306-L1345) · [Before (L965-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L965-L1034)

```diff
-         return new Dh(hh, bh)
-       }
-     }
- 
-     function jh(hh, bh) {
-       for (let Bh of hh.eW)
-         if (Bh.to > bh) throw new RangeError("Selection points outside of document")
-     }
-     let eh = 0;
-     class Gh {
-       constructor(hh, bh, Bh, xh, Vh) {
-         this.combine = hh, this.compareInput = bh, this.compare = Bh, this.isStatic = xh, this.id = eh++, this.default = hh([]), this.extensions = "function" == typeof Vh ? Vh(this) : Vh
-       }
-       get reader() {
-         return this
-       }
- ... (54 more removed lines; see GitHub link above)
+         refresh() {
+           const am = Qm.getState(),
+             Xm = FQ(am),
+             nm = this.view.state.field(Om),
+             gm = Xm !== nm.runKey && null !== nm.runKey ? this.view.state.doc : nm.ran,
+             Ym = null === Xm ? [] : uQ(am, mm, gm.toString(), xm);
+           Xm === nm.runKey && rQ(Ym) === rQ(nm.notes) || this.view.dispatch({
+             effects: oQ.of({
+               runKey: Xm,
+               notes: Ym
+             })
+           })
+         }
+       }, {
+         provide: mm => sm.g.hx.of((xm => {
+           var Qm, am;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1037` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1348) · [Before (L1037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1037)

```diff
-       }
+       })]
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1041-L1044` → after: `L1353-L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1353-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1353-L1355) · [Before (L1041-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1041-L1044)

```diff
-       if (hh.length != bh.length) return !1;
-       for (let xh = 0; xh < hh.length; xh++)
-         if (!Bh(hh[xh], bh[xh])) return !1;
-       return !0
+       const am = Qm || "\n",
+         Xm = mm.getSourceFile(xm);
+       (null === Xm || void 0 === Xm ? void 0 : Xm.text) !== am && (Xm && mm.deleteFile(xm), mm.createFile(xm, am))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1048-L1085` → after: `L1360-L1375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1360-L1375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1360-L1375) · [Before (L1048-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1048-L1085)

```diff
-       let Bh = !1;
-       for (let xh of bh) 1 & Rb(hh, xh) && (Bh = !0);
-       return Bh
-     }
- 
-     function Ah(hh, bh, Bh) {
-       let xh = Bh.map((bh => hh[bh.id])),
-         Vh = Bh.map((hh => hh.type)),
-         kh = xh.filter((hh => !(1 & hh))),
-         Oh = hh[bh.id] >> 1;
- 
-       function vh(hh) {
-         let Bh = [];
-         for (let bh = 0; bh < xh.length; bh++) {
-           let kh = nb(hh, xh[bh]);
-           if (2 == Vh[bh])
- ... (22 more removed lines; see GitHub link above)
+       let Qm;
+       const am = new Map;
+       return Xm => {
+         var Om, nm, gm;
+         null === (Om = Qm) || void 0 === Om || Om.disconnect(), Qm = new IQ;
+         const Ym = Qm.whenVisible,
+           cm = mm.languageService.getCompletionsAtPosition(xm, Xm.pos, {}),
+           Km = mm.getSourceFile(xm);
+         if (!cm) return {
+           from: Xm.pos,
+           options: []
+         };
+         let ym = null !== (nm = null === (gm = cm.optionalReplacementSpan) || void 0 === gm ? void 0 : gm.start) && void 0 !== nm ? nm : Xm.pos;
+         if (!cm.optionalReplacementSpan) {
+           const mm = Xm.state.doc.sliceString(0, Xm.pos);
+           for (; ym > 0 && /[\w$]/.test(mm[ym - 1]);) ym--
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1087-L1105` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1377) · [Before (L1087-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1087-L1105)

```diff
-       }
-     }
-     const Mh = Gh.define({
-       static: !0
-     });
-     class Eh {
-       constructor(hh, bh, Bh, xh, Vh) {
-         this.id = hh, this.createF = bh, this.updateF = Bh, this.compareF = xh, this.spec = Vh, this.provides = void 0
-       }
-       static define(hh) {
-         let bh = new Eh(eh++, hh.create, hh.update, hh.compare || ((hh, bh) => hh === bh), hh);
-         return hh.provide && (bh.provides = hh.provide(bh)), bh
-       }
-       create(hh) {
-         let bh = hh.facet(Mh).find((hh => hh.field == this));
-         return ((null === bh || void 0 === bh ? void 0 : bh.create) || this.createF)(hh)
- ... (3 more removed lines; see GitHub link above)
+         const em = cm.entries.filter((mm => mm.kind !== Vm().ScriptElementKind.warning));
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1107-L1117` → after: `L1379-L1413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1379-L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1379-L1413) · [Before (L1107-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1107-L1117)

```diff
-           create: hh => (hh.values[bh] = this.create(hh), 1),
-           update: (hh, Bh) => {
-             let xh = hh.values[bh],
-               Vh = this.updateF(xh, Bh);
-             return this.compareF(xh, Vh) ? 0 : (hh.values[bh] = Vh, 1)
-           },
-           reconfigure: (hh, Bh) => {
-             let xh, Vh = hh.facet(Mh),
-               kh = Bh.facet(Mh);
-             return (xh = Vh.find((hh => hh.field == this))) && xh != kh.find((hh => hh.field == this)) ? (hh.values[bh] = xh.create(hh), 1) : null != Bh.config.address[this.id] ? (hh.values[bh] = Bh.field(this), 0) : (hh.values[bh] = this.create(hh), 1)
-           }
+           from: ym,
+           options: em.map((Qm => {
+             var Om, nm, gm, cm;
+             const em = null !== (Om = null === (nm = Qm.replacementSpan) || void 0 === nm ? void 0 : nm.start) && void 0 !== Om ? Om : ym,
+               Fm = Qm.replacementSpan ? Qm.replacementSpan.start + Qm.replacementSpan.length : Xm.pos,
+               bm = null !== (gm = Qm.insertText) && void 0 !== gm ? gm : Qm.name;
+             let Dm;
+             const um = () => (Dm || mm.getSourceFile(xm) !== Km || (Dm = mm.languageService.getCompletionEntryDetails(xm, Xm.pos, Qm.name, {}, Qm.source, {}, Qm.data)), Dm),
+               Pm = {
+                 label: Qm.name,
+                 info: () => {
+                   var mm;
+                   const xm = Vm().displayPartsToString(null === (mm = um()) || void 0 === mm ? void 0 : mm.documentation);
+                   return xm ? document.createTextNode(xm) : null
+                 },
+                 apply: mm => {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1139-L1166` → after: `L1418-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1418-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1418-L1429) · [Before (L1139-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1139-L1166)

```diff
-       highest: xb(0),
-       high: xb(Bb),
-       default: xb(bb),
-       low: xb(hb),
-       lowest: xb(uh)
-     };
-     class kb {
-       constructor(hh, bh) {
-         this.inner = hh, this.prec = bh
-       }
-     }
-     class Ob {
-       of(hh) {
-         return new vb(this, hh)
-       }
-       reconfigure(hh) {
- ... (12 more removed lines; see GitHub link above)
+       position: 80,
+       render(mm) {
+         const xm = UQ.get(mm);
+         if (!xm) return null;
+         const Qm = document.createElement("span");
+         return Qm.className = "cm-completionDetail", Qm.textContent = xm.knownType.get(xm.typeKey) || "\xa0", xm.whenVisible(Qm, (() => {
+           const mm = xm.details();
+           if (mm) {
+             const am = Vm().displayPartsToString(mm.displayParts);
+             xm.knownType.set(xm.typeKey, am), Qm.textContent = am || "\xa0"
+           }
+         })), Qm
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1168` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1431) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1168)

```diff
-     }
+     };
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1170-L1232` → after: `L1433-L1437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1433-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1433-L1437) · [Before (L1170-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1170-L1232)

```diff
-       constructor(hh, bh, Bh, xh, Vh, kh) {
-         for (this.base = hh, this.compartments = bh, this.dynamicSlots = Bh, this.address = xh, this.staticValues = Vh, this.facets = kh, this.statusTemplate = []; this.statusTemplate.length < Bh.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(hh) {
-         let bh = this.address[hh.id];
-         return null == bh ? hh.default : this.staticValues[bh >> 1]
-       }
-       static resolve(hh, bh, Bh) {
-         let xh = [],
-           Vh = Object.create(null),
-           kh = new Map;
-         for (let oh of function(hh, bh, Bh) {
-             let xh = [
-                 [],
-                 [],
-                 [],
- ... (47 more removed lines; see GitHub link above)
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((mm => {
+           for (const am of mm) {
+             var xm, Qm;
+             if (am.isIntersecting) null === (xm = this.observer) || void 0 === xm || xm.unobserve(am.target), null === (Qm = this.callbacks.get(am.target)) || void 0 === Qm || Qm()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1238` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1443-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1443-L1457) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1238)

```diff
-     }
+       disconnect() {
+         var mm;
+         null === (mm = this.observer) || void 0 === mm || mm.disconnect()
+       }
+     }
+     var EQ = Qm(1375);
+     const BQ = new Set(["(", "{", "[", "<"]),
+       pQ = new Set([")", "}", "]", ">"]),
+       lQ = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1240-L1249` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1459-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1459-L1460) · [Before (L1240-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1240-L1249)

```diff
-     function Rb(hh, bh) {
-       if (1 & bh) return 2;
-       let Bh = bh >> 1,
-         xh = hh.status[Bh];
-       if (4 == xh) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & xh) return xh;
-       hh.status[Bh] = 4;
-       let Vh = hh.computeSlot(hh, hh.config.dynamicSlots[Bh]);
-       return hh.status[Bh] = 2 | Vh
-     }
+     function MQ(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1251-L1309` → after: `L1462-L1473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1462-L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1462-L1473) · [Before (L1251-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1251-L1309)

```diff
-     function nb(hh, bh) {
-       return 1 & bh ? hh.config.staticValues[bh >> 1] : hh.values[bh >> 1]
-     }
-     const ob = Gh.define(),
-       Wb = Gh.define({
-         combine: hh => hh.some((hh => hh)),
-         static: !0
-       }),
-       Tb = Gh.define({
-         combine: hh => hh.length ? hh[0] : void 0,
-         static: !0
-       }),
-       Hb = Gh.define(),
-       tb = Gh.define(),
-       fb = Gh.define(),
-       Xb = Gh.define({
- ... (43 more removed lines; see GitHub link above)
+       function Qm(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const am = [];
+         for (const Xm of mm) {
+           let mm;
+           mm = "punctuation" === Xm.kind ? lQ.text : "parameterName" === Xm.kind ? lQ.parameterName : xm, am.push({
+             str: Xm.text,
+             style: {
+               color: mm,
+               opacity: Qm ? .5 : void 0
+             }
+           })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1313-L1355` → after: `L1477-L1483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1477-L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1477-L1483) · [Before (L1313-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1313-L1355)

```diff
-     }
-     lb.reconfigure = lb.define(), lb.appendConfig = lb.define();
-     class Cb {
-       constructor(hh, bh, Bh, xh, Vh, kh) {
-         this.startState = hh, this.changes = bh, this.selection = Bh, this.effects = xh, this.annotations = Vh, this.scrollIntoView = kh, this._doc = null, this._state = null, Bh && jh(Bh, bh.newLength), Vh.some((hh => hh.type == Cb.time)) || (this.annotations = Vh.concat(Cb.time … [truncated]
-       }
-       static create(hh, bh, Bh, xh, Vh, kh) {
-         return new Cb(hh, bh, Bh, xh, Vh, kh)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
- ... (27 more removed lines; see GitHub link above)
+       const am = [];
+       if (am.push(...Qm(mm.prefixDisplayParts, lQ.text)), mm.parameters.length > 0) {
+         am.push("\n");
+         for (let Xm = 0; Xm < mm.parameters.length; Xm++) {
+           const Om = mm.parameters[Xm];
+           am.push("\t"), am.push(...Qm(Om.displayParts, lQ.parameter, null !== xm && Xm !== xm)), am.push("\n")
+         }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1359-L1368` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1495-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1495-L1496) · [Before (L1359-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1359-L1368)

```diff
-     function Yb(hh, bh, Bh) {
-       var xh;
-       let Vh, kh, Oh;
-       return Bh ? (Vh = bh.changes, kh = ah.empty(bh.changes.length), Oh = hh.changes.compose(bh.changes)) : (Vh = bh.changes.map(hh.changes), kh = hh.changes.mapDesc(bh.changes, !0), Oh = hh.changes.compose(Vh)), {
-         changes: Oh,
-         selection: bh.selection ? bh.selection.map(kh) : null === (xh = hh.selection) || void 0 === xh ? void 0 : xh.map(Vh),
-         effects: lb.mapEffects(hh.effects, Vh).concat(lb.mapEffects(bh.effects, kh)),
-         annotations: hh.annotations.length ? hh.annotations.concat(bh.annotations) : bh.annotations,
-         scrollIntoView: hh.scrollIntoView || bh.scrollIntoView
-       }
+     function LQ(mm) {
+       return "/" + mm
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1371-L1380` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L1499-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/364.js#L1499-L1500) · [Before (L1371-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/364.js#L1371-L1380)

```diff
-     function Qb(hh, bh, Bh) {
-       let xh = bh.selection,
-         Vh = db(bh.annotations);
-       return bh.userEvent && (Vh = Vh.concat(Cb.userEvent.of(bh.userEvent))), {
-         changes: bh.changes instanceof ah ? bh.changes : ah.of(bh.changes || [], Bh, hh.facet(Tb)),
-         selection: xh && (xh instanceof Dh ? xh : Dh.single(xh.anchor, xh.head)),
-         effects: db(bh.effects),
-         annotations: Vh,
-         scrollIntoView: !!bh.scrollIntoView
-       }
+     function CQ(mm) {
+       return !!mm && ((0, Am.q)(mm) || (0, Am.m)(mm))
```
