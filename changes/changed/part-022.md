# Changed — Bundle Modifications Report (Part 022 / 087)

- **Updated at**: `2026-12-25T00:02 JST`
- **Part**: `22 / 87` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (531 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 133. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3060-L3063` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2540-L2541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2540-L2541) · [Before (L3060-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3060-L3063)

```diff
-     }
-     class KV {
-       isTrue(VV) {
-         return !0
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 134. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3065-L3108` → after: `L2543-L2621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2543-L2621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2543-L2621) · [Before (L3065-L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3065-L3108)

```diff
-       static postfixToInfix(VV) {
-         const GV = [];
-         for (const FV of VV)
-           if (void 0 === KV._OperatorPriority[FV]) GV.push(FV);
-           else {
-             const VV = GV[GV.length - 1],
-               kV = GV[GV.length - 2];
-             GV.length -= 2, GV.push(`(${kV}${FV}${VV})`)
-           } return GV[GV.length - 1]
-       }
-       static infixToPostfix(VV) {
-         const GV = KV._InfixToPostfixCache.get(VV);
-         if (GV) return GV.accessTime = Date.now(), GV.result;
-         if (!VV.includes("&&") && !VV.includes("||") && !VV.includes(")") && !VV.includes("(")) return [VV];
-         const FV = [];
-         let kV = -1;
- ... (28 more removed lines; see GitHub link above)
+     };
+     let Rl;
+     const Wl = () => ml().toString(),
+       ml = () => (Rl || (Rl = new ul)).generate();
+     let ll = "";
+     const Gl = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let Il = null;
+     const vl = {
+       _is_supported() {
+         if (!kU(Il)) return Il;
+         if (Il = !1, uU) try {
+           const ii = `__ph_cookie_support_${Wl()}`;
+           vl._set(ii, "xyz"), Il = '"xyz"' === Cm(ii), vl._remove(ii)
+         } catch (ei) {
+           Il = !1
+         }
+ ... (63 more added lines; see GitHub link above)
```

#### 135. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3110-L3112` → after: `L2623-L2779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2623-L2779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2623-L2779) · [Before (L3110-L3112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3110-L3112)

```diff
-       static ClearCache() {
-         const VV = Array.from(KV._InfixToPostfixCache.entries()).sort(((VV, GV) => VV[1].accessTime - GV[1].accessTime));
-         for (let GV = 0; GV < KV.InfixToPostfixCacheCleanupSize; GV++) KV._InfixToPostfixCache.delete(VV[GV][0])
+     };
+     let Sl = null;
+     const Pl = {
+         _is_supported() {
+           if (!kU(Sl)) return Sl;
+           let ii = !0;
+           if (hU(Lu)) ii = !1;
+           else try {
+             const ui = "__mplssupport__";
+             Pl._set(ui, "xyz"), '"xyz"' !== Pl._get(ui) && (ii = !1), Pl._remove(ui)
+           } catch (Ri) {
+             ii = !1
+           }
+           return ii || cm.error("localStorage unsupported; falling back to cookie store"), Sl = ii, ii
+         },
+         _error(ii) {
+ ... (141 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3114-L3121` → after: `L2781-L2782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2781-L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2781-L2782) · [Before (L3114-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3114-L3121)

```diff
-     }
-     KV.InfixToPostfixCacheLimitSize = 5e4, KV.InfixToPostfixCacheCleanupSize = 25e3, KV._InfixToPostfixCache = new Map, KV._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, KV._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class yV extends KV {
+     };
+     var rl = class {
```

#### 137. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3123-L3124` → after: `L2784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2784) · [Before (L3123-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3123-L3124)

```diff
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = VV, this.not = GV
+         this._instance = ii
```

#### 138. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3126-L3128` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2786-L2787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2786-L2787) · [Before (L3126-L3128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3126-L3128)

```diff
-       isTrue(VV) {
-         let GV = void 0 !== VV[this.define];
-         return this.not && (GV = !GV), GV
+       get _config() {
+         return this._instance.config
```

#### 139. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3130-L3133` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2789-L2790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2789-L2790) · [Before (L3130-L3133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3130-L3133)

```diff
-     }
-     class IV extends KV {
-       isTrue(VV) {
-         return this.leftOperand.isTrue(VV) || this.rightOperand.isTrue(VV)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 140. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3135-L3138` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2792-L2793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2792-L2793) · [Before (L3135-L3138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3135-L3138)

```diff
-     }
-     class dV extends KV {
-       isTrue(VV) {
-         return this.leftOperand.isTrue(VV) && this.rightOperand.isTrue(VV)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 141. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3140-L3143` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2795-L2796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2795-L2796) · [Before (L3140-L3143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3140-L3143)

```diff
-     }
-     class XV extends KV {
-       constructor(VV, GV, FV) {
-         super(), this.define = VV, this.operand = GV, this.testValue = FV
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 142. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3145-L3146` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2798-L2799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2798-L2799) · [Before (L3145-L3146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3145-L3146)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 143. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3148-L3172` → after: `L2801-L2846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2801-L2846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2801-L2846) · [Before (L3148-L3172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3148-L3172)

```diff
-       isTrue(VV) {
-         let GV = !1;
-         const FV = parseInt(void 0 != VV[this.define] ? VV[this.define] : this.define),
-           kV = parseInt(void 0 != VV[this.testValue] ? VV[this.testValue] : this.testValue);
-         if (isNaN(FV) || isNaN(kV)) return !1;
-         switch (this.operand) {
-           case ">":
-             GV = FV > kV;
-             break;
-           case "<":
-             GV = FV < kV;
-             break;
-           case "<=":
-             GV = FV <= kV;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       }
+       optInOut(ii) {
+         this.UUi._set(this._storageKey, ii ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.UUi._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: ii,
+           opt_out_capturing_cookie_prefix: ui,
+           consent_persistence_name: Ui
+         } = this._instance.config;
+         return Ui || (ui ? ui + ii : "__ph_opt_in_out_" + ii)
+ ... (30 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3187` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2851-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2851-L2852) · [Before (L3187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3187)

```diff
-       VV.processor && VV.processor.initializeShaders && VV.processor.initializeShaders(VV.processingContext)
+       var ui;
+       return ii instanceof Element && ("__POSTHOG_TOOLBAR__" === ii.id || !!(null === (ui = ii.closest) || void 0 === ui ? void 0 : ui.call(ii, ".toolbar-global-fade-container")))
```

#### 145. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3190-L3212` → after: `L2855-L2856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2855-L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2855-L2856) · [Before (L3190-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3190-L3212)

```diff
-     function qV(VV, GV, FV, kV) {
-       GV.processor?.preProcessShaderCode && (VV = GV.processor.preProcessShaderCode(VV, GV.isFragment)), DV(VV, GV, (VV => {
-         GV.processCodeAfterIncludes && (VV = GV.processCodeAfterIncludes(GV.isFragment ? "fragment" : "vertex", VV, GV.defines));
-         const iV = function(VV, GV, FV) {
-           let kV = function(VV, GV) {
-             if (GV.processor?.noPrecision) return VV;
-             const FV = GV.shouldUseHighPrecisionShader; - 1 === VV.indexOf("precision highp float") ? VV = FV ? "precision highp float;\n" + VV : "precision mediump float;\n" + VV : FV || (VV = VV.replace("precision highp float", "precision mediump float"));
-             return VV
-           }(VV, GV);
-           if (!GV.processor) return kV;
-           if (0 === GV.processor.shaderLanguage && -1 !== kV.indexOf("#version 3") && (kV = kV.replace("#version 300 es", ""), !GV.processor.parseGLES3)) return kV;
-           const iV = GV.defines,
-             lV = mV(GV, FV);
-           GV.processor.preProcessor && (kV = GV.processor.preProcessor(kV, iV, lV, GV.isFragment, GV.processingContext));
-           const fV = {};
-           kV = BV(kV, lV, GV, fV), GV.processor.postProcessor && (kV = GV.processor.postProcessor(kV, iV, GV.isFragment, GV.processingContext, FV ? {
- ... (7 more removed lines; see GitHub link above)
+     function nl(ii) {
+       return !!ii && 1 === ii.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3215-L3219` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2859-L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2859-L2860) · [Before (L3215-L3219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3215-L3219)

```diff
-     function AV(VV, GV, FV) {
-       return FV.processor && FV.processor.finalizeShaders ? FV.processor.finalizeShaders(VV, GV, FV.processingContext) : {
-         vertexCode: VV,
-         fragmentCode: GV
-       }
+     function Vl(ii, ui) {
+       return !!ii && !!ii.tagName && ii.tagName.toLowerCase() === ui.toLowerCase()
```

#### 147. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3223-L3233` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2864) · [Before (L3223-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3223-L3233)

```diff
-       const GV = /defined\((.+)\)/.exec(VV);
-       if (GV && GV.length) return new yV(GV[1].trim(), "!" === VV[0]);
-       const FV = ["==", "!=", ">=", "<=", "<", ">"];
-       let kV = "",
-         iV = 0;
-       for (kV of FV)
-         if (iV = VV.indexOf(kV), iV > -1) break;
-       if (-1 === iV) return new yV(VV);
-       const lV = VV.substring(0, iV).trim(),
-         fV = VV.substring(iV + kV.length).trim();
-       return new XV(lV, kV, fV)
+       return !!ii && 3 === ii.nodeType
```

#### 148. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3236-L3255` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2867-L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2867-L2868) · [Before (L3236-L3255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3236-L3255)

```diff
-     function cV(VV, GV) {
-       const FV = new fV,
-         kV = VV.substring(0, GV);
-       let iV = VV.substring(GV);
-       return iV = iV.substring(0, (iV.indexOf("//") + 1 || iV.length + 1) - 1).trim(), FV.testExpression = "#ifdef" === kV ? new yV(iV) : "#ifndef" === kV ? new yV(iV, !0) : function(VV) {
-         VV = VV.replace(jV, "defined[$1]");
-         const GV = KV.infixToPostfix(VV),
-           FV = [];
-         for (const iV of GV)
-           if ("||" !== iV && "&&" !== iV) FV.push(iV);
-           else if (FV.length >= 2) {
-           let VV = FV[FV.length - 1],
-             GV = FV[FV.length - 2];
-           FV.length -= 2;
-           const kV = "&&" == iV ? new dV : new IV;
-           "string" === typeof VV && (VV = VV.replace(RV, "defined($1)")), "string" === typeof GV && (GV = GV.replace(RV, "defined($1)")), kV.leftOperand = "string" === typeof GV ? TV(GV) : GV, kV.rightOperand = "string" === typeof VV ? TV(VV) : VV, FV.push(kV)
- ... (4 more removed lines; see GitHub link above)
+     function El(ii) {
+       return !!ii && 11 === ii.nodeType && nl(ii.host)
```

#### 149. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3258-L3271` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2871-L2872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2871-L2872) · [Before (L3258-L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3258-L3271)

```diff
-     function pV(VV, GV, FV, iV) {
-       let lV;
-       for (; aV(VV, FV, iV);) {
-         lV = VV.currentLine;
-         const fV = lV.substring(0, 5).toLowerCase();
-         if ("#else" === fV) {
-           const FV = new kV;
-           return GV.children.push(FV), void aV(VV, FV, iV)
-         }
-         if ("#elif" === fV) {
-           const VV = cV(lV, 5);
-           GV.children.push(VV), FV = VV
-         }
-       }
+     function fl(ii) {
+       return ii ? XU(ii).split(/\s+/) : []
```

#### 150. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3274-L3317` → after: `L2875-L2881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2875-L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2875-L2881) · [Before (L3274-L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3274-L3317)

```diff
-     function aV(VV, GV, FV) {
-       for (; VV.canRead;) {
-         VV.lineIndex++;
-         const iV = VV.currentLine;
-         if (iV.indexOf("#") >= 0) {
-           const kV = OV.exec(iV);
-           if (kV && kV.length) {
-             switch (kV[0]) {
-               case "#ifdef": {
-                 const kV = new lV;
-                 GV.children.push(kV);
-                 const fV = cV(iV, 6);
-                 kV.children.push(fV), pV(VV, kV, fV, FV);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function Nl(ii, ui) {
+       const Ui = function(ii) {
+         var ui;
+         const Ui = null == Lu || null === (ui = Lu.location) || void 0 === ui ? void 0 : ui.href;
+         return hU(Ui) ? void 0 : kl(ii, Ui)
+       }(ui);
+       return !!(Ui && ii && ii.some((ii => Ui.match(ii))))
```

#### 151. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3320-L3323` → after: `L2884-L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2884-L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2884-L2896) · [Before (L3320-L3323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3320-L3323)

```diff
-     function BV(VV, GV, FV, lV) {
-       const fV = new kV,
-         KV = new iV;
-       return KV.lineIndex = -1, KV.lines = VV.split("\n"), aV(KV, fV, lV), fV.process(GV, FV, lV)
+     function yl(ii) {
+       let ui = "";
+       switch (typeof ii.className) {
+         case "string":
+           ui = ii.className;
+           break;
+         case "object":
+           ui = (ii.className && "baseVal" in ii.className ? ii.className.baseVal : null) || ii.getAttribute("class") || "";
+           break;
+         default:
+           ui = ""
+       }
+       return fl(ui)
```

#### 152. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3326-L3333` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2899-L2900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2899-L2900) · [Before (L3326-L3333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3326-L3333)

```diff
-     function mV(VV, GV) {
-       const FV = VV.defines,
-         kV = {};
-       for (const iV of FV) {
-         const VV = iV.replace("#define", "").replace(";", "").trim().split(" ");
-         kV[VV[0]] = VV.length > 1 ? VV[1] : ""
-       }
-       return 0 === VV.processor?.shaderLanguage && (kV.GL_ES = "true"), kV.__VERSION__ = VV.version, kV[VV.platformName] = "true", (0, LV.l)(kV, GV?.isNDCHalfZRange, GV?.UFV, GV?.useExactSrgbConversions), kV
+     function Kl(ii) {
+       return jU(ii) ? null : XU(ii).split(/(\s+)/).filter((ii => XG(ii))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 153. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3336-L3380` → after: `L2903-L2908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2903-L2908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2903-L2908) · [Before (L3336-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3336-L3380)

```diff
-     function DV(VV, GV, FV) {
-       let kV;
-       for (oV.length = 0; null !== (kV = eV.exec(VV));) oV.push(kV);
-       let iV = [VV],
-         lV = !1;
-       for (const KV of oV) {
-         let VV = KV[1];
-         if (-1 !== VV.indexOf("__decl__") && (VV = VV.replace(gV, ""), GV.supportsUniformBuffers && (VV = VV.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), VV += "Declaration"), !GV.includesShadersStore[VV]) {
-           const kV = GV.shadersRepository + "ShadersInclude/" + VV + ".fx";
-           return void CV.loadFile(kV, (kV => {
-             GV.includesShadersStore[VV] = kV, DV(iV.join(""), GV, FV)
-           }))
-         } {
-           let FV = GV.includesShadersStore[VV];
-           if (KV[2]) {
-             const VV = KV[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function cl(ii) {
+       let ui = "";
+       return mG(ii) && !lG(ii) && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
+         var Ui;
+         Hl(ii) && ii.textContent && (ui += null !== (Ui = Kl(ii.textContent)) && void 0 !== Ui ? Ui : "")
+       })), XU(ui)
```

#### 154. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3382-L3385` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2910-L2913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2910-L2913) · [Before (L3382-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3382-L3385)

```diff
-     const CV = {
-       loadFile: (VV, GV, FV, kV, iV, lV) => {
-         throw (0, MV.l)("FileTools")
-       }
+ 
+     function ol(ii) {
+       var ui;
+       return hU(ii.target) ? ii.srcElement || null : (null === (ui = ii.target) || void 0 === ui ? void 0 : ui.shadowRoot) ? ii.composedPath()[0] || null : ii.target || null
```

#### 155. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3387-L3423` → after: `L2915-L2922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2915-L2922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2915-L2922) · [Before (L3387-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3387-L3423)

```diff
-   },
-   43429: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => kV
-     });
-     class kV {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           GV = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = GV, !VV && (VV = GV.createTexture(), !VV)) throw new Error("Unable to create webGL texture");
-         this.set(VV)
-       }
-       setUsage() {}
- ... (21 more removed lines; see GitHub link above)
+     const Fl = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function xl(ii, ui) {
+       const Ui = ii.matches || ii.matchesSelector || ii.msMatchesSelector || ii.mozMatchesSelector || ii.webkitMatchesSelector || ii.oMatchesSelector;
+       try {
+         return !!Ui && Ui.call(ii, ui)
+       } catch (ii) {
+         return !1
```

#### 156. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3439` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2927-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2927-L2930) · [Before (L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (GV ? GV + "\n" : "") + VV
+       if (hU(ui)) return !0;
+       for (const Ui of ii)
+         if (ui.some((ii => xl(Ui, ii)))) return !0;
+       return !1
```

#### 157. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3442-L3446` → after: `L2933-L2944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2933-L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2933-L2944) · [Before (L3442-L3446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3442-L3446)

```diff
-     function fV(VV, GV, FV, lV, fV, KV, yV) {
-       const IV = yV || iV.loadFile;
-       if (!IV) throw (0, kV.l)("FileTools");
-       return IV(VV, GV, FV, lV, fV, KV)
-     }
+     function Al(ii) {
+       const ui = ii.parentNode;
+       return !(!ui || !nl(ui)) && ui
+     }
+     const Ml = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       bl = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       Jl = [...bl, "+", "-", "\u2212", "\u2013"],
+       wl = Jl.length + 10,
+       Bl = ["button", "a", "input", "select", "textarea", "label"],
+       pl = ["button", "link", "tab", "menuitem", "option"],
+       Ll = (ii, ui) => /[a-z0-9]/i.test(ui) ? ZU(Jl, ui) ? new RegExp(`\\b${ui}\\b`).test(ii) : ii.includes(ui) : ii === ui,
+       Cl = ii => ZU(Bl, ii.tagName.toLowerCase()) || ZU(pl, (ii.getAttribute("role") || "").toLowerCase());
```

#### 158. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3448-L3452` → after: `L2946-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2946-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2946-L2957) · [Before (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3448-L3452)

```diff
-     function KV(VV, GV, FV, kV) {
-       if (VV) return GV ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, FV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(kV ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let VV = "";
-         return GV && (VV += "#define IS_NDC_HALF_ZRANGE"), FV && (VV && (VV += "\n"), VV += "#define USE_REVERSE_DEPTHBUFFER"), kV && (VV && (VV += "\n"), VV += "#define USE_EXACT_SRGB_CONVERSIONS"), VV
+     function iG(ii) {
+       let ui = "",
+         Ui = "";
+       const ei = ii => {
+         nl(ii) && mG(ii) && !lG(ii) && (ui += ` ${cl(ii)}`, Ui = Ui || ii.getAttribute("aria-label") || "", xm(ii.childNodes, ei))
+       };
+       ei(ii), ui = XU(ui.replace(/\s+/g, " "));
+       const Ri = (XG(ui) ? ui : "").toLowerCase(),
+         Wi = ii.getAttribute("aria-label") || (Ri ? "" : Ui);
+       return {
+         safeText: Ri,
+         ariaLabel: XU(Wi).toLowerCase()
```

#### 159. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3457-L3499` → after: `L2964-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2964-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L2964-L3004) · [Before (L3457-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3457-L3499)

```diff
-       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       switch (VV) {
-         case 3: {
-           const VV = new Int8Array(GV);
-           return kV && VV.set(new Int8Array(kV)), VV
-         }
-         case 0: {
-           const VV = new Uint8Array(GV);
-           return kV && VV.set(new Uint8Array(kV)), VV
-         }
-         case 4: {
-           const VV = "number" !== typeof GV ? new Int16Array(GV) : new Int16Array(FV ? GV / 2 : GV);
-           return kV && VV.set(new Int16Array(kV)), VV
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       if (!Lu || RG(ii)) return !1;
+       let Ui, ei, Ri;
+       var Wi, mi;
+       if (HU(ui) ? (Ui = !!ui && uG, ei = void 0, Ri = !1) : (Ui = null !== (Wi = null == ui ? void 0 : ui.css_selector_ignorelist) && void 0 !== Wi ? Wi : uG, ei = null == ui ? void 0 : ui.content_ignorelist, Ri = null !== (mi = null == ui ? void 0 : ui.ignore_text_selection) && … [truncated]
+       if (Ri && function(ii) {
+           return !(!ii || !nl(ii)) && (!!Vl(ii, "textarea") || (Vl(ii, "input") ? ZU(UG, (ii.getAttribute("type") || "").toLowerCase()) : function(ii) {
+             var ui;
+             if (ii.isContentEditable) return !0;
+             const Ui = null === (ui = ii.getAttribute) || void 0 === ui ? void 0 : ui.call(ii, "contenteditable");
+             return "true" === Ui || "" === Ui
+           }(ii)))
+         }(ii)) return !1;
+       const {
+         targetElementList: li
+       } = WG(ii, !1);
+       return !(ei && function(ii, ui) {
+ ... (25 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3501-L3572` → after: `L3006-L3049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3006-L3049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3006-L3049) · [Before (L3501-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3501-L3572)

```diff
-   },
-   43388: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => YV
-     });
-     var kV = FV(43319),
-       iV = FV(43331),
-       lV = FV(43321),
-       fV = FV(43335),
-       KV = FV(43397),
-       yV = FV(43402);
-     class IV {
-       constructor() {
-         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, VV && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+     const RG = ii => !ii || Vl(ii, "html") || !nl(ii),
+       WG = (ii, ui) => {
+         if (!Lu || RG(ii)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let Ui = !1;
+         const ei = [ii];
+         let Ri = ii;
+         for (; Ri.parentNode && !Vl(Ri, "body");) {
+           if (El(Ri.parentNode)) {
+             ei.push(Ri.parentNode.host), Ri = Ri.parentNode.host;
+             continue
+           }
+           const Wi = Al(Ri);
+           if (!Wi) break;
+ ... (28 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3575-L3662` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3054-L3056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3054-L3056) · [Before (L3575-L3662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3575-L3662)

```diff
-     class dV {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(VV) {
-         this._func !== VV && (this._func = VV, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(VV) {
-         this._backFunc !== VV && (this._backFunc = VV, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function lG(ii) {
+       return !!(Vl(ii, "input") && !["button", "checkbox", "submit", "reset"].includes(ii.type) || Vl(ii, "select") || Vl(ii, "textarea") || "true" === ii.getAttribute("contenteditable"))
```

#### 162. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3664-L3741` → after: `L3058-L3070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3058-L3070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3058-L3070) · [Before (L3664-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3664-L3741)

```diff
-     class XV {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = XV.ALWAYS, this.opStencilFail = XV.KEEP, this.opDepthFail = XV.KEEP, this.opStencilDepthPass = XV.REPLACE, this.backFunc = XV.ALWAYS, this.backOpStencilFail = XV.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(VV) {
-         this.func = VV
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (62 more removed lines; see GitHub link above)
+     const GG = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       IG = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       vG = [16, 15, 14, 13],
+       SG = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       PG = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       DG = /[0-9A-Za-z_]/;
+ 
+     function ZG(ii) {
+       let ui = 0,
+         Ui = !1;
+       for (let ei = ii.length - 1; ei >= 0; ei--) {
+         let Ri = ii.charCodeAt(ei) - 48;
+         Ui && (Ri *= 2, Ri > 9 && (Ri -= 9)), ui += Ri, Ui = !Ui
```

#### 163. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3751-L3756` → after: `L3075-L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3075-L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3075-L3104) · [Before (L3751-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3751-L3756)

```diff
-     function gV(VV, GV) {
-       if (GV) {
-         const {
-           requestAnimationFrame: FV
-         } = GV;
-         if ("function" === typeof FV) return FV(VV)
+     function XG(ii) {
+       let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (jU(ii)) return !1;
+       if (gU(ii)) {
+         if (ii = XU(ii), ui ? GG.test((ii || "").replace(/[- ]/g, "")) : function(ii) {
+             let ui;
+             for (IG.lastIndex = 0; ui = IG.exec(ii);) {
+               const ii = ui[2];
+               if (!ii) continue;
+               const Ui = ii.replace(/[- ]/g, "");
+               for (let ui = 0; Ui.length > ui; ui++)
+                 for (const ii of vG) {
+                   const ei = ui + ii;
+                   if (Ui.length >= ei) {
+                     const ii = Ui.slice(ui, ei);
+                     if (GG.test(ii) && ZG(ii)) return !0
+ ... (14 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3758-L3764` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3106) · [Before (L3758-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3758-L3764)

```diff
-       if ((0, RV.g)()) {
-         const {
-           requestAnimationFrame: FV
-         } = GV || window;
-         if ("function" === typeof FV) return FV(VV)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(VV);
-       return setTimeout(VV, 16)
+       return !0
```

#### 165. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3766-L3874` → after: `L3108-L3122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3108-L3122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3108-L3122) · [Before (L3766-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3766-L3874)

```diff
-     class YV {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(VV) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (93 more removed lines; see GitHub link above)
+ 
+     function QG(ii) {
+       let ui = cl(ii);
+       return ui = `${ui} ${zG(ii)}`.trim(), XG(ui) ? ui : ""
+     }
+ 
+     function zG(ii) {
+       let ui = "";
+       return ii && ii.childNodes && ii.childNodes.length && xm(ii.childNodes, (function(ii) {
+         var Ui;
+         if (ii && "span" === (null === (Ui = ii.tagName) || void 0 === Ui ? void 0 : Ui.toLowerCase())) try {
+           const Ui = cl(ii);
+           ui = `${ui} ${Ui}`.trim(), ii.childNodes && ii.childNodes.length && (ui = `${ui} ${zG(ii)}`.trim())
+         } catch (ii) {
+           cm.error("[AutoCapture]", ii)
```

#### 166. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3876` → after: `L3124-L3145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3124-L3145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3124-L3145) · [Before (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), ui
+     }
+ 
+     function YG(ii) {
+       return ii.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function dG(ii) {
+       const ui = ii.attr__class;
+       if (ui) return OU(ui) ? ui : fl(ui)
+     }
+     const sG = om("[Dead Clicks]"),
+       OG = () => !0,
+       tG = ii => {
+         var ui;
+         const Ui = !!(null === (ui = ii.instance.persistence) || void 0 === ui ? void 0 : ui.get_property(Fi)),
+ ... (6 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3878-L3879` → after: `L3147-L3166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3147-L3166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3147-L3166) · [Before (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(VV) {
-         this._framebufferDimensionsObject = VV
+       constructor(ii, ui, Ui) {
+         this.instance = ii, this.isEnabled = ui, this.onCapture = Ui, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(ii) {
+         if (!ii.ok) return;
+         const ui = ii.config;
+         "captureDeadClicks" in ui && (this.instance.persistence && this.instance.persistence.register({
+           [Fi]: ui.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3881-L3882` → after: `L3168-L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3168-L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3168-L3175) · [Before (L3881-L3882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var ii;
+         if (uU) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (ii = IU.__PosthogExtensions__) || void 0 === ii ? void 0 : ii.initDeadClicksAutocapture)) {
+             const ii = TU(this.instance.config.capture_dead_clicks) ? sR({}, this.instance.config.capture_dead_clicks) : {};
+             ii.__onCapture = this.onCapture, this.onCapture && (ii.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = IU.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, ii), this._lazyLoadedDeadClicksAutocapture.start(uU), sG.info("starting...")
+           }
+         } else sG.error("`document` not found. Cannot start.")
```

#### 169. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3884-L3887` → after: `L3177-L3178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3177-L3178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3177-L3178) · [Before (L3884-L3887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3884-L3887)

```diff
-       stopRenderLoop(VV) {
-         if (!VV) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const GV = this._activeRenderLoops.indexOf(VV);
-         GV >= 0 && (this._activeRenderLoops.splice(GV, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, sG.info("stopping..."))
```

#### 170. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3889-L3896` → after: `L3180-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3180-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3180-L3305) · [Before (L3889-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: VV
-             } = this.customAnimationFrameRequester;
-             VV && VV(this.customAnimationFrameRequester.WFV), delete this.customAnimationFrameRequester.WFV
+     };
+     const qG = om("[SegmentIntegration]");
+ 
+     function hG(ii, ui) {
+       let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const ei = ii.config.segment;
+       if (!ei) return ui();
+       const {
+         analytics: Ri,
+         filterProperties: Wi
+       } = (ii => tU(ii.register))(mi = ei) ? {
+         analytics: mi
+       } : mi;
+       var mi;
+       ! function(ii, ui, Ui, ei) {
+         const Ri = ui => {
+ ... (110 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3908-L3929` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3308-L3320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3308-L3320) · [Before (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3908-L3929)

```diff
-       }
-       vFV() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       rX() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(VV) {
-         this._maxFPS = VV, void 0 !== VV && (this._minFrameTime = VV <= 0 ? Number.MAX_VALUE : 1e3 / VV)
-       }
-       _isOverFrameTime(VV) {
-         if (!VV || void 0 === this._maxFPS) return !1;
-         const GV = VV - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       jG = class {
+         constructor(ii) {
+           this._onSessionIdChange = (ii, ui, Ui) => {
+             Ui && (Ui.noSessionId || Ui.activityTimeout || Ui.sessionPastMaximumLength || Ui.crossTabAdoption) && (cm.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: ii,
+               changeReason: Ui
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = ii, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var ii;
+           this._unsubscribeSessionId = null === (ii = this._instance.sessionManager) || void 0 === ii ? void 0 : ii.onSessionId(this._onSessionIdChange)
```

#### 172. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3931-L3937` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3322-L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3322-L3324) · [Before (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3931-L3937)

```diff
-       }
-       _renderLoop(VV) {
-         this._processFrame(VV), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let VV = 0; VV < this._activeRenderLoops.length; VV++) {
-           (0, this._activeRenderLoops[VV])()
+         destroy() {
+           var ii;
+           null === (ii = this._unsubscribeSessionId) || void 0 === ii || ii.call(this), this._unsubscribeSessionId = void 0
```

#### 173. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L3939-L4048` → after: `L3326-L3348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3326-L3348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3326-L3348) · [Before (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(VV, GV) {
-         return gV(VV, GV)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.WFV = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(VV) {
-         -1 === this._activeRenderLoops.indexOf(VV) && (this._activeRenderLoops.push(VV), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(ii, ui) {
+           var Ui;
+           const ei = this._previousPageViewProperties(ii, ui);
+           return this._currentPageview = {
+             pathname: null !== (Ui = null == Lu ? void 0 : Lu.location.pathname) && void 0 !== Ui ? Ui : "",
+             pageViewId: ui,
+             timestamp: ii
+           }, this._instance.scrollManager.resetContext(), ei
+         }
+         doPageLeave(ii) {
+           var ui;
+           return this._previousPageViewProperties(ii, null === (ui = this._currentPageview) || void 0 === ui ? void 0 : ui.pageViewId)
+         }
+         doEvent() {
+           var ii;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4050-L4070` → after: `L3350-L3352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3350-L3352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3350-L3352) · [Before (L4050-L4070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4050-L4070)

```diff
-           if (XV) {
-             const VV = async VV => {
-               try {
-                 await GV(VV)
-               } catch (FV) {
-                 BV("Failed to parse texture data", FV)
-               }
-             };
-             XV instanceof ArrayBuffer ? VV(new Uint8Array(XV)) : ArrayBuffer.isView(XV) ? VV(XV) : yV && yV("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(VV, (async VV => {
-             try {
-               await GV(new Uint8Array(VV))
-             } catch (FV) {
-               BV("Failed to parse texture data", FV)
-             }
-           }), void 0, kV ? kV.offlineProvider : void 0, !0, ((VV, GV) => {
- ... (5 more removed lines; see GitHub link above)
+           let ei = {
+             $pageview_id: ui,
+             $prev_pageview_id: Ui.pageViewId
```

#### 175. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4072-L4076` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3354-L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3354-L3382) · [Before (L4072-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4072-L4076)

```diff
-           !oV || tV ? XV && ("string" === typeof XV.decoding || XV.close) ? FV(XV) : YV._FileToolsLoadImage(VV || "", FV, BV, kV ? kV.offlineProvider : null, eV, qV.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof XV || XV instanceof ArrayBuffer || ArrayBuffer.isView(XV) || XV instanceof Blob ? YV._FileToolsLoadImage(XV, FV, BV, kV ? kV.offlineProvider : null, eV, qV.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : XV && FV(XV)
+           const Ri = this._instance.scrollManager.getContext();
+           if (Ri && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: ii,
+               lastScrollY: ui,
+               maxScrollY: Ui,
+               maxContentHeight: Wi,
+               lastContentY: mi,
+               maxContentY: li
+             } = Ri;
+             if (!(hU(ii) || hU(ui) || hU(Ui) || hU(Wi) || hU(mi) || hU(li))) {
+               ii = Math.ceil(ii), ui = Math.ceil(ui), Ui = Math.ceil(Ui), Wi = Math.ceil(Wi), mi = Math.ceil(mi), li = Math.ceil(li);
+               const Ri = ii > 1 ? BU(ui / ii, 0, 1, cm) : 1,
+                 Gi = ii > 1 ? BU(Ui / ii, 0, 1, cm) : 1,
+                 Ii = Wi > 1 ? BU(mi / Wi, 0, 1, cm) : 1,
+                 vi = Wi > 1 ? BU(li / Wi, 0, 1, cm) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4078-L4277` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3384-L3629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3384-L3629) · [Before (L4078-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4078-L4277)

```diff
-         return qV
-       }
-       _rebuildBuffers() {
-         for (const VV of this._uniformBuffers) VV._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, RV.e)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (184 more removed lines; see GitHub link above)
+       };
+     const nG = ["flags", "surveys"],
+       VG = {
+         [ti]: {
+           exposure: "hidden"
+         },
+         [ri]: {
+           exposure: "hidden"
+         },
+         [ki]: {
+           exposure: "hidden"
+         },
+         [Ei]: {
+           exposure: "hidden"
+         },
+         [ni]: {
+ ... (230 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4279-L4281` → after: `L3631-L3654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3631-L3654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3631-L3654) · [Before (L4279-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4279-L4281)

```diff
-       }
-       static GetCompatibleTextureLoader(VV, GV) {
-         return null
+       },
+       HG = [
+         ["$posthog_sr_group_event_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_url_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_sampling_", {
+           exposure: "hidden"
+         }]
+       ],
+       EG = ii => {
+         const ui = VG[ii];
+         if (ui) return ui;
+         for (const [Ui, ei] of HG)
+ ... (8 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4284-L4304` → after: `L3657-L3669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3657-L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3657-L3669) · [Before (L4284-L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4284-L4304)

```diff
-     YV._RenderPassIdCounter = 0, YV._RescalePostProcessFactory = null, YV.CollisionsEpsilon = .001, YV.QueueNewFrame = gV
-   },
-   43308: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => tV
-     });
-     var kV = FV(43315),
-       iV = FV(43321),
-       lV = FV(43328),
-       fV = FV(43402);
-     class KV {
-       constructor() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new yV(VV)
-       }
-       sampleFrame() {
- ... (5 more removed lines; see GitHub link above)
+     const NG = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (ei) {
+           return !1
+         }
+       },
+       yG = (ii, ui) => ii >= ui && NG(),
+       KG = (ii, ui, Ui, ei) => {
+         if (0 === ii) {
+           if (NG()) {
+             const ii = ui + 1;
+             return ii === Ui && ei(), ii
```

#### 179. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4306` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3671) · [Before (L4306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4306)

```diff
-           this._lastFrameTimeMs = VV
+           return ui
```

#### 180. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4308-L4384` → after: `L3673-L3675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3673-L3675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3673-L3675) · [Before (L4308-L4384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4308-L4384)

```diff
-       }
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
-       }
-       get instantaneousFPS() {
-         const VV = this._rollingFrameTime.history(0);
-         return 0 === VV ? 0 : 1e3 / VV
- ... (61 more removed lines; see GitHub link above)
+         return 0
+       },
+       cG = (ii, ui) => {
```

#### 181. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4386-L4388` → after: `L3677-L3683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3677-L3683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3677-L3683) · [Before (L4386-L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4386-L4388)

```diff
-           lV = FV.getBoundingClientRect().top - GV.getBoundingClientRect().top, FV.style.verticalAlign = "baseline", iV = FV.getBoundingClientRect().top - GV.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(kV)
+           let Ui;
+           return JSON.stringify(ii, ((ii, ui) => {
+             var ei;
+             return KU(ui) ? (null !== (ei = Ui) && void 0 !== ei || (Ui = new WeakMap), Ui.has(ui) || Ui.set(ui, Jm(ui)), Ui.get(ui)) : "bigint" == typeof ui ? ui.toString() : ui
+           }), ui)
+         } catch (ui) {
+           return zU(ii)
```

#### 182. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4390-L4418` → after: `L3685-L3698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3685-L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3685-L3698) · [Before (L4390-L4418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4390-L4418)

```diff
-         const fV = {
-           ascent: iV,
-           height: lV,
-           descent: lV - iV
-         };
-         return RV(fV) ? fV : null
-       }(VV);
-       if (GV) return GV;
-       const FV = function(VV) {
-         let GV = null;
-         try {
-           "undefined" !== typeof OffscreenCanvas ? GV = new OffscreenCanvas(64, 64) : (0, LV.e)() && "function" === typeof document.createElement && (GV = document.createElement("canvas"), GV.width = 64, GV.height = 64);
-           const FV = GV?.getContext("2d");
-           if (!FV) return null;
-           FV.font = VV;
-           const kV = FV.measureText("Hg"),
- ... (13 more removed lines; see GitHub link above)
+       },
+       oG = ii => {
+         const ui = null == uU ? void 0 : uU.createElement("a");
+         return hU(ui) ? null : (ui.href = ii, ui)
+       },
+       FG = function(ii, ui) {
+         const Ui = ((ii.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
+         let ei;
+         for (let Ri = 0; Ui.length > Ri; Ri++) {
+           const ii = Ui[Ri].split("=");
+           if (ii[0] === ui) {
+             ei = ii;
+             break
+           }
```

#### 183. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4420-L4431` → after: `L3700-L3722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3700-L3722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3700-L3722) · [Before (L4420-L4431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4420-L4431)

```diff
-       }(VV);
-       return FV || function(VV) {
-         const GV = Math.max(1, function(VV) {
-             const GV = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(VV || ""));
-             return GV ? Number(GV[1]) : 16
-           }(VV)),
-           FV = .8 * GV,
-           kV = .2 * GV;
-         return {
-           ascent: FV,
-           height: FV + kV,
-           descent: kV
+         if (!OU(ei) || 2 > ei.length) return "";
+         {
+           let ii = ei[1];
+           try {
+             ii = decodeURIComponent(ii)
+           } catch (ui) {
+             cm.error("Skipping decoding for malformed query param: " + ii)
+           }
+           return ii.replace(/\+/g, " ")
+         }
+       },
+       xG = function(ii, ui, Ui) {
+         if (!ii || !ui || !ui.length) return ii;
+         const ei = ii.split("#"),
+           Ri = ei[1],
+           Wi = (ei[0] || "").split("?"),
+ ... (7 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4433` → after: `L3724-L3747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3724-L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3724-L3747) · [Before (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4433)

```diff
-       }(VV)
+         let vi = li;
+         return null != mi && (vi += "?" + Ii.join("&")), null != Ri && (vi += "#" + Ri), vi
+       },
+       aG = function(ii, ui) {
+         const Ui = ii.match(new RegExp(ui + "=([^&]*)"));
+         return Ui ? Ui[1] : null
+       },
+       AG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       MG = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...AG],
+       bG = "<masked>",
+       JG = ["li_fat_id"];
+ 
+     function wG(ii, ui, Ui) {
+       if (!uU) return {};
+       const ei = ui ? [...AG, ...Ui || []] : [],
+         Ri = BG(xG(uU.URL, ei, bG), ii),
+ ... (8 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4436-L4437` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3750-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3750-L3756) · [Before (L4436-L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4436-L4437)

```diff
-     function RV(VV) {
-       return Number.isFinite(VV.ascent) && Number.isFinite(VV.height) && Number.isFinite(VV.descent) && VV.height > 0
+     function BG(ii, ui) {
+       const Ui = MG.concat(ui || []),
+         ei = {};
+       return xm(Ui, (function(ui) {
+         const Ui = FG(ii, ui);
+         ei[ui] = Ui || null
+       })), ei
```

#### 186. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4441-L4445` → after: `L3760-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3760-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3760-L3768) · [Before (L4441-L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4441-L4445)

```diff
-       if (VV.requestPointerLock) {
-         const GV = VV.requestPointerLock();
-         GV instanceof Promise ? GV.then((() => {
-           VV.focus()
-         })).catch((() => {})) : VV.focus()
+       const ui = function(ii) {
+           return ii ? 0 === ii.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === ii.search("https?://(.*)bing.com") ? "bing" : 0 === ii.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === ii.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
+         }(ii),
+         Ui = "yahoo" != ui ? "q" : "p",
+         ei = {};
+       if (!kU(ui)) {
+         ei.$search_engine = ui;
+         const ii = uU ? FG(uU.referrer, Ui) : "";
+         ii.length && (ei.ph_keyword = ii)
```

#### 187. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4453-L4467` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3774) · [Before (L4453-L4467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4453-L4467)

```diff
-       wV || (wV = !0, MV.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, MV.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, MV.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, MV.e.prototype.getAspectRatio = function(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const FV = VV.viewport;
-         return this.getRenderWidth(GV) * FV.width / (this.getRenderHeight(GV) * FV.height)
-       }, MV.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, MV.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return navigator.language || navigator.userLanguage
```

#### 188. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4469-L4481` → after: `L3776-L3794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3776-L3794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3776-L3794) · [Before (L4469-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4469-L4481)

```diff
-     var OV = FV(43448);
-     class tV extends lV.ThinEngine {
-       static get NpmPackage() {
-         return MV.e.NpmPackage
-       }
-       static get Version() {
-         return MV.e.Version
-       }
-       static get Instances() {
-         return iV.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return iV.e.LastCreatedEngine
+ 
+     function CG() {
+       const ii = LG();
+       return "string" == typeof ii ? ii.split("-")[0] : void 0
+     }
+     const iI = "$direct";
+ 
+     function uI() {
+       return (null == uU ? void 0 : uU.referrer) || iI
+     }
+ 
+     function UI(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const ei = ii ? [...AG, ...ui || []] : [],
+         Ri = Ui ? PR(null == UU ? void 0 : UU.href) : null == UU ? void 0 : UU.href,
+         Wi = null == Ri ? void 0 : Ri.substring(0, 1e3);
+ ... (3 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4483-L4484` → after: `L3796-L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3796-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3796-L3813) · [Before (L4483-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4483-L4484)

```diff
-       static get LastCreatedScene() {
-         return iV.e.LastCreatedScene
+     }
+ 
+     function eI(ii) {
+       let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var Ui;
+       const {
+         r: ei,
+         u: Ri
+       } = ii, Wi = ui ? PR(Ri) : Ri, mi = {
+         $referrer: ei,
+         $referring_domain: null == ei ? void 0 : ei == iI ? iI : null === (Ui = oG(ei)) || void 0 === Ui ? void 0 : Ui.host
+       };
+       if (Wi) {
+         mi.$current_url = Wi;
+         const ii = oG(Wi);
+         mi.$host = null == ii ? void 0 : ii.host, mi.$pathname = null == ii ? void 0 : ii.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4486-L4487` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3815-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3815-L3817) · [Before (L4486-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4486-L4487)

```diff
-       static DefaultLoadingScreenFactory(VV) {
-         return MV.e.DefaultLoadingScreenFactory(VV)
+       if (ei) {
+         const ii = pG(ei);
+         am(mi, ii)
```

#### 191. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4489-L4490` → after: `L3819-L3826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3819-L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3819-L3826) · [Before (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4489-L4490)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!tV._RescalePostProcessFactory
+       return mi
+     }
+ 
+     function RI() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (ei) {
+         return
```

#### 192. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4492-L4493` → after: `L3828-L3900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3828-L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3828-L3900) · [Before (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+     }
+     const WI = {
+         flags: vi,
+         surveys: Iu
+       },
+       mI = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       lI = ii => `${ii}_cookie_identity_change_pending`,
+       GI = ii => {
+         let ui = "",
+           Ui = 0;
+         for (const ei of ii) {
+           const ii = encodeURIComponent(JSON.stringify(ei).slice(1, -1)).length;
+           if (Ui + ii > 1e3) break;
+           ui += ei, Ui += ii
+         }
+         return ui
+ ... (57 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4495-L4496` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3902-L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3902-L3903) · [Before (L4495-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       onCrossTabFeatureFlagChange(ii) {
+         return this._crossTabFeatureFlagHandlers.add(ii), () => this._crossTabFeatureFlagHandlers.delete(ii)
```

#### 194. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4498-L4552` → after: `L3905-L3906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3905-L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3905-L3906) · [Before (L4498-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4498-L4552)

```diff
-       constructor(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         oV(), (0, OV.b)(), super(VV, GV, FV, kV), this._performanceMonitor = new KV, this._drawCalls = new gV.b, VV && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(VV) {
-         super._sharedInit(VV),
-           function(VV, GV, FV) {
-             VV._onCanvasFocus = () => {
-               VV.onCanvasFocusObservable.notifyObservers(VV)
-             }, VV._onCanvasBlur = () => {
-               VV.onCanvasBlurObservable.notifyObservers(VV)
-             }, VV._onCanvasContextMenu = GV => {
-               VV.disableContextMenu && GV.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       destroy() {
+         this._onStorage && Lu && (Lu.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 195. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4554-L4555` → after: `L3908-L3923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3908-L3923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3908-L3923) · [Before (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4554-L4555)

```diff
-       switchFullscreen(VV) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(VV)
+       _syncCrossTabFeatureFlagProperties(ii, ui) {
+         let Ui, ei, Ri = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (ei = Pl._get(ii), kU(ei)) {
+             const ii = this._slotWriteState(ui);
+             return ii.storageValue = null, ui !== II && (ii.persisted = !1), !1
+           }
+           Ui = XI(ei)
+         } catch (ii) {
+           return !1
+         }
+         const Wi = ui === II ? Ui : Pl._parse(this._name);
+         if (Wi && this._hasCrossTabFeatureFlagIdentityMismatch(Wi)) return !1;
+         const mi = this._mergeCrossTabFeatureFlagProperties(Ui, ui, Ri);
+         return ui === II && this._splitStorage && !ZI(this._partitionProps().main, Ui) || this._rememberCrossTabStorageFingerprint(Ui, ui, !0, ei), mi
```

#### 196. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4557-L4561` → after: `L3925-L3928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3925-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3925-L3928) · [Before (L4557-L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4557-L4561)

```diff
-       enterFullscreen(VV) {
-         this.isFullscreen || (this._pointerLockRequested = VV, this._renderingCanvas && function(VV) {
-           const GV = VV.requestFullscreen || VV.webkitRequestFullscreen;
-           GV && GV.call(VV)
-         }(this._renderingCanvas))
+       _hasCrossTabFeatureFlagIdentityMismatch(ii) {
+         const ui = this.props[Ti],
+           Ui = ii[Ti];
+         return !hU(ui) && !hU(Ui) && ui !== Ui
```

#### 197. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4563-L4567` → after: `L3930-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3930-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3930-L3937) · [Before (L4563-L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const VV = document;
-           document.exitFullscreen ? document.exitFullscreen() : VV.webkitCancelFullScreen && VV.webkitCancelFullScreen()
-         }()
+       _rememberCrossTabStorageFingerprint(ii, ui, Ui, ei) {
+         const Ri = this._slotWriteState(ui);
+         Ri.storageValue = ei, ui !== II && (Ri.persisted = Ui);
+         try {
+           Ri.fingerprint = this._entryFingerprint(ii, ui)
+         } catch (ii) {
+           Ri.fingerprint = void 0
+         }
```

#### 198. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4569-L4570` → after: `L3939-L3979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3939-L3979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3939-L3979) · [Before (L4569-L4570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4569-L4570)

```diff
-       setDitheringState(VV) {
-         VV ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+       _mergeCrossTabFeatureFlagProperties(ii, ui, Ui) {
+         let ei = !1;
+         return vI.forEach((Ui => {
+           var Ri;
+           const Wi = null === (Ri = EG(Ui)) || void 0 === Ri ? void 0 : Ri.storageGroup;
+           if (ui === II && this._splitStorage && Wi || ui !== II && Wi !== ui) return;
+           const mi = Ui in ii,
+             li = this._mergePendingCrossTabFeatureFlagChanges(Ui, mi ? ii[Ui] : void 0),
+             Gi = this._pendingCrossTabFeatureFlagChanges.has(Ui) ? Ui in this.props : mi;
+           Gi === Ui in this.props && ZI(li, this.props[Ui]) || (Gi ? this._setProp(Ui, li, !1) : this._deleteProp(Ui, !1), ei = !0)
+         })), ei && Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())), ei
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4572-L4573` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3981-L3984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3981-L3984) · [Before (L4572-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4572-L4573)

```diff
-       setRasterizerState(VV) {
-         VV ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _setCrossTabFeatureFlagChangesPending(ii, ui) {
+         this._pendingCrossTabFeatureFlagChanges.set(ii, ui);
+         const Ui = EG(ii);
+         (null == Ui ? void 0 : Ui.volatile) || (this._slotWriteState((this._splitStorage ? null == Ui ? void 0 : Ui.storageGroup : void 0) || II).fingerprint = void 0, this._markGroupDirty(ii))
```

#### 200. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4575-L4577` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3986-L3987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3986-L3987) · [Before (L4575-L4577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4575-L4577)

```diff
-       setDirectViewport(VV, GV, FV, kV) {
-         const iV = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(VV, GV, FV, kV), iV
+       _markAllCrossTabFeatureFlagChangesPending() {
+         vI.forEach((ii => this._pendingCrossTabFeatureFlagChanges.set(ii, !0)))
```

#### 201. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4579-L4580` → after: `L3989-L4004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R3989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L3989-L4004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L3989-L4004) · [Before (L4579-L4580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4579-L4580)

```diff
-       scissorClear(VV, GV, FV, kV, iV) {
-         this.enableScissor(VV, GV, FV, kV), this.clear(iV, !0, !0, !0), this.disableScissor()
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const ii = Pl._get(this._name),
+             ui = XI(ii);
+           this._slotWriteState(II).storageValue = ii, vI.forEach((ii => {
+             var Ui;
+             const ei = this._splitStorage ? null === (Ui = EG(ii)) || void 0 === Ui ? void 0 : Ui.storageGroup : void 0,
+               Ri = ei ? Pl._get(this._groupEntryName(ei)) : null;
+             if (ei) {
+               const ii = this._slotWriteState(ei);
+               ii.storageValue = Ri, ii.persisted = !kU(Ri)
+             }
+             const Wi = ei && !kU(Ri) ? XI(Ri) : ui;
+             ii in this.props ? this._markPendingCrossTabFeatureFlagChanges(ii, Wi[ii], this.props[ii]) : ii in Wi && this._setCrossTabFeatureFlagChangesPending(ii, !0)
+           }))
+         } catch (ei) {}
```

#### 202. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4582-L4584` → after: `L4006-L4019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4006-L4019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4006-L4019) · [Before (L4582-L4584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4582-L4584)

```diff
-       getVertexShaderSource(VV) {
-         const GV = this._gl.getAttachedShaders(VV);
-         return GV ? this._gl.getShaderSource(GV[0]) : null
+       _mergePendingCrossTabFeatureFlagChanges(ii, ui) {
+         const Ui = this._pendingCrossTabFeatureFlagChanges.get(ii);
+         if (!Ui) return ui;
+         if (!0 === Ui) return this.props[ii];
+         if ("$active_feature_flags" === ii) {
+           const ei = new Set(OU(ui) ? ui : []),
+             Ri = new Set(OU(this.props[ii]) ? this.props[ii] : []);
+           return Ui.forEach((ii => Ri.has(ii) ? ei.add(ii) : ei.delete(ii))), Array.from(ei)
+         }
+         const ei = TU(ui) ? sR({}, ui) : {},
+           Ri = TU(this.props[ii]) ? this.props[ii] : {};
+         return Ui.forEach((ii => {
+           ii in Ri ? ei[ii] = Ri[ii] : delete ei[ii]
+         })), ei
```

#### 203. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4586-L4588` → after: `L4021-L4056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4021-L4056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4021-L4056) · [Before (L4586-L4588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4586-L4588)

```diff
-       getFragmentShaderSource(VV) {
-         const GV = this._gl.getAttachedShaders(VV);
-         return GV ? this._gl.getShaderSource(GV[1]) : null
+       _markPendingCrossTabFeatureFlagChanges(ii, ui, Ui) {
+         if (!SI(ii)) return;
+         const ei = this._pendingCrossTabFeatureFlagChanges.get(ii);
+         if (!0 === ei) return;
+         let Ri = ui;
+         if (this._splitStorageEligible) try {
+           var Wi;
+           const ui = this._splitStorage ? null === (Wi = EG(ii)) || void 0 === Wi ? void 0 : Wi.storageGroup : void 0,
+             Ui = ui ? this._groupEntryName(ui) : this._name;
+           Ri = XI(Pl._get(Ui))[ii]
+         } catch (ii) {}
+         const mi = new Set(ei || []);
+         if ("$active_feature_flags" === ii) {
+           if (!hU(ui) && !OU(ui) || !hU(Ri) && !OU(Ri) || !OU(Ui)) return void this._setCrossTabFeatureFlagChangesPending(ii, !0);
+           const ei = new Set(ui || []),
+             Wi = new Set(Ri || []),
+ ... (20 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4590-L4591` → after: `L4058-L4074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4058-L4074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4058-L4074) · [Before (L4590-L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(VV) {
-         this._framebufferDimensionsObject = VV, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _saveDebounceMs() {
+         var ii;
+         const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
+         return nU(ui) && ui > 0 ? ui : 0
+       }
+       _rememberCurrentCookieProperties(ii) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (ii) try {
+             const ui = Yl(ii, this._config.cookie_persisted_properties || []),
+               Ui = sl(ui, this._config.cookie_persisted_properties || []),
+               ei = JSON.stringify(ui) + "|" + JSON.stringify(Ui),
+               Ri = vl._get(this._name) || void 0;
+             Ri && tl(this._name, Ri) === ei && (this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = Ri)
+           } catch (ii) {} else try {
+             const ii = vl._get(this._name) || void 0;
+             this._lastSeenCookiePropertiesFingerprint = ii ? tl(this._name, ii) : void 0, this._lastSeenMainCookieValue = ii
+ ... (1 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4593-L4596` → after: `L4076-L4077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4076-L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4076-L4077) · [Before (L4593-L4596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const VV of this.scenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
-         for (const VV of this._virtualScenes) VV.resetCachedMaterial(), VV._rebuildGeometries();
-         super._rebuildBuffers()
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 206. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4598-L4599` → after: `L4079-L4127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4079-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4079-L4127) · [Before (L4598-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4598-L4599)

```diff
-       getFontOffset(VV) {
-         return jV(VV)
+       _syncCookieProperties(ii) {
+         let ui, Ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !Ui || this._cookieSyncSuppressed || !ii.cookieWinsOnConflict || "localstorage+cookie" !== ii.persistence.toLowerCase()) return !1;
+         try {
+           ui = vl._get(this._name) || void 0
+         } catch (ii) {}
+         if (!ui || ui === this._lastSeenMainCookieValue) return !1;
+         const ei = tl(this._name, ui);
+         let Ri;
+         try {
+           Ri = zl(JSON.parse(ui))
+         } catch (ii) {
+           return !1
+         }
+         if ((vl._get(this._name) || void 0) !== ui) return !1;
+         this._lastSeenCookiePropertiesFingerprint = ei, this._lastSeenMainCookieValue = ui;
+ ... (33 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4601-L4602` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4129-L4130) · [Before (L4601-L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && eV(this._renderingCanvas)
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[II], this._writeNow(!0))
```

#### 208. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4604-L4605` → after: `L4132-L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4132-L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4132-L4138) · [Before (L4604-L4605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _endCookieSyncSuppression() {
+         let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           ii ? this._publishSuppressedCookieSnapshot() : hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
```

#### 209. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4607-L4608` → after: `L4140-L4141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4140-L4141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4140-L4141) · [Before (L4607-L4608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4607-L4608)

```diff
-       vFV() {
-         this._measureFps(), super.vFV()
+       isDisabled() {
+         return !!this._disabled
```

#### 210. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4610-L4660` → after: `L4143-L4204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4143-L4204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4143-L4204) · [Before (L4610-L4660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4610-L4660)

```diff
-       _deletePipelineContext(VV) {
-         const GV = VV;
-         GV && GV.program && GV.transformFeedback && (this.deleteTransformFeedback(GV.transformFeedback), GV.transformFeedback = null), super._deletePipelineContext(VV)
-       }
-       createShaderProgram(VV, GV, FV, kV, iV) {
-         let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         iV = iV || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const fV = super.createShaderProgram(VV, GV, FV, kV, iV, lV);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), fV
-       }
-       _createShaderProgram(VV, GV, FV, kV) {
-         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const lV = kV.createProgram();
-         if (VV.program = lV, !lV) throw new Error("Unable to create program");
-         if (kV.attachShader(lV, GV), kV.attachShader(lV, FV), this.SFV > 1 && iV) {
-           const GV = this.createTransformFeedback();
- ... (35 more removed lines; see GitHub link above)
+       _buildStorage(ii) {
+         -1 === mI.indexOf(ii.persistence.toLowerCase()) && (cm.critical("Unknown persistence type " + ii.persistence + "; falling back to localStorage+cookie"), ii.persistence = "localStorage+cookie");
+         const ui = function() {
+           let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
+           const ei = [...Zl, ...ii];
+           return sR(sR({}, Pl), {}, {
+             _parse(ii) {
+               try {
+                 let Wi, mi = {};
+                 try {
+                   Wi = vl._get(ii) || void 0, mi = Wi ? zl(JSON.parse(Wi)) : {}
+                 } catch (ii) {}
+                 const li = JSON.parse(Pl._get(ii) || "{}");
+                 let Gi;
+ ... (46 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4662-L4664` → after: `L4206-L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4206-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4206-L4245) · [Before (L4662-L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4662-L4664)

```diff
-             KV = this._rescalePostProcess.getEffect();
-           KV ? KV.executeWhenCompiled(fV) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((VV => {
-             VV.executeWhenCompiled(fV)
+             _remove(ii, ui) {
+               try {
+                 null == Lu || Lu.localStorage.removeItem(ii), vl._remove(ii, ui), vl._remove(Xl(ii), ui)
+               } catch (ii) {
+                 Pl._error(ii)
+               }
+             }
+           })
+         }(ii.cookie_persisted_properties || [], ii.cookieWinsOnConflict, (() => !!this._disabled));
+         let Ui, ei = !1,
+           Ri = !1;
+         const Wi = ii.persistence.toLowerCase();
+         return "localstorage" === Wi && Pl._is_supported() ? (Ui = Pl, Ri = !0) : "localstorage+cookie" === Wi && ui._is_supported() ? (Ui = ui, Ri = !0, ei = !0) : "sessionstorage" === Wi && gl._is_supported() ? Ui = gl : "memory" === Wi ? Ui = ql : "cookie" === Wi && vl._is_sup … [truncated]
+       }
+       _groupEntryName(ii) {
+         return `${this._name}__${ii}`
+ ... (24 more added lines; see GitHub link above)
```

#### 212. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4668-L4695` → after: `L4279-L4285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4279-L4285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4279-L4285) · [Before (L4668-L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4668-L4695)

```diff
-       wrapWebGLTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const fV = new XV.e(VV, this._gl),
-           KV = new kV.d(this, 15, !0);
-         return KV._hardwareTexture = fV, KV.baseWidth = iV, KV.baseHeight = lV, KV.width = iV, KV.height = lV, KV.isReady = !0, KV.useMipMaps = GV, this.updateTextureSamplingMode(FV, KV), KV
-       }
-       updateWrappedWebGLTexture(VV, GV) {
-         if (15 !== VV.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const kV of this._renderTargetWrapperCache)
-           if (kV.textures?.includes(VV)) {
-             if (kV.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (kV._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } VV._hardwareTexture = new XV.e(GV, this._gl), VV.isReady = !0, VV._cachedCoordinatesMode = null, VV._cachedWrapU = null, VV._cachedWrapV = null, VV._cachedWrapR = null, VV._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const ii of nG) {
+           const ui = Pl._parse(this._groupEntryName(ii));
+           if (ui && !qU(ui)) {
+             const Ui = this._slotWriteState(ii);
+             Ui.persisted = !0, this._mainCarriesGroupKey(ii) || (Ui.fingerprint = this._entryFingerprint(ui, ii)), this._groupEntryIsStale(ii, ui) || am(this.props, ui)
+           }
```

#### 213. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4698-L4733` → after: `L4288-L4291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4288-L4291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4288-L4291) · [Before (L4698-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4698-L4733)

```diff
-       _uploadImageToTexture(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const iV = this._gl,
-           lV = this._getWebGLTextureType(VV.type),
-           fV = this._getInternalFormat(VV.format),
-           KV = this._getRGBABufferInternalSizedFormat(VV.type, fV),
-           yV = VV.isCube ? iV.TEXTURE_CUBE_MAP : iV.TEXTURE_2D;
-         this._bindTextureDirectly(yV, VV, !0), this._unpackFlipY(VV.invertY);
-         let IV = iV.TEXTURE_2D;
-         VV.isCube && (IV = iV.TEXTURE_CUBE_MAP_POSITIVE_X + FV), iV.texImage2D(IV, kV, KV, fV, lV, GV), this._bindTextureDirectly(yV, null, !0)
-       }
-       updateTextureComparisonFunction(VV, GV) {
-         if (1 === this.SFV) return void dV.e.Error("WebGL 1 does not support texture comparison.");
-         const FV = this._gl;
-         VV.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, VV, !0), 0 === GV ? (FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV.TEXTURE_COMPARE_FUNC, 515), FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV.TEXTURE_COMPARE_MODE, FV.NONE)) : (FV.texParameteri(FV.TEXTURE_CUBE_MAP, FV … [truncated]
- ... (20 more removed lines; see GitHub link above)
+       _mainCarriesGroupKey(ii) {
+         return Object.keys(this.props).some((ui => {
+           var Ui;
+           return (null === (Ui = EG(ui)) || void 0 === Ui ? void 0 : Ui.storageGroup) === ii
```

#### 214. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4736-L4750` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4294-L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4294-L4299) · [Before (L4736-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4736-L4750)

```diff
-       _readPixelsAsync(VV, GV, FV, kV, iV, lV, fV) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const KV = this._gl,
-           yV = KV.createBuffer();
-         KV.bindBuffer(KV.PIXEL_PACK_BUFFER, yV), KV.bufferData(KV.PIXEL_PACK_BUFFER, fV.byteLength, KV.STREAM_READ), KV.readPixels(VV, GV, FV, kV, iV, lV, 0), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, null);
-         const IV = KV.fenceSync(KV.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return IV ? (KV.flush(), this._clientWaitAsync(IV, 0, 10).then((() => (KV.deleteSync(IV), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, yV), KV.getBufferSubData(KV.PIXEL_PACK_BUFFER, 0, fV), KV.bindBuffer(KV.PIXEL_PACK_BUFFER, null), KV.deleteBuffer(yV), fV)))) : null
-       }
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(VV, GV) {
-             1 === iV.e.Instances.length && MV.e.audioEngine && (MV.e.audioEngine.dispose(), MV.e.audioEngine = null);
-             const FV = VV.getHostWindow();
-             FV && "function" === typeof FV.removeEventListener && (FV.removeEventListener("blur", VV._onBlur), FV.removeEventListener("focus", VV._onFocus)), GV && (GV.removeEventListener("focus", VV._onCanvasFocus), GV.removeEventListener("blur", VV._onCanvasBlur), GV.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       _groupEntryIsStale(ii, ui) {
+         const Ui = WI[ii];
+         if (!Ui) return !1;
+         const ei = ui[Ui],
+           Ri = this.props[Ui];
+         return nU(ei) && nU(Ri) && Ri > ei
```

#### 215. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4752-L4761` → after: `L4301-L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4301-L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4301-L4313) · [Before (L4752-L4761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4752-L4761)

```diff
-     }
-     tV.ALPHA_DISABLE = 0, tV.ALPHA_ADD = 1, tV.ALPHA_COMBINE = 2, tV.ALPHA_SUBTRACT = 3, tV.ALPHA_MULTIPLY = 4, tV.ALPHA_MAXIMIZED = 5, tV.ALPHA_ONEONE = 6, tV.ALPHA_PREMULTIPLIED = 7, tV.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, tV.ALPHA_INTERPOLATE = 9, tV.ALPHA_SCREENMODE = 10, tV.D … [truncated]
-     let qV = !1;
-     qV || (qV = !0, lV.ThinEngine.prototype.setAlphaMode = function(VV) {
-       let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       if (this._alphaMode[FV] === VV) {
-         if (!GV) {
-           const GV = 0 === VV;
-           this.depthCullingState.depthMask !== GV && (this.depthCullingState.depthMask = GV)
+       refreshKey(ii) {
+         var ui;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(ii)) return;
+         const Ui = this._splitStorage ? null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup : void 0,
+           ei = Ui ? Pl._parse(this._groupEntryName(Ui)) : this.UUi._parse(this._name);
+         if (ei && ii in ei) this._setProp(ii, ei[ii], !1);
+         else {
+           if (Ui) {
+             const ui = this.UUi._parse(this._name);
+             if (ui && ii in ui) return void this._setProp(ii, ui[ii], !1)
+           }
+           this._deleteProp(ii, !1)
```

#### 216. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4765-L4800` → after: `L4316-L4321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4316-L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4316-L4321) · [Before (L4765-L4800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4765-L4800)

```diff
-       const kV = 0 === VV;
-       this._alphaState.setAlphaBlend(!kV, FV), this._alphaState.setAlphaMode(VV, FV), GV || (this.depthCullingState.depthMask = kV), this._alphaMode[FV] = VV
-     });
-     let AV = !1;
-     ! function() {
-       if (AV) return;
-       AV = !0;
-       const VV = new WeakMap,
-         GV = new WeakMap,
-         FV = new WeakMap,
-         kV = new WeakMap;
-       lV.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return VV.get(this) ?? !1
-       }, lV.ThinEngine.prototype.setAlphaToCoverage = function(FV) {
-         (VV.get(this) !== FV || this._gl && GV.get(this) !== this._gl) && (VV.set(this, FV), this._gl && (FV ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), GV.set(this, this._gl)))
-       }, Object.defineProperty(lV.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+       save() {
+         if (this._disabled) return;
+         const ii = this._saveDebounceMs();
+         ii > 0 ? hU(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), ii)) : this._writeNow()
```

#### 217. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4802-L4813` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4323-L4324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4323-L4324) · [Before (L4802-L4813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4802-L4813)

```diff
- 
-       function GV(VV) {
-         return function(GV, FV, iV, lV, fV, KV, yV, IV) {
-           let dV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             XV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const MV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             LV = VV ? 10 : 11,
-             jV = new kV.d(this, LV);
-           jV.baseWidth = FV, jV.baseHeight = iV, jV.baseDepth = lV, jV.width = FV, jV.height = iV, jV.depth = lV, jV.format = fV, jV.type = XV, jV.generateMipMaps = KV, jV.samplingMode = IV, VV ? jV.is3D = !0 : jV.is2DArray = !0, this._doNotHandleContextLost || (jV._bufferView =  … [truncated]
-           const RV = this._getSamplingParameters(IV, KV);
-           return this._gl.texParameteri(MV, this._gl.TEXTURE_MAG_FILTER, RV.mag), this._gl.texParameteri(MV, this._gl.TEXTURE_MIN_FILTER, RV.min), KV && this._gl.generateMipmap(MV), this._bindTextureDirectly(MV, null), this._internalTexturesCache.push(jV), jV
-         }
+       flush() {
+         hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 218. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4815-L4892` → after: `L4326-L4358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4326-L4358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4326-L4358) · [Before (L4815-L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4815-L4892)

```diff
- 
-       function FV(VV) {
-         return function(GV, FV, kV, iV) {
-           let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const KV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             yV = this._getWebGLTextureType(fV),
-             IV = this._getInternalFormat(kV),
-             dV = this._getRGBABufferInternalSizedFormat(fV, kV);
-           this._bindTextureDirectly(KV, GV, !0), this._unpackFlipY(void 0 === iV || !!iV), this._doNotHandleContextLost || (GV._bufferView = FV, GV.format = kV, GV.invertY = iV, GV._compression = lV), GV.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), lV && … [truncated]
-         }
-       }
-       cV || (cV = !0, lV.ThinEngine.prototype.updateRawTexture = function(VV, GV, FV, kV) {
-         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           fV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (62 more removed lines; see GitHub link above)
+       _writeNow() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !ii) return;
+         ii || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || PI.forEach((ii => this.refreshKey(ii))));
+         const ui = !ii && !this._storageMigrationInProgress;
+         ui || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const Ui = !!ui && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && cm.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(Ui && this._crossTabFeatureFlagHandlers.forEach((ii => ii())));
+         const ei = this._writeEntry(this.UUi, this._name, this.props, II);
+         "written" === ei && this._rememberCurrentCookieProperties(this.props), "failed" !== ei && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ui && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: ii,
+           groups: ui
+ ... (17 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4894-L4917` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4360) · [Before (L4894-L4917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4894-L4917)

```diff
-             if (!kV) return;
-             const fV = kV instanceof Promise ? await kV : kV,
-               dV = jV.width;
-             if (yV) {
-               const GV = this._getWebGLTextureType(lV);
-               let FV = this._getInternalFormat(iV);
-               const kV = this._getRGBABufferInternalSizedFormat(lV);
-               let KV = !1;
-               FV === LV.RGB && (FV = LV.RGBA, KV = !0), this._bindTextureDirectly(LV.TEXTURE_CUBE_MAP, jV, !0), this._unpackFlipY(!1);
-               const IV = yV(fV);
-               for (let iV = 0; iV < IV.length; iV++) {
-                 const fV = dV >> iV;
-                 for (let yV = 0; yV < 6; yV++) {
-                   let dV = IV[iV][yV];
-                   KV && (dV = VV(dV, fV, fV, lV)), LV.texImage2D(yV, iV, kV, fV, fV, 0, FV, GV, dV)
-                 }
- ... (8 more removed lines; see GitHub link above)
+             (null == ui ? void 0 : ui.storageGroup) !== Ri || "written" !== Ui && ui.volatile || this._pendingCrossTabFeatureFlagChanges.delete(ii)
```

#### 220. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4919-L5000` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4362) · [Before (L4919-L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L4919-L5000)

```diff
-         }), void 0, FV?.offlineProvider, !0, RV), jV
-       }, lV.ThinEngine.prototype.createRawTexture2DArray = GV(!1), lV.ThinEngine.prototype.createRawTexture3D = GV(!0), lV.ThinEngine.prototype.updateRawTexture2DArray = FV(!1), lV.ThinEngine.prototype.updateRawTexture3D = FV(!0))
-     }();
-     var pV = FV(43371);
-     let aV = !1;
-     aV || (aV = !0, lV.ThinEngine.prototype._readTexturePixelsSync = function(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         fV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         KV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         yV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         IV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       const dV = this._gl;
-       if (!dV) throw new Error("Engine does not have gl rendering context.");
-       if (!this._dummyFramebuffer) {
- ... (66 more removed lines; see GitHub link above)
+         }
```

#### 221. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5002-L5006` → after: `L4364-L4377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4364-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4364-L4377) · [Before (L5002-L5006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5002-L5006)

```diff
-     });
-     var mV = FV(43438);
-     class DV {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
+       _partitionProps() {
+         const ii = {},
+           ui = {
+             flags: {},
+             surveys: {}
+           };
+         return xm(this.props, ((Ui, ei) => {
+           var Ri;
+           const Wi = null === (Ri = EG(ei)) || void 0 === Ri ? void 0 : Ri.storageGroup;
+           Wi ? ui[Wi][ei] = Ui : ii[ei] = Ui
+         })), {
+           main: ii,
+           groups: ui
+         }
```

#### 222. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5008-L5009` → after: `L4379-L4385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4379-L4385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4379-L4385) · [Before (L5008-L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5008-L5009)

```diff
-       setDepthStencilTexture(VV) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = VV, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, V … [truncated]
+       _entryFingerprint(ii, ui) {
+         if (ui === II) return JSON.stringify(ii) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const Ui = {};
+         return xm(ii, ((ii, ui) => {
+           var ei;
+           Ui[ui] = (null === (ei = EG(ui)) || void 0 === ei ? void 0 : ei.volatile) ? "__volatile__" : ii
+         })), JSON.stringify(Ui)
```

#### 223. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5011-L5012` → after: `L4387-L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4387-L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4387-L4396) · [Before (L5011-L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5011-L5012)

```diff
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       _writeEntry(ii, ui, Ui, ei) {
+         const Ri = this._slotWriteState(ei);
+         if (ei !== II && !Ri.iN && !hU(Ri.fingerprint)) return "skipped";
+         let Wi;
+         try {
+           if (Wi = this._entryFingerprint(Ui, ei), Wi === Ri.fingerprint) return Ri.iN = !1, "skipped"
+         } catch (ii) {
+           Wi = void 0
+         }
+         return ii._set(ui, Ui, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Ri.iN = !1, ei !== II && (Ri.persisted = !0), hU(Wi) || (Ri.fingerprint = Wi), this._splitStorageEligible && (Ri.storageValue = Pl._get(ui)), "written") : (this._config.d … [truncated]
```

#### 224. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5014-L5015` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4398-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4398-L4404) · [Before (L5014-L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5014-L5015)

```diff
-       get isCube() {
-         return this._isCube
+       remove() {
+         let {
+           keepGroupEntries: ii = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), hU(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.UUi._remove(this._name, !1), this.UUi._remove(this._name, !0), !ii && this._ownsSplitStorage)
+           for (const ui of nG) Pl._remove(this._groupEntryName(ui));
+         ii ? delete this._slotState[II] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 225. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5017-L5018` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4406-L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4406-L4407) · [Before (L5017-L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5017-L5018)

```diff
-       get isMulti() {
-         return this._isMulti
+       clear() {
+         this.remove(), this.props = {}
```

#### 226. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5020-L5021` → after: `L4409-L4417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4409-L4417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4409-L4417) · [Before (L5020-L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5020-L5021)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       register_once(ii, ui, Ui) {
+         if (TU(ii)) {
+           this.syncCookieProperties(), hU(ui) && (ui = "None"), this._expire_days = hU(Ui) ? this._default_expiry : Ui;
+           let ei = !1;
+           if (xm(ii, ((ii, Ui) => {
+               this.props.hasOwnProperty(Ui) && this.props[Ui] !== ui || (this._setProp(Ui, ii), ei = !0)
+             })), ei) return this.save(), !0
+         }
+         return !1
```

#### 227. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5023-L5024` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4419-L4427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4419-L4427) · [Before (L5023-L5024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5023-L5024)

```diff
-       get is3D() {
-         return this.depth > 0
+       register(ii, ui) {
+         if (TU(ii)) {
+           this.syncCookieProperties(), this._expire_days = hU(ui) ? this._default_expiry : ui;
+           let Ui = !1;
+           if (xm(ii, ((ui, ei) => {
+               ii.hasOwnProperty(ei) && (this.props[ei] !== ui || TU(ui) || OU(ui)) && (this._setProp(ei, ui), Ui = !0)
+             })), Ui) return this.save(), !0
+         }
+         return !1
```

#### 228. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5026-L5027` → after: `L4429-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4429-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4429-L4485) · [Before (L5026-L5027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5026-L5027)

```diff
-       get size() {
-         return this.width
+       unregister(ii) {
+         this.syncCookieProperties();
+         const ui = "string" == typeof ii ? [ii] : ii;
+         let Ui = !1;
+         for (const ei of ui) ei in this.props && (this._deleteProp(ei), Ui = !0);
+         Ui && this.save()
+       }
+       update_campaign_params() {
+         const ii = null == uU ? void 0 : uU.URL;
+         if (ii === this._campaign_params_url) return;
+         const ui = wG(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           Ui = !qU(bm(ui));
+         return Ui && this.register(ui), this._campaign_params_url = ii, Ui ? ui : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (41 more added lines; see GitHub link above)
```

#### 229. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5029-L5030` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4487-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4487-L4490) · [Before (L5029-L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5029-L5030)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       safe_merge(ii) {
+         return xm(this.props, (function(ui, Ui) {
+           Ui in ii || (ii[Ui] = ui)
+         })), ii
```

#### 230. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5032-L5033` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4492-L4520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4492-L4520) · [Before (L5032-L5033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5032-L5033)

```diff
-       get height() {
-         return this._size.height ?? this._size
+       update_config(ii, ui, Ui) {
+         const ei = ii.persistence !== ui.persistence,
+           Ri = !((ii, ui) => {
+             if (ii.length !== ui.length) return !1;
+             const Ui = [...ii].sort(),
+               ei = [...ui].sort();
+             return Ui.every(((ii, ui) => ii === ei[ui]))
+           })(ii.cookie_persisted_properties || [], ui.cookie_persisted_properties || []),
+           Wi = ei || Ri,
+           mi = ii.cookieWinsOnConflict !== ui.cookieWinsOnConflict,
+           li = ii.disable_persistence || !!Ui,
+           Gi = !!this._disabled && !li;
+         li || this._syncCookieProperties(ui, Gi), this._config = ii, !li && (ei || Ri || mi) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(sR(sR({}, ii), {}, {
+           cookie_persisted_properties: ui.cookie_persisted_properties
+         }), Gi));
+         const Ii = Wi || mi ? this._buildStorage(ii) : this.UUi;
+ ... (13 more added lines; see GitHub link above)
```

#### 231. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5035-L5036` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4522-L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4522-L4530) · [Before (L5035-L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5035-L5036)

```diff
-       get layers() {
-         return this._size.layers || 0
+       _truncateExistingPersonInfoForCookie() {
+         const ii = this.props[hu];
+         if (!this._storesIdentityInCookie || !TU(ii) || "string" != typeof ii.r) return;
+         const ui = GI(ii.r),
+           Ui = "string" == typeof ii.u ? GI(ii.u) : ii.u;
+         ui === ii.r && Ui === ii.u || this._setProp(hu, sR(sR({}, ii), {}, {
+           r: ui,
+           u: Ui
+         }))
```

#### 232. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5038-L5039` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4532-L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4532-L4533) · [Before (L5038-L5039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5038-L5039)

```diff
-       get depth() {
-         return this._size.depth || 0
+       set_disabled(ii) {
+         this._disabled = ii, this._disabled ? this.remove() : this.save()
```

#### 233. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5041-L5042` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4535-L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4535-L4538) · [Before (L5041-L5042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5041-L5042)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       set_cross_subdomain(ii) {
+         ii !== this._cross_subdomain && (this._cross_subdomain = ii, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 234. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5044-L5045` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4540-L4543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4540-L4543) · [Before (L5044-L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5044-L5045)

```diff
-       get textures() {
-         return this._textures
+       set_secure(ii) {
+         ii !== this._secure && (this._secure = ii, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 235. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5047-L5048` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4545-L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4545-L4547) · [Before (L5047-L5048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5047-L5048)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       set_event_timer(ii, ui) {
+         const Ui = this.props.__timers || {};
+         Ui[ii] = ui, this._setProp(Ei, Ui), this.save()
```

#### 236. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5050-L5051` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4549-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4549-L4552) · [Before (L5050-L5051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5050-L5051)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       remove_event_timer(ii) {
+         const ui = this.props.__timers || {},
+           Ui = ui[ii];
+         return hU(Ui) || (delete ui[ii], this._setProp(Ei, ui), this.save()), Ui
```

#### 237. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5053-L5058` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4554-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4554-L4555) · [Before (L5053-L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5053-L5058)

```diff
-       getBaseArrayLayer(VV) {
-         if (!this._textures) return -1;
-         const GV = this._textures[VV],
-           FV = this._layerIndices?.[VV] ?? 0,
-           kV = this._faceIndices?.[VV] ?? 0;
-         return GV.isCube ? 6 * FV + kV : GV.is3D ? 0 : FV
+       get_property(ii) {
+         return this.props[ii]
```

#### 238. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5060-L5061` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4557-L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4557-L4558) · [Before (L5060-L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5060-L5061)

```diff
-       get samples() {
-         return this._samples
+       set_property(ii, ui) {
+         this._setProp(ii, ui), this.save()
```

#### 239. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5063-L5068` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4560-L4564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4560-L4564) · [Before (L5063-L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5063-L5068)

```diff
-       setSamples(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === VV && !FV) return VV;
-         const kV = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, VV, GV) : this._engine.updateRenderTargetTextureSampleCount(this, VV);
-         return this._samples = VV, kV
+       _setProp(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var ei;
+         const Ri = this.props[ii];
+         this.props[ii] = ui, Ui && ("distinct_id" !== ii && "$user_state" !== ii || Ri === ui || (this._localIdentityChangePending = !0), DI(ii) && !ZI(Ri, ui) && this._metaIdentifierChangePending.add(ii), this._markPendingCrossTabFeatureFlagChanges(ii, Ri, ui), (null === (ei = E … [truncated]
```

#### 240. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5070-L5071` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4566-L4568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4566-L4568) · [Before (L5070-L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5070-L5071)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       _deleteProp(ii) {
+         let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[ii], ui && (SI(ii) && this._setCrossTabFeatureFlagChangesPending(ii, !0), DI(ii) && this._metaIdentifierChangePending.add(ii), this._markGroupDirty(ii))
```

#### 241. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5073-L5074` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4570-L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4570-L4573) · [Before (L5073-L5074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5073-L5074)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       _markGroupDirty(ii) {
+         var ui;
+         const Ui = null === (ui = EG(ii)) || void 0 === ui ? void 0 : ui.storageGroup;
+         Ui && (this._slotWriteState(Ui).iN = !0)
```

#### 242. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5076-L5077` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4575-L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4575-L4576) · [Before (L5076-L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5076-L5077)

```diff
-       constructor(VV, GV, FV, kV, iV) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       _slotWriteState(ii) {
+         return this._slotState[ii] || (this._slotState[ii] = {})
```

#### 243. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5079-L5080` → after: `L4578-L4606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4578-L4606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4578-L4606) · [Before (L5079-L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5079-L5080)

```diff
-       setTextures(VV) {
-         Array.isArray(VV) ? this._textures = VV : this._textures = VV ? [VV] : null
+     };
+     const YI = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       dI = "events",
+       sI = "cancelEvents",
+       OI = "popover",
+       tI = "api",
+       TI = "widget",
+       qI = "survey shown",
+       hI = "survey dismissed",
+       gI = "survey sent",
+       rI = "$survey_id",
+       kI = "$survey_iteration",
+       jI = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5082-L5085` → after: `L4608-L4626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4608-L4626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4608-L4626) · [Before (L5082-L5085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5082-L5085)

```diff
-       setTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[GV] !== VV && (this._textures[GV] && FV && this._textures[GV].dispose(), this._textures[GV] = VV)
+     }
+     const EI = "product tour shown",
+       fI = "$product_tour_last_seen_date",
+       NI = "$product_tour_type",
+       yI = om("[RateLimiter]");
+     var KI = class {
+       constructor(ii) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = ii => {
+           const ui = ii.text;
+           if (ui && ui.length) try {
+             (JSON.parse(ui).quota_limited || []).forEach((ii => {
+               yI.info(`${ii||"events"} is quota limited.`), this.serverLimits[ii] = (new Date).getTime() + 6e4
+             }))
+           } catch (ii) {
+             return void yI.warn(`could not rate limit - continuing. Error: "${null==ii?void 0:ii.message}"`, {
+               text: ui
+ ... (3 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5087-L5088` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4628-L4630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4628-L4630) · [Before (L5087-L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5087-L5088)

```diff
-       setLayerAndFaceIndices(VV, GV) {
-         this._layerIndices = VV, this._faceIndices = GV
+       get captureEventsPerSecond() {
+         var ii;
+         return (null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_per_second) || 10
```

#### 246. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5090-L5191` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4632-L4634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4632-L4634) · [Before (L5090-L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5090-L5191)

```diff
-       setLayerAndFaceIndex() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== GV && GV >= 0 && (this._layerIndices[VV] = GV), void 0 !== FV && FV >= 0 && (this._faceIndices[VV] = FV)
-       }
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           lV = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = FV, this._depthStencilTextureLabel = lV, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: GV,
-           comparisonFunction: VV,
- ... (86 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var ii;
+         return Math.max((null === (ii = this.instance.config.rate_limiting) || void 0 === ii ? void 0 : ii.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 247. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5193-L5202` → after: `L4636-L4654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4636-L4654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4636-L4654) · [Before (L5193-L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5193-L5202)

```diff
-       _rebuild() {
-         const VV = this._cloneRenderTargetWrapper();
-         if (VV) {
-           if (this._depthStencilTexture) {
-             const GV = this._depthStencilTexture.samplingMode,
-               FV = this._depthStencilTexture.format,
-               kV = 2 === GV || 3 === GV || 11 === GV;
-             VV.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, kV, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, FV, this._depthStencilTextureLabel)
-           }
-           this.samples > 1 && VV.setSamples(this.samples), VV._swapRenderTargetWrapper(this), VV.dispose()
+       clientRateLimitContext() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var ui, Ui, ei;
+         const {
+           captureEventsBurstLimit: Ri,
+           captureEventsPerSecond: Wi
+         } = this, mi = (new Date).getTime(), li = null !== (ui = null === (Ui = this.instance.persistence) || void 0 === Ui ? void 0 : Ui.get_property("$capture_rate_limit")) && void 0 !== ui ? ui : {
+           tokens: Ri,
+           last: mi
+         };
+         li.tokens += (mi - li.last) / 1e3 * Wi, li.last = mi, li.tokens > Ri && (li.tokens = Ri);
+         const Gi = 1 > li.tokens;
+         if (Gi || ii || (li.tokens = Math.max(0, li.tokens - 1)), Gi && !ii) {
+           const ii = (nU(li.dropped) ? li.dropped : 0) + 1;
+           li.dropped = ii, !this.lastEventRateLimited && this._captureWarning(ii) && (li.dropped = 0)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5205-L5208` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4657-L4659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4657-L4659) · [Before (L5205-L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let VV = 0; VV < this._textures.length; ++VV) this._textures[VV].dispose();
-         this._textures = null
+       _isPropertyAllowed(ii) {
+         const ui = this.instance.config.property_denylist;
+         return !OU(ui) || !ui.includes(ii)
```

#### 249. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5210-L5211` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4661-L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4661-L4663) · [Before (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _triggeringPage() {
+         var ii;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == UU ? void 0 : UU.pathname)) return `${null!==(ii=UU.origin)&&void 0!==ii?ii:""}${UU.pathname}`
```

#### 250. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5213-L5224` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4665-L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4665-L4675) · [Before (L5213-L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5213-L5224)

```diff
-     }
-     class CV extends DV {
-       setDepthStencilTexture(VV) {
-         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(VV, GV), !VV) return;
-         const FV = this._engine,
-           kV = this._context,
-           iV = VV._hardwareTexture;
-         if (iV && VV._autoMSAAManagement && this._MSAAFramebuffer) {
-           const GV = FV._currentFramebuffer;
-           FV._bindUnboundFramebuffer(this._MSAAFramebuffer), kV.framebufferRenderbuffer(kV.FRAMEBUFFER, (0, mV.e)(VV.format) ? kV.DEPTH_STENCIL_ATTACHMENT : kV.DEPTH_ATTACHMENT, kV.RENDERBUFFER, iV.getMSAARenderBuffer()), FV._bindUnboundFramebuffer(GV)
-         }
+       _captureWarning(ii) {
+         var ui, Ui;
+         const {
+           captureEventsBurstLimit: ei,
+           captureEventsPerSecond: Ri
+         } = this, Wi = this._triggeringPage(), mi = this._isPropertyAllowed("$session_id") ? null === (ui = (Ui = this.instance).get_session_id) || void 0 === ui ? void 0 : ui.call(Ui) : void 0, li = [`${ii} event(s) dropped since the last warning`, Wi ? `triggered on ${Wi}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${li}. Config is set to ${Ri} events per second and ${ei} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 251. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5226-L5227` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4677-L4679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4677-L4679) · [Before (L5226-L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5226-L5227)

```diff
-       constructor(VV, GV, FV, kV, iV) {
-         super(VV, GV, FV, kV), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = iV
+       isServerRateLimited(ii) {
+         const ui = this.serverLimits[ii || "events"] || !1;
+         return !1 !== ui && (new Date).getTime() < ui
```

#### 252. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5229-L5284` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4681-L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4681-L4685) · [Before (L5229-L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5229-L5284)

```diff
-       _cloneRenderTargetWrapper() {
-         let VV;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (VV = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), VV.texture.isReady = !0) : VV = super._cloneRenderTargetWrapper(), VV
-       }
-       _swapRenderTargetWrapper(VV) {
-         super._swapRenderTargetWrapper(VV), VV._framebuffer = this._framebuffer, VV._depthStencilBuffer = this._depthStencilBuffer, VV._MSAAFramebuffer = this._MSAAFramebuffer, VV._colorTextureArray = this._colorTextureArray, VV._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           lV = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const VV = this._engine,
- ... (40 more removed lines; see GitHub link above)
+     };
+     const cI = om("[RemoteConfig]");
+     var oI = class {
+       constructor(ii) {
+         this._instance = ii
```

#### 253. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5286-L5289` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4687-L4689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4687-L4689) · [Before (L5286-L5289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5286-L5289)

```diff
-       setTexture(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(VV, GV, FV), this._bindTextureRenderTarget(VV, GV)
+       get remoteConfig() {
+         var ii;
+         return null === (ii = IU._POSTHOG_REMOTE_CONFIG) || void 0 === ii || null === (ii = ii[this._instance.config.token]) || void 0 === ii ? void 0 : ii.config
```

#### 254. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5291-L5297` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4691-L4693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4691-L4693) · [Before (L5291-L5297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5291-L5297)

```diff
-       setLayerAndFaceIndices(VV, GV) {
-         if (super.setLayerAndFaceIndices(VV, GV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const FV = this._attachments?.length ?? this.textures.length;
-         for (let kV = 0; kV < FV; kV++) {
-           const VV = this.textures[kV];
-           VV && (VV.is2DArray || VV.is3D ? this._bindTextureRenderTarget(VV, kV, this.layerIndices[kV]) : VV.isCube ? this._bindTextureRenderTarget(VV, kV, this.faceIndices[kV]) : this._bindTextureRenderTarget(VV, kV))
-         }
+       _loadRemoteConfigJs(ii) {
+         var ui, Ui, ei;
+         (null === (ui = IU.__PosthogExtensions__) || void 0 === ui ? void 0 : ui.loadExternalDependency) ? null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, "remote-config", (() = … [truncated]
```

#### 255. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5299-L5305` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4695-L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4695-L4700) · [Before (L5299-L5305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5299-L5305)

```diff
-       setLayerAndFaceIndex() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           GV = arguments.length > 1 ? arguments[1] : void 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(VV, GV, FV), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const kV = this.textures[VV];
-         kV.is2DArray || kV.is3D ? this._bindTextureRenderTarget(this.textures[VV], VV, this.layerIndices[VV]) : kV.isCube && this._bindTextureRenderTarget(this.textures[VV], VV, this.faceIndices[VV])
+       _loadRemoteConfigJSON(ii) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: ii
+         })
```

#### 256. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5307-L5310` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4702-L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4702-L4714) · [Before (L5307-L5310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5307-L5310)

```diff
-       resolveMSAATextures() {
-         const VV = this._engine,
-           GV = VV._currentFramebuffer;
-         VV._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), VV._bindUnboundFramebuffer(GV)
+       load() {
+         try {
+           if (this.remoteConfig) return cI.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void cI.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((ii => {
+             if (!ii) return cI.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((ii => {
+               this._onRemoteConfig(ii.json, ii)
+             }));
+             this._onRemoteConfig(ii)
+           }))
+         } catch (ei) {
+           cI.error("Error loading remote config", ei), this._onRemoteConfig()
+         }
```

#### 257. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5312-L5315` → after: `L4716-L4733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4716-L4733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4716-L4733) · [Before (L5312-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5312-L5315)

```diff
-       dispose() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const GV = this._context;
-         VV || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _onRemoteConfig(ii, ui) {
+         !ii && ui && (0 === ui.statusCode ? ui.error || cI.warn("Failed to fetch remote config from PostHog.") : cI.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(ii ? {
+             ok: !0,
+             config: ii
+           } : {
+             ok: !1
+           })
+         } catch (ii) {
+           cI.error("Error applying remote config", ii)
+         }
+         if (!1 !== (null == ii ? void 0 : ii.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var Ui;
+           null === (Ui = this._instance.featureFlags) || void 0 === Ui || Ui.ensureFlagsLoaded()
+         } catch (ii) {
+ ... (2 more added lines; see GitHub link above)
```

#### 258. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5317-L5492` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4735-L4747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4735-L4747) · [Before (L5317-L5492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5317-L5492)

```diff
-     }
-     let UV = !1;
-     UV || (UV = !0, lV.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(VV, GV, FV) {
-       const kV = new CV(VV, GV, FV, this, this._gl);
-       return this._renderTargetWrapperCache.push(kV), kV
-     }, lV.ThinEngine.prototype.createRenderTargetTexture = function(VV, GV) {
-       const FV = this._createHardwareRenderTargetWrapper(!1, !1, VV);
-       let kV, iV, lV = !0,
-         fV = !1,
-         KV = !1,
-         yV = 1;
-       void 0 !== GV && "object" === typeof GV && (lV = GV.generateDepthBuffer ?? !0, fV = !!GV.generateStencilBuffer, KV = !!GV.noColorAttachment, kV = GV.colorAttachment, yV = GV.samples ?? 1, iV = GV.label);
-       const IV = kV || (KV ? null : this._createInternalTexture(VV, GV, !0, 5)),
-         dV = VV.width || VV,
-         XV = VV.height || VV,
-         MV = this._currentFramebuffer,
- ... (160 more removed lines; see GitHub link above)
+     };
+     var FI = Uint8Array,
+       xI = Uint16Array,
+       aI = Uint32Array,
+       AI = new FI([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       MI = new FI([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       bI = new FI([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       JI = function(ii, ui) {
+         for (var Ui = new xI(31), ei = 0; 31 > ei; ++ei) Ui[ei] = ui += 1 << ii[ei - 1];
+         var Ri = new aI(Ui[30]);
+         for (ei = 1; 30 > ei; ++ei)
+           for (var Wi = Ui[ei]; Ui[ei + 1] > Wi; ++Wi) Ri[Wi] = Wi - Ui[ei] << 5 | ei;
+         return [Ui, Ri]
```

#### 259. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5494-L5495` → after: `L4749-L4768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4749-L4768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4749-L4768) · [Before (L5494-L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5494-L5495)

```diff
-       set: function(VV) {
-         this._loadingScreen = VV
+       wI = JI(AI, 2),
+       BI = wI[1];
+     wI[0][28] = 258, BI[258] = 28;
+     for (var pI = JI(MI, 0)[1], LI = new xI(32768), CI = 0; 32768 > CI; ++CI) {
+       var iv = (43690 & CI) >>> 1 | (21845 & CI) << 1;
+       LI[CI] = ((65280 & (iv = (61680 & (iv = (52428 & iv) >>> 2 | (13107 & iv) << 2)) >>> 4 | (3855 & iv) << 4)) >>> 8 | (255 & iv) << 8) >>> 1
+     }
+     var uv = function(ii, ui, Ui) {
+         for (var ei = ii.length, Ri = 0, Wi = new xI(ui); ei > Ri; ++Ri) ++Wi[ii[Ri] - 1];
+         var mi, li = new xI(ui);
+         for (Ri = 0; ui > Ri; ++Ri) li[Ri] = li[Ri - 1] + Wi[Ri - 1] << 1;
+         if (Ui) {
+           mi = new xI(1 << ui);
+           var Gi = 15 - ui;
+           for (Ri = 0; ei > Ri; ++Ri)
+             if (ii[Ri])
+ ... (4 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5497-L5501` → after: `L4770-L4780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4770-L4780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4770-L4780) · [Before (L5497-L5501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5497-L5501)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(MV.e.prototype, "loadingUIText", {
-       set: function(VV) {
-         this.loadingScreen.loadingUIText = VV
+       Uv = new FI(288);
+     for (CI = 0; 144 > CI; ++CI) Uv[CI] = 8;
+     for (CI = 144; 256 > CI; ++CI) Uv[CI] = 9;
+     for (CI = 256; 280 > CI; ++CI) Uv[CI] = 7;
+     for (CI = 280; 288 > CI; ++CI) Uv[CI] = 8;
+     var ev = new FI(32);
+     for (CI = 0; 32 > CI; ++CI) ev[CI] = 5;
+     var Rv = uv(Uv, 9, 0),
+       Wv = uv(ev, 5, 0),
+       mv = function(ii) {
+         return (ii / 8 | 0) + (7 & ii && 1)
```

#### 261. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5503-L5507` → after: `L4782-L4785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4782-L4785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4782-L4785) · [Before (L5503-L5507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(MV.e.prototype, "loadingUIBackgroundColor", {
-       set: function(VV) {
-         this.loadingScreen.loadingUIBackgroundColor = VV
+       lv = function(ii, ui, Ui) {
+         (null == ui || 0 > ui) && (ui = 0), (null == Ui || Ui > ii.length) && (Ui = ii.length);
+         var ei = new(ii instanceof xI ? xI : ii instanceof aI ? aI : FI)(Ui - ui);
+         return ei.set(ii.subarray(ui, Ui)), ei
```

#### 262. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5509-L5663` → after: `L4787-L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4787-L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4787-L4851) · [Before (L5509-L5663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), oV();
-     let SV = !1;
-     SV || (SV = !0, MV.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, MV.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, MV.e.prototype.setDepthFunction = function(VV) {
-       this._depthCullingState.depthFunc = VV
-     }, MV.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, MV.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, MV.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       Gv = function(ii, ui, Ui) {
+         var ei = ui / 8 | 0;
+         ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8
+       },
+       Iv = function(ii, ui, Ui) {
+         var ei = ui / 8 | 0;
+         ii[ei] |= Ui <<= 7 & ui, ii[ei + 1] |= Ui >>> 8, ii[ei + 2] |= Ui >>> 16
+       },
+       vv = function(ii, ui) {
+         for (var Ui = [], ei = 0; ii.length > ei; ++ei) ii[ei] && Ui.push({
+           s: ei,
+           f: ii[ei]
+         });
+         var Ri = Ui.length,
+           Wi = Ui.slice();
+         if (!Ri) return [new FI(0), 0];
+ ... (49 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5665-L5725` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4853) · [Before (L5665-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5665-L5725)

```diff
-         kV.MatrixUse64Bits = VV, kV.MatrixCurrentType = kV.MatrixUse64Bits ? Array : Float32Array, kV.MatrixTrackedMatrices = null
-       }
-     }
-     kV.MatrixUse64Bits = !1, kV.MatrixTrackPrecisionChange = !0, kV.MatrixCurrentType = Float32Array, kV.MatrixTrackedMatrices = []
-   },
-   43342: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => kV
-     });
-     class kV {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? kV.ShadersRepository : kV.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? kV.ShadersStore : kV.ShadersStoreWGSL
-       }
- ... (45 more removed lines; see GitHub link above)
+           Zi = ui
```

#### 264. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5727` → after: `L4855-L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4855-L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4855-L4920) · [Before (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5727)

```diff
-         iV.forEach(((VV, GV) => {
+         return [new FI(Di), Zi]
+       },
+       Sv = function(ii, ui, Ui) {
+         return -1 == ii.s ? Math.max(Sv(ii.l, ui, Ui + 1), Sv(ii.r, ui, Ui + 1)) : ui[ii.s] = Ui
+       },
+       Pv = function(ii) {
+         for (var ui = ii.length; ui && !ii[--ui];);
+         for (var Ui = new xI(++ui), ei = 0, Ri = ii[0], Wi = 1, mi = function(ii) {
+             Ui[ei++] = ii
+           }, li = 1; ui >= li; ++li)
+           if (ii[li] == Ri && li != ui) ++Wi;
+           else {
+             if (!Ri && Wi > 2) {
+               for (; Wi > 138; Wi -= 138) mi(32754);
+               Wi > 2 && (mi(Wi > 10 ? Wi - 11 << 5 | 28690 : Wi - 3 << 5 | 12305), Wi = 0)
+             } else if (Wi > 3) {
+ ... (50 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5749-L5888` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4923-L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4923-L4926) · [Before (L5749-L5888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5749-L5888)

```diff
-         return void 0 === lV && (lV = this._matrixValueCache[VV] = new Float32Array(16)), lV.set(iV), this._valueCache[VV] = kV, !0
-       }
-       _cacheFloat2(VV, GV, FV) {
-         let kV = this._valueCache[VV];
-         if (!kV || 2 !== kV.length) return kV = [GV, FV], this._valueCache[VV] = kV, !0;
-         let iV = !1;
-         return kV[0] !== GV && (kV[0] = GV, iV = !0), kV[1] !== FV && (kV[1] = FV, iV = !0), iV
-       }
-       _cacheFloat3(VV, GV, FV, kV) {
-         let iV = this._valueCache[VV];
-         if (!iV || 3 !== iV.length) return iV = [GV, FV, kV], this._valueCache[VV] = iV, !0;
-         let lV = !1;
-         return iV[0] !== GV && (iV[0] = GV, lV = !0), iV[1] !== FV && (iV[1] = FV, lV = !0), iV[2] !== kV && (iV[2] = kV, lV = !0), lV
-       }
-       _cacheFloat4(VV, GV, FV, kV, iV) {
-         let lV = this._valueCache[VV];
- ... (124 more removed lines; see GitHub link above)
+         return ii
+       }()),
+       Yv = function(ii, ui, Ui) {
+         for (; Ui; ++ui) ii[ui] = Ui, Ui >>>= 8
```

#### 266. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5890-L5893` → after: `L4928-L4934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4928-L4934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4928-L4934) · [Before (L5890-L5893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5890-L5893)

```diff
- 
-     function KV(VV) {
-       let GV = lV.get(VV);
-       if (!GV) {
+     const dv = !!RU || !!eU,
+       sv = new WeakMap,
+       Ov = "text/plain";
+     let tv = 0,
+       Tv = !1;
+     const qv = (ii, ui) => {
+         const [Ui, ei] = ii.split("#"), [Ri, Wi] = Ui.split("?");
```

#### 267. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5895-L5965` → after: `L4936-L5062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4936-L5062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L4936-L5062) · [Before (L5895-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5895-L5965)

```diff
-         GV = {
-           _webGLVersion: VV.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: VV,
-           parallelShaderCompile: VV.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, lV.set(VV, GV)
-       }
-       return GV
-     }
- 
-     function yV(VV) {
-       lV.delete(VV)
-     }
- 
-     function IV(VV, GV, FV, kV, iV, lV) {
-       const fV = KV(kV);
- ... (55 more removed lines; see GitHub link above)
+         const mi = Wi.split("&").filter((ii => ii.split("=")[0] !== ui)).join("&");
+         return `${Ri}${mi?`?${mi}`:""}${ei?`#${ei}`:""}`
+       },
+       hv = function(ii, ui) {
+         let Ui = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var ei;
+         const [Ri, Wi] = ii.split("?"), mi = sR({}, ui), li = null !== (ei = null == Wi ? void 0 : Wi.split("&").map((ii => {
+           var ui;
+           const [ei, Ri] = ii.split("="), Wi = Ui && null !== (ui = mi[ei]) && void 0 !== ui ? ui : Ri;
+           return delete mi[ei], `${ei}=${Wi}`
+         }))) && void 0 !== ei ? ei : [], Gi = function(ii) {
+           let ui, Ui, ei = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Ri = [];
+           return xm(ii, (function(ii, ei) {
+             hU(ii) || hU(ei) || "undefined" === ei || (ui = encodeURIComponent((ii => ii instanceof File)(ii) ? ii.name : ii.toString()), Ui = encodeURIComponent(ei), Ri[Ri.length] = Ui + "=" + ui)
+           })), Ri.join(ei)
+ ... (111 more added lines; see GitHub link above)
```

#### 268. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L5967-L6026` → after: `L5064-L5073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5064-L5073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5064-L5073) · [Before (L5967-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L5967-L6026)

```diff
-       }
-       kV.deleteShader(iV), kV.deleteShader(lV), VV.vertexShader = void 0, VV.fragmentShader = void 0, VV.onCompiled && (VV.onCompiled(), VV.onCompiled = void 0)
-     }
- 
-     function RV(VV, GV, FV, kV, iV, lV, fV, yV, XV) {
-       let MV = arguments.length > 10 ? arguments[10] : void 0,
-         LV = arguments.length > 11 ? arguments[11] : void 0,
-         jV = arguments.length > 12 ? arguments[12] : void 0;
-       const RV = KV(VV.context);
-       LV || (LV = RV.createRawShaderProgramInjection ?? IV), jV || (jV = RV.createShaderProgramInjection ?? dV);
-       const eV = VV;
-       eV.program = kV ? LV(eV, GV, FV, eV.context, XV) : jV(eV, GV, FV, yV, eV.context, XV), eV.program.__SPECTOR_rebuildProgram = fV, MV()
-     }
- 
-     function eV(VV, GV, FV, kV, lV, fV) {
-       return gV((0, iV.i)(VV, FV, kV), GV, lV, fV)
- ... (44 more removed lines; see GitHub link above)
+         if (Ui === YI.Base64) {
+           const ii = function(ii) {
+               return ii ? btoa(encodeURIComponent(ii).replace(/%([0-9A-F]{2})/g, ((ii, ui) => String.fromCharCode(parseInt(ui, 16))))) : ii
+             }(cG(ui)),
+             Ui = (ii => "data=" + encodeURIComponent("string" == typeof ii ? ii : cG(ii)))(ii);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: Ui,
+             estimatedSize: new Blob([Ui]).size
+           }
```

#### 269. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6028-L6029` → after: `L5075-L5396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5075-L5396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5075-L5396) · [Before (L6028-L6029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6028-L6029)

```diff
-         return VV
-       }
+         const ei = cG(ui);
+         return {
+           contentType: "application/json",
+           body: ei,
+           estimatedSize: new Blob([ei]).size
+         }
+       },
+       rv = ii => {
+         const ui = () => "sendBeacon" === ii.transport ? {
+           url: hv(ii.url, {
+             compression: YI.Base64
+           }),
+           encodedBody: gv(sR(sR({}, ii), {}, {
+             compression: YI.Base64,
+             _encodedBody: void 0
+           }))
+ ... (306 more added lines; see GitHub link above)
```

#### 270. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6031-L6034` → after: `L5398-L5413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5398-L5413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5398-L5413) · [Before (L6031-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6031-L6034)

```diff
-     const dV = /(flat\s)?\s*varying\s*.*/;
-     class XV {
-       constructor() {
-         this.shaderLanguage = 0
+     var Fv = class {
+       constructor(ii, ui) {
+         this._isPaused = !0, this._queue = [], this._flushTimeoutMs = BU((null == ui ? void 0 : ui.flush_interval_ms) || 3e3, 250, 5e3, cm.createLogger("flush interval"), 3e3), this._sendRequest = ii
+       }
+       enqueue(ii) {
+         this._queue.push(ii), this._flushTimeout || this._setFlushTimeout()
+       }
+       unload() {
+         this._clearFlushTimeout();
+         const ii = this._queue.length > 0 ? this._formatQueue() : {},
+           ui = Object.values(ii);
+         [...ui.filter((ii => 0 === ii.url.indexOf("/e"))), ...ui.filter((ii => 0 !== ii.url.indexOf("/e")))].map((ii => {
+           this._sendRequestSafely(sR(sR({}, ii), {}, {
+             callback: void 0
+           }), "sendBeacon")
+         }))
```

#### 271. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6036-L6037` → after: `L5415-L5416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5415-L5416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5415-L5416) · [Before (L6036-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6036-L6037)

```diff
-       attributeProcessor(VV) {
-         return VV.replace("attribute", "in")
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 272. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6039-L6040` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5418-L5421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5418-L5421) · [Before (L6039-L6040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6039-L6040)

```diff
-       varyingCheck(VV, GV) {
-         return dV.test(VV)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 273. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6042-L6043` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5423-L5427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5423-L5427) · [Before (L6042-L6043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6042-L6043)

```diff
-       varyingProcessor(VV, GV) {
-         return VV.replace("varying", GV ? "in" : "out")
+       _flush() {
+         if (this._queue.length > 0) {
+           const ii = this._formatQueue();
+           for (const ui in ii) this._sendRequestSafely(ii[ui])
+         }
```

#### 274. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6045-L6054` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5429-L5433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5429-L5433) · [Before (L6045-L6054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6045-L6054)

```diff
-       postProcessor(VV, GV, FV) {
-         const kV = -1 !== VV.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (VV = (VV = VV.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), FV) {
-           const FV = -1 !== VV.search(/layout *\(location *= *0\) *out/g),
-             iV = -1 !== GV.indexOf("#define DUAL_SOURCE_BLENDING"),
-             lV = iV ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           iV && (VV = "#extension GL_EXT_blend_func_extended : require\n" + VV), VV = (VV = (VV = (VV = (VV = (VV = (VV = VV.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           GV.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (VV = "invariant gl_Position;\n" + VV);
-           if (-1 !== GV.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + VV
+       _sendRequestSafely(ii, ui) {
+         try {
+           this._sendRequest(ii, ui)
+         } catch (ii) {
+           cm.error(ii)
```

#### 275. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6058-L6091` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5436-L5437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5436-L5437) · [Before (L6058-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6058-L6091)

```diff
-     }
-     var MV = FV(43414),
-       LV = FV(43422),
-       jV = FV(43429),
-       RV = FV(43315),
-       eV = FV(43371),
-       gV = FV(43351),
-       YV = FV(43438),
-       wV = FV(43408);
-     class oV {}
-     class OV extends lV.e {
-       get name() {
-         return this._name
-       }
-       set name(VV) {
-         this._name = VV
- ... (18 more removed lines; see GitHub link above)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 276. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6093-L6094` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5439-L5458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5439-L5458) · [Before (L6093-L6094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       _formatQueue() {
+         const ii = {},
+           ui = {};
+         xm(this._queue, (Ui => {
+           var ei;
+           const Ri = Ui,
+             Wi = ((Ri ? Ri.batchKey : null) || Ri.url) + (Ri.batchGroup ? `:${Ri.batchGroup}` : "");
+           hU(ii[Wi]) && (ii[Wi] = sR(sR({}, Ri), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), ui[Wi] = []), null === (ei = ii[Wi].data) || void 0 === ei || ei.push(Ri.data), Ri.callback && ui[Wi].push(Ri.callback)
+         }));
+         for (const Ui in ui) {
+           const ei = ui[Ui];
+           ei.length && (ii[Ui].callback = ii => {
+ ... (4 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6096-L6128` → after: `L5460-L5493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5460-L5493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5460-L5493) · [Before (L6096-L6128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6096-L6128)

```diff
-       constructor(VV, GV, FV, kV) {
-         if (FV = FV || {}, super(GV ?? FV.antialias, FV, kV), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let lV;
-         if (VV.getContext) {
-           if (lV = VV, void 0 === FV.preserveDrawingBuffer && (FV.preserveDrawingBuffer = !1), void 0 === FV.xrCompatible && (FV.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const VV = navigator.userAgent;
-             for (const GV of OV.ExceptionList) {
-               const kV = GV.key,
-                 iV = GV.targets;
-               if (new RegExp(kV).test(VV)) {
-                 if (GV.capture && GV.captureConstraint) {
-                   const FV = GV.capture,
-                     kV = GV.captureConstraint,
-                     iV = new RegExp(FV).exec(VV);
-                   if (iV && iV.length > 0) {
- ... (17 more removed lines; see GitHub link above)
+     };
+     const xv = ["retriesPerformedSoFar"];
+     var av = class {
+         constructor(ii) {
+           this._instance = ii, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!hU(Lu) && "onLine" in Lu.navigator) {
+             if (this._areWeOnline = Lu.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, pm(Lu, "online", this._onlineListener), pm(Lu, "offline", this._offlineListener)
+           }
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6130-L6147` → after: `L5495-L5535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5495-L5535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5495-L5535) · [Before (L6130-L6147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6130-L6147)

```diff
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, iV.C)(this._gl)
-             } : (this._onContextLost = VV => {
-               VV.preventDefault(), this._contextWasLost = !0, (0, iV.C)(this._gl), KV.e.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, lV.addEventListener("webglcontextrestored", this._onContextRestored, !1), FV.powerPreference = FV.powerPreference || "high-performance"), lV.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (FV.xrCompatible = !1), !FV.disableWebG … [truncated]
-             this._gl = lV.getContext("webgl2", FV) || lV.getContext("experimental-webgl2", FV), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (dV) {}
-           if (!this._gl) {
-             if (!lV) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = lV.getContext("webgl", FV) || lV.getContext("experimental-webgl", FV)
-             } catch (dV) {
-               throw new Error("WebGL not supported", {
- ... (2 more removed lines; see GitHub link above)
+             null === (Ri = ei.callback) || void 0 === Ri || Ri.call(ei, ii)
+           }))
+         }
+         _enqueue(ii, ui) {
+           const Ui = ii.retriesPerformedSoFar || 0;
+           ii.retriesPerformedSoFar = Ui + 1;
+           const ei = Math.max(function(ii) {
+               const ui = 3e3 * Math.pow(2, ii),
+                 Ui = ui / 2,
+                 ei = Math.min(18e5, ui),
+                 Ri = (Math.random() - .5) * (ei - Ui);
+               return Math.ceil(ei + Ri)
+             }(Ui), null != ui ? ui : 0),
+             Ri = Date.now() + ei;
+           this._queue.push({
+             retryAt: Ri,
+ ... (25 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6150-L6172` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5545) · [Before (L6150-L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6150-L6172)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = VV, lV = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const GV = this._gl.getContextAttributes();
-           GV && (FV.stencil = GV.stencil)
-         }
-         this._sharedInit(lV), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== FV.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = FV.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let iV = 0; iV < this._caps.maxVertexAttribs; iV++) this._currentBufferPointers[iV] = new oV;
-         this._shaderProcessor = this.SFV > 1 ? new XV : new IV;
-         const fV = `Babylon.js v${OV.Version}`;
-         KV.e.Log(fV + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", fV);
-         const yV = (0, iV.E)(this._gl);
-         yV.validateShaderPrograms = this.validateShaderPrograms, yV.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
-       _clearEmptyResources() {
-         this._dummyFramebuffer = null, super._clearEmptyResources()
- ... (7 more removed lines; see GitHub link above)
+           this._queue = []
```

#### 280. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6174-L6249` → after: `L5547-L5558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5547-L5558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5547-L5558) · [Before (L6174-L6249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+       },
+       Av = class {
+         constructor(ii) {
+           this._instance = ii, this._updateScrollData = () => {
+             var ii, ui, Ui, ei;
+             this._context || (this._context = {});
+             const Ri = this.scrollElement(),
+               Wi = this.scrollY(),
+               mi = Ri ? Math.max(0, Ri.scrollHeight - Ri.clientHeight) : 0,
+               li = Wi + ((null == Ri ? void 0 : Ri.clientHeight) || 0),
+               Gi = (null == Ri ? void 0 : Ri.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(Wi), this._context.maxScrollY = Math.max(Wi, null !== (ii = this._context.maxScrollY) && void 0 !== ii ? ii : 0), this._context.maxScrollHeight = Math.max(mi, null !== (ui = this._context.maxScrollHeight) && void 0 !== ui ? ui : 0 … [truncated]
```

#### 281. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6252-L6255` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5561-L5562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5561-L5562) · [Before (L6252-L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const VV = this._gl.getExtension("WEBGL_depth_texture");
-           null != VV && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = VV.UNSIGNED_INT_24_8_WEBGL)
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
```

#### 282. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6257-L6261` → after: `L5564-L5565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5564-L5565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5564-L5565) · [Before (L6257-L6261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const VV = this._gl.getExtension("OES_vertex_array_object");
-           null != VV && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = VV.createVertexArrayOES.bind(VV), this._gl.bindVertexArray = VV.bindVertexArrayOES.bind(VV), this._gl.deleteVertexArray = VV.deleteVertexArrayOES.bind(VV))
+         getContext() {
+           return this._context
```

#### 283. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6263-L6266` → after: `L5567-L5588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5567-L5588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5567-L5588) · [Before (L6263-L6266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const VV = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != VV ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = VV.drawArraysInstancedANGLE.bind(VV), this._gl.drawElementsInstanced = VV.drawElementsInstancedANGLE.bind(VV), this._gl.vertexAttribDivisor = VV.vertexAttribDivisorANGLE.bind(VV)) : this._caps … [truncated]
+         resetContext() {
+           const ii = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), ii
+         }
+         startMeasuringScrollPosition() {
+           pm(Lu, "scroll", this._updateScrollData, {
+             capture: !0
+           }), pm(Lu, "scrollend", this._updateScrollData, {
+             capture: !0
+           }), pm(Lu, "resize", this._updateScrollData)
+         }
+         scrollElement() {
+           var ii;
+           if (!this._scrollRoot) return null == Lu || null === (ii = Lu.document) || void 0 === ii ? void 0 : ii.documentElement;
+           {
+             const ii = OU(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
+ ... (6 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6268-L6274` → after: `L5590-L5595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5590-L5595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5590-L5595) · [Before (L6268-L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             GV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (VV && GV && (this._caps.highPrecisionShaderSupported = 0 !== VV.precision && 0 !== GV.precision, this._caps.shaderFloatPrecision = Math.min(VV.precision, GV.precision)), !this._shouldUseHighPrecisionShader) {
-             const VV = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               GV = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             VV && GV && (this._caps.shaderFloatPrecision = Math.min(VV.precision, GV.precision))
+         _scrollPosition(ii) {
+           var ui, Ui;
+           const ei = "y" === ii ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const ii = this.scrollElement();
+             return ii && ii[ei] || 0
```

#### 285. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6276` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5597) · [Before (L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return Lu ? "y" === ii ? Lu.scrollY || Lu.pageYOffset || (null === (ui = Lu.document) || void 0 === ui || null === (ui = ui.documentElement) || void 0 === ui ? void 0 : ui.scrollTop) || 0 : Lu.scrollX || Lu.pageXOffset || (null === (Ui = Lu.document) || void 0 === Ui || … [truncated]
```

#### 286. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6278-L6294` → after: `L5599-L5617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5599-L5617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5599-L5617) · [Before (L6278-L6294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6278-L6294)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const VV = this._gl.getExtension("EXT_blend_minmax");
-           null != VV && (this._caps.blendMinMax = !0, this._gl.MAX = VV.MAX_EXT, this._gl.MIN = VV.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const VV = this._gl.getExtension("EXT_sRGB");
-             null != VV && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: VV.SRGB_EXT,
-               SRGB8: VV.SRGB_ALPHA_EXT,
- ... (1 more removed lines; see GitHub link above)
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const Mv = ii => UI(null == ii ? void 0 : ii.config.mask_personal_data_properties, null == ii ? void 0 : ii.config.custom_personal_data_properties, null == ii ? void 0 : ii.config.disable_capture_url_hashes);
+     var bv = class {
+         constructor(ii, ui, Ui, ei) {
+           this._onSessionIdCallback = ii => {
+             const ui = this._getStored();
+             if (ui && ui.sessionId === ii) return;
+             const Ui = {
+               sessionId: ii,
+               props: this._sessionSourceParamGenerator(this._instance)
+ ... (3 more added lines; see GitHub link above)
```

#### 287. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6296-L6355` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5619) · [Before (L6296-L6355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6296-L6355)

```diff
-           }
-           if (this._creationOptions) {
-             const VV = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== VV && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && VV)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let FV = 0; FV < this._maxSimultaneousTextures; FV++) this._nextFreeTextureSlots.push(FV);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
- ... (44 more removed lines; see GitHub link above)
+           }, this._instance = ii, this._sessionIdManager = ui, this._persistence = Ui, this._sessionSourceParamGenerator = ei || Mv, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
```

#### 288. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6357-L6381` → after: `L5621-L5647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5621-L5647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5621-L5647) · [Before (L6357-L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6357-L6381)

```diff
-       }
-       extractDriverInfo() {
-         const VV = this.getGlInfo();
-         return VV && VV.renderer ? VV.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(VV, GV, FV) {
-         let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const lV = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = lV;
- ... (9 more removed lines; see GitHub link above)
+         _getStored() {
+           return this._persistence.props[Ou]
+         }
+         getSetOnceProps() {
+           var ii;
+           const ui = null === (ii = this._getStored()) || void 0 === ii ? void 0 : ii.props;
+           return ui ? "r" in ui ? eI(ui, this._instance.config.disable_capture_url_hashes) : {
+             $referring_domain: ui.referringDomain,
+             $pathname: ui.initialPathName,
+             utm_source: ui.utm_source,
+             utm_campaign: ui.utm_campaign,
+             utm_medium: ui.utm_medium,
+             utm_content: ui.utm_content,
+             utm_term: ui.utm_term
+           } : {}
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6385-L6391` → after: `L5650-L5652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5650-L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5650-L5652) · [Before (L6385-L6391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6385-L6391)

```diff
-         FV && (this.UFV ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), fV |= this._gl.DEPTH_BUFFER_BIT), kV && (this._gl.clearStencil(iV), fV |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(fV)
-       }
-       _clearColorAttachment(VV, GV, FV, kV) {
-         if ((0, YV.h)(FV)) {
-           const FV = (0, YV.j)(kV),
-             iV = FV ? OV._TempClearColorUint32 : OV._TempClearColorInt32;
-           return iV[0] = GV.r, iV[1] = GV.g, iV[2] = GV.b, iV[3] = GV.a, void(FV ? this._gl.clearBufferuiv(this._gl.COLOR, VV, iV) : this._gl.clearBufferiv(this._gl.COLOR, VV, iV))
+         emit(ii, ui) {
+           for (const Ui of this._events[ii] || []) Ui(ui);
+           for (const Ui of this._events["*"] || []) Ui(ii, ui)
```

#### 290. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6393-L6454` → after: `L5654-L5662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5654-L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5654-L5662) · [Before (L6393-L6454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6393-L6454)

```diff
-         OV._TempClearColorFloat32[0] = GV.r, OV._TempClearColorFloat32[1] = GV.g, OV._TempClearColorFloat32[2] = GV.b, OV._TempClearColorFloat32[3] = GV.a, this._gl.clearBufferfv(this._gl.COLOR, VV, OV._TempClearColorFloat32)
-       }
-       _viewport(VV, GV, FV, kV) {
-         VV === this._viewportCached.x && GV === this._viewportCached.y && FV === this._viewportCached.z && kV === this._viewportCached.w || (this._viewportCached.x = VV, this._viewportCached.y = GV, this._viewportCached.z = FV, this._viewportCached.w = kV, this._gl.viewport(VV, G … [truncated]
-       }
-       rX() {
-         super.rX(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           FV = arguments.length > 2 ? arguments[2] : void 0,
-           kV = arguments.length > 3 ? arguments[3] : void 0,
-           iV = arguments.length > 4 ? arguments[4] : void 0,
- ... (46 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const wv = om("[SessionId]"),
+       Bv = 864e5;
+     var pv = class {
+       on(ii, ui) {
+         return this._eventEmitter.on(ii, ui)
```

#### 291. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6456-L6457` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5664-L5704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5664-L5704) · [Before (L6456-L6457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6456-L6457)

```diff
-       generateMipMapsFramebuffer(VV) {
-         VV.isMulti || !VV.texture?.generateMipMaps || VV.isCube || this.generateMipmaps(VV.texture)
+       constructor(ii, ui, Ui) {
+         var ei;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Jv, this._sessionHasBeenIdleTooLong = (ii, ui) => !(!VU(ii) || ! … [truncated]
+         if ("always" === ii.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = ii.config, this._persistence = ii.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ui || Wl, this._w … [truncated]
+         const Ri = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * BU(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, wv.createLogger("session_idle_timeout_seconds"), 1800), ii.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Ri + "_window_id", this._primary_window_exists_storage_key = "ph_" + Ri + "_primary_window_exists", this._canUseSessionStorage()) {
+           const ii = gl._parse(this._window_id_storage_key),
+             ui = gl._parse(this._primary_window_exists_storage_key);
+           ii && !ui ? this._windowId = ii : gl._remove(this._window_id_storage_key), gl._set(this._primary_window_exists_storage_key, !0)
+         }(null === (ei = this._config.bootstrap) || void 0 === ei ? void 0 : ei.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 292. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6459-L6464` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5706-L5709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5706-L5709) · [Before (L6459-L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6459-L6464)

```diff
-       resolveFramebuffer(VV) {
-         const GV = VV,
-           FV = this._gl;
-         if (!GV._MSAAFramebuffer || GV.isMulti) return;
-         let kV = GV.resolveMSAAColors ? FV.COLOR_BUFFER_BIT : 0;
-         kV |= GV._generateDepthBuffer && GV.resolveMSAADepth ? FV.DEPTH_BUFFER_BIT : 0, kV |= GV._generateStencilBuffer && GV.resolveMSAAStencil ? FV.STENCIL_BUFFER_BIT : 0, FV.bindFramebuffer(FV.READ_FRAMEBUFFER, GV._MSAAFramebuffer), FV.bindFramebuffer(FV.DRAW_FRAMEBUFFER, GV._ … [truncated]
+       _useCrossTabRefreshHardening() {
+         var ii;
+         const ui = null === (ii = this._config) || void 0 === ii ? void 0 : ii.persistence_save_debounce_ms;
+         return VU(ui) && ui > 0
```

#### 293. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6466-L6467` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5711-L5712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5711-L5712) · [Before (L6466-L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6466-L6467)

```diff
-       flushFramebuffer() {
-         this._gl.flush()
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(iu) : (this._persistence.flush(), this._persistence.load())
```

#### 294. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6469-L6470` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5714-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5714-L5721) · [Before (L6469-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6469-L6470)

```diff
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
+       _flushPendingActivityTimestamp() {
+         var ii;
+         if (kU(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, ui, Ui] = this._getSessionId();
+         ui === this._sessionId && Ui === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [iu]: [this._sessionActivityTimestamp, null !== (ii = this._sessionId) && void 0 !== ii ? ii : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 295. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6472-L6473` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5723-L5725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5723-L5725) · [Before (L6472-L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6472-L6473)

```diff
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
+       _freshestActivityTimestamp() {
+         const [ii] = this._getSessionId(), ui = VU(ii) ? ii : 0, Ui = VU(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(ui, Ui)
```

#### 296. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6475-L6476` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5727-L5728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5727-L5728) · [Before (L6475-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6475-L6476)

```diff
-       createVertexBuffer(VV, GV, FV) {
-         return this._createVertexBuffer(VV, this._gl.STATIC_DRAW)
+       _isSessionIdleAfterCrossTabRefresh(ii) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(ii, this._freshestActivityTimestamp())
```

#### 297. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6478-L6482` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5730-L5732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5730-L5732) · [Before (L6478-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6478-L6482)

```diff
-       _createVertexBuffer(VV, GV) {
-         const FV = this._gl.createBuffer();
-         if (!FV) throw new Error("Unable to create vertex buffer");
-         const kV = new MV.e(FV);
-         return this.bindArrayBuffer(kV), "number" !== typeof VV ? VV instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(VV), GV), kV.capacity = 4 * VV.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, VV, GV), kV.capacity = VV.byteLength) : (this. … [truncated]
+       _getSessionId() {
+         const ii = this._persistence.props[iu];
+         return OU(ii) && 2 === ii.length && ii.push(ii[0]), ii || [0, null, 0]
```

#### 298. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6484-L6485` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5734-L5735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5734-L5735) · [Before (L6484-L6485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6484-L6485)

```diff
-       createDynamicVertexBuffer(VV, GV) {
-         return this._createVertexBuffer(VV, this._gl.DYNAMIC_DRAW)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 299. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6487-L6488` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5737-L5768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5737-L5768) · [Before (L6487-L6488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6487-L6488)

```diff
-       _resetIndexBufferBinding() {
-         this.bindIndexBuffer(null), this._cachedIndexBuffer = null
+       setBootstrapSessionId(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Ui = function(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const Ui = (ii => {
+               const ui = ii.replace(/-/g, "");
+               if (32 !== ui.length) throw new Error("Not a valid UUID");
+               if ("7" !== ui[12]) throw new Error("Not a UUIDv7");
+               return parseInt(ui.substring(0, 12), 16)
+             })(ii);
+             return Ui > ui + 6e4 ? void wv.error("Bootstrap sessionID cannot be in the future") : Ui
+           } catch (ii) {
+             return void wv.error("Invalid sessionID in bootstrap", ii)
+           }
+         }(ii);
+ ... (16 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6490-L6496` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5770-L5839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5770-L5839) · [Before (L6490-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6490-L6496)

```diff
-       createIndexBuffer(VV, GV, FV) {
-         const kV = this._gl.createBuffer(),
-           iV = new MV.e(kV);
-         if (!kV) throw new Error("Unable to create index buffer");
-         this.bindIndexBuffer(iV);
-         const lV = this._normalizeIndexData(VV);
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, lV, GV ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), iV.references = 1, iV.is32Bits = 4 === lV.BYTES_PER_ELEMENT, iV
+       checkAndGetSessionAndWindowId() {
+         let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const ei = ui || (new Date).getTime(),
+           Ri = this._sessionId;
+         if (Ui) this._lastCookieSyncTimestamp = ei;
+         else if (kU(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > ei || ei - this._lastCookieSyncTimestamp >= 1e3) {
+           var Wi, mi;
+           null === (Wi = (mi = this._persistence).syncCookieProperties) || void 0 === Wi || Wi.call(mi), this._lastCookieSyncTimestamp = ei
+         }
+         let [, li, Gi] = this._getSessionId();
+         const Ii = !hU(Ri) && li !== Ri,
+           vi = this._freshestActivityTimestamp();
+         let Si = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6498-L6546` → after: `L5841-L5860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5841-L5860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5841-L5860) · [Before (L6498-L6546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6498-L6546)

```diff
-       _normalizeIndexData(VV) {
-         if (2 === VV.BYTES_PER_ELEMENT) return VV;
-         if (this._caps.uintIndices) {
-           if (VV instanceof Uint32Array) return VV;
-           for (let GV = 0; GV < VV.length; GV++)
-             if (VV[GV] >= 65535) return new Uint32Array(VV);
-           return new Uint16Array(VV)
-         }
-         return new Uint16Array(VV)
-       }
-       bindArrayBuffer(VV) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(VV, this._gl.ARRAY_BUFFER)
-       }
-       bindUniformBlock(VV, GV, FV) {
-         const kV = VV.program,
-           iV = this._gl.getUniformBlockIndex(kV, GV);
- ... (33 more removed lines; see GitHub link above)
+     };
+     const Lv = function(ii, ui) {
+       if (!ii) return !1;
+       const Ui = ii.userAgent;
+       if (Ui && wU(Ui, ui)) return !0;
+       try {
+         const Ui = null == ii ? void 0 : ii.userAgentData;
+         if ((null == Ui ? void 0 : Ui.brands) && Ui.brands.some((ii => wU(null == ii ? void 0 : ii.brand, ui)))) return !0
+       } catch (ii) {}
+       return !!ii.webdriver
+     };
+ 
+     function Cv() {
+       return (Cv = MU((function*() {
+         const ii = null == iU ? void 0 : iU.userAgentData;
+         if (null == ii ? void 0 : ii.getHighEntropyValues) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6548-L6566` → after: `L5862-L5879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5862-L5879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5862-L5879) · [Before (L6548-L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(VV, GV, FV, kV) {
-         const iV = this._gl.createVertexArray();
-         if (!iV) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(iV), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(VV, FV, kV), this.bindIndexBuffer(GV), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), iV
-       }
-       bindVertexArrayObject(VV, GV) {
-         this._cachedVertexArrayObject !== VV && (this._cachedVertexArrayObject = VV, this._gl.bindVertexArray(VV), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != GV && GV.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(VV, GV, FV, kV, iV) {
-         if (this._cachedVertexBuffers !== VV || this._cachedEffectForVertexBuffers !== iV) {
-           this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = iV;
-           const GV = iV.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let lV = 0;
-           for (let fV = 0; fV < GV; fV++)
- ... (3 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
+     }
+ 
+     function iS(ii, ui) {
+       let Ui = `$survey_${ui}/${ii.id}`;
+       return ii.current_iteration && ii.current_iteration > 0 && (Ui = `$survey_${ui}/${ii.id}/${ii.current_iteration}`), Ui
+     }
+ 
+     function uS(ii) {
+       var ui;
+       return !!(null === (ui = ii.conditions) || void 0 === ui || null === (ui = ui.events) || void 0 === ui || null === (ui = ui.values) || void 0 === ui ? void 0 : ui.length)
+     }
+     const US = (ii, ui) => {
+         if (!(ii => {
+             try {
+               new RegExp(ii)
+ ... (2 more added lines; see GitHub link above)
```

#### 303. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6569-L6572` → after: `L5888-L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5888-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5888-L5930) · [Before (L6569-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6569-L6572)

```diff
-         this._bindIndexBufferWithCache(GV)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       },
+       eS = ii => ii.toLowerCase(),
+       RS = {
+         exact: (ii, ui) => ui.some((ui => ii.some((ii => ui === ii)))),
+         is_not: (ii, ui) => ui.every((ui => ii.every((ii => ui !== ii)))),
+         regex: (ii, ui) => ui.some((ui => ii.some((ii => US(ui, ii))))),
+         not_regex: (ii, ui) => ui.every((ui => ii.every((ii => !US(ui, ii))))),
+         icontains: (ii, ui) => ui.map(eS).some((ui => ii.map(eS).some((ii => ui.includes(ii))))),
+         not_icontains: (ii, ui) => ui.map(eS).every((ui => ii.map(eS).every((ii => !ui.includes(ii))))),
+         gt: (ii, ui) => ui.some((ui => {
+           const Ui = parseFloat(ui);
+           return !isNaN(Ui) && ii.some((ii => Ui > parseFloat(ii)))
+         })),
+         lt: (ii, ui) => ui.some((ui => {
+           const Ui = parseFloat(ui);
+           return !isNaN(Ui) && ii.some((ii => Ui < parseFloat(ii)))
+ ... (27 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6574-L6575` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5932-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5932-L5934) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6574-L6575)

```diff
-       bindBuffers(VV, GV, FV, kV) {
-         this._cachedVertexBuffers === VV && this._cachedEffectForVertexBuffers === FV || (this._cachedVertexBuffers = VV, this._cachedEffectForVertexBuffers = FV, this._bindVertexBuffersAttributes(VV, FV, kV)), this._bindIndexBufferWithCache(GV)
+       get apiHost() {
+         const ii = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === ii ? "https://us.i.posthog.com" : ii
```

#### 305. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6577-L6585` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5936-L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5936-L5938) · [Before (L6577-L6585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6577-L6585)

```diff
-       unbindInstanceAttributes() {
-         let VV;
-         for (let GV = 0, FV = this._currentInstanceLocations.length; GV < FV; GV++) {
-           const FV = this._currentInstanceBuffers[GV];
-           VV != FV && FV.references && (VV = FV, this.bindArrayBuffer(FV));
-           const kV = this._currentInstanceLocations[GV];
-           this._gl.vertexAttribDivisor(kV, 0)
-         }
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       get flagsApiHost() {
+         const ii = this.instance.config.flags_api_host;
+         return ii ? ii.trim().replace(/\/$/, "") : this.apiHost
```

#### 306. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6587-L6588` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5940-L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5940-L5943) · [Before (L6587-L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6587-L6588)

```diff
-       releaseVertexArrayObject(VV) {
-         this._gl.deleteVertexArray(VV)
+       get uiHost() {
+         var ii;
+         let ui = null === (ii = this.instance.config.ui_host) || void 0 === ii ? void 0 : ii.replace(/\/$/, "");
+         return ui || (ui = this.apiHost.replace(`.${GS}`, ".posthog.com")), "https://app.posthog.com" === ui ? "https://us.posthog.com" : ui
```

#### 307. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6590-L6591` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5945-L5946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5945-L5946) · [Before (L6590-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6590-L6591)

```diff
-       _releaseBuffer(VV) {
-         return VV.references--, 0 === VV.references && (this._deleteBuffer(VV), !0)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : lS), this._regionCache[this.apiHost]
```

#### 308. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6593-L6594` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5948-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5948-L5951) · [Before (L6593-L6594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6593-L6594)

```diff
-       _deleteBuffer(VV) {
-         this._gl.deleteBuffer(VV.underlyingResource)
+       _staticAssetHostOverride(ii) {
+         if (!IS.test(ii)) return;
+         const ui = this.instance.config.asset_host;
+         return "string" == typeof ui && ui.trim().replace(/\/$/, "") || void 0
```

#### 309. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6596-L6602` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5953-L5955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5953-L5955) · [Before (L6596-L6602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6596-L6602)

```diff
-       updateAndBindInstancesBuffer(VV, GV, FV) {
-         if (this.bindArrayBuffer(VV), GV && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, GV), void 0 !== FV[0].index) this.bindInstancesBuffer(VV, FV, !0);
-         else
-           for (let kV = 0; kV < 4; kV++) {
-             const GV = FV[kV];
-             this._vertexAttribArraysEnabled[GV] || (this._gl.enableVertexAttribArray(GV), this._vertexAttribArraysEnabled[GV] = !0), this._vertexAttribPointer(VV, GV, 4, this._gl.FLOAT, !1, 64, 16 * kV), this._gl.vertexAttribDivisor(GV, 1), this._currentInstanceLocations.push(GV) … [truncated]
-           }
+       _urlKey(ii) {
+         const ui = oG(ii);
+         return ui ? ui.protocol + "//" + ui.host + ui.pathname : void 0
```

#### 310. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6604-L6610` → after: `L5957-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5957-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5957-L5975) · [Before (L6604-L6610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6604-L6610)

```diff
-       bindInstancesBuffer(VV, GV) {
-         let FV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(VV);
-         let kV = 0;
-         if (FV)
-           for (let iV = 0; iV < GV.length; iV++) {
-             kV += 4 * GV[iV].attributeSize
+       _prepareEndpoint(ii, ui, Ui) {
+         if ("ui" === ii) return Ui;
+         let ei = Ui;
+         const Ri = this.instance.config.rewriteRequestPath;
+         if (Ri) {
+           var Wi;
+           const ii = (null === (Wi = oG(Ui)) || void 0 === Wi ? void 0 : Wi.href) || Ui;
+           ei = Ri(new URL(ii)).toString()
+         }
+         if (Ri && "api" === ii && vS.some((ii => 0 === ui.indexOf(ii)))) {
+           const ii = this._urlKey(ei);
+           if (ii) {
+             const ui = this.apiHost;
+             let Ui = this._ingestionEndpoints;
+             (null == Ui ? void 0 : Ui.apiHost) === ui && Ui.rewriteRequestPath === Ri || (Ui = {
+               apiHost: ui,
+ ... (3 more added lines; see GitHub link above)
```

#### 311. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6718-L6720` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R5980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L5980-L5999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L5980-L5999) · [Before (L6718-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6718-L6720)

```diff
-       createPipelineContext(VV) {
-         if (this._gl) {
-           (0, iV.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       isIngestionEndpoint(ii) {
+         const ui = this._ingestionEndpoints,
+           Ui = this._urlKey(ii);
+         return (null == ui ? void 0 : ui.apiHost) === this.apiHost && ui.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ui && ui.urls.has(Ui)
+       }
+       endpointFor(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (ui && (ui = "/" === ui[0] ? ui : `/${ui}`), "ui" === ii) return this._prepareEndpoint(ii, ui, this.uiHost + ui);
+         if ("flags" === ii) return this._prepareEndpoint(ii, ui, this.flagsApiHost + ui);
+         if ("assets" === ii) {
+           const Ui = this._staticAssetHostOverride(ui);
+           if (Ui) return this._prepareEndpoint(ii, ui, `${Ui}${ui}`)
+         }
+         if (this.region === lS) return this._prepareEndpoint(ii, ui, this.apiHost + ui);
+         const Ui = GS + ui;
+         switch (ii) {
+ ... (4 more added lines; see GitHub link above)
```

#### 312. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6738-L6754` → after: `L6002-L6008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6002) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6002-L6008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6002-L6008) · [Before (L6738-L6754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6738-L6754)

```diff
-       _isRenderingStateCompiled(VV) {
-         return !this._isDisposed && (0, iV.k)(VV, this._gl, this.validateShaderPrograms)
-       }
-       _executeWhenRenderingStateIsCompiled(VV, GV) {
-         (0, iV.e)(VV, GV)
-       }
-       getUniforms(VV, GV) {
-         const FV = new Array,
-           kV = VV;
-         for (let iV = 0; iV < GV.length; iV++) FV.push(this._gl.getUniformLocation(kV.program, GV[iV]));
-         return FV
-       }
-       getAttributes(VV, GV) {
-         const FV = [],
-           kV = VV;
-         for (let lV = 0; lV < GV.length; lV++) try {
- ... (1 more removed lines; see GitHub link above)
+     };
+     const PS = om("[Surveys]"),
+       DS = ii => {
+         try {
+           const ui = (ii => ((ii, ui) => `seenSurvey_${function(ii){return ii.current_iteration&&ii.current_iteration>0?`${ii.id}_${ii.current_iteration}`:ii.id}(ui)}`)(0, ii))(ii);
+           if (localStorage.getItem(ui)) return;
+           localStorage.setItem(ui, "true")
```

#### 313. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6756` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6010) · [Before (L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6756)

```diff
-           FV.push(-1)
+           PS.error("Failed to persist survey seen state", ii)
```

#### 314. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6758-L6839` → after: `L6012-L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6012-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6012-L6026) · [Before (L6758-L6839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6758-L6839)

```diff
-         return FV
-       }
-       enableEffect(VV) {
-         (VV = null !== VV && (0, fV.c)(VV) ? VV.effect : VV) && VV !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(VV), this._currentEffect = VV, VV.onBind && VV.onBind(VV), VV._onBindObservable && VV._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(VV, GV) {
-         return !!VV && (this._gl.uniform1i(VV, GV), !0)
-       }
-       setInt2(VV, GV, FV) {
-         return !!VV && (this._gl.uniform2i(VV, GV, FV), !0)
-       }
-       setInt3(VV, GV, FV, kV) {
-         return !!VV && (this._gl.uniform3i(VV, GV, FV, kV), !0)
-       }
-       setInt4(VV, GV, FV, kV, iV) {
-         return !!VV && (this._gl.uniform4i(VV, GV, FV, kV, iV), !0)
- ... (66 more removed lines; see GitHub link above)
+       },
+       ZS = [OI, TI, tI],
+       XS = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: nI
+       },
+       QS = om("[PostHog ExternalIntegrations]"),
+       zS = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
+       };
+     var YS = class {
+       constructor(ii) {
+         this._instance = ii
```

#### 315. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6841-L6842` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6028-L6033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6028-L6033) · [Before (L6841-L6842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6841-L6842)

```diff
-       setFloat4(VV, GV, FV, kV, iV) {
-         return !!VV && (this._gl.uniform4f(VV, GV, FV, kV, iV), !0)
+       _loadScript(ii, ui) {
+         var Ui, ei;
+         null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (ei = Ui.loadExternalDependency) || void 0 === ei || ei.call(Ui, this._instance, ii, (ii => {
+           if (ii) return QS.error("failed to load script", ii);
+           ui()
+         }))
```

#### 316. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6844-L6848` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6035-L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6035-L6042) · [Before (L6844-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6844-L6848)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const VV = this._colorWrite;
-           this._gl.colorMask(VV, VV, VV, VV)
+       startIfEnabledOrStop() {
+         var ii;
+         for (const [Ri, Wi] of Object.entries(null !== (ii = this._instance.config.integrations) && void 0 !== ii ? ii : {})) {
+           var ui, Ui, ei;
+           Wi && !(null === (ui = IU.__PosthogExtensions__) || void 0 === ui || null === (ui = ui.integrations) || void 0 === ui ? void 0 : ui[Ri]) && this._loadScript(zS[Ri], (() => {
+             var ii;
+             null === (ii = IU.__PosthogExtensions__) || void 0 === ii || null === (ii = ii.integrations) || void 0 === ii || null === (ii = ii[Ri]) || void 0 === ii || ii.start(this._instance)
+           })), !Wi && (null === (Ui = IU.__PosthogExtensions__) || void 0 === Ui || null === (Ui = Ui.integrations) || void 0 === Ui ? void 0 : Ui[Ri]) && (null === (ei = IU.__PosthogExtensions__) || void 0 === ei || null === (ei = ei.integrations) || void 0 === ei || null === (e … [truncated]
```

#### 317. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6851-L6897` → after: `L6045-L6052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6045-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6045-L6052) · [Before (L6851-L6897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6851-L6897)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(VV) {
-         this.preventCacheWipeBetweenFrames && !VV || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), VV && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(VV, GV) {
-         const FV = this._gl;
-         let kV = FV.NEAREST,
-           iV = FV.NEAREST,
-           lV = !1;
-         switch (VV) {
-           case 11:
-             kV = FV.LINEAR, iV = GV ? FV.LINEAR_MIPMAP_NEAREST : FV.LINEAR;
-             break;
-           case 3:
- ... (31 more removed lines; see GitHub link above)
+     };
+     const dS = "autocapture",
+       sS = "featureFlags",
+       OS = "logs",
+       tS = "surveys";
+     var TS = class {
+         constructor(ii) {
+           this._instance = ii
```

#### 318. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6899-L6902` → after: `L6054-L6063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6054-L6063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6054-L6063) · [Before (L6899-L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6899-L6902)

```diff
-         return {
-           min: iV,
-           mag: kV,
-           hasMipMaps: lV
+         initialize() {}
+         get(ii) {
+           const ui = this._instance.persistence;
+           if ("string" == typeof ii) return null == ui ? void 0 : ui.get_property(ii);
+           const Ui = {};
+           for (const ei of ii) {
+             const ii = null == ui ? void 0 : ui.get_property(ei);
+             hU(ii) || (Ui[ei] = ii)
+           }
+           return Ui
```

#### 319. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6904-L6949` → after: `L6065-L6069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6065-L6069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6065-L6069) · [Before (L6904-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const VV = this._gl.createTexture();
-         if (!VV) throw new Error("Unable to create texture");
-         return VV
-       }
-       _createHardwareTexture() {
-         return new jV.e(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(VV, GV) {
-         let FV, kV, iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           lV = !1,
-           fV = 0,
-           yV = 3,
-           IV = 5,
-           dV = !1,
- ... (30 more removed lines; see GitHub link above)
+         set(ii, ui) {
+           var Ui;
+           null === (Ui = this._instance.persistence) || void 0 === Ui || Ui.register("string" == typeof ii ? {
+             [ii]: ui
+           } : ii)
```

#### 320. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L6951-L7088` → after: `L6071-L6073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6071-L6073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6071-L6073) · [Before (L6951-L7088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L6951-L7088)

```diff
-         return oV
-       }
-       _getUseSRGBBuffer(VV, GV) {
-         return VV && this._caps.supportSRGBBuffers && (this.SFV > 1 || GV)
-       }
-       createTexture(VV, GV, FV, kV) {
-         var iV = this;
-         let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           yV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           IV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           dV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           XV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           MV = arguments.length > 11 ? arguments[11] : void 0,
-           LV = arguments.length > 12 ? arguments[12] : void 0,
- ... (122 more removed lines; see GitHub link above)
+         remove(ii) {
+           var ui;
+           null === (ui = this._instance.persistence) || void 0 === ui || ui.unregister(ii)
```

#### 321. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7090-L7256` → after: `L6075-L6096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6075-L6096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6075-L6096) · [Before (L7090-L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7090-L7256)

```diff
-         if (VV.generateMipMaps) {
-           const lV = VV._hardwareTexture;
-           lV.memoryAllocated || (KV.texStorage2D(VV.isCube ? KV.TEXTURE_CUBE_MAP : KV.TEXTURE_2D, Math.floor(Math.log2(Math.max(FV, kV))) + 1, GV, VV.width, VV.height), lV.memoryAllocated = !0), this._gl.compressedTexSubImage2D(yV, fV, 0, 0, FV, kV, GV, iV)
-         } else this._gl.compressedTexImage2D(yV, fV, GV, FV, kV, 0, iV)
-       }
-       _uploadDataToTextureDirectly(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           iV = arguments.length > 4 ? arguments[4] : void 0,
-           lV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const fV = this._gl,
-           KV = this._getWebGLTextureType(VV.type),
-           yV = this._getInternalFormat(VV.format),
-           IV = void 0 === iV ? this._getRGBABufferInternalSizedFormat(VV.type, VV.format, VV._useSRGBBuffer) : this._getInternalFormat(iV, VV._useSRGBBuffer);
-         this._unpackFlipY(VV.invertY);
-         let dV = fV.TEXTURE_2D;
- ... (151 more removed lines; see GitHub link above)
+       },
+       qS = class {
+         constructor(ii) {
+           this.instance = ii, this._logger = cm, this.kv = new TS(ii), this.onEvent = ii => HI(this.instance._addCaptureHook(((ui, Ui) => {
+             if (Ui) try {
+               ii({
+                 event: ui,
+                 properties: Ui.properties
+               })
+             } catch (ii) {
+               this._logger.error("Browser extension event listener failed", ii)
+             }
+           }))), this.onRemoteConfig = ii => {
+             const ui = ui => {
+                 try {
+                   ii(ui)
+ ... (6 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7260-L7270` → after: `L6099-L6100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6099-L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6099-L6100) · [Before (L7260-L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7260-L7270)

```diff
-         return !0
-       }
-       setTextureArray(VV, GV, FV, kV) {
-         if (void 0 !== VV && GV) {
-           this._textureUnits && this._textureUnits.length === FV.length || (this._textureUnits = new Int32Array(FV.length));
-           for (let GV = 0; GV < FV.length; GV++) {
-             const kV = FV[GV].getInternalTexture();
-             kV ? (this._textureUnits[GV] = VV + GV, kV._associatedChannel = VV + GV) : this._textureUnits[GV] = -1
-           }
-           this._gl.uniform1iv(GV, this._textureUnits);
-           for (let VV = 0; VV < FV.length; VV++) this._setTexture(this._textureUnits[VV], FV[VV], !0)
+         get logger() {
+           return this._logger
```

#### 323. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7272-L7346` → after: `L6102-L6103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6102-L6103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6102-L6103) · [Before (L7272-L7346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7272-L7346)

```diff
-       }
-       _setAnisotropicLevel(VV, GV, FV) {
-         const kV = this._caps.textureAnisotropicFilterExtension;
-         11 !== GV.samplingMode && 3 !== GV.samplingMode && 2 !== GV.samplingMode && (FV = 1), kV && GV._cachedAnisotropicFilteringLevel !== FV && (this._setTextureParameterFloat(VV, kV.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(FV, this._caps.maxAnisotropy), GV), GV._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(VV, GV, FV, kV) {
-         this._bindTextureDirectly(VV, kV, !0, !0), this._gl.texParameterf(VV, GV, FV)
-       }
-       _setTextureParameterInteger(VV, GV, FV, kV) {
-         kV && this._bindTextureDirectly(VV, kV, !0, !0), this._gl.texParameteri(VV, GV, FV)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let VV = 0; VV < this._caps.maxVertexAttribs; VV++) this.disableAttributeByIndex(VV)
-         } else
- ... (59 more removed lines; see GitHub link above)
+         get distinctId() {
+           return this.instance.get_distinct_id()
```

#### 324. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7348-L7428` → after: `L6105-L6107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6105-L6107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6105-L6107) · [Before (L7348-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7348-L7428)

```diff
-         switch (VV) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         get anonymousId() {
+           var ii;
+           return null !== (ii = this.instance.get_property("$device_id")) && void 0 !== ii ? ii : this.distinctId
```

#### 325. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7430-L7445` → after: `L6109-L6111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6109-L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6109-L6111) · [Before (L7430-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7430-L7445)

```diff
-         return FV
-       }
-       _getRGBABufferInternalSizedFormat(VV, GV) {
-         let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== GV) switch (GV) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return FV ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+         get deviceId() {
+           const ii = this.instance.get_property(qi);
+           return "string" == typeof ii ? ii : void 0
```

#### 326. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7447-L7465` → after: `L6113-L6134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6113-L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6113-L6134) · [Before (L7447-L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7447-L7465)

```diff
-         switch (VV) {
-           case 3:
-             switch (GV) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (3 more removed lines; see GitHub link above)
+         get library() {
+           return {
+             name: Wi.LIB_NAME,
+             version: Wi.LIB_VERSION
+           }
+         }
+         get initialPersonProperties() {
+           var ii, ui;
+           return null !== (ii = null === (ui = this.instance.persistence) || void 0 === ui ? void 0 : ui.get_initial_props()) && void 0 !== ii ? ii : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var ii, ui, Ui, ei, Ri;
+ ... (6 more added lines; see GitHub link above)
```

#### 327. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7467-L7592` → after: `L6136-L6141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6136-L6141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6136-L6141) · [Before (L7467-L7592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7467-L7592)

```diff
-           case 0:
-             switch (GV) {
-               case 6:
-                 return this._gl.R8;
-               case 7:
-                 return this._gl.RG8;
-               case 4:
-                 return FV ? this._glSRGBExtensionValues.SRGB8 : this._gl.RGB8;
-               case 5:
-                 return FV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8;
-               case 8:
-                 return this._gl.R8UI;
-               case 9:
-                 return this._gl.RG8UI;
-               case 10:
-                 return this._gl.RGB8UI;
- ... (110 more removed lines; see GitHub link above)
+           } catch (ii) {
+             return {
+               sessionId: "",
+               windowId: "",
+               sessionStartTimestamp: 0,
+               lastActivityTimestamp: 0
```

#### 328. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7595-L7622` → after: `L6145-L6146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6145-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6145-L6146) · [Before (L7595-L7622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7595-L7622)

```diff
-         return FV ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(VV, GV, FV, kV) {
-         let iV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           lV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const yV = iV ? 4 : 3,
-           IV = iV ? this._gl.RGBA : this._gl.RGB,
-           dV = FV * kV * yV;
-         if (fV) {
-           if (fV.length < dV) return KV.e.Error(`Data buffer is too small to store the read pixels (${fV.length} should be more than ${dV})`), Promise.resolve(fV)
-         } else fV = new Uint8Array(dV);
-         return lV && this.flushFramebuffer(), this._gl.readPixels(VV, GV, FV, kV, IV, this._gl.UNSIGNED_BYTE, fV), Promise.resolve(fV)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
```

#### 329. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7624-L7636` → after: `L6148-L6149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6148-L6149) · [Before (L7624-L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const VV = lV.e._CreateCanvas(1, 1),
-             GV = VV.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || VV.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !GV
-         } catch (VV) {
-           this._HasMajorPerformanceCaveat = !1
+         get canCapture() {
+           return tU(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
```

#### 330. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7638-L7876` → after: `L6151-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6151-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6151-L6168) · [Before (L7638-L7876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7638-L7876)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     OV._TempClearColorUint32 = new Uint32Array(4), OV._TempClearColorInt32 = new Int32Array(4), OV._TempClearColorFloat32 = new Float32Array(4), OV.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (223 more removed lines; see GitHub link above)
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(ii) {
+           let ui;
+           switch (ii) {
+             case sS:
+             case "featureFlagsCommon":
+               ui = this.instance.featureFlags;
+               break;
+             case OS:
+               ui = this.instance.logs;
+               break;
+             case tS:
+               ui = this.instance.surveys;
+               break;
+ ... (2 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7878-L7879` → after: `L6170-L6440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6170-L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6170-L6440) · [Before (L7878-L7879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7878-L7879)

```diff
-           transferTexturesToEffect(VV, GV) {
-             return this
+           return ui
+         }
+         capture(ii, ui, Ui) {
+           Ui ? this.instance.capture(ii, ui, {
+             timestamp: Ui.timestamp,
+             uuid: Ui.uuid,
+             $set: Ui.set,
+             $set_once: Ui.setOnce
+           }) : this.instance.capture(ii, ui)
+         }
+         registerDynamicEventProperties(ii) {
+           return HI(this.instance._registerExtensionEventProperties(ii))
+         }
+         sendRequest(ii) {
+           var ui = this;
+           return MU((function*(ii) {
+ ... (255 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7881-L7892` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6442-L6503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6442-L6503) · [Before (L7881-L7892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7881-L7892)

```diff
-           _bindLight(VV, GV, FV, kV) {
-             let iV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const lV = VV.toString();
-             let KV = !1;
-             if (this._uniformBuffer.bindToEffect(FV, "Light" + lV), this._renderId !== GV.getRenderId() || this._lastUseSpecular !== kV || !this._uniformBuffer.useUbo) {
-               this._renderId = GV.getRenderId(), this._lastUseSpecular = kV;
-               const VV = this.getScaledIntensity();
-               this.transferToEffect(FV, lV), this.diffuse.scaleToRef(VV, fV.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", fV.i.Color3[0], this.range, lV), kV && (this.specular.scaleToRef(VV, fV.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", fV. … [truncated]
-             }
-             if (this.transferTexturesToEffect(FV, lV), GV.shadowsEnabled && this.shadowEnabled && iV) {
-               const VV = this.getShadowGenerator(GV.activeCamera) ?? this.getShadowGenerator();
-               VV && (VV.bindShadowLight(lV, FV), KV = !0)
+           return this._init(ui, Ui, ei)
+         }
+         _init(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei, Ri, mi;
+           const li = gU(ii) ? ii.trim() : "";
+           if (!li) return cm.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var Gi;
+           if (this.__loaded) return li !== (null === (Gi = this.config) || void 0 === Gi ? void 0 : Gi.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = xS(ui.defaults), ui.debug = this._checkLocalStorageForDebug(ui.debug), this._originalUserConfig = ui, this._triggered_notifs = [], ui.person_profiles ? this._initialPersonProfilesConfig = ui.person_profiles : ui.process_person && (this. … [truncated]
+           const Ii = xS(ui.defaults),
+             vi = AS(ui),
+             Si = am({}, Ii, vi, {
+               name: Ui,
+               token: li
+ ... (46 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7915-L7929` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6506-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6506-L6545) · [Before (L7915-L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7915-L7929)

```diff
-           getShadowGenerators() {
-             return this._shadowGenerators
-           }
-           getAbsolutePosition() {
-             return lV.q.Zero()
-           }
-           canAffectMesh(VV) {
-             return !VV || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(VV)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(VV)) && ((0 === this.includeOnlyWithLayerMask … [truncated]
-           }
-           dispose(VV) {
-             let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-             if (this._shadowGenerators) {
-               const VV = this._shadowGenerators.values();
-               for (let GV = VV.next(); !0 !== GV.done; GV = VV.next()) {
-                 GV.value.dispose()
+           if (Qi) this.register_once({
+             distinct_id: ru,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const ii = this.config.get_device_id(Wl());
+             this.register_once({
+               distinct_id: ii,
+               $device_id: ii
+             }, ""), this.persistence.set_property(su, au)
+           }
+           return pm(Lu, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), pm(Lu, "pageshow", (() => {
+             var ii;
+             this._isPageUnloading = !1, this._isShutdown || null === (ii = this._retryQueue) || void 0 === ii || ii.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7963-L7978` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6548-L6579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6548-L6579) · [Before (L7963-L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7963-L7978)

```diff
-             return XV.b.AppendSerializedAnimations(this, VV), VV.ranges = this.serializeAnimationRanges(), VV.isEnabled = this.isEnabled(), VV
-           }
-           static GetConstructorFromName(VV, GV, FV) {
-             const kV = KV.d.Construct("Light_Type_" + VV, GV, FV);
-             return kV || null
-           }
-           static Parse(GV, FV) {
-             let kV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
-             const iV = VV.GetConstructorFromName(GV.type, GV.name, FV);
-             if (!iV) return null;
-             const lV = XV.b.Parse(iV, GV, FV, kV);
-             if (GV.excludedMeshesIds && (lV._excludedMeshesIds = GV.excludedMeshesIds), GV.includedOnlyMeshesIds && (lV._includedOnlyMeshesIds = GV.includedOnlyMeshesIds), void 0 !== GV.parentId && (lV._waitingParentId = GV.parentId), void 0 !== GV.parentInstanceIndex && (lV._wai … [truncated]
-               for (let VV = 0; VV < GV.animations.length; VV++) {
-                 const FV = GV.animations[VV],
-                   kV = (0, IV.c)("BABYLON.Animation");
-                 kV && lV.animations.push(kV.Parse(FV))
+           }))) : this._extensions.push(ii)
+         }
+         _enrollFeatureFlags() {
+           var ui, Ui, ei, Ri = this;
+           const Wi = null !== (ui = null === (Ui = this.config.__extensionClasses) || void 0 === Ui ? void 0 : Ui.featureFlags) && void 0 !== ui ? ui : null === (ei = ii.__defaultExtensionClasses) || void 0 === ei ? void 0 : ei.featureFlags;
+           var mi, li, Gi;
+           if (Wi)
+             if (this.featureFlags && this.featureFlags instanceof Wi || (null === (mi = this._featureFlagsReloadingUnsubscribe) || void 0 === mi || mi.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Wi(this)), tU(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const ii = this.featureFlags;
+                 MU((function*() {
+                   try {
+                     yield ii.setup(Ri._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7980` → after: `L6581-L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6581-L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6581-L6614) · [Before (L7980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7980)

```diff
-               KV.d.ParseAnimationRanges(lV, GV, FV)
+             } else null === (li = (Gi = this.featureFlags).initialize) || void 0 === li || li.call(Gi)
+         }
+         _initExtensions(ui) {
+           const Ui = performance.now(),
+             ei = sR(sR({}, ii.__defaultExtensionClasses), this.config.__extensionClasses),
+             Ri = [];
+           var Wi, mi, li, Gi, Ii, vi, Si, Pi;
+           ei.exceptions && this._extensions.push(this.exceptions = null !== (Wi = this.exceptions) && void 0 !== Wi ? Wi : new ei.exceptions(this)), ei.historyAutocapture && this._extensions.push(this.historyAutocapture = new ei.historyAutocapture(this)), ei.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), ei.autocapture && this._enrollExtension(this.autocapture = new ei.autocapture(this), Ri), ei.surveys && this._enrollExtension(this.surveys = null !== (mi = this.surveys) && void 0 !== mi ? mi : new ei.surveys(this), Ri), ei.logs && this._enrollExtension(this.logs = … [truncated]
+             ii.initialize && Ri.push((() => {
+               var ui;
+               null === (ui = ii.initialize) || void 0 === ui || ui.call(ii)
+             }))
+           })), Ri.push((() => {
+             if (this._pendingRemoteConfig) {
+ ... (18 more added lines; see GitHub link above)
```

#### 336. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L7984-L8001` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6617-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6617-L6630) · [Before (L7984-L8001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L7984-L8001)

```diff
-           _onParsed(VV, GV) {}
-           _hookArrayForExcluded(VV) {
-             var GV = this;
-             const FV = VV.push;
-             VV.push = function() {
-               for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
-               const fV = FV.apply(VV, iV);
-               if (GV._clusteredContainer) return fV;
-               for (const VV of iV) VV._resyncLightSource(GV);
-               return fV
-             };
-             const kV = VV.splice;
-             VV.splice = (GV, FV) => {
-               const iV = kV.call(VV, GV, FV ?? VV.length);
-               if (this._clusteredContainer) return iV;
-               for (const VV of iV) VV._resyncLightSource(this);
- ... (2 more removed lines; see GitHub link above)
+           const Ui = Math.round(performance.now() - ui);
+           this.register_for_session({
+             [ju]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [nu]: Ui
+           }), this.config.__preview_deferred_init_extensions && cm.info(`PostHog extensions initialized (${Ui}ms)`)
+         }
+         _onRemoteConfig(ii) {
+           if (!uU || !uU.body) return cm.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(ii)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = ii), this._lastRemoteConfig = ii, this.compression = void 0, ii.ok) {
+             var ui;
+             const Ui = ii.config;
+             Ui.supportedCompression && !this.config.disable_compression && (this.compression = ZU(Ui.supportedCompression, YI.GZipJS) ? YI.GZipJS : ZU(Ui.supportedCompression, YI.Base64) ? YI.Base64 : void 0), (null === (ui = Ui.analytics) || void 0 === ui ? void 0 : ui.endpoint) … [truncated]
```

#### 337. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8003-L8042` → after: `L6632-L6701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6632-L6701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6632-L6701) · [Before (L8003-L8042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8003-L8042)

```diff
-           _hookArrayForIncludedOnly(VV) {
-             var GV = this;
-             const FV = VV.push;
-             VV.push = function() {
-               for (var kV = arguments.length, iV = new Array(kV), lV = 0; lV < kV; lV++) iV[lV] = arguments[lV];
-               const fV = FV.apply(VV, iV);
-               return GV._resyncMeshes(), fV
-             };
-             const kV = VV.splice;
-             VV.splice = (GV, FV) => {
-               const iV = kV.call(VV, GV, FV ?? VV.length);
-               return this._resyncMeshes(), iV
-             }, this._resyncMeshes()
-           }
-           _resyncMeshes() {
-             if (!this._clusteredContainer)
- ... (24 more removed lines; see GitHub link above)
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Mu
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", ii), this._extensions.forEach((ui => {
+             var Ui;
+             return null === (Ui = ui.onRemoteConfig) || void 0 === Ui ? void 0 : Ui.call(ui, ii)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (ii) {
+             cm.critical("`loaded` function failed", ii)
+           }
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == UU ? void 0 : UU.hostname)) {
+             const ii = UU.hostname,
+               ui = this.config.internal_or_test_user_hostname;
+ ... (54 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8044-L8055` → after: `L6703-L6727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6703-L6727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6703-L6727) · [Before (L8044-L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8044-L8055)

```diff
-                 break;
-               case VV.LIGHTTYPEID_DIRECTIONALLIGHT:
-                 switch (kV) {
-                   case VV.INTENSITYMODE_ILLUMINANCE:
-                     GV = 1;
-                     break;
-                   case VV.INTENSITYMODE_LUMINANCE: {
-                     let VV = this.radius;
-                     VV = Math.max(VV, .001);
-                     GV = 2 * Math.PI * (1 - Math.cos(VV));
-                     break
-                   }
+               }))
+             };
+             Wi(Ui, this), Wi(ei, this), Wi(Ri, this)
+           } finally {
+             gS--
+           }
+         }
+         push(ui) {
+           if (gS > 0 && OU(ui) && gU(ui[0])) {
+             const Ui = ii.prototype[ui[0]];
+             tU(Ui) && Ui.apply(this, ui.slice(1))
+           } else this._execute_array([ui])
+         }
+         get _facebookClickIdChannel() {
+           return {
+             property: ji,
+ ... (9 more added lines; see GitHub link above)
```

#### 339. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8057-L8060` → after: `L6729-L6733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6729-L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6729-L6733) · [Before (L8057-L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8057-L8060)

```diff
-                 break;
-               case VV.LIGHTTYPEID_HEMISPHERICLIGHT:
-               case VV.LIGHTTYPEID_RECT_AREALIGHT:
-                 GV = 1
+               })
+             },
+             unregister: () => {
+               var ii;
+               return null === (ii = this.persistence) || void 0 === ii ? void 0 : ii.unregister(ni)
```

#### 340. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8064-L8066` → after: `L6736-L6755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6736-L6755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6736-L6755) · [Before (L8064-L8066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8064-L8066)

```diff
-           _reorderLightsInScene() {
-             const VV = this.IFV();
-             0 != this._renderPriority && (VV.requireLightSorting = !0), this.IFV().sortLightsByPriority()
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: Vi,
+             persistenceKey: Hi,
+             cookieName: "_fbp",
+             pattern: KS,
+             register: (ii, ui) => {
+               var Ui;
+               return null === (Ui = this.persistence) || void 0 === Ui ? void 0 : Ui.register({
+                 [Hi]: {
+                   value: ii,
+                   delivered: ui
+                 }
+               })
+             },
+ ... (4 more added lines; see GitHub link above)
```

#### 341. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8068-L8069` → after: `L6757-L6926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6757-L6926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6757-L6926) · [Before (L8068-L8069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8068-L8069)

```diff
-           areLightTexturesReady() {
-             return !0
+         }
+         _getPersistedMetaIdentifier(ii) {
+           var ui;
+           const Ui = null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.get_property(ii.persistenceKey);
+           return gU(Ui) && ii.pattern.test(Ui) ? {
+             value: Ui,
+             delivered: !1
+           } : TU(Ui) && gU(Ui.value) && ii.pattern.test(Ui.value) ? {
+             value: Ui.value,
+             delivered: !0 === Ui.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(ii, ui, Ui) {
+           return ui === (null == Ui ? void 0 : Ui.value) ? {
+             value: ui,
+             pending: !Ui.delivered
+ ... (154 more added lines; see GitHub link above)
```

#### 342. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8071-L8072` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6928-L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6928-L6932) · [Before (L8071-L8072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8071-L8072)

```diff
-           _isReady() {
-             return !0
+           const Ti = sR(sR({}, Si.properties.$set), Si.$set);
+           if (qU(Ti) || this.setPersonPropertiesForFlags(Ti), !jU(this.config.before_send)) {
+             const ii = this._runBeforeSend(Si);
+             if (!ii) return;
+             Si = ii, Si.uuid = vR(Si.uuid, Wl)
```

#### 343. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8074-L8128` → after: `L6934-L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6934-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6934-L6967) · [Before (L8074-L8128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8074-L8128)

```diff
-         }, GV = new WeakMap, (() => {
-           const GV = "function" === typeof Symbol && Symbol.metadata ? Object.create(AV[Symbol.metadata] ?? null) : void 0;
-           FV = [(0, iV.i)()], MV = [(0, iV.i)()], LV = [(0, iV.B)()], jV = [(0, iV.B)()], RV = [(0, iV.B)()], eV = [(0, iV.B)()], gV = [(0, iV.B)()], YV = [(0, iV.B)()], wV = [(0, iV.b)("_reorderLightsInScene")], oV = [(0, iV.B)("shadowEnabled")], OV = [(0, iV.B)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "range" in VV,
-               get: VV => VV.range
-             },
-             metadata: GV
-           }, null, TV), (0, kV.k)(VV, null, eV, {
-             kind: "getter",
-             name: "intensityMode",
-             static: !1,
- ... (39 more removed lines; see GitHub link above)
+           this.sessionRecording && !this._replayDebugPropertiesPaused && fS(ii) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const qi = di.filter((ii => {
+             let {
+               channel: ui,
+               update: Ui
+             } = ii;
+             var ei, Ri, Wi;
+             const mi = null !== (ei = null === (Ri = Si.$set) || void 0 === Ri ? void 0 : Ri[ui.property]) && void 0 !== ei ? ei : TU(null === (Wi = Si.properties) || void 0 === Wi ? void 0 : Wi.$set) ? Si.properties.$set[ui.property] : void 0;
+             return (null == Ui ? void 0 : Ui.pending) && mi === Ui.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", Si);
+           const gi = null !== (ei = null == Ui ? void 0 : Ui._url) && void 0 !== ei ? ei : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             ri = "recordings" === (null == Ui ? void 0 : Ui._batchKey) || /\/s\/(?:\?|$)/.test(gi),
+             ki = sR(sR(sR({
+               method: "POST",
+               url: gi,
+ ... (18 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8130-L8450` → after: `L6969-L6975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6969-L6975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6969-L6975) · [Before (L8130-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8130-L8450)

```diff
-             },
-             metadata: GV
-           }, cV, pV), (0, kV.k)(null, null, MV, {
-             kind: "field",
-             name: "specular",
-             static: !1,
-             private: !1,
-             access: {
-               has: VV => "specular" in VV,
-               get: VV => VV.specular,
-               set: (VV, GV) => {
-                 VV.specular = GV
-               }
-             },
-             metadata: GV
-           }, aV, BV), (0, kV.k)(null, null, LV, {
- ... (305 more removed lines; see GitHub link above)
+             } : {});
+           if (!this.config.request_batching || Ui && !(null == Ui ? void 0 : Ui._batchKey) || (null == Ui ? void 0 : Ui.send_instantly)) {
+             var ni;
+             let ii;
+             !ki.transport && !ki.callback && qU(null !== (ni = this.config.request_headers) && void 0 !== ni ? ni : {}) && this._isPageUnloading && (ii = "sendBeacon"), this._send_retriable_request(ki, ii)
+           } else this._requestQueue.enqueue(ki);
+           return Si
```

#### 345. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8452-L8582` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6977-L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6977-L6978) · [Before (L8452-L8582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(VV, this._texture, this._texture.generateMipMaps && GV)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         _addCaptureHook(ii) {
+           return this.on("eventCaptured", (ui => ii(ui.event, ui)))
```

#### 346. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8584-L8585` → after: `L6980-L6982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6980-L6982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6980-L6982) · [Before (L8584-L8585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         getExtension(ii) {
+           var ui;
+           return null === (ui = this._browserClientAdapter) || void 0 === ui ? void 0 : ui.getExtension(ii)
```

#### 347. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8587-L8588` → after: `L6984-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6984-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6984-L6986) · [Before (L8587-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8587-L8588)

```diff
-         set lodGenerationOffset(VV) {
-           this._texture && (this._texture._lodGenerationOffset = VV)
+         _getBrowserClientAdapter() {
+           var ii;
+           return null !== (ii = this._browserClientAdapter) && void 0 !== ii ? ii : this._browserClientAdapter = new qS(this)
```

#### 348. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8590-L8591` → after: `L6988-L6995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6988-L6995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6988-L6995) · [Before (L8590-L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         _registerExtensionEventProperties(ii) {
+           this._extensionEventPropertyProducers.push(ii);
+           let ui = !0;
+           return () => {
+             if (!ui) return;
+             ui = !1;
+             const Ui = this._extensionEventPropertyProducers.indexOf(ii); - 1 !== Ui && this._extensionEventPropertyProducers.splice(Ui, 1)
+           }
```

#### 349. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8593-L8594` → after: `L6997-L7132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R6997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L6997-L7132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L6997-L7132) · [Before (L8593-L8594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8593-L8594)

```diff
-         set lodGenerationScale(VV) {
-           this._texture && (this._texture._lodGenerationScale = VV)
+         _processCookieIdentityChange() {
+           let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var ui, Ui, ei;
+           return !!(null === (ui = this.persistence) || void 0 === ui ? void 0 : ui.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (ei = this.sessionPersistence) || void 0 === ei || … [truncated]
+         }
+         calculateEventProperties(ii, ui, Ui, ei, Wi) {
+           if (Ui = Ui || new Date, !this.persistence || !this.sessionPersistence) return ui;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const mi = Wi ? void 0 : this.persistence.remove_event_timer(ii);
+           let li = sR({}, ui);
+           if (li.token = this.config.token, li.$config_defaults = this.config.defaults, this._inCookielessMode() && (li[ku] = !0), "$snapshot" === ii) {
+             const ii = sR(sR({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return li.distinct_id = ii.distinct_id, (!gU(li.distinct_id) && !nU(li.distinct_id) || rU(li.distinct_id)) && cm.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), li
+           }
+           const Gi = function(ii, ui, Ui) {
+             let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (120 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8596-L8597` → after: `L7134-L7136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7134-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7134-L7136) · [Before (L8596-L8597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         register_once(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.persistence) || void 0 === ei || ei.register_once(ii, ui, Ui)
```

#### 351. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8599-L8600` → after: `L7138-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7138-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7138-L7140) · [Before (L8599-L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8599-L8600)

```diff
-         set linearSpecularLOD(VV) {
-           this._texture && (this._texture._linearSpecularLOD = VV)
+         register_for_session(ii) {
+           var ui, Ui;
+           null === (ui = this.persistence) || void 0 === ui || ui.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ui = this.sessionPersistence) || void 0 === Ui || Ui.register(ii), Object.keys(ii).forEach((ii => this._sessionRegisteredPropKeys.add(ii))), th … [truncated]
```

#### 352. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8602-L8603` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7142-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7142-L7144) · [Before (L8602-L8603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         unregister(ii) {
+           var ui;
+           null === (ui = this.persistence) || void 0 === ui || ui.unregister(ii)
```

#### 353. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8605-L8606` → after: `L7146-L7148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7146-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7146-L7148) · [Before (L8605-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8605-L8606)

```diff
-         set irradianceTexture(VV) {
-           this._texture && (this._texture._irradianceTexture = VV)
+         unregister_for_session(ii) {
+           var ui;
+           null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii), this._sessionRegisteredPropKeys.delete(ii), this._persistSessionRegisteredPropKeys()
```

#### 354. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8608-L8609` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7150-L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7150-L7153) · [Before (L8608-L8609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, yV.d)()), this._uid
+         _register_single(ii, ui) {
+           this.register({
+             [ii]: ui
+           })
```

#### 355. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8611-L8612` → after: `L7155-L7159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7155-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7155-L7159) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((ii => {
+             var ui;
+             null === (ui = this.sessionPersistence) || void 0 === ui || ui.unregister(ii)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 356. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8614-L8615` → after: `L7161-L7166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7161-L7166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7161-L7166) · [Before (L8614-L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         _persistSessionRegisteredPropKeys() {
+           var ii;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (ii = this.sessionPersistence) || void 0 === ii ? void 0 : ii._disabled) || !gl._is_supported()) return void gl._remove(this._sessionRegisteredPropertiesStorageKey);
+           const ui = [];
+           this._sessionRegisteredPropKeys.forEach((ii => ui.push(ii))), ui.length > 0 ? gl._set(this._sessionRegisteredPropertiesStorageKey, ui) : gl._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 357. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8617-L8618` → after: `L7168-L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7168-L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7168-L7170) · [Before (L8617-L8618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8617-L8618)

```diff
-         set onDispose(VV) {
-           this._onDisposeObserver && this.MFV.remove(this._onDisposeObserver), this._onDisposeObserver = this.MFV.add(VV)
+         getFeatureFlag(ii, ui) {
+           var Ui;
+           return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlag(ii, ui)
```

#### 358. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8620-L8621` → after: `L7172-L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7172-L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7172-L7178) · [Before (L8620-L8621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         getFeatureFlagPayload(ii) {
+           var ui;
+           return null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getFeatureFlagPayload(ii)
+         }
+         getFeatureFlagResult(ii, ui) {
+           var Ui;
+           return null === (Ui = this.featureFlags) || void 0 === Ui ? void 0 : Ui.getFeatureFlagResult(ii, ui)
```

#### 359. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8623-L8624` → after: `L7180-L7182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7180-L7182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7180-L7182) · [Before (L8623-L8624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getAllFeatureFlags() {
+           var ii, ui;
+           return null !== (ii = null === (ui = this.featureFlags) || void 0 === ui ? void 0 : ui.getAllFeatureFlags()) && void 0 !== ii ? ii : []
```

#### 360. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8626-L8627` → after: `L7184-L7186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7184-L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7184-L7186) · [Before (L8626-L8627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         isFeatureEnabled(ii, ui) {
+           var Ui, ei;
+           return null !== (Ui = null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.isFeatureEnabled(ii, ui)) && void 0 !== Ui ? Ui : null == ui ? void 0 : ui.defaultValue
```

#### 361. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8629-L8631` → after: `L7188-L7190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7188-L7190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7188-L7190) · [Before (L8629-L8631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8629-L8631)

```diff
-         constructor(GV) {
-           let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, kV.n)(this, EV), (0, kV.n)(this, uV, void 0)), this.name = ((0, kV.n)(this, rV), (0, kV.n)(this, ZV, void 0)), this.displayName = ((0, kV.n)(this, WV), (0, kV.n)(this, vV, void 0)), this.metadata = ((0, kV.n)(this, SV), (0, kV.n)(this,  … [truncated]
+         reloadFeatureFlags() {
+           var ii;
+           null === (ii = this.featureFlags) || void 0 === ii || ii.reloadFeatureFlags()
```

#### 362. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8633-L8634` → after: `L7192-L7194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7192-L7194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7192-L7194) · [Before (L8633-L8634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8633-L8634)

```diff
-         IFV() {
-           return this._scene
+         updateFlags(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.featureFlags) || void 0 === ei || ei.updateFlags(ii, ui, Ui)
```

#### 363. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8636-L8637` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7196-L7198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7196-L7198) · [Before (L8636-L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         updateEarlyAccessFeatureEnrollment(ii, ui, Ui) {
+           var ei;
+           null === (ei = this.featureFlags) || void 0 === ei || ei.updateEarlyAccessFeatureEnrollment(ii, ui, Ui)
```

#### 364. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8639-L8640` → after: `L7200-L7204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7200-L7204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7200-L7204) · [Before (L8639-L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return fV.b.IdentityReadOnly
+         getEarlyAccessFeatures(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei;
+           return null === (ei = this.featureFlags) || void 0 === ei ? void 0 : ei.getEarlyAccessFeatures(ii, ui, Ui)
```

#### 365. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8642-L8643` → after: `L7206-L7207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7206-L7207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7206-L7207) · [Before (L8642-L8643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return fV.b.IdentityReadOnly
+         on(ii, ui) {
+           return this._internalEventEmitter.on(ii, ui)
```

#### 366. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8645-L8646` → after: `L7209-L7212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7209-L7212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7209-L7212) · [Before (L8645-L8646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         onFeatureFlags(ii) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(ii) : (ii([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 367. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8648-L8649` → after: `L7214-L7218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7214-L7218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7214-L7218) · [Before (L8648-L8649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         onSurveysLoaded(ii) {
+           return this.surveys ? this.surveys.onSurveysLoaded(ii) : (ii([], {
+             isLoaded: !1,
+             error: jS
+           }), () => {})
```

#### 368. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8651-L8653` → after: `L7220-L7222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7220-L7222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7220-L7222) · [Before (L8651-L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8651-L8653)

```diff
-         scale(VV) {}
-         get canRescale() {
-           return !1
+         onSessionId(ii) {
+           var ui, Ui;
+           return null !== (ui = null === (Ui = this.sessionManager) || void 0 === Ui ? void 0 : Ui.onSessionId(ii)) && void 0 !== ui ? ui : () => {}
```

#### 369. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8655-L8662` → after: `L7224-L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7224-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7224-L7261) · [Before (L8655-L8662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8655-L8662)

```diff
-         _getFromCache(VV, GV, FV, kV, iV, lV) {
-           const fV = this._getEngine();
-           if (!fV) return null;
-           const KV = fV._getUseSRGBBuffer(!!iV, GV),
-             yV = fV.getLoadedTexturesCache();
-           for (let IV = 0; IV < yV.length; IV++) {
-             const fV = yV[IV];
-             if ((void 0 === iV || KV === fV._useSRGBBuffer) && (void 0 === kV || kV === fV.invertY) && fV.url === VV && fV.generateMipMaps === !GV && (!FV || FV === fV.samplingMode) && (void 0 === lV || lV === fV.isCube)) return fV.incrementReferences(), fV
+         getSurveys(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(ii, ui) : ii([], {
+             isLoaded: !1,
+             error: jS
+           })
+         }
+         getActiveMatchingSurveys(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(ii, ui) : ii([], {
+             isLoaded: !1,
+             error: jS
+           })
+         }
+         onActiveMatchingSurveysChanged(ii) {
+           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(ii) : (ii([], {
+ ... (22 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8666-L8668` → after: `L7264-L7270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7264-L7270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7264-L7270) · [Before (L8666-L8668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var Ui, ei;
+           return null !== (Ui = null === (ei = this.surveys) || void 0 === ei ? void 0 : ei.canRenderSurveyAsync(ii, ui)) && void 0 !== Ui ? Ui : Promise.resolve({
+             visible: !1,
+             disabledReason: jS
+           })
```

#### 371. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8670-L8715` → after: `L7272-L7284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7272-L7284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7272-L7284) · [Before (L8670-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const VV = this.IFV();
-           VV && VV.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(ii) {
+           return !ii || rU(ii) ? (cm.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === ii ? (cm.critical(`The string "${ii}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(ii, ui, Ui) {
+           if (!this.__loaded || !this.persistence) return cm.uninitializedWarning("posthog.identify");
+           if (nU(ii) && (ii = ii.toString(), cm.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(ii)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const ei = this.get_distinct_id(),
+             Ri = this.persistence.syncCookieProperties() && this.get_distinct_id() !== ei,
+             Wi = this._processCookieIdentityChange(!1),
+             mi = this.persistence._beginCookieSyncSuppression();
+           let li = !1;
```

#### 372. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8717-L8719` → after: `L7286-L7364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7286-L7364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7286-L7364) · [Before (L8717-L8719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8717-L8719)

```diff
-             return this._texture.isCube ? yV._readTexturePixelsSync(this._texture, fV, KV, VV, GV, FV, kV, iV) : yV._readTexturePixelsSync(this._texture, fV, KV, -1, GV, FV, kV, iV)
-           } catch (IV) {
-             return null
+             const ei = this.get_distinct_id();
+             this.register({
+               $user_id: ii
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: ei
+             }, ""), ii !== ei && ii !== this.get_property("__alias") && (this.unregister(ri), this.register({
+               distinct_id: ii
+             }));
+             const mi = (this.persistence.get_property("$user_state") || "anonymous") === au,
+               Ii = ii !== ei,
+               vi = !Ii && mi;
+             if (Ii && mi) {
+               var Gi;
+               const Ri = this.config.reuseAnonymousId ? {
+                 distinct_id: ii
+ ... (63 more added lines; see GitHub link above)
```

#### 373. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8722-L8723` → after: `L7370-L7373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7370-L7373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7370-L7373) · [Before (L8722-L8723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 374. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8725-L8726` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7375-L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7375-L7378) · [Before (L8725-L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(ii) {
+           let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Ui;
+           null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setPersonPropertiesForFlags(ii, ui)
```

#### 375. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8728-L8729` → after: `L7380-L7383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7380-L7383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7380-L7383) · [Before (L8728-L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let ii = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var ui;
+           null === (ui = this.featureFlags) || void 0 === ui || ui.resetPersonPropertiesForFlags(ii)
```

#### 376. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8731-L8740` → after: `L7385-L7388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7385-L7388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7385-L7388) · [Before (L8731-L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const VV = this._scene.textures.indexOf(this);
-             if (VV >= 0 && this._scene.textures.splice(VV, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const VV = this._parentContainer.textures.indexOf(this);
-               VV > -1 && this._parentContainer.textures.splice(VV, 1), this._parentContainer = null
-             }
-           }
-           this.MFV.notifyObservers(this), this.MFV.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(ii) {
+           let ui = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Ui;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ui = this.featureFlags) || void 0 === Ui || Ui.setGroupPropertiesForFlags(ii, ui))
```

#### 377. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8742-L8746` → after: `L7390-L7392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7390-L7392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7390-L7392) · [Before (L8742-L8746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8742-L8746)

```diff
-         serialize() {
-           let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !VV) return null;
-           const GV = MV.b.Serialize(this);
-           return MV.b.AppendSerializedAnimations(this, GV), GV
+         resetGroupPropertiesForFlags(ii) {
+           var ui;
+           null === (ui = this.featureFlags) || void 0 === ui || ui.resetGroupPropertiesForFlags(ii)
```

#### 378. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8748-L9019` → after: `L7394-L7431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7394-L7431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7394-L7431) · [Before (L8748-L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L8748-L9019)

```diff
-         static WhenAllReady(VV, GV) {
-           let FV = VV.length;
-           if (0 !== FV)
-             for (let kV = 0; kV < VV.length; kV++) {
-               const iV = VV[kV];
-               if (iV.isReady()) 0 === --FV && GV();
-               else {
-                 const VV = iV.onLoadObservable;
-                 VV ? VV.addOnce((() => {
-                   0 === --FV && GV()
-                 })) : 0 === --FV && GV()
-               }
-             } else GV()
-         }
-         static _IsScene(VV) {
-           return "Scene" === VV.getClassName()
- ... (256 more removed lines; see GitHub link above)
+         reset(ii) {
+           const ui = HU(ii) ? ii : null == ii ? void 0 : ii.resetDeviceID,
+             Ui = HU(ii) || null == ii ? void 0 : ii.bootstrap;
+           this._reset(ui, !1, Ui)
+         }
+         _reset(ii) {
+           let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Ui = arguments.length > 2 ? arguments[2] : void 0;
+           var ei, Ri, Wi, mi, li, Gi;
+           if (cm.info("reset"), !this.__loaded) return cm.uninitializedWarning("posthog.reset");
+           const Ii = null == Ui ? void 0 : Ui.sessionID;
+           this.config.bootstrap = Ui || (null === (ei = this._originalUserConfig) || void 0 === ei ? void 0 : ei.bootstrap) || {}, null === (Ri = this.featureFlags) || void 0 === Ri || null === (Wi = Ri.updateConfig) || void 0 === Wi || Wi.call(Ri, this.config, this._shouldDisabl … [truncated]
+           const vi = this.get_property(qi),
+             Si = this.get_property(gi),
+             Pi = this.get_property(Mi);
+           null === (mi = this.sessionRecording) || void 0 === mi || mi.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 379. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9021-L9032` → after: `L7433-L7439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7433-L7439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7433-L7439) · [Before (L9021-L9032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9021-L9032)

```diff
-           },
-           metadata: lV
-         }, fG, KG), (0, kV.k)(null, null, pV, {
-           kind: "field",
-           name: "invertZ",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "invertZ" in VV,
-             get: VV => VV.invertZ,
-             set: (VV, GV) => {
-               VV.invertZ = GV
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), Ui && (Ui.distinctID && !this._inCookielessMode() && (null === (Hi = this.persistence) || void 0 === Hi || Hi.set_property("$user_state", Ui.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: Ui.distinctID
+               })), null === (ni = this.featureFlags) || void 0 === ni || ni.initialize(), !jU(Ii) && !(null === (Vi = this.sessionManager) || void 0 === Vi ? void 0 : Vi.setBootstrapSessionId(Ii, !0)))) {
+               const ii = sR({}, Ui);
+               delete ii.sessionID, this.config.bootstrap = ii
```

#### 380. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9034-L9045` → after: `L7441-L7497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7441-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7441-L7497) · [Before (L9034-L9045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9034-L9045)

```diff
-           },
-           metadata: lV
-         }, yG, IG), (0, kV.k)(null, null, aV, {
-           kind: "field",
-           name: "lodLevelInAlpha",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "lodLevelInAlpha" in VV,
-             get: VV => VV.lodLevelInAlpha,
-             set: (VV, GV) => {
-               VV.lodLevelInAlpha = GV
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Qi = !0
+           } finally {
+             var Ei, fi;
+             this._isConsentTransition = Xi, Zi && (null === (Ei = this.persistence) || void 0 === Ei || null === (fi = Ei._endCookieSyncSuppression) || void 0 === fi || fi.call(Ei, Qi))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(ii) {
+           var ui = this;
+           return MU((function*() {
+             if (!ui.__loaded) return void cm.uninitializedWarning("posthog.shutdown");
+             ui._isShutdown = !0, clearTimeout(ui._extensionInitTimeout), ui._extensionInitTimeout = void 0;
+             const ii = ui._featureFlagsReloadingUnsubscribe;
+             ui._featureFlagsReloadingUnsubscribe = void 0;
+             for (const Ui of [() => {
+                 var ii;
+ ... (41 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9047-L9058` → after: `L7499-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7499-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7499-L7560) · [Before (L9047-L9058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9047-L9058)

```diff
-           },
-           metadata: lV
-         }, dG, XG), (0, kV.k)(null, null, UV, {
-           kind: "field",
-           name: "isRenderTarget",
-           static: !1,
-           private: !1,
-           access: {
-             has: VV => "isRenderTarget" in VV,
-             get: VV => VV.isRenderTarget,
-             set: (VV, GV) => {
-               VV.isRenderTarget = GV
+           }))()
+         }
+         setIdentity(ii, ui) {
+           var Ui;
+           delete this.config.identity_claims, this.config.identity_distinct_id = ii, this.config.identity_hash = ui, this.alias(ii), null === (Ui = this.conversations) || void 0 === Ui || Ui._onIdentityChanged()
+         }
+         clearIdentity() {
+           var ii;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (ii = this.conversations) || void 0 === ii || ii._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9060-L9082` → after: `L7562-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7562-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7562-L7828) · [Before (L9060-L9082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9060-L9082)

```diff
-           },
-           metadata: lV
-         }, MG, LG), lV && Object.defineProperty(VV, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: lV
-         })
-       })(), VV.DEFAULT_ANISOTROPIC_FILTERING_LEVEL = 4, VV
-     })();
-     (XV = jV.prototype).forceSphericalPolynomialsRecompute ?? (XV.forceSphericalPolynomialsRecompute = (0, LV.i)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(jV.prototype, "sphericalPolynomial") || Object.defineProperty(jV.prototype, "sph … [truncated]
-   },
-   43315: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => fV
-     });
- ... (7 more removed lines; see GitHub link above)
+             const ti = this._checkLocalStorageForDebug(this.config.debug);
+             var si;
+             HU(ti) && (this.config.debug = ti), HU(this.config.debug) && (this.config.debug ? (Wi.DEBUG = !0, Pl._is_supported() && Pl._set("ph_debug", !0), cm.info("set_config", {
+               config: ii,
+               oldConfig: ui,
+               newConfig: sR({}, this.config)
+             })) : (Wi.DEBUG = !1, Pl._is_supported() && Pl._remove("ph_debug"))), null === (Ui = this.featureFlags) || void 0 === Ui || null === (ei = Ui.updateConfig) || void 0 === ei || ei.call(Ui, this.config, this._shouldDisableFlags()), null === (Ri = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(ii, ui) {
+           Wi.LIB_NAME = ii, Wi.LIB_VERSION = ui
+         }
+         startSessionRecording(ii) {
+           const ui = !0 === ii,
+             Ui = {
+               sampling: ui || !!(null == ii ? void 0 : ii.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9084-L9085` → after: `L7830-L8307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L7830-L8307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L7830-L8307) · [Before (L9084-L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9084-L9085)

```diff
-       get wrapV() {
-         return this._cachedWrapV
+     };
+     const wS = "$copy_autocapture",
+       BS = om("[AutoCapture]");
+ 
+     function pS(ii, ui) {
+       return ui.length > ii ? ui.slice(0, ii) + "..." : ui
+     }
+ 
+     function LS(ii) {
+       if (ii.previousElementSibling) return ii.previousElementSibling;
+       let ui = ii;
+       do {
+         ui = ui.previousSibling
+       } while (ui && !nl(ui));
+       return ui
+     }
+ ... (462 more added lines; see GitHub link above)
```

#### 384. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9087-L9088` → after: `L8309-L8358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8309-L8358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8309-L8358) · [Before (L9087-L9088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9087-L9088)

```diff
-       set wrapV(VV) {
-         this._cachedWrapV = VV
+     }
+     const WP = om("[TracingHeaders]"),
+       mP = om("[Web Vitals]"),
+       lP = 9e5,
+       GP = ["CLS", "FCP", "INP", "LCP"],
+       IP = ["INP", "LCP"],
+       vP = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       SP = "disabled",
+       PP = "lazy_loading",
+       DP = om("[SessionRecording]"),
+       ZP = [Vu, Hu, Eu, fu, Nu, yu, Ku, cu, ou],
+       XP = om("[Heatmaps]");
+ 
+     function QP(ii) {
+       return TU(ii) && "clientX" in ii && "clientY" in ii && nU(ii.clientX) && nU(ii.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9090-L9091` → after: `L8360-L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8360-L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8360-L8364) · [Before (L9090-L9091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       dispose() {
+         var ii, ui, Ui, ei, Ri;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (ii = this._remoteConfigSubscription) || void 0 === ii || ii.dispose(), this._remoteConfigSubscription = void 0, null === (ui = this._surveyEventReceiver) || void 0  … [truncated]
+           ii.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (Ri = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Ri || Ri.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9093-L9094` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8366-L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8366-L8367) · [Before (L9093-L9094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9093-L9094)

```diff
-       set wrapR(VV) {
-         this._cachedWrapR = VV
+       get _config() {
+         return this._configSource.get()
```

#### 387. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9096-L9097` → after: `L8369-L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8369-L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8369-L8370) · [Before (L9096-L9097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       initialize() {
+         this.loadIfEnabled()
```

#### 388. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9099-L9100` → after: `L8372-L8415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8372-L8415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8372-L8415) · [Before (L9099-L9100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(VV) {
-         this._cachedAnisotropicFilteringLevel = VV
+       reset() {
+         var ii, ui;
+         null === (ii = this._surveyManager) || void 0 === ii || null === (ui = ii.clearInMemoryInProgressSurveyState) || void 0 === ui || ui.call(ii);
+         try {
+           var Ui;
+           null === (Ui = this._surveyEventReceiver) || void 0 === Ui || Ui.reset(), localStorage.removeItem("lastSeenSurveyDate");
+           const ii = [];
+           for (let ui = 0; ui < localStorage.length; ui++) {
+             const Ui = localStorage.key(ui);
+             ((null == Ui ? void 0 : Ui.startsWith("seenSurvey_")) || (null == Ui ? void 0 : Ui.startsWith("inProgressSurvey_"))) && ii.push(Ui)
+           }
+           ii.forEach((ii => localStorage.removeItem(ii)))
+         } catch (ii) {}
+         this._notifyActiveMatchingSurveyCallbacks()
+       }
+       loadIfEnabled() {
+ ... (28 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9102-L9103` → after: `L8417-L8424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8417-L8424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8417-L8424) · [Before (L9102-L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       _completeSurveyInitialization(ii, ui) {
+         var Ui, ei;
+         if (this._disposed) return;
+         this._surveyManager = ii(ui), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
+         const Ri = null === (Ui = null !== (ei = this._client) && void 0 !== ei ? ei : this._initialClientState) || void 0 === Ui ? void 0 : Ui.kv.get(Gu);
+         Ri && this._registerEventOrActionBasedSurveys(Ri), PS.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
+           isLoaded: !0
+         })
```

#### 390. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9105-L9106` → after: `L8426-L8433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8426-L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8426-L8433) · [Before (L9105-L9106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9105-L9106)

```diff
-       set comparisonFunction(VV) {
-         this._comparisonFunction = VV
+       _handleSurveyLoadError(ii, ui) {
+         this._surveyInitializationFailed = !0, PS.error(ii, ui), this._notifyActiveMatchingSurveyCallbacks({
+           isLoaded: !1,
+           error: ii
+         }), this._notifySurveyCallbacks({
+           isLoaded: !1,
+           error: ii
+         })
```

#### 391. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9108-L9109` → after: `L8435-L8440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8435-L8440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8435-L8440) · [Before (L9108-L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9108-L9109)

```diff
-       get useMipMaps() {
-         return this._useMipMaps
+       onSurveysLoaded(ii) {
+         return this._surveyCallbacks.push(ii), this._surveyManager && this._notifySurveyCallbacks({
+           isLoaded: !0
+         }), () => {
+           this._surveyCallbacks = this._surveyCallbacks.filter((ui => ui !== ii))
+         }
```

#### 392. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L9111-L9112` → after: `L8442-L8492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/5f10ab63750d8590c3d74d6aa02bf018c43d27e5...build/bloxd.io/4rici8.5a649d89#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8442-L8492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/333.js#L8442-L8492) · [Before (L9111-L9112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/5f10ab63750d8590c3d74d6aa02bf018c43d27e5/bundles/bloxd.io/chunks/js/333.js#L9111-L9112)

```diff
-       set useMipMaps(VV) {
-         this._useMipMaps = VV
+       getSurveys(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         var Ui;
+         const ei = null !== (Ui = this._client) && void 0 !== Ui ? Ui : this._initialClientState;
+         if (!ei || this._disposed) return;
+         if (this._config.disableSurveys) return PS.info(qP), ii([]);
+         const Ri = ei.kv.get(Gu);
+         if (Ri && !ui) return ii(Ri, {
+           isLoaded: !0
+         }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
+         if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ui => {
+           let {
+             surveys: Ui,
+             context: ei
+           } = ui;
+           this._disposed || ii(Ui, ei)
+ ... (35 more added lines; see GitHub link above)
```
