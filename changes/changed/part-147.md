# Changed — Bundle Modifications Report (Part 147 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `147 / 210` (**271** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 146](part-146.md) · [Part 148 →](part-148.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 18. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6397-L6402` → after: `L13649-L13736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R13649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L13649-L13736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L13649-L13736) · [Before (L6397-L6402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function KH(UU) {
+       let pU = [VH];
+       return UU && !1 === UU.fixed && pU.push(MH.of(!0)), pU
+     }
+     const VH = Xa.fromClass(class {
+       constructor(UU) {
+         this.view = UU, this.domAfter = null, this.prevViewport = UU.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let pU of this.gutters) "after" == pU.config.side ? this.getDOMAfter().appendChild(pU.dom) : this.dom.appendChild(pU.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), UU.scrollDOM.insertBefore(this.dom, UU.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(UU) {
+         if (this.updateGutters(UU)) {
+           let pU = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6404-L6410` → after: `L13738-L17305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R13738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L13738-L17305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L13738-L17305) · [Before (L6404-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function bH(UU) {
+       return Array.isArray(UU) ? UU : [UU]
+     }
+ 
+     function CH(UU, pU, aU) {
+       for (; UU.value && UU.from <= aU;) UU.from == aU && pU.push(UU.value), UU.next()
+     }
+     class rH {
+       constructor(UU, pU, aU) {
+         this.gutter = UU, this.height = aU, this.i = 0, this.cursor = EU.F.iter(UU.markers, pU.from)
+       }
+       addElement(UU, pU, aU) {
+         let {
+           gutter: EU
+         } = this, cU = (pU.top - this.height) / UU.scaleY, XU = pU.height / UU.scaleY;
+         if (this.i == EU.elements.length) {
+ ... (3552 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6412` → after: `L17307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R17307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L17307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L17307) · [Before (L6412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6412)

```diff
-   55150: (mm, xm, Qm) => {
+   55727: (UU, pU, aU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6414` → after: `L17309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R17309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L17309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L17309) · [Before (L6414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6414)

```diff
-       e: () => am
+       b: () => dU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6416-L7475` → after: `L17311-L17393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R17311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L17311-L17393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L17311-L17393) · [Before (L6416-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6416-L7475)

```diff
-     const am = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1044 more removed lines; see GitHub link above)
+     const EU = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       cU = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       XU = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class dU {
+       constructor(UU, pU) {
+         this.rules = [];
+         let {
+           finish: aU
+         } = pU || {};
+ 
+         function EU(UU) {
+           return /^@/.test(UU) ? [UU] : UU.split(/,\s*/)
+         }
+ 
+         function cU(UU, pU, XU, dU) {
+           let HU = [],
+ ... (67 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L9` → after: `L4-L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L1313) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L9)

```diff
-   55161: (mm, xm, Qm) => {
-     function am() {
-       return am = Object.assign ? Object.assign.bind() : function(mm) {
-         for (var xm = 1; xm < arguments.length; xm++) {
-           var Qm = arguments[xm];
-           for (var am in Qm)({}).hasOwnProperty.call(Qm, am) && (mm[am] = Qm[am])
+   55719: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => fp,
+       f: () => uU,
+       ChangeSet: () => YU,
+       j: () => Np,
+       n: () => QU,
+       o: () => ip,
+       s: () => yU,
+       w: () => BU,
+       A: () => dp,
+       F: () => kp,
+       E: () => gp,
+       I: () => ep,
+       L: () => lp,
+       P: () => Up,
+ ... (1294 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L12` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1316) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L12)

```diff
-       }, am.apply(null, arguments)
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L14-L18` → after: `L1318-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1318-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1318-L1447) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L14-L18)

```diff
-     Qm.d(xm, {
-       e: () => em,
-       g: () => gm
-     });
-     var Xm = !1;
+     lp.reconfigure = lp.define(), lp.appendConfig = lp.define();
+     class Rp {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.startState = UU, this.changes = pU, this.selection = aU, this.effects = EU, this.annotations = cU, this.scrollIntoView = XU, this._doc = null, this._state = null, aU && tU(aU, pU.newLength), cU.some((UU => UU.type == Rp.time)) || (this.annotations = cU.concat(Rp.time … [truncated]
+       }
+       static create(UU, pU, aU, EU, cU, XU) {
+         return new Rp(UU, pU, aU, EU, cU, XU)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (114 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L20` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1449) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L20)

```diff
-       Xm = "undefined" !== typeof localStorage
+       Gp = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L22-L87` → after: `L1451-L1456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1451-L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1451-L1456) · [Before (L22-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L22-L87)

```diff
-     var Om = "undefined" !== typeof process,
-       nm = Xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Om && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(mm) {
-         return ""
-       };
- 
-     function gm(mm, xm, Qm, Xm, Om) {
-       void 0 === Xm && (Xm = {});
-       var nm = am({}, Km(Qm), Xm),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function Sp(UU) {
+       if (Gp) return Gp.test(UU);
+       for (let pU = 0; pU < UU.length; pU++) {
+         let aU = UU[pU];
+         if (/\w/.test(aU) || aU > "\x80" && (aU.toUpperCase() != aU.toLowerCase() || Lp.test(aU))) return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L89-L114` → after: `L1458-L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1458-L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1458-L1620) · [Before (L89-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: mm,
-         languageService: em,
-         getSourceFile: function(mm) {
-           var xm;
-           return null == (xm = em.getProgram()) ? void 0 : xm.getSourceFile(mm)
-         },
-         createFile: function(mm, xm) {
-           cm(Qm.createSourceFile(mm, xm, nm.target, !1))
-         },
-         updateFile: function(mm, xm, am) {
-           var Xm = em.getProgram().getSourceFile(mm);
-           if (!Xm) throw new Error("Did not find a source file for " + mm);
-           var Om = Xm.text,
-             nm = null != am ? am : Qm.createTextSpan(0, Om.length),
- ... (10 more removed lines; see GitHub link above)
+       return !1
+     }
+     class ip {
+       constructor(UU, pU, aU, EU, cU, XU) {
+         this.config = UU, this.doc = pU, this.selection = aU, this.values = EU, this.status = UU.statusTemplate.slice(), this.computeSlot = cU, XU && (XU._state = this);
+         for (let dU = 0; dU < this.config.dynamicSlots.length; dU++) Ap(this, dU << 1);
+         this.computeSlot = null
+       }
+       field(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           aU = this.config.address[UU.id];
+         if (null != aU) return Ap(this, aU), np(this, aU);
+         if (pU) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var UU = arguments.length, pU = new Array(UU), aU = 0; aU < UU; aU++) pU[aU] = arguments[aU];
+ ... (147 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L119-L120` → after: `L1631-L1664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1631-L1664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1631-L1664) · [Before (L119-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L119-L120)

```diff
-     function Ym(mm) {
-       throw new Error("Method '" + mm + "' is not implemented.")
+     function jp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         EU = {};
+       for (let cU of UU)
+         for (let UU of Object.keys(cU)) {
+           let pU = cU[UU],
+             XU = EU[UU];
+           if (void 0 === XU) EU[UU] = pU;
+           else if (XU === pU || void 0 === pU);
+           else {
+             if (!Object.hasOwnProperty.call(aU, UU)) throw new Error("Config merge conflict for field " + UU);
+             EU[UU] = aU[UU](XU, pU)
+           }
+         }
+       for (let cU in pU) void 0 === EU[cU] && (EU[cU] = pU[cU]);
+       return EU
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L124-L128` → after: `L1668-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1668-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1668-L1867) · [Before (L124-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L124-L128)

```diff
-       return function() {
-         for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
-         var Om = xm.apply(void 0, am),
-           gm = "string" === typeof Om ? Om.slice(0, 80) + "..." : Om;
-         return nm.apply(void 0, ["> " + mm].concat(am)), nm("< " + gm), Om
+       return UU == pU || UU.constructor == pU.constructor && UU.eq(pU)
+     }
+     ep.prototype.startSide = ep.prototype.endSide = 0, ep.prototype.point = !1, ep.prototype.mapMode = BU.TrackDel;
+     class tp {
+       constructor(UU, pU, aU) {
+         this.from = UU, this.to = pU, this.value = aU
+       }
+       static create(UU, pU, aU) {
+         return new tp(UU, pU, aU)
+       }
+     }
+ 
+     function Jp(UU, pU) {
+       return UU.from - pU.from || UU.value.startSide - pU.value.startSide
+     }
+     class yp {
+ ... (184 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L151-L195` → after: `L1872-L1876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1872-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1872-L1876) · [Before (L151-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L151-L195)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return Ym("createDirectory")
-         },
-         directoryExists: cm("directoryExists", (function(xm) {
-           return Array.from(mm.keys()).some((function(mm) {
-             return mm.startsWith(xm)
-           }))
-         })),
-         exit: function() {
-           return Ym("exit")
-         },
-         fileExists: cm("fileExists", (function(xm) {
-           return mm.has(xm) || mm.has(ym(xm))
-         })),
- ... (29 more removed lines; see GitHub link above)
+       if (UU.length > 1)
+         for (let pU = UU[0], aU = 1; aU < UU.length; aU++) {
+           let EU = UU[aU];
+           if (Jp(pU, EU) > 0) return UU.slice().sort(Jp);
+           pU = EU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L201-L218` → after: `L1913-L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L1913-L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/368.js#L1913-L1963) · [Before (L201-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/368.js#L201-L218)

```diff
-       var Xm = new Map;
-       return {
-         compilerHost: am({}, mm, {
-           getCanonicalFileName: function(mm) {
-             return mm
-           },
-           getDefaultLibFileName: function() {
-             return "/" + Qm.getDefaultLibFileName(xm)
-           },
-           getNewLine: function() {
-             return mm.newLine
-           },
-           getSourceFile: function(am, Om) {
-             var nm, gm;
-             return Xm.get(am) || (gm = Qm.createSourceFile(am, mm.readFile(am), null != (nm = null != Om ? Om : xm.target) ? nm : Km(Qm).target, !1), Xm.set(gm.fileName, gm), gm)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let EU = new Map;
+       for (let XU of UU)
+         for (let UU = 0; UU < XU.chunk.length; UU++) XU.chunk[UU].maxPoint <= 0 && EU.set(XU.chunk[UU], XU.chunkPos[UU]);
+       let cU = new Set;
+       for (let XU of pU)
+         for (let UU = 0; UU < XU.chunk.length; UU++) {
+           let pU = EU.get(XU.chunk[UU]);
+           null == pU || (aU ? aU.mapPos(pU) : pU) != XU.chunkPos[UU] || (null === aU || void 0 === aU ? void 0 : aU.touchesRange(pU, pU + XU.chunk[UU].length)) || cU.add(XU.chunk[UU])
+         }
+       return cU
+     }
+     class wp {
+       constructor(UU, pU, aU) {
+         let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = UU, this.skip = pU, this.minPoint = aU, this.rank = EU
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L6291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6291) · [Before (L4-L22973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L22973)

```diff
-   55175: (mm, xm, Qm) => {
-     var am = "/index.js",
-       Xm = {};
-     (mm => {
-       var xm = Object.defineProperty,
-         Xm = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (mm, Qm) => {
-           for (var am in Qm) xm(mm, am, {
-             get: Qm[am],
-             enumerable: !0
-           })
-         }),
-         Om = {};
-       Xm(Om, {
-         ANONYMOUS: () => q7,
-         AccessFlags: () => gO,
-         AssertionLevel: () => tQ,
- ... (22954 more removed lines; see GitHub link above)
+   55786: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => EU
+     });
+     const EU = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6293-L6298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22975-L22977)

```diff
-       function Hh(mm) {
-         return 321 === mm.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6300-L6305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22979-L22981)

```diff
-       function mU(mm) {
-         return 323 === mm.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6307-L6312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22983-L22985)

```diff
-       function xU(mm) {
-         return 324 === mm.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6314-L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22987-L22989)

```diff
-       function QU(mm) {
-         return 329 === mm.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6321-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22991-L22993)

```diff
-       function aU(mm) {
-         return 331 === mm.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6326-L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22995-L22997)

```diff
-       function XU(mm) {
-         return 333 === mm.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6331-L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/369.js#L6331-L7475) · [Before (L22999-L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/369.js#L22999-L125586)

```diff
-       function OU(mm) {
-         return 339 === mm.kind
-       }
- 
-       function nU(mm) {
-         return 334 === mm.kind
-       }
- 
-       function gU(mm) {
-         return 335 === mm.kind
-       }
- 
-       function YU(mm) {
-         return 336 === mm.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1129 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/370.js#L4)

```diff
-   55477: (mm, xm, Qm) => {
+   55793: (UU, pU, aU) => {
+     function EU() {
+       return EU = Object.assign ? Object.assign.bind() : function(UU) {
+         for (var pU = 1; pU < arguments.length; pU++) {
+           var aU = arguments[pU];
+           for (var EU in aU)({}).hasOwnProperty.call(aU, EU) && (UU[EU] = aU[EU])
+         }
+         return UU
+       }, EU.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/370.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/370.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => cm
+       b: () => AU,
+       c: () => HU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L11` → after: `L18-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L18-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/370.js#L18-L76) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L11)

```diff
-     var am = Qm(5061),
-       Xm = Qm(42942),
-       Om = Qm(55175),
-       nm = Qm.n(Om);
+     var cU = !1;
+     try {
+       cU = "undefined" !== typeof localStorage
+     } catch (KU) {}
+     var XU = "undefined" !== typeof process,
+       dU = cU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || XU && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(UU) {
+         return ""
+       };
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L14-L22` → after: `L79-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L79-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/370.js#L79-L156) · [Before (L14-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/370.js#L14-L22)

```diff
-       return nm().isImportDeclaration(mm) && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
-         const xm = mm.importClause;
-         if (!xm) return !0;
-         if (xm.isTypeOnly) return !1;
-         const Qm = xm.namedBindings;
-         return !(Qm && !nm().isNamespaceImport(Qm)) || !!xm.name || Qm.elements.some((mm => !mm.isTypeOnly))
-       }(mm) || nm().isExportDeclaration(mm) && mm.moduleSpecifier && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
-         return !mm.isTypeOnly && (!mm.exportClause || !nm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
-       }(mm) ? mm.moduleSpecifier.text : nm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && nm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && nm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : nm().i … [truncated]
+       throw new Error("Method '" + UU + "' is not implemented.")
+     }
+ 
+     function hU(UU, pU) {
+       return function() {
+         for (var aU = arguments.length, EU = new Array(aU), cU = 0; cU < aU; cU++) EU[cU] = arguments[cU];
+         var XU = pU.apply(void 0, EU),
+           HU = "string" === typeof XU ? XU.slice(0, 80) + "..." : XU;
+         return dU.apply(void 0, ["> " + UU].concat(EU)), dU("< " + HU), XU
+       }
+     }
+     var DU = function(UU) {
+         return EU({}, UU.getDefaultCompilerOptions(), {
+           jsx: UU.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L26-L79` → after: `L160-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L160-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/370.js#L160-L231) · [Before (L26-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/370.js#L26-L79)

```diff
-       if (!xm.startsWith("./") && !xm.startsWith("../")) return;
-       const Xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + xm).split("/"),
-         Om = [];
-       for (const am of Xm)
-         if ("" !== am && "." !== am)
-           if (".." !== am) Om.push(am);
-           else {
-             if (0 === Om.length) return;
-             Om.pop()
-           } const nm = Om.join("/");
-       for (const gm of [nm, `${nm}.ts`, `${nm}.js`])
-         if (gm in Qm && !(0, am.m)(gm)) return gm
-     }
- 
-     function cm(mm) {
-       const xm = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var cU = new Map;
+       return {
+         compilerHost: EU({}, UU, {
+           getCanonicalFileName: function(UU) {
+             return UU
+           },
+           getDefaultLibFileName: function() {
+             return "/" + aU.getDefaultLibFileName(pU)
+           },
+           getNewLine: function() {
+             return UU.newLine
+           },
+           getSourceFile: function(EU, XU) {
+             var dU, HU;
+             return cU.get(EU) || (HU = aU.createSourceFile(EU, UU.readFile(EU), null != (dU = null != XU ? XU : pU.target) ? dU : DU(aU).target, !1), cU.set(HU.fileName, HU), HU)
+           },
+ ... (56 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L33` → after: `L4-L117819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L117819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L117819) · [Before (L4-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L33)

```diff
-   55233: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       default: () => Sm
-     });
-     var am = Qm(54),
-       Xm = Qm(8462),
-       Om = Qm(2307),
-       nm = Qm(1349),
-       gm = Qm.n(nm),
-       Ym = Qm(1934),
-       cm = Qm(5129),
-       Km = Qm(1469),
-       ym = Qm(8440),
-       em = Qm(8487),
-       Fm = Qm(8450),
-       bm = Qm(8453),
- ... (14 more removed lines; see GitHub link above)
+   55810: (UU, pU, aU) => {
+     var EU = "/index.js",
+       cU = {};
+     (UU => {
+       var pU = Object.defineProperty,
+         cU = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (UU, aU) => {
+           for (var EU in aU) pU(UU, EU, {
+             get: aU[EU],
+             enumerable: !0
+           })
+         }),
+         XU = {};
+       cU(XU, {
+         ANONYMOUS: () => d2,
+         AccessFlags: () => MX,
+         AssertionLevel: () => qa,
+ ... (117800 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L36-L96` → after: `L117822-L126756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR117822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L117822-L126756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L117822-L126756) · [Before (L36-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L36-L96)

```diff
-       let Qm = "";
-       const am = [],
-         Xm = "-" !== xm[0].marker ? "ol" : "ul";
-       for (const {
-           indent: Om,
-           content: nm
-         }
-         of xm) {
-         for (; am.length > 0 && Om < am[am.length - 1];) Qm += `</${Xm}></li>`, am.pop();
-         (0 === am.length || Om > am[am.length - 1]) && (am.length > 0 && (Qm = Qm.replace(/<\/li>$/, "")), Qm += `<${Xm} class="DocsList">`, am.push(Om)), Qm += `<li class="DocsListItem">${nm}</li>`
-       }
-       for (; am.length > 0;) Qm += `</${Xm}>`, am.pop(), am.length > 0 && (Qm += "</li>");
-       return Qm
-     }
-     ym.d.registerLanguage("javascript", Fm.e), ym.d.registerLanguage("typescript", bm.c);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function WZU(UU, pU, aU, EU) {
+         const cU = WE.checkDefined(qZU.SmartIndenter.getContainingList(EU, aU)),
+           XU = cK(cU, EU);
+         WE.assert(-1 !== XU), 1 !== cU.length ? (WE.assert(!pU.has(EU), "Deleting a node twice"), pU.add(EU), UU.deleteRange(aU, {
+           pos: sZU(aU, EU),
+           end: XU === cU.length - 1 ? pZU(aU, EU, {}) : hZU(aU, EU, cU[XU - 1], cU[XU + 1])
+         })) : fZU(UU, aU, EU)
+       }(UU => {
+         function pU(UU, pU, aU) {
+           if (aU.namedBindings) {
+             const EU = aU.name.getStart(pU),
+               cU = P0(pU, aU.name.end);
+             if (cU && 28 === cU.kind) {
+               const aU = zs(pU.text, cU.end, !1, !0);
+               UU.deleteRange(pU, {
+ ... (8919 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L98-L113` → after: `L126758-L128505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR126758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L126758-L128505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L126758-L128505) · [Before (L98-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L98-L113)

```diff
-       },
-       Sm = (0, am.memo)((function(mm) {
-         var xm, Qm, nm, Fm, bm, Sm, Tm;
-         let {
-           popOutDocs: rm,
-           hideDocs: dm,
-           tutorialEnabled: sm
-         } = mm;
-         const [Gm, fm] = (0, am.useState)(Xm.e[0].id), hm = (0, am.useRef)(null), Um = (0, am.useRef)(null), [Nm, wm] = (0, am.useState)(""), [Im, Em] = (0, am.useState)(0), [Bm, pm] = (0, am.useState)(null), [lm, Mm] = (0, am.useState)(!1), [im, Wm] = (0, am.useState)(160), jm = … [truncated]
-         (0, am.useEffect)((() => {
-           Rm && Nm.length > 0 && (wm(""), Cm((mm => mm + 1)))
-         }), [Rm, Nm]);
-         const Hm = Nm.length > 0,
-           mx = (0, am.useMemo)((() => function(mm) {
-             if (!mm) return [];
-             const xm = mm.toLowerCase(),
+         return 1 === HU.size ? qp(HU.values()) : HU;
+ 
+         function MU(UU, pU) {
+           const aU = XU(UU, pU);
+           if (!aU || !dU) return aU;
+           for (const EU of aU) dU(EU, (pU => {
+             const aU = hU.getOriginalLocationEnsuringConfiguredProject(UU, pU);
+             if (!aU) return;
+             const EU = hU.getScriptInfo(aU.fileName);
+             for (const UU of EU.containingProjects) UU.isOrphan() || HU.has(UU) || sU.enqueue({
+               project: UU,
+               location: aU
+             });
+             const cU = hU.getSymlinkedProjects(EU);
+             cU && cU.forEach(((UU, pU) => {
+               for (const EU of UU) EU.isOrphan() || HU.has(EU) || sU.enqueue({
+ ... (1732 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L115-L130` → after: `L128507-L128530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR128507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L128507-L128530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L128507-L128530) · [Before (L115-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L115-L130)

```diff
-             for (const am of Xm.e) {
-               const mm = am.content.toLowerCase();
-               let Xm = 0,
-                 Om = -1,
-                 nm = 0,
-                 gm = mm.indexOf(xm, nm);
-               for (; - 1 !== gm;) - 1 === Om && (Om = gm), Xm++, nm = gm + xm.length, gm = mm.indexOf(xm, nm);
-               if (0 === Xm) continue;
-               const Ym = Math.max(0, Om - 40),
-                 cm = Math.min(am.content.length, Om + xm.length + 40),
-                 Km = (Ym > 0 ? "..." : "") + am.content.slice(Ym, cm).replace(/\n/g, " ") + (cm < am.content.length ? "..." : "");
-               Qm.push({
-                 doc: am,
-                 matchCount: Xm,
-                 snippet: Km
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((UU => {
+               const pU = UU.getLanguageService().getEditsForFileRename(aU, EU, cU, XU),
+                 sU = [];
+               for (const aU of pU) dU.has(aU.fileName) || (HU.push(aU), sU.push(aU.fileName));
+               for (const aU of sU) dU.add(aU)
+             })), pU ? HU.map((UU => this.mapTextChangeToCodeEdit(UU))) : HU
+           }
+           getCodeFixes(UU, pU) {
+             const {
+               file: aU,
+               project: EU
+             } = this.getFileAndProject(UU), cU = EU.getScriptInfoForNormalizedPath(aU), {
+               startPosition: XU,
+               endPosition: dU
+             } = this.getStartAndEndPosition(UU, cU);
+             let HU;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L132-L163` → after: `L128532-L128850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR128532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L128532-L128850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L128532-L128850) · [Before (L132-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L132-L163)

```diff
-             return Qm.sort(((mm, xm) => xm.matchCount - mm.matchCount)), Qm
-           }(Nm)), [Nm]),
-           xx = Hm ? null !== (xm = null !== (Qm = null === (nm = mx.find((mm => mm.doc.id === Gm))) || void 0 === nm ? void 0 : nm.doc) && void 0 !== Qm ? Qm : null === (Fm = mx[0]) || void 0 === Fm ? void 0 : Fm.doc) && void 0 !== xm ? xm : null : null !== (bm = Xm.e.find((mm => … [truncated]
-           {
-             t: Qx
-           } = (0, Km.A)(),
-           ax = Qx("codeEditor:copySnippet"),
-           Xx = (0, am.useMemo)((() => xx ? function(mm, xm, Qm, am) {
-             let Xm = xm;
-             Xm = Xm.replace(/\r\n/g, "\n");
-             const Om = [];
-             Xm = Xm.replace(/```(\w*)\n([\s\S]*?)```/g, ((mm, xm, am) => {
-               const Xm = Om.length;
-               let nm = Dm(am);
-               try {
-                 nm = ym.d.highlight(am.trimEnd(), {
- ... (16 more removed lines; see GitHub link above)
+             return pU ? HU.map((UU => this.mapCodeFixAction(UU))) : HU
+           }
+           getCombinedCodeFix(UU, pU) {
+             let {
+               scope: aU,
+               fixId: EU
+             } = UU;
+             WE.assert("file" === aU.type);
+             const {
+               file: cU,
+               project: XU
+             } = this.getFileAndProject(aU.args), dU = XU.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: cU
+             }, EU, this.getFormatOptions(cU), this.getPreferences(cU));
+             return pU ? {
+ ... (303 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L165-L171` → after: `L128852-L128870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR128852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L128852-L128870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L128852-L128870) · [Before (L165-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L165-L171)

```diff
-               return Om.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Ym}</code>${Pm(Qm,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${nm}\0`
-             })), Xm = Dm(Xm), Xm = Xm.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), Xm = Xm.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), Xm = Xm.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), Xm = Xm.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let nm = 0; nm < Om.length; nm++) Xm = Xm.replace(`\0PLACEHOLDER_${nm}\0`, Om[nm]);
-             if (am) {
-               const mm = Dm(am).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 xm = new RegExp(mm, "gi");
-               Xm = Xm.replace(/([^<>]+)(?=<|$)/g, (mm => mm.replace(xm, (mm => `<mark class="DocsHighlight">${mm}</mark>`))))
+               null == (cU = hc) || cU.instant(hc.Phase.Session, "response", {
+                 seq: DU.seq,
+                 command: DU.command,
+                 success: !!XU
+               }), XU ? this.doOutput(XU, DU.command, DU.seq, !0, HU) : dU && this.doOutput(void 0, DU.command, DU.seq, !1, HU, "No content available.")
+             } catch (nU) {
+               if (null == (XU = hc) || XU.popAll(), nU instanceof ec) return null == (dU = hc) || dU.instant(hc.Phase.Session, "commandCanceled", {
+                 seq: null == DU ? void 0 : DU.seq,
+                 command: null == DU ? void 0 : DU.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, DU.command, DU.seq, !0, this.performanceData);
+               this.logErrorWorker(nU, this.toStringMessage(UU), vU), null == (HU = hc) || HU.instant(hc.Phase.Session, "commandError", {
+                 seq: null == DU ? void 0 : DU.seq,
+                 command: null == DU ? void 0 : DU.command,
+                 message: nU.message
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L174-L226` → after: `L128879-L129488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR128879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L128879-L129488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L128879-L129488) · [Before (L174-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L174-L226)

```diff
-           }(xx.id, xx.content, ax, Hm ? Nm : void 0) : ""), [xx, ax, Hm, Nm]);
-         (0, am.useEffect)((() => {
-           const mm = Um.current;
-           if (!mm) return;
-           const xm = mm => {
-             var xm, Qm, am, Xm, Om;
-             const nm = null === (xm = (Qm = mm.target).closest) || void 0 === xm ? void 0 : xm.call(Qm, ".DocsCopyButton");
-             if (!nm) return;
-             mm.preventDefault(), mm.stopPropagation();
-             const gm = null !== (am = null === (Xm = nm.parentElement) || void 0 === Xm || null === (Om = Xm.querySelector("code")) || void 0 === Om ? void 0 : Om.textContent) && void 0 !== am ? am : "";
-             (0, cm.i)(gm.trimEnd()).then((() => {
-               nm.classList.add("Copied"), setTimeout((() => {
-                 nm.classList.remove("Copied")
-               }), 1500)
-             })).catch((mm => {
-               console.warn("Could not copy documentation code", mm)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(UU) {
+             return this.projectService.getFormatCodeOptions(UU)
+           }
+           getPreferences(UU) {
+             return this.projectService.getPreferences(UU)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function MNU(UU) {
+ ... (594 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L228-L234` → after: `L129490-L129515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR129490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L129490-L129515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L129490-L129515) · [Before (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L228-L234)

```diff
-             const Qm = Array.from((null === (xm = Um.current) || void 0 === xm ? void 0 : xm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((xm => {
-               var Qm;
-               return null === (Qm = xm.textContent) || void 0 === Qm ? void 0 : Qm.includes(mm)
-             }));
-             Qm && Qm.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return h3.validatePackageName(UU) === h3.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (pU = this.typesRegistryCache) ? void 0 : pU.has(UU)))
+           }
+           installPackage(UU) {
+             this.packageInstallId++;
+             const pU = {
+                 kind: "installPackage",
+                 ...UU,
+                 id: this.packageInstallId
+               },
+               aU = new Promise(((UU, pU) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: UU,
+                   reject: pU
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L236-L237` → after: `L129517-L129522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR129517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L129517-L129522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L129517-L129522) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L236-L237)

```diff
-           }), [Um]),
-           cx = (0, am.useCallback)((mm => {
+           }
+           enqueueInstallTypingsRequest(UU, pU, aU) {
+             const EU = fBU(UU, pU, aU);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${R3(EU)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(EU) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${EU … [truncated]
+           }
+           handleMessage(UU) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L239-L412` → after: `L129524-L129560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR129524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L129524-L129560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L129524-L129560) · [Before (L239-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L239-L412)

```diff
-             const am = null !== (xm = null === (Qm = hm.current) || void 0 === Qm ? void 0 : Qm.clientWidth) && void 0 !== xm ? xm : window.innerWidth,
-               Xm = Math.max(120, am - 200);
-             return Math.min(Math.max(mm, 120), Xm)
-           }), []),
-           Kx = (0, am.useCallback)((() => {
-             var mm;
-             jm.current && (jm.current = !1, null === (mm = hm.current) || void 0 === mm || mm.classList.remove("DocsSidebarResizing"))
-           }), []),
-           yx = (0, am.useCallback)((mm => {
-             var xm;
-             mm.preventDefault(), jm.current = !0, null === (xm = hm.current) || void 0 === xm || xm.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, am.useEffect)((() => {
-           const mm = hm.current,
-             xm = mm => {
-               if (!jm.current || !hm.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${R3(UU)}`), UU.kind) {
+               case K3:
+                 this.typesRegistryCache = new Map(Object.entries(UU.typesRegistry));
+                 break;
+               case M3: {
+                 const EU = null == (pU = this.packageInstalledPromise) ? void 0 : pU.get(UU.id);
+                 WE.assertIsDefined(EU, "Should find the promise for package install"), null == (aU = this.packageInstalledPromise) || aU.delete(UU.id), UU.success ? EU.resolve({
+                   successMessage: UU.message
+                 }) : EU.reject(UU.message), this.projectService.updateTypingsForProject(UU), this.event(UU, "setTypings");
+                 break
+               }
+               case C3: {
+                 const pU = {
+                     message: UU.message
+                   },
+                   aU = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L414-L427` → after: `L129562-L129717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR129562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L129562-L129717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/371.js#L129562-L129717) · [Before (L414-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/371.js#L414-L427)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, Vm.jsx)("div", {
-                   className: "DocsContent",
-                   ref: Um,
-                   dangerouslySetInnerHTML: {
-                     __html: Xx
-                   }
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                     aU = "telemetry";
+                   this.event(pU, aU)
+                 }
+                 const pU = {
+                     eventId: UU.eventId,
+                     packages: UU.packagesToInstall,
+                     success: UU.installSuccess
+                   },
+                   aU = "endInstallTypes";
+                 this.event(pU, aU);
+                 break
+               }
+               case n3:
+                 this.projectService.updateTypingsForProject(UU);
+                 break;
+               case A3:
+ ... (140 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   55457: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       handleLobbyPromoMessage: () => Pm
+   56154: (UU, pU, aU) => {
+     aU.d(pU, {
+       collectImportedWorldCodePluginNames: () => vU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L11) · [Before (L8-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L24)

```diff
-     var am = Qm(1567),
-       Xm = Qm(42914),
-       Om = Qm(941),
-       nm = Qm(2798),
-       gm = Qm(2695),
-       Ym = Qm(1700),
-       cm = Qm(1753),
-       Km = Qm(5653),
-       ym = Qm(798);
-     let em = null;
- 
-     function Fm() {
-       var mm;
-       null === (mm = em) || void 0 === mm || mm(), em = null
-     }
-     const bm = 6e5,
- ... (1 more removed lines; see GitHub link above)
+     var EU = aU(5091),
+       cU = aU(43535),
+       XU = aU(55810),
+       dU = aU.n(XU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L27-L37` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L14-L19) · [Before (L27-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L27-L37)

```diff
-       if (null === (0, Xm.i)(mm)) return;
-       const xm = function() {
-         Fm();
-         let mm = !1,
-           xm = null;
-         const {
-           websocketUrl: Qm,
-           lobbyName: am
-         } = gm.gameBridge.latest("connectedGame"), Xm = gm.gameBridge.subscribe("connectedGame", (mm => {
-           mm.websocketUrl === Qm && mm.lobbyName === am || Om()
-         }));
+       const pU = UU.importClause;
+       if (!pU) return !0;
+       if (pU.isTypeOnly) return !1;
+       const aU = pU.namedBindings;
+       return !(aU && !dU().isNamespaceImport(aU)) || (!!pU.name || aU.elements.some((UU => !UU.isTypeOnly)))
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L39-L64` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L21-L22) · [Before (L39-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L39-L64)

```diff
-         function Om() {
-           var Qm;
-           mm = !0, null === (Qm = xm) || void 0 === Qm || Qm(), Xm()
-         }
-         return em = Om, () => {
-           if (mm) return;
-           (0, ym.n)("lobby_promo_v1"), (0, Km.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const Qm = performance.now();
-           xm = (0, cm.t)((mm => {
-             let {
-               fps: xm,
-               startMs: am
-             } = mm;
-             am >= Qm && (Om(), (0, Km.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", xm.toFixed(1)))
-           }))
-         }
- ... (10 more removed lines; see GitHub link above)
+     function sU(UU) {
+       return !UU.isTypeOnly && (!UU.exportClause || !dU().isNamedExports(UU.exportClause) || (0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly))))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L68-L86` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L25-L26) · [Before (L68-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L68-L86)

```diff
-     function Pm(mm, xm) {
-       mm === Xm.d ? Dm(xm) : mm === Xm.g ? function(mm) {
-         const xm = (0, Xm.i)(mm);
-         null !== xm && (um = !0, Qm.e(270).then((() => Qm(66542))).then((mm => {
-           let {
-             openLobbyPromoPopup: Qm
-           } = mm;
-           Qm(xm.pack)
-         })).catch((mm => {
-           console.error("Lobby promo popup failed to load", mm)
-         })))
-       }(xm) : mm === Xm.c && (Fm(), um && Qm.e(270).then((() => Qm(66542))).then((mm => {
-         let {
-           closeLobbyPromoPopup: xm
-         } = mm;
-         xm()
- ... (3 more removed lines; see GitHub link above)
+     function hU(UU) {
+       return dU().isImportDeclaration(UU) && dU().isStringLiteral(UU.moduleSpecifier) && HU(UU) || dU().isExportDeclaration(UU) && UU.moduleSpecifier && dU().isStringLiteral(UU.moduleSpecifier) && sU(UU) ? UU.moduleSpecifier.text : dU().isImportEqualsDeclaration(UU) && !UU.isType … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L88` → after: `L28-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L28-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/372.js#L28-L83) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/372.js#L88)

```diff
-   }
+ 
+     function DU(UU, pU, aU) {
+       if (!pU.startsWith("./") && !pU.startsWith("../")) return;
+       const cU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + pU).split("/"),
+         XU = [];
+       for (const EU of cU)
+         if ("" !== EU && "." !== EU)
+           if (".." !== EU) XU.push(EU);
+           else {
+             if (0 === XU.length) return;
+             XU.pop()
+           } const dU = XU.join("/");
+       for (const HU of [dU, `${dU}.ts`, `${dU}.js`])
+         if (HU in aU && !(0, EU.s)(HU)) return HU
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/373.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/373.js#L4)

```diff
-   55466: (mm, xm, Qm) => {
+   55886: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/373.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/373.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => nm
+       default: () => PU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L10` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L20) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L10)

```diff
-     var am = Qm(1805),
-       Xm = Qm(1807),
-       Om = Qm(1375);
+     var EU = aU(76),
+       cU = aU(8622),
+       XU = aU(2370),
+       dU = aU(1423),
+       HU = aU.n(dU),
+       sU = aU(2018),
+       hU = aU(5157),
+       DU = aU(1609),
+       vU = aU(8601),
+       AU = aU(8644),
+       nU = aU(8612),
+       MU = aU(8620),
+       KU = aU(1455);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L13-L31` → after: `L23-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L23-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/373.js#L23-L193) · [Before (L13-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/373.js#L13-L31)

```diff
-       am.NotificationProvider.showCustomPopup({
-         body: xm => (0, Om.jsx)(Xm.j, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: xm
-           },
-           children: (0, Om.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: mm.map((mm => {
-               let {
-                 name: xm,
-                 amount: Qm
-               } = mm;
- ... (3 more removed lines; see GitHub link above)
+       return UU.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+ 
+     function bU(UU) {
+       const pU = [];
+       for (const XU of UU.split("\n")) {
+         const UU = XU.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         UU && pU.push({
+           indent: UU[1].replace(/\t/g, "  ").length,
+           marker: UU[2],
+           content: UU[3]
+         })
+       }
+       let aU = "";
+       const EU = [],
+         cU = "-" !== pU[0].marker ? "ol" : "ul";
+ ... (155 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L34-L37` → after: `L217-L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L217-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/373.js#L217-L431) · [Before (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/373.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [NU, Up]);
+         const Ep = (0, EU.useCallback)((UU => {
+             if (!xU.current) return;
+             const pU = xU.current.querySelectorAll(".DocsHighlight");
+             if (0 === pU.length) return;
+             const aU = (uU + UU + pU.length) % pU.length;
+             YU(aU), LU(aU)
+           }), [uU]),
+           cp = (0, EU.useCallback)((UU => {
+             var pU;
+             const aU = null === (pU = FU[UU]) || void 0 === pU ? void 0 : pU.tabStep;
+             aU && aU === tU && (0, RU.i)(aU), UU !== PU ? (SU(!0), IU(UU), YU(0), xU.current && (xU.current.scrollTop = 0), oU && LU(0)) : SU(!GU)
+           }), [oU, PU, GU, tU]),
+           Xp = (0, EU.useCallback)((UU => {
+             var pU;
+             const aU = Array.from((null === (pU = xU.current) || void 0 === pU ? void 0 : pU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((pU => {
+ ... (199 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   55482: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       ensureLocalBloxdTypes: () => um
+   56127: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       handleLobbyPromoMessage: () => TU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L17) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L17)

```diff
-     var am = Qm(8491),
-       Xm = Qm(55154),
-       Om = Qm(55150),
-       nm = Qm(42927),
-       gm = Qm(42942),
-       Ym = Qm(42955);
-     const cm = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var EU = aU(1690),
+       cU = aU(43509),
+       XU = aU(996),
+       dU = aU(2865),
+       HU = aU(2760),
+       sU = aU(1566),
+       hU = aU(1849),
+       DU = aU(5715),
+       vU = aU(851);
+     let AU = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L19-L21` → after: `L19-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L19-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L19-L28) · [Before (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L19-L21)

```diff
-     function Km(mm) {
-       return mm.replace(/^\//, "")
-     }
+     function nU() {
+       MU();
+       let UU = !1,
+         pU = null;
+       const {
+         websocketUrl: aU,
+         lobbyName: EU
+       } = HU.gameBridge.latest("connectedGame"), cU = HU.gameBridge.subscribe("connectedGame", (UU => {
+         UU.websocketUrl === aU && UU.lobbyName === EU || XU()
+       }));
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L23-L42` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L30-L32) · [Before (L23-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L23-L42)

```diff
-     function ym(mm) {
-       return Km((0, gm.t)(mm.name, "")).replace(/\/$/, "")
-     }
- 
-     function em(mm) {
-       return mm.typesVfsPath.slice(mm.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function Fm(mm) {
-       return JSON.stringify({
-         name: mm.specifier,
-         types: em(mm)
-       }, null, "\t") + "\n"
-     }
-     async function bm(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (4 more removed lines; see GitHub link above)
+       function XU() {
+         var aU;
+         UU = !0, null === (aU = pU) || void 0 === aU || aU(), cU()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L44-L66` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L34-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L34-L44) · [Before (L44-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L44-L66)

```diff
-       return Qm
-     }
-     async function Vm(mm, xm, Qm) {
-       const am = ym(xm),
-         Xm = await (0, Ym.j)(mm, am);
-       if (!Xm) return;
-       const Om = new Set([em(xm), "package.json"]);
-       if (Qm)
-         for (const Ym of Object.keys(xm.files)) Om.add(Ym);
-       const nm = await bm(Xm),
-         gm = new Set;
-       for (const ym of nm) {
-         if (Om.has(ym)) continue;
-         await (0, Ym.w)(mm, `${am}/${ym}`);
-         const xm = ym.split("/");
-         for (let mm = 1; mm < xm.length; mm++) gm.add(xm.slice(0, mm).join("/"))
- ... (7 more removed lines; see GitHub link above)
+       return AU = XU, () => {
+         if (UU) return;
+         (0, vU.k)("lobby_promo_v1"), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
+         const aU = performance.now();
+         pU = (0, hU.n)((UU => {
+           let {
+             fps: pU,
+             startMs: EU
+           } = UU;
+           EU >= aU && (XU(), (0, DU.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", pU.toFixed(1)))
+         }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L71-L94` → after: `L56-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L56-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L56-L66) · [Before (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L71-L94)

```diff
-       const xm = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const am of Object.values(nm.e)) xm[am.specifier] = [`.${am.typesVfsPath}`];
-       const Qm = [];
-       for (const am of mm)
-         for (const mm of Object.keys(am.files)) Qm.push(Km((0, gm.t)(am.name, mm)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
-           noEmit: !0,
- ... (8 more removed lines; see GitHub link above)
+       if (null === (0, cU.m)(UU)) return;
+       const pU = nU();
+       (0, sU.E)(EU.W, {
+         maxAgeMs: KU
+       }).catch((() => null)).then((UU => {
+         if (null === UU) return;
+         const aU = (0, XU.x)(),
+           EU = null !== aU && VU.has(aU),
+           cU = UU && (0, dU.purchasesAllowed)() && !EU;
+         HU.gameBridge.send("setLobbyPromoShown", cU && "display" === vU.b.lobby_promo_v1), cU && pU()
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L96-L107` → after: `L68-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L68-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/374.js#L68-L90) · [Before (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/374.js#L96-L107)

```diff
-     async function um(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const Qm = new Set(xm.map((mm => mm.name))),
-         em = Object.values(nm.e).flatMap((xm => {
-           const am = Km(xm.typesVfsPath),
-             Xm = `${ym(xm)}/package.json`;
-           return [...Qm.has(xm.name) ? Object.entries(xm.files).map((Qm => {
-             let [am, Xm] = Qm;
-             return (0, Ym.C)(mm, Km((0, gm.t)(xm.name, am)), Xm)
-           })) : [], (0, Ym.C)(mm, am, xm.types), (0, Ym.C)(mm, Xm, Fm(xm))]
-         }));
-       await Promise.all([(0, Ym.C)(mm, "node_modules/@bloxd/index.d.ts", am.default), (0, Ym.C)(mm, "node_modules/@bloxd/globals.d.ts", Om.e), (0, Ym.C)(mm, "node_modules/@bloxd/lib.d.ts", Xm.c), (0, Ym.C)(mm, "node_modules/@bloxd/package.json", cm), (0, Ym.C)(mm, "tsconfig.json" … [truncated]
+     let CU = !1;
+ 
+     function rU(UU) {
+       const pU = (0, cU.m)(UU);
+       null !== pU && (CU = !0, aU.e(271).then((() => aU(67444))).then((UU => {
+         let {
+           openLobbyPromoPopup: aU
+         } = UU;
+         aU(pU.pack)
+       })).catch((UU => {
+         console.error("Lobby promo popup failed to load", UU)
+       })))
+     }
+ 
+     function TU(UU, pU) {
+       UU === cU.g ? bU(pU) : UU === cU.h ? rU(pU) : UU === cU.d && (MU(), CU && aU.e(271).then((() => aU(67444))).then((UU => {
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   55502: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => cm
+   56134: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       openSeasonPassRewardsCreditedPopup: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L10) · [Before (L8-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L156)

```diff
-     var am = Qm(43874),
-       Xm = Qm(43891),
-       Om = Qm(43868),
-       nm = Qm(43881),
-       gm = Qm(43950);
-     class Ym {
-       constructor(mm, xm, Qm, am) {
-         this.name = mm, this.worldAxisForNormal = xm, this.worldAxisForFileX = Qm, this.worldAxisForFileY = am
-       }
-     }
-     class cm {
-       static _NearestPow2Floor(mm) {
-         return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(mm) {
-         if (!mm.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var EU = aU(1897),
+       cU = aU(1901),
+       XU = aU(1455);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/375.js#L13-L36) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/375.js#L159)

```diff
-       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+       EU.NotificationProvider.showCustomPopup({
+         body: pU => (0, XU.jsx)(cU.i, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: pU
+           },
+           children: (0, XU.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: UU.map((UU => {
+               let {
+                 name: pU,
+                 amount: aU
+               } = UU;
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L2)

```diff
- export const ids = [375, 376];
+ export const ids = [376];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   55514: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       _DDSTextureLoader: () => Om
+   56158: (UU, pU, aU) => {
+     aU.d(pU, {
+       ensureLocalBloxdTypes: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L42) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L12)

```diff
-     var am = Qm(43868),
-       Xm = Qm(55500);
-     class Om {
-       constructor() {
-         this.supportCascades = !0
+     var EU = aU(8649),
+       cU = aU(55786),
+       XU = aU(55780),
+       dU = aU(43523),
+       HU = aU(43535),
+       sU = aU(43543);
+     const hU = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function DU(UU) {
+       return UU.replace(/^\//, "")
+     }
+ 
+     function vU(UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L44-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L44-L59) · [Before (L14-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L14-L32)

```diff
-       loadCubeData(mm, xm, Qm, Om) {
-         const nm = xm.mD();
-         let gm, Ym = !1,
-           cm = 1e3;
-         if (Array.isArray(mm))
-           for (let am = 0; am < mm.length; am++) {
-             const Qm = mm[am];
-             gm = Xm.DDSTools.GetDDSInfo(Qm), xm.width = gm.width, xm.height = gm.height, Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, Qm, gm, Ym, 6, -1, am), gm.isFourCC || 1 ! … [truncated]
-           } else {
-             const Om = mm;
-             gm = Xm.DDSTools.GetDDSInfo(Om), xm.width = gm.width, xm.height = gm.height, Qm && (gm.sphericalPolynomial = new am.h), Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, … [truncated]
-           }
-         nm._setCubeMapTextureParams(xm, Ym, cm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), Om && Om({
-           isDDS: !0,
-           width: xm.width,
-           info: gm,
- ... (3 more removed lines; see GitHub link above)
+       return aU
+     }
+     async function KU(UU, pU, aU) {
+       const EU = vU(pU),
+         cU = await (0, sU.h)(UU, EU);
+       if (!cU) return;
+       const XU = new Set([AU(pU), "package.json"]);
+       if (aU)
+         for (const sU of Object.keys(pU.files)) XU.add(sU);
+       const dU = await MU(cU),
+         HU = new Set;
+       for (const vU of dU) {
+         if (XU.has(vU)) continue;
+         await (0, sU.v)(UU, `${EU}/${vU}`);
+         const pU = vU.split("/");
+         for (let UU = 1; UU < pU.length; UU++) HU.add(pU.slice(0, UU).join("/"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L61-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L61-L66) · [Before (L34-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L34-L39)

```diff
-       loadData(mm, xm, Qm) {
-         const am = Xm.DDSTools.GetDDSInfo(mm),
-           Om = (am.isRGB || am.isLuminance || am.mipmapCount > 1) && xm.generateMipMaps && Math.max(am.width, am.height) >> am.mipmapCount - 1 === 1;
-         Qm(am.width, am.height, Om, am.isFourCC, (() => {
-           Xm.DDSTools.UploadDDSLevels(xm.mD(), xm, mm, am, Om, 1)
-         }))
+       const hU = [...HU].sort(((UU, pU) => pU.split("/").length - UU.split("/").length));
+       for (const vU of hU) try {
+         await (0, sU.v)(UU, `${EU}/${vU}`)
+       } catch (DU) {
+         if (DU instanceof DOMException && "InvalidModificationError" === DU.name) continue;
+         throw DU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L71-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L71-L94) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L198)

```diff
-       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+       const pU = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const EU of Object.values(dU.e)) pU[EU.specifier] = [`.${EU.typesVfsPath}`];
+       const aU = [];
+       for (const EU of UU)
+         for (const UU of Object.keys(EU.files)) aU.push(DU((0, HU.v)(EU.name, UU)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L96-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/376.js#L96-L107) · [Before (L200-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/376.js#L200-L466)

```diff
-     const Km = cm("DXT1"),
-       ym = cm("DXT3"),
-       em = cm("DXT5"),
-       Fm = cm("DX10");
-     class bm {
-       static GetDDSInfo(mm) {
-         const xm = new Int32Array(mm.buffer, mm.byteOffset, 31),
-           Qm = new Int32Array(mm.buffer, mm.byteOffset, 35);
-         let am = 1;
-         xm[2] & gm && (am = Math.max(1, xm[7]));
-         const Xm = xm[21],
-           Om = Xm === Fm ? Qm[32] : 0;
-         let nm = 0;
-         switch (Xm) {
-           case 113:
-             nm = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function bU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const aU = new Set(pU.map((UU => UU.name))),
+         AU = Object.values(dU.e).flatMap((pU => {
+           const EU = DU(pU.typesVfsPath),
+             cU = `${vU(pU)}/package.json`;
+           return [...aU.has(pU.name) ? Object.entries(pU.files).map((aU => {
+             let [EU, cU] = aU;
+             return (0, sU.B)(UU, DU((0, HU.v)(pU.name, EU)), cU)
+           })) : [], (0, sU.B)(UU, EU, pU.types), (0, sU.B)(UU, cU, nU(pU))]
+         }));
+       await Promise.all([(0, sU.B)(UU, "node_modules/@bloxd/index.d.ts", EU.default), (0, sU.B)(UU, "node_modules/@bloxd/globals.d.ts", XU.c), (0, sU.B)(UU, "node_modules/@bloxd/lib.d.ts", cU.e), (0, sU.B)(UU, "node_modules/@bloxd/package.json", hU), (0, sU.B)(UU, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L4) · [Before (L4-L1668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L1668)

```diff
-   55532: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       _ENVTextureLoader: () => mx
-     });
-     var am = Qm(43837),
-       Xm = Qm(43874),
-       Om = Qm(43891),
-       nm = Qm(43868),
-       gm = Qm(43734),
-       Ym = Qm(43912),
-       cm = (Qm(43994), Qm(43914)),
-       Km = Qm(44014),
-       ym = Qm(43736),
-       em = Qm(43753),
-       Fm = Qm(43921),
-       bm = Qm(43934),
- ... (1649 more removed lines; see GitHub link above)
+   56185: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1670-L1671` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L6) · [Before (L1670-L1671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1670-L1671)

```diff
-       c: () => cm,
-       e: () => Km
+       b: () => hU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1673-L1865` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L12) · [Before (L1673-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1673-L1865)

```diff
-     var am = Qm(44033),
-       Xm = Qm(44124),
-       Om = Qm(43736),
-       nm = Qm(43753),
-       gm = Qm(44168);
-     const Ym = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class cm {
-       constructor(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym;
-         this._fullscreenViewport = new Xm.b(0, 0, 1, 1);
-         const Qm = xm.positions ?? Ym.positions,
-           Om = xm.indices ?? Ym.indices;
-         this.engine = mm, this._vertexBuffers = {
- ... (177 more removed lines; see GitHub link above)
+     var EU = aU(44459),
+       cU = aU(44477),
+       XU = aU(44453),
+       dU = aU(44461),
+       HU = aU(44517);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1877` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L24) · [Before (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1877)

```diff
-         mm.Vxm()?.mD().flushFramebuffer();
+         UU.CpU()?.KV().flushFramebuffer();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1920` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L67) · [Before (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1920)

```diff
-         const Xm = mm instanceof Float32Array ? mm : Float32Array.from(mm),
+         const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1959` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L106) · [Before (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1959)

```diff
-         const am = new Om.e;
+         const EU = new XU.c;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1979` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L126) · [Before (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1979)

```diff
-               isNaN(um) && (um = 0), isNaN(Pm) && (Pm = 0), isNaN(tm) && (tm = 0), 0 === mm.type && (um /= 255, Pm /= 255, tm /= 255), mm.gammaSpace && (um = Math.pow((0, Xm.c)(um), nm.h), Pm = Math.pow((0, Xm.c)(Pm), nm.h), tm = Math.pow((0, Xm.c)(tm), nm.h));
+               isNaN(bU) && (bU = 0), isNaN(CU) && (CU = 0), isNaN(rU) && (rU = 0), 0 === UU.type && (bU /= 255, CU /= 255, rU /= 255), UU.gammaSpace && (bU = Math.pow((0, cU.d)(bU), dU.l), CU = Math.pow((0, cU.d)(CU), dU.l), rU = Math.pow((0, cU.d)(rU), dU.l));
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1987-L1988` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L134-L135) · [Before (L1987-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1987-L1988)

```diff
-               } else um = (0, Xm.c)(um, 0, Jm), Pm = (0, Xm.c)(Pm, 0, Jm), tm = (0, Xm.c)(tm, 0, Jm);
-               const Am = new gm.e(um, Pm, tm);
+               } else bU = (0, cU.d)(bU, 0, TU), CU = (0, cU.d)(CU, 0, TU), rU = (0, cU.d)(rU, 0, TU);
+               const fU = new HU.d(bU, CU, rU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1995` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L142) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1995)

```diff
-         return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
+         return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L1998` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L145) · [Before (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L1998)

```diff
-     cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), ne … [truncated]
+     hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), ne … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2000-L2008` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L147-L149) · [Before (L2000-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2000-L2008)

```diff
-   55541: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       Dispose: () => Pm,
-       DumpData: () => um,
-       DumpDataAsync: () => Dm,
-       DumpFramebuffer: () => Vm,
-       DumpTools: () => tm,
-       EncodeImageAsync: () => bm,
-       RegisterDumpTools: () => Am
+   56183: (UU, pU, aU) => {
+     aU.d(pU, {
+       DDSTools: () => MU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2010-L2048` → after: `L151-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L151-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L151-L190) · [Before (L2010-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2010-L2048)

```diff
-     var am = Qm(43914),
-       Xm = Qm(55535),
-       Om = Qm(44001),
-       nm = Qm(43891),
-       gm = Qm(43742),
-       Ym = Qm(43756),
-       cm = Qm(43977),
-       Km = Qm(43921);
-     let ym = null;
-     async function em() {
-       return ym || (ym = async function() {
-         const mm = gm.b.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         mm instanceof OffscreenCanvas && Ym.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: xm
-         } = await Promise.resolve().then((() => Qm(43745)));
- ... (23 more removed lines; see GitHub link above)
+     var EU = aU(44477),
+       cU = aU(44317),
+       XU = aU(56185),
+       dU = aU(44557);
+     const HU = 131072,
+       sU = 131072;
+ 
+     function hU(UU) {
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
+     }
+     const DU = hU("DXT1"),
+       vU = hU("DXT3"),
+       AU = hU("DXT5"),
+       nU = hU("DX10");
+     class MU {
+       static GetDDSInfo(UU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2050-L2054` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L192-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L192-L211) · [Before (L2050-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2050-L2054)

```diff
-           canvas: mm,
-           dumpEngine: {
-             engine: am,
-             renderer: Om,
-             wrapper: cm
+           width: pU[4],
+           height: pU[3],
+           mipmapCount: EU,
+           isFourCC: 4 === (4 & pU[20]),
+           isRGB: 64 === (64 & pU[20]),
+           isLuminance: (pU[20] & sU) === sU,
+           isCube: 512 === (512 & pU[28]),
+           isCompressed: cU === DU || cU === vU || cU === AU,
+           dxgiFormat: XU,
+           textureType: dU
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         const HU = new Float32Array(EU),
+           sU = new Uint16Array(cU, aU);
+         let hU = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2057-L2072` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L227-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L227-L239) · [Before (L2057-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2057-L2072)

```diff
-       }()), await ym
-     }
-     let Fm = (() => {
-       var mm;
-       let xm, Qm = [];
-       return mm = class {
-         static async EncodeImageAsync(mm, xm, Qm, am, Xm, nm) {
-           const gm = await em(),
-             Ym = gm.dumpEngine;
-           Ym.engine.setSize(xm, Qm, !0);
-           const cm = Ym.engine.createRawTexture(mm, xm, Qm, 5, !1, !Xm, 1);
-           return Ym.renderer.setViewport(), Ym.renderer.applyEffectWrapper(Ym.wrapper), Ym.wrapper.effect._bindTexture("textureSampler", cm), Ym.renderer.draw(), cm.dispose(), await new Promise(((mm, xm) => {
-             Om.f.ToBlob(gm.canvas, (Qm => {
-               Qm ? mm(Qm) : xm(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), am, nm)
-           }))
+         return new Uint16Array(cU, aU, EU)
+       }
+       static _GetFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         if (MU.StoreLODInAlphaChannel) {
+           const dU = new Float32Array(EU),
+             HU = new Float32Array(cU, aU);
+           let sU = 0;
+           for (let aU = 0; aU < pU; aU++)
+             for (let pU = 0; pU < UU; pU++) {
+               const EU = 4 * (pU + aU * UU);
+               dU[sU] = HU[EU], dU[sU + 1] = HU[EU + 1], dU[sU + 2] = HU[EU + 2], dU[sU + 3] = XU, sU += 4
+             }
+           return dU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2074-L2113` → after: `L241-L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L241-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L241-L359) · [Before (L2074-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2074-L2113)

```diff
-       }, (() => {
-         const Xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         xm = [Km.f], (0, am.i)(mm, null, xm, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: mm => "EncodeImageAsync" in mm,
-             get: mm => mm.EncodeImageAsync
-           },
-           metadata: Xm
-         }, null, Qm), Xm && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
- ... (24 more removed lines; see GitHub link above)
+         return new Float32Array(cU, aU, EU)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(UU, pU, aU, EU, cU, XU) {
+         const HU = new Uint16Array(EU),
+           sU = new Float32Array(cU, aU);
+         let hU = 0;
+         for (let DU = 0; DU < pU; DU++)
+           for (let pU = 0; pU < UU; pU++) HU[hU] = (0, dU.f)(sU[hU]), HU[hU + 1] = (0, dU.f)(sU[hU + 1]), HU[hU + 2] = (0, dU.f)(sU[hU + 2]), MU.StoreLODInAlphaChannel ? HU[hU + 3] = (0, dU.f)(XU) : HU[hU + 3] = (0, dU.f)(sU[hU + 3]), hU += 4;
+         return HU
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(UU, pU, aU, cU, XU, dU) {
+         const HU = new Uint8Array(cU),
+           sU = new Float32Array(XU, aU);
+         let hU = 0;
+         for (let DU = 0; DU < pU; DU++)
+           for (let pU = 0; pU < UU; pU++) {
+ ... (103 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L2115` → after: `L361-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L361-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/377.js#L361-L426) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/377.js#L2115)

```diff
-         Qm = mm
+         var BU;
+         const uU = MU._ExtractLongWordOrder(rU[23]),
+           YU = MU._ExtractLongWordOrder(rU[24]),
+           NU = MU._ExtractLongWordOrder(rU[25]),
+           LU = MU._ExtractLongWordOrder(rU[26]);
+         zU && (IU = UU._getRGBABufferInternalSizedFormat(EU.textureType)), RU = 1, rU[2] & HU && !1 !== dU && (RU = Math.max(1, rU[7]));
+         const GU = KU || 0,
+           SU = UU.getCaps();
+         for (let cU = GU; cU < sU; cU++) {
+           for (fU = rU[4], WU = rU[3], FU = 0; FU < RU; ++FU) {
+             if (-1 === hU || hU === FU) {
+               const XU = -1 === hU ? FU : 0;
+               if (!EU.isCompressed && EU.isFourCC) {
+                 pU.format = 5, PU = fU * WU * 4;
+                 let EU = null;
+                 if (UU._badOS || UU._badDesktopOS || !SU.textureHalfFloat && !SU.textureFloat) 128 === xU ? (EU = MU._GetFloatAsUIntRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, aU.buffer, XU), bU && 0 == XU && bU.push(MU._GetFloatRGBAArrayBuffer(fU, WU, aU.byteOffset + qU, PU, … [truncated]
+ ... (50 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L2)

```diff
- export const ids = [378];
+ export const ids = [377, 378];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L4)

```diff
-   55511: (mm, xm, Qm) => {
+   56200: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L6)

```diff
-       _IESTextureLoader: () => gm
+       _DDSTextureLoader: () => XU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L195) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L8)

```diff
-     var am = Qm(43891);
+     var EU = aU(44453),
+       cU = aU(56183);
+     class XU {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(UU, pU, aU, XU) {
+         const dU = pU.KV();
+         let HU, sU = !1,
+           hU = 1e3;
+         if (Array.isArray(UU))
+           for (let EU = 0; EU < UU.length; EU++) {
+             const aU = UU[EU];
+             HU = cU.DDSTools.GetDDSInfo(aU), pU.width = HU.width, pU.height = HU.height, sU = (HU.isRGB || HU.isLuminance || HU.mipmapCount > 1) && pU.generateMipMaps, dU._unpackFlipY(HU.isCompressed), cU.DDSTools.UploadDDSLevels(dU, pU, aU, HU, sU, 6, -1, EU), HU.isFourCC || 1 ! … [truncated]
+           } else {
+             const XU = UU;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L198) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L11)

```diff
-       return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
+       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L200-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L200-L465) · [Before (L13-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L13-L17)

```diff
- 
-     function Om(mm, xm, Qm) {
-       for (; Qm.length !== xm;) {
-         const xm = Xm(mm.lines[mm.index++]);
-         Qm.push(...xm)
+     const DU = hU("DXT1"),
+       vU = hU("DXT3"),
+       AU = hU("DXT5"),
+       nU = hU("DX10");
+     class MU {
+       static GetDDSInfo(UU) {
+         const pU = new Int32Array(UU.buffer, UU.byteOffset, 31),
+           aU = new Int32Array(UU.buffer, UU.byteOffset, 35);
+         let EU = 1;
+         pU[2] & HU && (EU = Math.max(1, pU[7]));
+         const cU = pU[21],
+           XU = cU === nU ? aU[32] : 0;
+         let dU = 0;
+         switch (cU) {
+           case 113:
+             dU = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/378.js#L468) · [Before (L20-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/378.js#L20-L101)

```diff
- 
-     function nm(mm, xm, Qm) {
-       let Xm = 0,
-         Om = 0,
-         nm = 0,
-         gm = 0,
-         Ym = 0,
-         cm = 0;
-       for (let am = 0; am < mm.numberOfHorizontalAngles - 1; am++)
-         if (Qm < mm.horizontalAngles[am + 1] || am === mm.numberOfHorizontalAngles - 2) {
-           Om = am, nm = mm.horizontalAngles[am], gm = mm.horizontalAngles[am + 1];
-           break
-         } for (let am = 0; am < mm.numberOfVerticalAngles - 1; am++)
-         if (xm < mm.verticalAngles[am + 1] || am === mm.numberOfVerticalAngles - 2) {
-           Xm = am, Ym = mm.verticalAngles[am], cm = mm.verticalAngles[am + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     MU.StoreLODInAlphaChannel = !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L4)

```diff
-   55522: (mm, xm, Qm) => {
+   56215: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L6)

```diff
-       _BasisTextureLoader: () => Pm
+       _ENVTextureLoader: () => OU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L8-L11` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L553) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L11)

```diff
-     var am, Xm = Qm(44001),
-       Om = Qm(43756),
-       nm = Qm(55524),
-       gm = Qm(43734);
+     var EU = aU(44403),
+       cU = aU(44459),
+       XU = aU(44477),
+       dU = aU(44453),
+       HU = aU(44292),
+       sU = aU(44488),
+       hU = (aU(44564), aU(44491)),
+       DU = aU(44587),
+       vU = aU(44295),
+       AU = aU(44314),
+       nU = aU(44496),
+       MU = aU(44509),
+       KU = aU(44486),
+       VU = aU(44367),
+       bU = aU(56224);
+     let CU = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L14-L43` → after: `L556-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L556-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L556-L759) · [Before (L14-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L14-L43)

```diff
-       const mm = 0,
-         xm = 1,
-         Qm = 2,
-         am = 3,
-         Xm = 6,
-         Om = 8,
-         nm = 9,
-         gm = 10,
-         Ym = 14;
-       let cm = null;
- 
-       function Km(mm, xm, Qm, am, Xm) {
-         const Om = mm.getImageTranscodedSizeInBytes(xm, Qm, am);
-         let nm = new Uint8Array(Om);
-         if (!mm.transcodeImage(nm, xm, Qm, am, 1, 0)) return null;
-         if (Xm) {
- ... (14 more removed lines; see GitHub link above)
+       rU || (rU = !0, VU.b.prototype.setTextureFromPostProcess = function(UU, pU, aU) {
+         let EU = null;
+         pU && (pU._forcedOutputTexture ? EU = pU._forcedOutputTexture : pU._textures.data[pU._currentRenderTextureInd] && (EU = pU._textures.data[pU._currentRenderTextureInd])), this._bindTexture(UU, EU?.texture ?? null, aU)
+       }, VU.b.prototype.setTextureFromPostProcessOutput = function(UU, pU, aU) {
+         this._bindTexture(UU, pU?._outputTexture?.texture ?? null, aU)
+       }, AU.c.prototype.setTextureFromPostProcess = function(UU, pU) {
+         this._engine.setTextureFromPostProcess(this._samplers[UU], pU, UU)
+       }, AU.c.prototype.setTextureFromPostProcessOutput = function(UU, pU) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[UU], pU, UU)
+       }, (0, KU.f)("BABYLON.PostProcess", CU))
+     }
+     var fU = aU(44317),
+       WU = aU(56211),
+       qU = aU(44619),
+       lU = aU(44601),
+       RU = aU(44631),
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L45-L46` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L761-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L761-L782) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L45-L46)

```diff
-             return Om
-           }(nm, 0, mm.getImageWidth(xm, Qm) + 3 & -4, mm.getImageHeight(xm, Qm) + 3 & -4)
+             } else if (!pU.isReady(!0)) {
+               aU = !1;
+               continue
+             }
+             let EU = pU._edgesRenderer,
+               cU = pU.hasThinInstances;
+             if (pU.isAnInstance) {
+               const UU = pU.sourceMesh;
+               UU.edgesShareWithInstances && UU._edgesRenderer?.isEnabled && (EU = UU._edgesRenderer, cU = !0)
+             } else pU.hasInstances && pU.edgesShareWithInstances && (cU = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && EU?.isEnabled && (EU.isReady(cU) || (aU = !1))
+           }
+           if (this.renderParticles && UU.particlesEnabled) {
+             const pU = this.particleSystemList || UU.particleSystems;
+             for (const UU of pU) UU.isReady() || (aU = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L48` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L784) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L48)

```diff
-         return nm
+         return this._engine.currentRenderPassId = pU, aU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L50-L85` → after: `L786-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L786-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L786-L820) · [Before (L50-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L50-L85)

```diff
-       onmessage = ym => {
-         if ("init" === ym.data.action) {
-           if (ym.data.url) try {
-             importScripts(ym.data.url)
-           } catch (em) {
-             postMessage({
-               action: "error",
-               error: em
-             })
-           }
-           cm || (cm = BASIS({
-             wasmBinary: ym.data.wasmBinary
-           })), null !== cm && cm.then((mm => {
-             BASIS = mm, mm.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (20 more removed lines; see GitHub link above)
+       _prepareRenderingManager() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = this._scene;
+         let EU, cU, XU = null;
+         const dU = this.renderList ? this.renderList : aU.frameGraph ? aU.meshes : aU.getActiveMeshes().data,
+           HU = this.renderList || aU.frameGraph ? dU.length : aU.getActiveMeshes().length;
+         if (this.getCustomRenderList && (XU = this.getCustomRenderList(UU, dU, HU)), XU) EU = XU.length, cU = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !pU && !this._engine.isWebGPU) return dU;
+           this._defaultRenderListPrepared = !0, XU = dU, EU = HU, cU = !this.renderList || this.forceLayerMaskCheck
+         }
+         const sU = aU.activeCamera,
+           hU = this.cameraForLOD ?? sU,
+           DU = aU.getBoundingBoxRenderer?.();
+         if (aU._activeMeshesFrozen && this._isFrozen) {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L87-L91` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L822-L824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L822-L824) · [Before (L87-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L87-L91)

```diff
-                 am.push(xm)
-               }
-               return {
-                 hasAlpha: xm,
-                 images: am
+               } else if (!EU.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L93-L114` → after: `L826-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L826-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L826-L838) · [Before (L93-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L93-L114)

```diff
-             }(Fm);
-           let Vm = ym.data.ignoreSupportedFormats ? null : function(cm, Km) {
-               let ym = null;
-               cm.supportedCompressionFormats && (ym = cm.supportedCompressionFormats.astc ? gm : cm.supportedCompressionFormats.bc7 ? Xm : cm.supportedCompressionFormats.s3tc ? Km.hasAlpha ? am : Qm : cm.supportedCompressionFormats.pvrtc ? Km.hasAlpha ? nm : Om : cm.supportedComp … [truncated]
-               return ym
-             }(ym.data.config, bm),
-             Dm = !1;
-           null === Vm && (Dm = !0, Vm = bm.hasAlpha ? am : Qm);
-           let um = !0;
-           Fm.startTranscoding() || (um = !1);
-           const Pm = [];
-           for (let mm = 0; mm < bm.images.length && um; mm++) {
-             const xm = bm.images[mm];
-             if (void 0 === cm.loadSingleImage || cm.loadSingleImage === mm) {
-               let Qm = xm.levels.length;
-               !1 === cm.loadMipmapLevels && (Qm = 1);
- ... (6 more removed lines; see GitHub link above)
+               let XU, dU;
+               if (hU) {
+                 const UU = EU._internalAbstractMeshDataInfo._currentLOD.get(hU);
+                 UU && UU[1] === pU ? XU = UU[0] : (XU = aU.customLODSelector ? aU.customLODSelector(EU, hU) : EU.getLOD(hU), UU ? (UU[0] = XU, UU[1] = pU) : EU._internalAbstractMeshDataInfo._currentLOD.set(hU, [XU, pU]))
+               } else XU = EU;
+               if (!XU) continue;
+               if (XU !== EU && 0 !== XU.billboardMode && XU.computeWorldMatrix(), XU._preActivateForIntermediateRendering(UU), dU = !(!cU || !sU) && 0 === (EU.layerMask & sU.layerMask), EU.isEnabled() && EU.isVisible && EU.TpU && !dU) {
+                 if (this._activeMeshes.push(EU), XU._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, XU !== EU && XU._activate(UU, !0), this.enableBoundingBoxRendering && DU && DU._preActiveMesh(EU), EU._activate(UU, !0) && EU.TpU.length) {
+                   EU.isAnInstance ? EU._internalAbstractMeshDataInfo._actAsRegularMesh && (XU = EU) : XU._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, XU._internalAbstractMeshDataInfo._isActiveIntermediate = !0, aU._prepareSkeleton(XU);
+                   for (let UU = 0; UU < XU.TpU.length; UU++) {
+                     const pU = XU.TpU[UU];
+                     this.enableBoundingBoxRendering && DU && DU._evaluateSubMesh(EU, pU), this._renderingManager.dispatch(pU, XU)
+                   }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L116` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L840) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L116)

```diff
-                 Qm.transcodedPixels = Xm, Pm.push(Qm.transcodedPixels.buffer)
+                 EU._postActivate()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L133-L180` → after: `L862-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L862-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L862-L1240) · [Before (L133-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L133-L180)

```diff
-     }! function(mm) {
-       mm[mm.cTFETC1 = 0] = "cTFETC1", mm[mm.cTFETC2 = 1] = "cTFETC2", mm[mm.cTFBC1 = 2] = "cTFBC1", mm[mm.cTFBC3 = 3] = "cTFBC3", mm[mm.cTFBC4 = 4] = "cTFBC4", mm[mm.cTFBC5 = 5] = "cTFBC5", mm[mm.cTFBC7 = 6] = "cTFBC7", mm[mm.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", mm[mm.cTFPVR … [truncated]
-     }(am || (am = {}));
-     const cm = {
-       JSModuleURL: `${Xm.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${Xm.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let Km = null,
-       ym = null,
-       em = 0;
-     const Fm = async () => (Km || (Km = new Promise(((mm, xm) => {
-       ym ? mm(ym) : Xm.f.LoadFileAsync(Xm.f.GetBabylonScriptURL(cm.WasmModuleURL)).then((Qm => {
-         if ("function" !== typeof URL) return xm("Basis transcoder requires an environment with a URL constructor");
-         const am = URL.createObjectURL(new Blob([`(${Ym})()`], {
-           type: "application/javascript"
-         }));
- ... (32 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(UU, pU, aU, EU)
+       }
+       setRenderingAutoClearDepthStencil(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(UU, pU, aU, EU), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const UU = new ZU(this.name, this._scene, this.options);
+ ... (363 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L183-L191` → after: `L1507-L1579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1507-L1579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1507-L1579) · [Before (L183-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L183-L191)

```diff
-     }, Vm = (mm, xm) => {
-       let Qm = xm._gl?.TEXTURE_2D;
-       mm.isCube && (Qm = xm._gl?.TEXTURE_CUBE_MAP), xm._bindTextureDirectly(Qm, mm, !0)
-     }, Dm = (mm, xm) => {
-       const Qm = mm.mD();
-       for (let Xm = 0; Xm < xm.fileInfo.images.length; Xm++) {
-         const Ym = xm.fileInfo.images[Xm].levels[0];
-         if (mm._invertVScale = mm.invertY, -1 === xm.format || xm.format === am.cTFRGB565)
-           if (mm.type = 10, mm.format = 4, !Qm._features.basisNeedsPOT || Math.log2(Ym.width) % 1 === 0 && Math.log2(Ym.height) % 1 === 0) mm._invertVScale = !mm.invertY, mm.width = Ym.width + 3 & -4, mm.height = Ym.height + 3 & -4, mm.samplingMode = 2, Vm(mm, Qm), Qm._uploadData … [truncated]
+     }
+     async function yU(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GU;
+       const EU = UU.KV();
+       UU.format = 5, UU.type = 0, UU.generateMipMaps = !0, UU._cachedAnisotropicFilteringLevel = null, EU.updateTextureSamplingMode(3, UU), await oU(UU, pU, !0, aU), UU.isReady = !0
+     }
+     async function kU(UU, pU, aU) {
+       let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU,
+         cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const XU = UU.KV(),
+         dU = new HU.e(XU, 5),
+         hU = new sU.b(XU, dU);
+       UU._irradianceTexture = hU, hU._dominantDirection = cU, dU.isCube = !0, dU.format = 5, dU.type = 0, dU.generateMipMaps = !0, dU._cachedAnisotropicFilteringLevel = null, dU.generateMipMaps = !0, dU.width = aU, dU.height = aU, XU.updateTextureSamplingMode(3, dU), await oU(dU, … [truncated]
+     }
+     async function oU(UU, pU, cU) {
+       let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GU;
+ ... (57 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L193-L195` → after: `L1581-L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1581-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1581-L1589) · [Before (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L193-L195)

```diff
-             const xm = new gm.c(Qm, 2);
-             mm._invertVScale = mm.invertY, xm.type = 10, xm.format = 4, xm.width = Ym.width + 3 & -4, xm.height = Ym.height + 3 & -4, Vm(xm, Qm), Qm._uploadDataToTextureDirectly(xm, new Uint16Array(Ym.transcodedPixels.buffer), Xm, 0, 4, !0), Qm._rescaleTexture(xm, mm, Qm.scenes[0 … [truncated]
-               Qm._releaseTexture(xm), Vm(mm, Qm)
+             const pU = new Image;
+             pU.src = sU, hU = new Promise(((cU, XU) => {
+               pU.onload = () => {
+                 JU(pU, DU, vU, nU, sU, EU, aU, AU, KU, MU, UU).then((() => cU())).catch((UU => {
+                   XU(UU)
+                 }))
+               }, pU.onerror = UU => {
+                 XU(UU)
+               }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L198-L206` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1592) · [Before (L198-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L198-L206)

```diff
-         else {
-           mm.width = Ym.width, mm.height = Ym.height, mm.generateMipMaps = xm.fileInfo.images[Xm].levels.length > 1;
-           const am = um.GetInternalFormatFromBasisFormat(xm.format, Qm);
-           mm.format = am, Vm(mm, Qm);
-           const gm = xm.fileInfo.images[Xm].levels;
-           for (let xm = 0; xm < gm.length; xm++) {
-             const Om = gm[xm];
-             Qm._uploadCompressedDataToTextureDirectly(mm, am, Om.width, Om.height, Om.transcodedPixels, Xm, xm)
-           }!Qm._features.basisNeedsPOT || Math.log2(mm.width) % 1 === 0 && Math.log2(mm.height) % 1 === 0 || (Om.c.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
+           rU.push(hU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L208-L212` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1594) · [Before (L208-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L208-L212)

```diff
-       }
-     }, um = {
-       JSModuleURL: cm.JSModuleURL,
-       WasmModuleURL: cm.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (mm, xm) => {
+       if (await Promise.all(rU), pU.length < hU) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L214-L219` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1596-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1596-L1600) · [Before (L214-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L214-L219)

```diff
-         switch (mm) {
-           case am.cTFETC1:
-             Qm = 36196;
-             break;
-           case am.cTFBC1:
-             Qm = 33776;
+         const EU = Math.pow(2, hU - 1 - pU.length),
+           cU = EU * EU * 4;
+         switch (UU.type) {
+           case 0:
+             aU = new Uint8Array(cU);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L221-L222` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1602-L1603) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L221-L222)

```diff
-           case am.cTFBC4:
-             Qm = 33779;
+           case 2:
+             aU = new Uint16Array(cU);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L224-L231` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1605-L1606) · [Before (L224-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L224-L231)

```diff
-           case am.cTFASTC_4x4:
-             Qm = 37808;
-             break;
-           case am.cTFETC2:
-             Qm = 37496;
-             break;
-           case am.cTFBC7:
-             Qm = 36492
+           case 1:
+             aU = new Float32Array(cU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L233-L238` → after: `L1608-L1625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1608-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1608-L1625) · [Before (L233-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L233-L238)

```diff
-         if (void 0 === Qm) throw "The chosen Basis transcoder format is not currently supported";
-         return Qm
-       },
-       TranscodeAsync: bm,
-       LoadTextureFromTranscodeResult: Dm
-     };
+         for (let XU = pU.length; XU < hU; XU++)
+           for (let pU = 0; pU < 6; pU++) DU._uploadArrayBufferViewToTexture(MU?.texture || UU, aU, pU, XU)
+       }
+       if (MU) {
+         const pU = UU._irradianceTexture;
+         UU._irradianceTexture = null, DU._releaseTexture(UU), MU._swapAndDie(UU), UU._irradianceTexture = pU
+       }
+       nU && nU.dispose(), AU && (UU._lodTextureHigh && UU._lodTextureHigh._texture && (UU._lodTextureHigh._texture.isReady = !0), UU._lodTextureMid && UU._lodTextureMid._texture && (UU._lodTextureMid._texture.isReady = !0), UU._lodTextureLow && UU._lodTextureLow._texture && (UU._ … [truncated]
+     }
+ 
+     function gU(UU, pU) {
+       const aU = (pU = jU(pU)).irradiance;
+       if (!aU) return;
+       const EU = new dU.g;
+       cU.t.FromArrayToRef(aU.x, 0, EU.x), cU.t.FromArrayToRef(aU.y, 0, EU.y), cU.t.FromArrayToRef(aU.z, 0, EU.z), cU.t.FromArrayToRef(aU.xx, 0, EU.xx), cU.t.FromArrayToRef(aU.yy, 0, EU.yy), cU.t.FromArrayToRef(aU.zz, 0, EU.zz), cU.t.FromArrayToRef(aU.yz, 0, EU.yz), cU.t.FromArray … [truncated]
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L245-L253` → after: `L1632-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1632-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1632-L1898) · [Before (L245-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L245-L253)

```diff
-         const nm = xm.mD().getCaps(),
-           gm = {
-             supportedCompressionFormats: {
-               etc1: !!nm.etc1,
-               s3tc: !!nm.s3tc,
-               pvrtc: !!nm.pvrtc,
-               etc2: !!nm.etc2,
-               astc: !!nm.astc,
-               bc7: !!nm.bptc
+         const XU = iU(UU);
+         if (XU) {
+           pU.width = XU.width, pU.height = XU.width;
+           try {
+             wU || (wU = !0, sU.b.prototype._sphericalPolynomialTargetSize = 0, sU.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(sU.b.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = mU.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = UU, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+                 return null
+               },
+ ... (251 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L255-L260` → after: `L1900-L1913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1900-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1900-L1913) · [Before (L255-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L255-L260)

```diff
-           };
-         bm(mm, gm).then((mm => {
-           const Qm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
-           Dm(xm, mm), xm.mD()._setCubeMapTextureParams(xm, Qm), xm.isReady = !0, xm.onLoadedObservable.notifyObservers(xm), xm.onLoadedObservable.clear(), am && am()
-         })).catch((mm => {
-           Xm.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), xm.isReady = !0, Om && Om(mm)
+             const AU = {
+               size: vU,
+               right: XU,
+               left: cU,
+               up: dU,
+               down: sU,
+               front: hU,
+               back: DU,
+               format: 5,
+               type: cU instanceof Float32Array ? 1 : 0,
+               gammaSpace: MU
+             };
+             UU(this.ConvertCubeMapToSphericalPolynomial(AU))
+           }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L263-L264` → after: `L1916-L1952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1916-L1952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1916-L1952) · [Before (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L263-L264)

```diff
-       loadData(mm, xm, Qm) {
-         const am = xm.mD().getCaps(),
+       static _AreaElement(UU, pU) {
+         return Math.atan2(UU * pU, Math.sqrt(UU * UU + pU * pU + 1))
+       }
+       static _DownsampleFace(UU, pU, aU, EU) {
+         const cU = UU instanceof Float32Array ? UU : Float32Array.from(UU),
+           XU = aU * aU * EU,
+           dU = new Float32Array(XU),
+           HU = pU / aU,
+           sU = 1 / (HU * HU);
+         for (let DU = 0; DU < aU; DU++) {
+           const UU = Math.floor(DU * HU),
+             XU = Math.floor((DU + 1) * HU);
+           for (let hU = 0; hU < aU; hU++) {
+             const vU = Math.floor(hU * HU),
+               AU = Math.floor((hU + 1) * HU),
+               nU = (DU * aU + hU) * EU;
+ ... (21 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L266-L272` → after: `L1954-L1989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1954-L1989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1954-L1989) · [Before (L266-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L266-L272)

```diff
-             supportedCompressionFormats: {
-               etc1: !!am.etc1,
-               s3tc: !!am.s3tc,
-               pvrtc: !!am.pvrtc,
-               etc2: !!am.etc2,
-               astc: !!am.astc,
-               bc7: !!am.bptc
+             ...UU,
+             ...cU,
+             size: aU
+           }
+         }
+         const EU = new XU.c;
+         let sU = 0;
+         const hU = 2 / UU.size,
+           DU = hU,
+           vU = .5 * hU,
+           AU = vU - 1;
+         for (let XU = 0; XU < 6; XU++) {
+           const pU = this._FileFaces[XU],
+             aU = UU[pU.name];
+           let nU = AU;
+           const MU = 5 === UU.format ? 4 : 3;
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L274-L279` → after: `L1991-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R1991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L1991-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L1991-L2072) · [Before (L274-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L274-L279)

```diff
-           };
-         bm(mm, Om).then((mm => {
-           const am = mm.fileInfo.images[0].levels[0],
-             Xm = mm.fileInfo.images[0].levels.length > 1 && xm.generateMipMaps;
-           Qm(am.width, am.height, Xm, -1 !== mm.format, (() => {
-             Dm(xm, mm)
+             nU += DU
+           }
+         }
+         const nU = 6 * (4 * Math.PI) / 6 / sU;
+         return EU.scaleInPlace(nU), EU.convertIncidentRadianceToIrradiance(), EU.convertIrradianceToLambertianRadiance(), XU.g.FromHarmonics(EU)
+       }
+     }
+     hU._FileFaces = [new sU("right", new EU.t(1, 0, 0), new EU.t(0, 0, -1), new EU.t(0, -1, 0)), new sU("left", new EU.t(-1, 0, 0), new EU.t(0, 0, 1), new EU.t(0, -1, 0)), new sU("up", new EU.t(0, 1, 0), new EU.t(1, 0, 0), new EU.t(0, 0, 1)), new sU("down", new EU.t(0, -1, 0), ne … [truncated]
+   },
+   56227: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       Dispose: () => rU,
+       DumpData: () => CU,
+       DumpDataAsync: () => bU,
+       DumpFramebuffer: () => VU,
+       DumpTools: () => TU,
+ ... (66 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L281-L283` → after: `L2074-L2116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L2074-L2116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/379.js#L2074-L2116) · [Before (L281-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/379.js#L281-L283)

```diff
-         })).catch((mm => {
-           Xm.f.Warn("Failed to transcode Basis file, transcoding may not be supported on this device"), Xm.f.Warn(`Failed to transcode Basis file: ${mm}`), Qm(0, 0, !1, !1, (() => {}), !0)
-         }))
+         }
+       }, (() => {
+         const cU = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         pU = [DU.g], (0, EU.h)(UU, null, pU, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: UU => "EncodeImageAsync" in UU,
+             get: UU => UU.EncodeImageAsync
+           },
+           metadata: cU
+         }, null, aU), cU && Object.defineProperty(UU, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L6)

```diff
-   55524: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => tm
+   56193: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       _IESTextureLoader: () => sU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L18` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L8) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L8-L18)

```diff
-     var am = Qm(43914),
-       Xm = Qm(43921),
-       Om = Qm(43736),
-       nm = Qm(43874),
-       gm = Qm(43912),
-       Ym = Qm(43903),
-       cm = Qm(43785),
-       Km = Qm(43791),
-       ym = Qm(44011),
-       em = Qm(44094),
-       Fm = Qm(43977);
+     var EU = aU(44477);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L20-L31` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L10-L17) · [Before (L20-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L20-L31)

```diff
-     function bm(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const am = xm.width,
-         Xm = xm.height;
-       if (mm instanceof Float32Array) {
-         let xm = mm.byteLength / mm.BYTES_PER_ELEMENT;
-         const Qm = new Uint8Array(xm);
-         for (; --xm >= 0;) {
-           let am = mm[xm];
-           am < 0 ? am = 0 : am > 1 && (am = 1), Qm[xm] = 255 * am
-         }
-         mm = Qm
+     function cU(UU) {
+       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
+     }
+ 
+     function XU(UU, pU, aU) {
+       for (; aU.length !== pU;) {
+         const pU = cU(UU.lines[UU.index++]);
+         aU.push(...pU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L33-L44` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L19-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L19-L44) · [Before (L33-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L33-L44)

```diff
-       const Om = document.createElement("canvas");
-       Om.width = am, Om.height = Xm;
-       const nm = Om.getContext("2d");
-       if (!nm) return null;
-       const gm = nm.createImageData(am, Xm);
-       if (gm.data.set(mm), nm.putImageData(gm, 0, 0), Qm) {
-         const mm = document.createElement("canvas");
-         mm.width = am, mm.height = Xm;
-         const xm = mm.getContext("2d");
-         return xm ? (xm.translate(0, Xm), xm.scale(1, -1), xm.drawImage(Om, 0, 0), mm.toDataURL("image/png")) : null
-       }
-       return Om.toDataURL("image/png")
+     }
+ 
+     function dU(UU, pU, aU) {
+       let cU = 0,
+         XU = 0,
+         dU = 0,
+         HU = 0,
+         sU = 0,
+         hU = 0;
+       for (let EU = 0; EU < UU.numberOfHorizontalAngles - 1; EU++)
+         if (aU < UU.horizontalAngles[EU + 1] || EU === UU.numberOfHorizontalAngles - 2) {
+           XU = EU, dU = UU.horizontalAngles[EU], HU = UU.horizontalAngles[EU + 1];
+           break
+         } for (let EU = 0; EU < UU.numberOfVerticalAngles - 1; EU++)
+         if (pU < UU.verticalAngles[EU + 1] || EU === UU.numberOfVerticalAngles - 2) {
+           cU = EU, sU = UU.verticalAngles[EU], hU = UU.verticalAngles[EU + 1];
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L48-L53` → after: `L48-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L48-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L48-L87) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L48-L53)

```diff
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const am = mm.getInternalTexture();
-       if (!am) return null;
-       const Xm = mm._readPixelsSync(xm, Qm);
-       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+       const pU = {
+           lines: new TextDecoder("utf-8").decode(UU).split("\n"),
+           index: 0
+         },
+         aU = {
+           version: pU.lines[0],
+           candelaValues: [],
+           horizontalAngles: [],
+           verticalAngles: [],
+           numberOfHorizontalAngles: 0,
+           numberOfVerticalAngles: 0
+         };
+       for (pU.index = 1; pU.lines.length > 0 && !pU.lines[pU.index].includes("TILT=");) pU.index++;
+       pU.lines[pU.index].includes("INCLUDE"), pU.index++;
+       const EU = cU(pU.lines[pU.index++]);
+       aU.numberOfLights = EU[0], aU.lumensPerLamp = EU[1], aU.numberOfVerticalAngles = EU[3], aU.numberOfHorizontalAngles = EU[4], aU.photometricType = EU[5], aU.unitsType = EU[6], aU.width = EU[7], aU.length = EU[8], aU.height = EU[9], pU.index++;
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L55-L61` → after: `L89-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L89-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/380.js#L89-L102) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/380.js#L55-L61)

```diff
-     async function Dm(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const am = mm.getInternalTexture();
-       if (!am) return null;
-       const Xm = await mm.readPixels(xm, Qm);
-       return Xm ? bm(Xm, mm.getSize(), am.invertY) : null
+     class sU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(UU, pU, aU) {
+         const EU = HU(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength));
+         aU(EU.width, EU.height, !!pU.useMipMaps, !1, (() => {
+           const UU = pU.KV();
+           pU.type = 1, pU.format = 6, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, EU.data)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L4)

```diff
-   55550: (mm, xm, Qm) => {
+   56205: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L6)

```diff
-       _HDRTextureLoader: () => Km
+       _BasisTextureLoader: () => rU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L8-L17` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L47) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L8-L17)

```diff
-     var am = Qm(43874);
-     class Xm {
-       static ConvertPanoramaToCubemap(mm, xm, Qm, am) {
-         let Xm, Om = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           nm = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!mm) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (mm.length != xm * Qm * 3) {
-           if (mm.length != xm * Qm * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Xm = 4
-         } else Xm = 3;
+     var EU, cU = aU(44573),
+       XU = aU(44317),
+       dU = aU(56211),
+       HU = aU(44292);
+ 
+     function sU() {
+       const UU = 0,
+         pU = 1,
+         aU = 2,
+         EU = 3,
+         cU = 6,
+         XU = 8,
+         dU = 9,
+         HU = 10,
+         sU = 14;
+       let hU = null;
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L19-L40` → after: `L49-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L49-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L49-L68) · [Before (L19-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L19-L40)

```diff
-           front: this.CreateCubemapTexture(am, this.FACE_FRONT, mm, xm, Qm, Om, nm, Xm),
-           back: this.CreateCubemapTexture(am, this.FACE_BACK, mm, xm, Qm, Om, nm, Xm),
-           left: this.CreateCubemapTexture(am, this.FACE_LEFT, mm, xm, Qm, Om, nm, Xm),
-           right: this.CreateCubemapTexture(am, this.FACE_RIGHT, mm, xm, Qm, Om, nm, Xm),
-           up: this.CreateCubemapTexture(am, this.FACE_UP, mm, xm, Qm, Om, nm, Xm),
-           down: this.CreateCubemapTexture(am, this.FACE_DOWN, mm, xm, Qm, Om, nm, Xm),
-           size: am,
-           type: 1,
-           format: 4,
-           gammaSpace: !1
-         }
-       }
-       static CreateCubemapTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
-         const Ym = new ArrayBuffer(mm * mm * 4 * 3),
-           cm = new Float32Array(Ym),
-           Km = Om ? Math.max(1, Math.round(am / 4 / mm)) : 1,
- ... (6 more removed lines; see GitHub link above)
+           hasAlpha: pU,
+           images: EU
+         }
+       }
+ 
+       function AU(UU, pU, aU, EU, cU) {
+         const XU = UU.getImageTranscodedSizeInBytes(pU, aU, EU);
+         let dU = new Uint8Array(XU);
+         if (!UU.transcodeImage(dU, pU, aU, EU, 1, 0)) return null;
+         if (cU) {
+           dU = nU(dU, 0, UU.getImageWidth(pU, aU) + 3 & -4, UU.getImageHeight(pU, aU) + 3 & -4)
+         }
+         return dU
+       }
+ 
+       function nU(UU, pU, aU, EU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L43-L45` → after: `L71-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L71-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L71-L113) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L43-L45)

```diff
-             let Om = xm[0],
-               Ym = xm[2];
-             for (let xm = 0; xm < mm; xm++)
+             const HU = pU + 8 * (sU * dU + EU);
+             cU[0] = UU[HU] | UU[HU + 1] << 8, cU[1] = UU[HU + 2] | UU[HU + 3] << 8, cU[2] = (2 * (31 & cU[0]) + 1 * (31 & cU[1])) / 3 | (2 * (2016 & cU[0]) + 1 * (2016 & cU[1])) / 3 & 2016 | (2 * (63488 & cU[0]) + 1 * (63488 & cU[1])) / 3 & 63488, cU[3] = (2 * (31 & cU[1]) + 1 *  … [truncated]
+             for (let pU = 0; pU < 4; pU++) {
+               const dU = UU[HU + 4 + pU];
+               let hU = (4 * sU + pU) * aU + 4 * EU;
+               XU[hU++] = cU[3 & dU], XU[hU++] = cU[dU >> 2 & 3], XU[hU++] = cU[dU >> 4 & 3], XU[hU] = cU[dU >> 6 & 3]
+             }
+           }
+         return XU
+       }
+       onmessage = UU => {
+         if ("init" === UU.data.action) {
+           if (UU.data.url) try {
+             importScripts(UU.data.url)
+           } catch (pU) {
+             postMessage({
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L47-L50` → after: `L115-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L115-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L115-L121) · [Before (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L47-L50)

```diff
-                 const Km = Ym.subtract(Om).scale(Dm).add(Om);
-                 Km.normalize();
-                 const ym = this.CalcProjectionSpherical(Km, Qm, am, Xm, gm, nm);
-                 cm[um * mm * 3 + 3 * xm + 0] += ym.r * em, cm[um * mm * 3 + 3 * xm + 1] += ym.g * em, cm[um * mm * 3 + 3 * xm + 2] += ym.b * em, Om = Om.add(Fm), Ym = Ym.add(bm)
+                 const EU = aU.levels[pU],
+                   cU = AU(XU, UU, pU, HU, sU);
+                 if (!cU) {
+                   hU = !1;
+                   break
+                 }
+                 EU.transcodedPixels = cU, nU.push(EU.transcodedPixels.buffer)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L52-L53` → after: `L123-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L123-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L123-L239) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L52-L53)

```diff
-             Dm += Vm * ym
-           }
+             }
+           }
+           XU.close(), XU.delete(), sU && (HU = -1), hU ? postMessage({
+             action: "transcode",
+             success: hU,
+             id: UU.data.id,
+             fileInfo: dU,
+             format: HU
+           }, nU) : postMessage({
+             action: "transcode",
+             success: hU,
+             id: UU.data.id
+           })
+         }
+       }
+     }
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L55-L152` → after: `L241-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L241-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L241-L244) · [Before (L55-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L55-L152)

```diff
-       }
-       static CalcProjectionSpherical(mm, xm, Qm, am, Xm, Om) {
-         let nm = Math.atan2(mm.z, mm.x);
-         const gm = Math.acos(mm.y);
-         for (; nm < -Math.PI;) nm += 2 * Math.PI;
-         for (; nm > Math.PI;) nm -= 2 * Math.PI;
-         let Ym = nm / Math.PI;
-         const cm = gm / Math.PI;
-         Ym = .5 * Ym + .5;
-         let Km = Math.round(Ym * Qm);
-         Km < 0 ? Km = 0 : Km >= Qm && (Km = Qm - 1);
-         let ym = Math.round(cm * am);
-         ym < 0 ? ym = 0 : ym >= am && (ym = am - 1);
-         const em = Om ? am - ym - 1 : ym;
-         return {
-           r: xm[em * Qm * Xm + Km * Xm + 0],
- ... (82 more removed lines; see GitHub link above)
+       },
+       TranscodeAsync: KU,
+       LoadTextureFromTranscodeResult: bU
+     };
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L157-L158` → after: `L249-L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L249-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L249-L267) · [Before (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L157-L158)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
+       loadCubeData(UU, pU, aU, EU, XU) {
+         if (Array.isArray(UU)) return;
+         const dU = pU.KV().getCaps(),
+           HU = {
+             supportedCompressionFormats: {
+               etc1: !!dU.etc1,
+               s3tc: !!dU.s3tc,
+               pvrtc: !!dU.pvrtc,
+               etc2: !!dU.etc2,
+               astc: !!dU.astc,
+               bc7: !!dU.bptc
+             }
+           };
+         KU(UU, HU).then((UU => {
+           const aU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
+           bU(pU, UU), pU.KV()._setCubeMapTextureParams(pU, aU), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), EU && EU()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L161-L169` → after: `L270-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L270-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/381.js#L270-L288) · [Before (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/381.js#L161-L169)

```diff
-         const am = new Uint8Array(mm.buffer, mm.byteOffset, mm.byteLength),
-           Xm = gm(am),
-           Om = Ym(am, Xm),
-           nm = Xm.width * Xm.height,
-           cm = new Float32Array(4 * nm);
-         for (let gm = 0; gm < nm; gm += 1) cm[4 * gm] = Om[3 * gm], cm[4 * gm + 1] = Om[3 * gm + 1], cm[4 * gm + 2] = Om[3 * gm + 2], cm[4 * gm + 3] = 1;
-         Qm(Xm.width, Xm.height, xm.generateMipMaps, !1, (() => {
-           const mm = xm.mD();
-           xm.type = 1, xm.format = 5, xm._gammaSpace = !1, mm._uploadDataToTextureDirectly(xm, cm)
+         const EU = pU.KV().getCaps(),
+           XU = {
+             supportedCompressionFormats: {
+               etc1: !!EU.etc1,
+               s3tc: !!EU.s3tc,
+               pvrtc: !!EU.pvrtc,
+               etc2: !!EU.etc2,
+               astc: !!EU.astc,
+               bc7: !!EU.bptc
+             }
+           };
+         KU(UU, XU).then((UU => {
+           const EU = UU.fileInfo.images[0].levels[0],
+             cU = UU.fileInfo.images[0].levels.length > 1 && pU.generateMipMaps;
+           aU(EU.width, EU.height, cU, -1 !== UU.format, (() => {
+             bU(pU, UU)
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L4-L6)

```diff
-   55559: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       _KTXTextureLoader: () => Vm
+   56211: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => rU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L111` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L18) · [Before (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L111)

```diff
-     var am = Qm(43756);
-     class Xm {
-       constructor(mm, xm) {
-         if (this.data = mm, this.isInvalid = !1, !Xm.IsValid(mm)) return this.isInvalid = !0, void am.c.Error("texture missing KTX identifier");
-         const Qm = Uint32Array.BYTES_PER_ELEMENT,
-           Om = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Qm),
-           nm = 67305985 === Om.getUint32(0, !0);
-         return this.glType = Om.getUint32(1 * Qm, nm), this.glTypeSize = Om.getUint32(2 * Qm, nm), this.glFormat = Om.getUint32(3 * Qm, nm), this.glInternalFormat = Om.getUint32(4 * Qm, nm), this.glBaseInternalFormat = Om.getUint32(5 * Qm, nm), this.pixelWidth = Om.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(mm, xm) {
-         switch (this.loadType) {
-           case Xm.COMPRESSED_2D:
-             this._upload2DCompressedLevels(mm, xm);
-           case Xm.TEX_2D:
-           case Xm.COMPRESSED_3D:
-           case Xm.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var EU = aU(44491),
+       cU = aU(44496),
+       XU = aU(44295),
+       dU = aU(44459),
+       HU = aU(44488),
+       sU = aU(44486),
+       hU = aU(44350),
+       DU = aU(44362),
+       vU = aU(44581),
+       AU = aU(44660),
+       nU = aU(44544);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L114-L115` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L44) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L114-L115)

```diff
-       const Qm = xm?.jsDecoderModule || KTX2DECODER;
-       mm && (mm.wasmBaseUrl && (Qm.Transcoder.WasmBaseUrl = mm.wasmBaseUrl), mm.wasmUASTCToASTC && (Qm.LiteTranscoder_UASTC_ASTC.WasmModuleURL = mm.wasmUASTCToASTC), mm.wasmUASTCToBC7 && (Qm.LiteTranscoder_UASTC_BC7.WasmModuleURL = mm.wasmUASTCToBC7), mm.wasmUASTCToRGBA_UNORM &&  … [truncated]
+       let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const EU = pU.width,
+         cU = pU.height;
+       if (UU instanceof Float32Array) {
+         let pU = UU.byteLength / UU.BYTES_PER_ELEMENT;
+         const aU = new Uint8Array(pU);
+         for (; --pU >= 0;) {
+           let EU = UU[pU];
+           EU < 0 ? EU = 0 : EU > 1 && (EU = 1), aU[pU] = 255 * EU
+         }
+         UU = aU
+       }
+       const XU = document.createElement("canvas");
+       XU.width = EU, XU.height = cU;
+       const dU = XU.getContext("2d");
+       if (!dU) return null;
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L119-L130` → after: `L48-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L48-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L48-L158) · [Before (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L119-L130)

```diff
-       let xm;
-       "undefined" === typeof mm && "undefined" !== typeof KTX2DECODER && (mm = KTX2DECODER), onmessage = Qm => {
-         if (Qm.data) switch (Qm.data.action) {
-           case "init": {
-             const am = Qm.data.urls;
-             am && (am.jsDecoderModule && "undefined" === typeof mm && (importScripts(am.jsDecoderModule), mm = KTX2DECODER), ym(am)), Qm.data.wasmBinaries && ym(void 0, {
-               ...Qm.data.wasmBinaries,
-               jsDecoderModule: mm
-             }), xm = new mm.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const EU = UU.getInternalTexture();
+       if (!EU) return null;
+       const cU = UU._readPixelsSync(pU, aU);
+       return cU ? MU(cU, UU.getSize(), EU.invertY) : null
+     }
+     async function VU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const EU = UU.getInternalTexture();
+       if (!EU) return null;
+       const cU = await UU.readPixels(pU, aU);
+       return cU ? MU(cU, UU.getSize(), EU.invertY) : null
+     }
+     var bU = aU(44797),
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L155-L214` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L161-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L161-L169) · [Before (L155-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L155-L214)

```diff
-       }
-     }! function(mm) {
-       mm[mm.ETC1S = 0] = "ETC1S", mm[mm.UASTC4x4 = 1] = "UASTC4x4", mm[mm.RGBA32 = 2] = "RGBA32"
-     }(gm || (gm = {})),
-     function(mm) {
-       mm[mm.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", mm[mm.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", mm[mm.BC7_RGBA = 1] = "BC7_RGBA", mm[mm.BC3_RGBA = 2] = "BC3_RGBA", mm[mm.BC1_RGB = 3] = "BC1_RGB", mm[mm.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", mm[mm.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
-     }(Ym || (Ym = {})),
-     function(mm) {
-       mm[mm.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", mm[mm.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", mm[mm.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", mm[mm.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
-     }(cm || (cm = {}));
-     class Fm {
-       static GetDefaultNumWorkers() {
-         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
-       }
-       static _Initialize(mm) {
-         if (Fm._WorkerPoolPromise || Fm._DecoderModulePromise) return;
- ... (44 more removed lines; see GitHub link above)
+         updateURL(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             aU = arguments.length > 2 ? arguments[2] : void 0,
+             EU = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.CpU().markAllMaterialsAsDirty(1, (UU => UU.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = UU), this.url = UU, this._buffer = pU, this._forcedExtension = EU, this.delayLoadState = 4;
+           const cU = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             cU ? cU() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), aU && aU()
+           }, this.delayLoad()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L216-L229` → after: `L171-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L171-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L171-L227) · [Before (L216-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L216-L229)

```diff
-       }
-       async _uploadAsync(mm, xm, Qm) {
-         const am = await this._decodeAsync(mm, Qm);
-         this._createTexture(am, xm, Qm)
-       }
-       async _decodeAsync(mm, xm) {
-         const Qm = this._engine.getCaps(),
-           am = {
-             astc: !!Qm.astc,
-             bptc: !!Qm.bptc,
-             s3tc: !!Qm.s3tc,
-             pvrtc: !!Qm.pvrtc,
-             etc2: !!Qm.etc2,
-             etc1: !!Qm.etc1
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const UU = this.CpU();
+           if (!UU) return;
+           let pU = this.url;
+           !pU && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (pU = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(pU, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delayed … [truncated]
+         }
+         _prepareRowForTextureGeneration(UU, pU, aU, EU) {
+           UU *= this._cachedUScale, pU *= this._cachedVScale, UU -= this.uRotationCenter * this._cachedUScale, pU -= this.vRotationCenter * this._cachedVScale, aU -= this.wRotationCenter, dU.t.TransformCoordinatesFromFloatsToRef(UU, pU, aU, this._rowGenerationMatrix, EU), EU.x += … [truncated]
+         }
+         getTextureMatrix() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+           if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * UU === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && thi … [truncated]
+           this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * UU, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = this. … [truncated]
+           const pU = this.CpU();
+           if (!pU) return this._cachedTextureMatrix;
+ ... (41 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L231-L255` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L229) · [Before (L231-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L231-L255)

```diff
-         if (Fm._WorkerPoolPromise) {
-           const Qm = await Fm._WorkerPoolPromise;
-           return await new Promise(((Xm, Om) => {
-             Qm.push(((Qm, nm) => {
-               const gm = mm => {
-                   Qm.removeEventListener("error", gm), Qm.removeEventListener("message", Ym), Om(mm), nm()
-                 },
-                 Ym = mm => {
-                   "decoded" === mm.data.action && (Qm.removeEventListener("error", gm), Qm.removeEventListener("message", Ym), mm.data.success ? Xm(mm.data.decodedData) : Om({
-                     message: mm.data.DK
-                   }), nm())
-                 };
-               Qm.addEventListener("error", gm), Qm.addEventListener("message", Ym), Qm.postMessage({
-                 action: "setDefaultDecoderOptions",
-                 options: Fm.DefaultDecoderOptions._getKTX2DecoderOptions()
-               });
- ... (9 more removed lines; see GitHub link above)
+           return CU.c.Clone((() => new UU(this._texture ? this._texture.url : null, this.CpU(), pU)), this)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L257-L267` → after: `L231-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L231-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L231-L242) · [Before (L257-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L257-L267)

```diff
-         if (Fm._DecoderModulePromise) {
-           const am = await Fm._DecoderModulePromise;
-           return Fm.DefaultDecoderOptions.isDirty && (Fm._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Fm.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((Xm, Om) => {
-             am.decode(mm, Qm, xm).then((mm => {
-               Xm(mm)
-             })).catch((mm => {
-               Om({
-                 message: mm
-               })
-             }))
-           }))
+         serialize() {
+           const pU = this.name;
+           UU.SerializeBuffers || this.name.startsWith("data:") && (this.name = ""), this.name.startsWith("data:") && this.url === this.name && (this.url = "");
+           const aU = super.serialize(UU._SerializeInternalTextureUniqueId);
+           if (!aU) return null;
+           if (UU.SerializeBuffers || UU.ForceSerializeBuffers)
+             if ("string" === typeof this._buffer && this._buffer.startsWith("data:")) aU.base64String = this._buffer, aU.name = aU.name.replace("data:", "");
+             else if (this.url && this.url.startsWith("data:") && this._buffer instanceof Uint8Array) {
+             const UU = this.mimeType || "image/png";
+             aU.base64String = `data:${UU};base64,${(0,nU.i)(this._buffer)}`
+           } else(UU.ForceSerializeBuffers || this.url && this.url.startsWith("blob:") || this._forceSerialize) && (aU.base64String = !this._engine || this._engine._features.supportSyncTextureRead ? KU(this) : VU(this));
+           return aU.invertY = this._invertY, aU.samplingMode = this.samplingMode, aU._creationFlags = this._creationFlags, aU._useSRGBBuffer = this._useSRGBBuffer, UU._SerializeInternalTextureUniqueId && (aU.internalTextureUniqueId = this._texture?.uniqueId), aU.internalTextureLa … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L269-L286` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L244-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L244-L245) · [Before (L269-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L269-L286)

```diff
-         throw new Error("KTX2 decoder module is not available")
-       }
-       _createTexture(mm, xm, Qm) {
-         if ((mm.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
-         this._engine._bindTextureDirectly(3553, xm), Qm && (Qm.transcodedFormat = mm.transcodedFormat, Qm.isInGammaSpace = mm.isInGammaSpace, Qm.hasAlpha = mm.hasAlpha, Qm.transcoderName = mm.transcoderName);
-         let am = !0;
-         switch (mm.transcodedFormat) {
-           case 32856:
-             xm.type = 0, xm.format = 5;
-             break;
-           case 33321:
-             xm.type = 0, xm.format = 6;
-             break;
-           case 33323:
-             xm.type = 0, xm.format = 7;
-             break;
- ... (2 more removed lines; see GitHub link above)
+         getClassName() {
+           return "Texture"
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L288-L292` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L247-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L247-L248) · [Before (L288-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L288-L292)

```diff
-         if (xm._gammaSpace = mm.isInGammaSpace, xm.generateMipMaps = mm.mipmaps.length > 1, xm.width = mm.mipmaps[0].width, xm.height = mm.mipmaps[0].height, mm.errors) throw new Error("KTX2 container - could not transcode the data. " + mm.errors);
-         for (let Xm = 0; Xm < mm.mipmaps.length; ++Xm) {
-           const Qm = mm.mipmaps[Xm];
-           if (!Qm || !Qm.data) throw new Error("KTX2 container - could not transcode one of the image");
-           am ? (xm.width = Qm.width, xm.height = Qm.height, this._engine._uploadDataToTextureDirectly(xm, Qm.data, 0, Xm, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(xm, mm.transcodedFormat, Qm.width, Qm.height, Qm.data, 0, Xm)
+         dispose() {
+           super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L294-L299` → after: `L250-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L250-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L250-L335) · [Before (L294-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L294-L299)

```diff
-         xm._extension = ".ktx2", xm.isReady = !0, this._engine._bindTextureDirectly(3553, null)
-       }
-       static IsValid(mm) {
-         if (mm.byteLength >= 12) {
-           const xm = new Uint8Array(mm.buffer, mm.byteOffset, 12);
-           if (171 === xm[0] && 75 === xm[1] && 84 === xm[2] && 88 === xm[3] && 32 === xm[4] && 50 === xm[5] && 48 === xm[6] && 187 === xm[7] && 13 === xm[8] && 10 === xm[9] && 26 === xm[10] && 10 === xm[11]) return !0
+         static Parse(pU, aU, EU) {
+           if (pU.customType) {
+             const UU = vU.e.Instantiate(pU.customType).Parse(pU, aU, EU);
+             return pU.samplingMode && UU.updateSamplingMode && UU._samplingMode && UU._samplingMode !== pU.samplingMode && UU.updateSamplingMode(pU.samplingMode), UU
+           }
+           if (pU.isCube && !pU.isRenderTarget) return UU._CubeTextureParser(pU, aU, EU);
+           const cU = void 0 !== pU.internalTextureUniqueId;
+           if (!pU.name && !pU.isRenderTarget && !cU) return null;
+           let XU;
+           if (cU) {
+             const UU = aU.KV().getLoadedTexturesCache();
+             for (const aU of UU)
+               if (aU.uniqueId === pU.internalTextureUniqueId) {
+                 XU = aU;
+                 break
+               }
+ ... (70 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L301-L416` → after: `L337-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L337-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L337-L374) · [Before (L301-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L301-L416)

```diff
-         return !1
-       }
-     }
- 
-     function bm(mm) {
-       switch (mm) {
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
+         static CreateFromBase64String(pU, aU, EU, cU, XU) {
+           let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.TRILINEAR_SAMPLINGMODE;
+           return new UU("data:" + aU, EU, cU, XU, dU, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, pU, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(pU, aU, EU) {
+           let cU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             XU = arguments.length > 4 ? arguments[4] : void 0,
+             dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             HU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : UU.TRILINEAR_SAMPLINGMODE,
+             sU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             hU = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             DU = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             vU = arguments.length > 10 ? arguments[10] : void 0,
+             AU = arguments.length > 11 ? arguments[11] : void 0;
+           return "data:" !== pU.substring(0, 5) && (pU = "data:" + pU), new UU(pU, EU, XU, dU, HU, sU, hU, aU, cU, DU, void 0, void 0, vU, AU)
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L418-L452` → after: `L376-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L376-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/382.js#L376-L534) · [Before (L418-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/382.js#L418-L452)

```diff
-           }
-         }), this._ktx2DecoderOptions = mm, mm
-       }
-     };
-     class Vm {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(mm, xm, Qm, am) {
-         if (Array.isArray(mm)) return;
-         xm._invertVScale = !xm.invertY;
-         const Om = xm.mD(),
-           nm = new Xm(mm, 6),
-           gm = bm(nm.glInternalFormat);
-         null !== gm ? (xm.format = gm, xm._useSRGBBuffer = Om._getUseSRGBBuffer(!0, !xm.generateMipMaps), xm._gammaSpace = !0) : xm.format = nm.glInternalFormat;
-         const Ym = nm.numberOfMipmapLevels > 1 && xm.generateMipMaps;
- ... (19 more removed lines; see GitHub link above)
+           },
+           metadata: XU
+         }, zU, BU), (0, EU.h)(null, null, aU, {
+           kind: "field",
+           name: "uOffset",
+           static: !1,
+           private: !1,
+           access: {
+             has: UU => "uOffset" in UU,
+             get: UU => UU.uOffset,
+             set: (UU, pU) => {
+               UU.uOffset = pU
+             }
+           },
+           metadata: XU
+         }, uU, YU), (0, EU.h)(null, null, MU, {
+ ... (143 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/383.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/383.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08)

#### 1. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L4)

```diff
-   55566: (mm, xm, Qm) => {
+   56231: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L6)

```diff
-       _TGATextureLoader: () => gm
+       _HDRTextureLoader: () => AU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L8-L23` → after: `L8-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L8-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L73) · [Before (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L8-L23)

```diff
-     var am = Qm(43756);
- 
-     function Xm(mm) {
-       let xm = 0;
-       return {
-         id_length: mm[xm++],
-         colormap_type: mm[xm++],
-         image_type: mm[xm++],
-         colormap_index: mm[xm++] | mm[xm++] << 8,
-         colormap_length: mm[xm++] | mm[xm++] << 8,
-         colormap_size: mm[xm++],
-         origin: [mm[xm++] | mm[xm++] << 8, mm[xm++] | mm[xm++] << 8],
-         width: mm[xm++] | mm[xm++] << 8,
-         height: mm[xm++] | mm[xm++] << 8,
-         pixel_size: mm[xm++],
-         flags: mm[17]
+     var EU = aU(44459);
+     class cU {
+       static ConvertPanoramaToCubemap(UU, pU, aU, EU) {
+         let cU, XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           dU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (UU.length != pU * aU * 3) {
+           if (UU.length != pU * aU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           cU = 4
+         } else cU = 3;
+         return {
+           front: this.CreateCubemapTexture(EU, this.FACE_FRONT, UU, pU, aU, XU, dU, cU),
+           back: this.CreateCubemapTexture(EU, this.FACE_BACK, UU, pU, aU, XU, dU, cU),
+           left: this.CreateCubemapTexture(EU, this.FACE_LEFT, UU, pU, aU, XU, dU, cU),
+           right: this.CreateCubemapTexture(EU, this.FACE_RIGHT, UU, pU, aU, XU, dU, cU),
+           up: this.CreateCubemapTexture(EU, this.FACE_UP, UU, pU, aU, XU, dU, cU),
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L28-L33` → after: `L78-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L78-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L78-L94) · [Before (L28-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L28-L33)

```diff
-       if (xm.length < 19) return void am.c.Error("Unable to load TGA file - Not enough data to contain header");
-       let Qm = 18;
-       const Om = Xm(xm);
-       if (Om.id_length + Qm > xm.length) return void am.c.Error("Unable to load TGA file - Not enough data");
-       Qm += Om.id_length;
-       let gm, Ym = !1,
+       return pU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, pU - 1023) : pU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, pU + 1074) : UU * Math.pow(2, pU)
+     }
+ 
+     function dU(UU, pU, aU, EU, cU, dU) {
+       cU > 0 ? (cU = XU(1, cU - 136), UU[dU + 0] = pU * cU, UU[dU + 1] = aU * cU, UU[dU + 2] = EU * cU) : (UU[dU + 0] = 0, UU[dU + 1] = 0, UU[dU + 2] = 0)
+     }
+ 
+     function HU(UU, pU) {
+       let aU, EU = "";
+       for (let cU = pU; cU < UU.length - pU && (aU = String.fromCharCode(UU[cU]), "\n" != aU); cU++) EU += aU;
+       return EU
+     }
+ 
+     function sU(UU) {
+       let pU = HU(UU, 0);
+       if ("#" != pU[0] || "?" != pU[1]) throw "Bad HDR Format.";
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L35-L49` → after: `L96-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L96-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L96-L110) · [Before (L35-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L35-L49)

```diff
-         Km = !1;
-       switch (Om.image_type) {
-         case 9:
-           Ym = !0;
-         case 1:
-           cm = !0;
-           break;
-         case 10:
-           Ym = !0;
-         case 2:
-           break;
-         case 11:
-           Ym = !0;
-         case 3:
-           Km = !0
+         cU = 0;
+       do {
+         cU += pU.length + 1, pU = HU(UU, cU), "FORMAT=32-bit_rle_rgbe" == pU ? EU = !0 : 0 == pU.length && (aU = !0)
+       } while (!aU);
+       if (!EU) throw "HDR Bad header format, unsupported FORMAT";
+       cU += pU.length + 1, pU = HU(UU, cU);
+       const XU = /^-Y (.*) \+X (.*)$/g.exec(pU);
+       if (!XU || XU.length < 3) throw "HDR Bad header format, no size";
+       const dU = parseInt(XU[2]),
+         sU = parseInt(XU[1]);
+       if (dU < 8 || dU > 32767) throw "HDR Bad header format, unsupported size";
+       return cU += pU.length + 1, {
+         height: sU,
+         width: dU,
+         dataPosition: cU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L51-L81` → after: `L112-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L112-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L112-L139) · [Before (L51-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L51-L81)

```diff
-       const ym = Om.pixel_size >> 3,
-         em = Om.width * Om.height * ym;
-       let Fm, bm, Vm, Dm, um, Pm, tm;
-       if (cm && (Fm = xm.subarray(Qm, Qm += Om.colormap_length * (Om.colormap_size >> 3))), Ym) {
-         let mm, am, Xm;
-         gm = new Uint8Array(em);
-         let Om = 0;
-         const nm = new Uint8Array(ym);
-         for (; Qm < em && Om < em;)
-           if (mm = xm[Qm++], am = 1 + (127 & mm), 128 & mm) {
-             for (Xm = 0; Xm < ym; ++Xm) nm[Xm] = xm[Qm++];
-             for (Xm = 0; Xm < am; ++Xm) gm.set(nm, Om + Xm * ym);
-             Om += ym * am
-           } else {
-             for (am *= ym, Xm = 0; Xm < am; ++Xm) gm[Om + Xm] = xm[Qm++];
-             Om += am
- ... (15 more removed lines; see GitHub link above)
+     }
+ 
+     function hU(UU, pU) {
+       return DU(UU, pU)
+     }
+ 
+     function DU(UU, pU) {
+       let aU = pU.height;
+       const EU = pU.width;
+       let cU, XU, HU, sU, hU, DU, AU, nU, MU = pU.dataPosition;
+       const KU = new ArrayBuffer(4 * EU),
+         VU = new Uint8Array(KU),
+         bU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
+         CU = new Float32Array(bU);
+       for (; aU > 0;) {
+         if (cU = UU[MU++], XU = UU[MU++], HU = UU[MU++], sU = UU[MU++], 2 != cU || 2 != XU || 128 & HU || pU.width < 8 || pU.width > 32767) return vU(UU, pU);
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L83-L85` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L141) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L83-L85)

```diff
-       const Jm = "_getImageData" + (Km ? "Grey" : "") + Om.pixel_size + "bits",
-         Am = nm[Jm](Om, Fm, gm, Vm, um, Pm, bm, Dm, tm);
-       mm.mD()._uploadDataToTextureDirectly(mm, Am)
+       return CU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L87-L155` → after: `L143-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L143-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L143-L152) · [Before (L87-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L87-L155)

```diff
-     const nm = {
-       GetTGAHeader: Xm,
-       UploadContent: Om,
-       _getImageData8bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-         const cm = Qm,
-           Km = xm,
-           ym = mm.width,
-           em = mm.height;
-         let Fm, bm, Vm, Dm = 0;
-         const um = new Uint8Array(ym * em * 4);
-         for (Vm = am; Vm !== Om; Vm += Xm)
-           for (bm = nm; bm !== Ym; bm += gm, Dm++) Fm = cm[Dm], um[4 * (bm + ym * Vm) + 3] = 255, um[4 * (bm + ym * Vm) + 2] = Km[3 * Fm + 0], um[4 * (bm + ym * Vm) + 1] = Km[3 * Fm + 1], um[4 * (bm + ym * Vm) + 0] = Km[3 * Fm + 2];
-         return um
-       },
-       _getImageData16bits: function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-         const cm = Qm,
- ... (53 more removed lines; see GitHub link above)
+ 
+     function vU(UU, pU) {
+       let aU = pU.height;
+       const EU = pU.width;
+       let cU, XU, HU, sU, hU, DU = pU.dataPosition;
+       const vU = new ArrayBuffer(pU.width * pU.height * 4 * 3),
+         AU = new Float32Array(vU);
+       for (; aU > 0;) {
+         for (hU = 0; hU < pU.width; hU++) cU = UU[DU++], XU = UU[DU++], HU = UU[DU++], sU = UU[DU++], dU(AU, cU, XU, HU, sU, (pU.height - aU) * EU * 3 + 3 * hU);
+         aU--
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L157` → after: `L154-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L154-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L154-L156) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L157)

```diff
-     };
+       return AU
+     }
+     cU.FACE_LEFT = [new EU.t(-1, -1, -1), new EU.t(1, -1, -1), new EU.t(-1, 1, -1), new EU.t(1, 1, -1)], cU.FACE_RIGHT = [new EU.t(1, -1, 1), new EU.t(-1, -1, 1), new EU.t(1, 1, 1), new EU.t(-1, 1, 1)], cU.FACE_FRONT = [new EU.t(1, -1, -1), new EU.t(1, -1, 1), new EU.t(1, 1, -1), … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L163` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L162) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L163)

```diff
-         throw ".env not supported in Cube."
+         throw ".hdr not supported in Cube."
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L167` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L166-L170) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L167)

```diff
-           nm = Xm(am);
+           cU = sU(EU),
+           XU = hU(EU, cU),
+           dU = cU.width * cU.height,
+           HU = new Float32Array(4 * dU);
+         for (let sU = 0; sU < dU; sU += 1) HU[4 * sU] = XU[3 * sU], HU[4 * sU + 1] = XU[3 * sU + 1], HU[4 * sU + 2] = XU[3 * sU + 2], HU[4 * sU + 3] = 1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/383.js` (Changed code · before: `L169` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3013eaf6adf051f07df96bd5e877b3caa78a56b6154af6fc5c8b58979d83bb08) · [After (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/383.js#L172-L173) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/383.js#L169)

```diff
-           Om(xm, am)
+           const UU = pU.KV();
+           pU.type = 1, pU.format = 5, pU._gammaSpace = !1, UU._uploadDataToTextureDirectly(pU, HU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/384.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/384.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L4)

```diff
-   55568: (mm, xm, Qm) => {
+   56240: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L6-L7)

```diff
-       ReadExrDataAsync: () => yx,
-       _ExrTextureLoader: () => Kx
+       _KTXTextureLoader: () => VU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L9-L163` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L8-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L8-L15) · [Before (L9-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L9-L163)

```diff
-     var am = Qm(43756),
-       Xm = Qm(43891),
-       Om = Qm(43987);
-     const nm = 4,
-       gm = 4,
-       Ym = 1,
-       cm = 2,
-       Km = 8,
-       ym = 65536,
-       em = ym >> 3,
-       Fm = 14,
-       bm = 65537,
-       Vm = 1 << Fm,
-       Dm = Vm - 1,
-       um = 59,
-       Pm = 63,
- ... (139 more removed lines; see GitHub link above)
+     var EU = aU(44317);
+     class cU {
+       constructor(UU, pU) {
+         if (this.data = UU, this.isInvalid = !1, !cU.IsValid(UU)) return this.isInvalid = !0, void EU.b.Error("texture missing KTX identifier");
+         const aU = Uint32Array.BYTES_PER_ELEMENT,
+           XU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * aU),
+           dU = 67305985 === XU.getUint32(0, !0);
+         return this.glType = XU.getUint32(1 * aU, dU), this.glTypeSize = XU.getUint32(2 * aU, dU), this.glFormat = XU.getUint32(3 * aU, dU), this.glInternalFormat = XU.getUint32(4 * aU, dU), this.glBaseInternalFormat = XU.getUint32(5 * aU, dU), this.pixelWidth = XU.getUint32(6 *  … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L165-L170` → after: `L17-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L17-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L17-L24) · [Before (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L165-L170)

```diff
-     }
- 
-     function Um(mm) {
-       for (let xm = 1; xm < mm.length; xm++) {
-         const Qm = mm[xm - 1] + mm[xm] - 128;
-         mm[xm] = Qm
+       uploadLevels(UU, pU) {
+         switch (this.loadType) {
+           case cU.COMPRESSED_2D:
+             this._upload2DCompressedLevels(UU, pU);
+           case cU.TEX_2D:
+           case cU.COMPRESSED_3D:
+           case cU.TEX_3D:
+         }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L172-L213` → after: `L26-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L26-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L26-L39) · [Before (L172-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L172-L213)

```diff
-     }
- 
-     function Nm(mm, xm) {
-       let Qm = 0,
-         am = Math.floor((mm.length + 1) / 2),
-         Xm = 0;
-       const Om = mm.length - 1;
-       for (; !(Xm > Om) && (xm[Xm++] = mm[Qm++], !(Xm > Om));) xm[Xm++] = mm[am++]
-     }! function(mm) {
-       mm[mm.NO_COMPRESSION = 0] = "NO_COMPRESSION", mm[mm.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", mm[mm.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", mm[mm.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", mm[mm.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", mm[mm.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(Jm || (Jm = {})),
-     function(mm) {
-       mm[mm.INCREASING_Y = 0] = "INCREASING_Y", mm[mm.DECREASING_Y = 1] = "DECREASING_Y"
-     }(Am || (Am = {}));
-     const wm = 20000630;
- 
- ... (26 more removed lines; see GitHub link above)
+       _upload2DCompressedLevels(UU, pU) {
+         let aU = cU.HEADER_LEN + this.bytesOfKeyValueData,
+           EU = this.pixelWidth,
+           XU = this.pixelHeight;
+         const dU = pU ? this.numberOfMipmapLevels : 1;
+         for (let cU = 0; cU < dU; cU++) {
+           const pU = new Int32Array(this.data.buffer, this.data.byteOffset + aU, 1)[0];
+           aU += 4;
+           for (let dU = 0; dU < this.numberOfFaces; dU++) {
+             const HU = new Uint8Array(this.data.buffer, this.data.byteOffset + aU, pU);
+             UU.KV()._uploadCompressedDataToTextureDirectly(UU, UU.format, EU, XU, HU, dU, cU), aU += pU, aU += 3 - (pU + 3) % 4
+           }
+           EU = Math.max(1, .5 * EU), XU = Math.max(1, .5 * XU)
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L215-L224` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L41-L46) · [Before (L215-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L215-L224)

```diff
-     }
-     const Em = 32768,
-       Bm = 65535;
- 
-     function pm(mm, xm, Qm, am, Xm) {
-       for (; Qm < mm;) xm = xm << 8 | rm(am, Xm), Qm += 8;
-       return {
-         l: xm >> (Qm -= mm) & (1 << mm) - 1,
-         c: xm,
-         lc: Qm
+       static IsValid(UU) {
+         if (UU.byteLength >= 12) {
+           const pU = new Uint8Array(UU.buffer, UU.byteOffset, 12);
+           if (171 === pU[0] && 75 === pU[1] && 84 === pU[2] && 88 === pU[3] && 32 === pU[4] && 49 === pU[5] && 49 === pU[6] && 187 === pU[7] && 13 === pU[8] && 10 === pU[9] && 26 === pU[10] && 10 === pU[11]) return !0
+         }
+         return !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L227-L231` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L49-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L49-L55) · [Before (L227-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L227-L231)

```diff
- 
-     function lm(mm, xm, Qm, am) {
-       return {
-         c: mm = mm << 8 | rm(Qm, am),
-         lc: xm += 8
+     cU.HEADER_LEN = 64, cU.COMPRESSED_2D = 0, cU.COMPRESSED_3D = 1, cU.TEX_2D = 2, cU.TEX_3D = 3;
+     class XU {
+       constructor(UU) {
+         this._pendingActions = new Array, this._workerInfos = UU.map((UU => ({
+           workerPromise: Promise.resolve(UU),
+           idle: !0
+         })))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L233-L251` → after: `L57-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L57-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L57-L77) · [Before (L233-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L233-L251)

```diff
-     }
- 
-     function Mm(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-       if (mm == xm) {
-         if (am < 8) {
-           const mm = lm(Qm, am, Xm, Om);
-           Qm = mm.c, am = mm.lc
-         }
-         let mm = Qm >> (am -= 8);
-         if (mm = new Uint8Array([mm])[0], gm.value + mm > Ym) return null;
-         const xm = nm[gm.value - 1];
-         for (; mm-- > 0;) nm[gm.value++] = xm
-       } else {
-         if (!(gm.value < Ym)) return null;
-         nm[gm.value++] = mm
-       }
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         for (const UU of this._workerInfos) UU.workerPromise.then((UU => {
+           UU.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(UU) {
+         this._executeOnIdleWorker(UU) || this._pendingActions.push(UU)
+       }
+       _executeOnIdleWorker(UU) {
+         for (const pU of this._workerInfos)
+           if (pU.idle) return this._execute(pU, UU), !0;
+         return !1
+       }
+       _execute(UU, pU) {
+         UU.idle = !1, UU.workerPromise.then((aU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L254-L289` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L80-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L80-L106) · [Before (L254-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L254-L289)

```diff
-     const im = new Array(59);
- 
-     function Wm(mm, xm, Qm, am, Xm, Om) {
-       const nm = xm;
-       let gm = 0,
-         Ym = 0;
-       for (; am <= Xm; am++) {
-         if (nm.value - xm.value > Qm) return;
-         let cm = pm(6, gm, Ym, mm, nm);
-         const Km = cm.l;
-         if (gm = cm.c, Ym = cm.lc, Om[am] = Km, Km == Pm) {
-           if (nm.value - xm.value > Qm) throw new Error("Error in HufUnpackEncTable");
-           cm = pm(8, gm, Ym, mm, nm);
-           let Km = cm.l + tm;
-           if (gm = cm.c, Ym = cm.lc, am + Km > Xm + 1) throw new Error("Error in HufUnpackEncTable");
-           for (; Km--;) Om[am++] = 0;
- ... (20 more removed lines; see GitHub link above)
+     class dU extends XU {
+       constructor(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dU.DefaultOptions;
+         super([]), this._maxWorkers = UU, this._createWorkerAsync = pU, this._options = aU
+       }
+       push(UU) {
+         if (!this._executeOnIdleWorker(UU))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const pU = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(pU), this._execute(pU, UU)
+           } else this._pendingActions.push(UU)
+       }
+       _execute(UU, pU) {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L292-L293` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L113-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L113-L115) · [Before (L292-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L292-L293)

```diff
-     function jm(mm) {
-       return 63 & mm
+     function vU(UU, pU) {
+       const aU = pU?.jsDecoderModule || KTX2DECODER;
+       UU && (UU.wasmBaseUrl && (aU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (aU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (aU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L297-L333` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L119-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L119-L130) · [Before (L297-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L297-L333)

```diff
-       return mm >> 6
-     }
- 
-     function zm(mm, xm, Qm, am, Xm, Om) {
-       const nm = Qm.value,
-         gm = om(xm, Qm),
-         Ym = om(xm, Qm);
-       Qm.value += 4;
-       const cm = om(xm, Qm);
-       if (Qm.value += 4, gm < 0 || gm >= bm || Ym < 0 || Ym >= bm) throw new Error("Wrong HUF_ENCSIZE");
-       const Km = new Array(bm),
-         ym = new Array(Vm);
-       ! function(mm) {
-         for (let xm = 0; xm < Vm; xm++) mm[xm] = {}, mm[xm].len = 0, mm[xm].lit = 0, mm[xm].p = null
-       }(ym);
-       if (Wm(mm, Qm, am - (Qm.value - nm), gm, Ym, Km), cm > 8 * (am - (Qm.value - nm))) throw new Error("Wrong hufUncompress");
- ... (21 more removed lines; see GitHub link above)
+       let pU;
+       "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = aU => {
+         if (aU.data) switch (aU.data.action) {
+           case "init": {
+             const EU = aU.data.urls;
+             EU && (EU.jsDecoderModule && "undefined" === typeof UU && (importScripts(EU.jsDecoderModule), UU = KTX2DECODER), vU(EU)), aU.data.wasmBinaries && vU(void 0, {
+               ...aU.data.wasmBinaries,
+               jsDecoderModule: UU
+             }), pU = new UU.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L335-L361` → after: `L132-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L132-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L132-L140) · [Before (L335-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L335-L361)

```diff
-         }
-       }(Km, gm, Ym, ym),
-       function(mm, xm, Qm, am, Xm, Om, nm, gm, Ym) {
-         let cm = 0,
-           Km = 0;
-         const ym = nm,
-           em = Math.trunc(am.value + (Xm + 7) / 8);
-         for (; am.value < em;) {
-           let Xm = lm(cm, Km, Qm, am);
-           for (cm = Xm.c, Km = Xm.lc; Km >= Fm;) {
-             const nm = xm[cm >> Km - Fm & Dm];
-             if (nm.len) {
-               Km -= nm.len;
-               const mm = Mm(nm.lit, Om, cm, Km, Qm, am, gm, Ym, ym);
-               mm && (cm = mm.c, Km = mm.lc)
-             } else {
- ... (11 more removed lines; see GitHub link above)
+           case "setDefaultDecoderOptions":
+             UU.KTX2Decoder.DefaultDecoderOptions = aU.data.options;
+             break;
+           case "decode":
+             pU.decode(aU.data.data, aU.data.caps, aU.data.options).then((UU => {
+               const pU = [];
+               for (let aU = 0; aU < UU.mipmaps.length; ++aU) {
+                 const EU = UU.mipmaps[aU];
+                 EU && EU.data && pU.push(EU.data.buffer)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L363-L375` → after: `L142-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L142-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L142-L153) · [Before (L363-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L363-L375)

```diff
-               if (xm == nm.lit) throw new Error("HufDecode issues")
-             }
-           }
-         }
-         const bm = 8 - Xm & 7;
-         for (cm >>= bm, Km -= bm; Km > 0;) {
-           const mm = xm[cm << Fm - Km & Dm];
-           if (!mm.len) throw new Error("HufDecode issues");
-           {
-             Km -= mm.len;
-             const xm = Mm(mm.lit, Om, cm, Km, Qm, am, gm, Ym, ym);
-             xm && (cm = xm.c, Km = xm.lc)
-           }
+               postMessage({
+                 action: "decoded",
+                 success: !0,
+                 decodedData: UU
+               }, pU)
+             })).catch((UU => {
+               postMessage({
+                 action: "decoded",
+                 success: !1,
+                 KH: UU
+               })
+             }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L400-L407` → after: `L157-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L157-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L157-L182) · [Before (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L400-L407)

```diff
- 
-     function Hm(mm, xm) {
-       const Qm = Lm(mm),
-         am = Lm(xm),
-         Xm = Qm - (am >> 1) & Bm;
-       return {
-         a: am + Xm - Em & Bm,
-         b: Xm
+     async function nU(UU, pU, aU) {
+         return await new Promise(((EU, cU) => {
+           const XU = pU => {
+               UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), cU(pU)
+             },
+             dU = pU => {
+               "init" === pU.data.action && (UU.removeEventListener("error", XU), UU.removeEventListener("message", dU), EU(UU))
+             };
+           UU.addEventListener("error", XU), UU.addEventListener("message", dU), UU.postMessage({
+             action: "init",
+             urls: aU,
+             wasmBinaries: pU
+           })
+         }))
+       }! function(UU) {
+         UU[UU.ETC1S = 0] = "ETC1S", UU[UU.UASTC4x4 = 1] = "UASTC4x4", UU[UU.RGBA32 = 2] = "RGBA32"
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L409-L454` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L184-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L184-L205) · [Before (L409-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L409-L454)

```diff
-     }
- 
-     function mx(mm, xm, Qm, am, Xm, Om, nm) {
-       const gm = nm < 16384,
-         Ym = Qm > Xm ? Xm : Qm;
-       let cm, Km, ym = 1;
-       for (; ym <= Ym;) ym <<= 1;
-       for (ym >>= 1, cm = ym, ym >>= 1; ym >= 1;) {
-         Km = 0;
-         const nm = Km + Om * (Xm - cm),
-           Ym = Om * ym,
-           em = Om * cm,
-           Fm = am * ym,
-           bm = am * cm;
-         let Vm, Dm, um, Pm;
-         for (; Km <= nm; Km += em) {
- ... (30 more removed lines; see GitHub link above)
+       static _Initialize(UU) {
+         if (MU._WorkerPoolPromise || MU._DecoderModulePromise) return;
+         const pU = {
+           wasmBaseUrl: DU.g.ScriptBaseUrl,
+           jsDecoderModule: DU.g.GetBabylonScriptURL(this.URLConfig.jsDecoderModule, !0),
+           wasmUASTCToASTC: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToASTC, !0),
+           wasmUASTCToBC7: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToBC7, !0),
+           wasmUASTCToRGBA_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_UNORM, !0),
+           wasmUASTCToRGBA_SRGB: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRGBA_SRGB, !0),
+           wasmUASTCToR8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToR8_UNORM, !0),
+           wasmUASTCToRG8_UNORM: DU.g.GetBabylonScriptURL(this.URLConfig.wasmUASTCToRG8_UNORM, !0),
+           jsMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.jsMSCTranscoder, !0),
+           wasmMSCTranscoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmMSCTranscoder, !0),
+           wasmZSTDDecoder: DU.g.GetBabylonScriptURL(this.URLConfig.wasmZSTDDecoder, !0)
+         };
+         UU && "function" === typeof Worker && "undefined" !== typeof URL ? MU._WorkerPoolPromise = new Promise((aU => {
+ ... (6 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L456-L519` → after: `L207-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L207-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L207-L215) · [Before (L456-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L456-L519)

```diff
-       return Km
-     }
- 
-     function xx(mm) {
-       return new DataView(mm.array.buffer, mm.offset.value, mm.size)
-     }
- 
-     function Qx(mm) {
-       const xm = mm.viewer.buffer.slice(mm.offset.value, mm.offset.value + mm.size),
-         Qm = new Uint8Array(function(mm) {
-           let xm = mm.byteLength;
-           const Qm = [];
-           let am = 0;
-           const Xm = new DataView(mm);
-           for (; xm > 0;) {
-             const mm = Xm.getInt8(am++);
- ... (48 more removed lines; see GitHub link above)
+       constructor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MU.DefaultNumWorkers;
+         this._engine = UU;
+         const aU = "object" === typeof pU && pU.workerPool || MU.WorkerPool;
+         if (aU) MU._WorkerPoolPromise = Promise.resolve(aU);
+         else {
+           "object" === typeof pU ? MU._KTX2DecoderModule = pU?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (MU._KTX2DecoderModule = KTX2DECODER);
+           const UU = "number" === typeof pU ? pU : pU.numWorkers ?? MU.DefaultNumWorkers;
+           MU._Initialize(UU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L521-L562` → after: `L217-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L217-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L217-L256) · [Before (L521-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L521-L562)

```diff
-       return new DataView(Xm.buffer)
-     }
- 
-     function Ox(mm) {
-       const xm = mm.viewer,
-         Qm = {
-           value: mm.offset.value
-         },
-         am = new Uint16Array(mm.width * mm.scanlineBlockSize * (mm.channels * mm.type)),
-         Xm = new Uint8Array(em);
-       let Om = 0;
-       const nm = new Array(mm.channels);
-       for (let cm = 0; cm < mm.channels; cm++) nm[cm] = {}, nm[cm].start = Om, nm[cm].end = nm[cm].start, nm[cm].nx = mm.width, nm[cm].ny = mm.lines, nm[cm].size = mm.type, Om += nm[cm].nx * nm[cm].ny * nm[cm].size;
-       const gm = Tm(xm, Qm),
-         Ym = Tm(xm, Qm);
-       if (Ym >= em) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
- ... (26 more removed lines; see GitHub link above)
+       }
+       async _uploadAsync(UU, pU, aU) {
+         const EU = await this._decodeAsync(UU, aU);
+         this._createTexture(EU, pU, aU)
+       }
+       async _decodeAsync(UU, pU) {
+         const aU = this._engine.getCaps(),
+           EU = {
+             astc: !!aU.astc,
+             bptc: !!aU.bptc,
+             s3tc: !!aU.s3tc,
+             pvrtc: !!aU.pvrtc,
+             etc2: !!aU.etc2,
+             etc1: !!aU.etc1
+           };
+         if (MU._WorkerPoolPromise) {
+ ... (24 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L564-L653` → after: `L258-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L258-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L258-L268) · [Before (L564-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L564-L653)

```diff
-       return new DataView(Dm.buffer)
-     }
-     var nx, gx = Qm(44001);
-     ! function(mm) {
-       mm[mm.Float = 0] = "Float", mm[mm.HalfFloat = 1] = "HalfFloat"
-     }(nx || (nx = {}));
-     class Yx {}
-     async function vx(mm, xm, Qm, am) {
-       const Xm = {
-         size: 0,
-         viewer: xm,
-         array: new Uint8Array(xm.buffer),
-         offset: Qm,
-         width: mm.dataWindow.xMax - mm.dataWindow.xMin + 1,
-         height: mm.dataWindow.yMax - mm.dataWindow.yMin + 1,
-         channels: mm.channels.length,
- ... (74 more removed lines; see GitHub link above)
+         if (MU._DecoderModulePromise) {
+           const EU = await MU._DecoderModulePromise;
+           return MU.DefaultDecoderOptions.isDirty && (MU._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = MU.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((cU, XU) => {
+             EU.decode(UU, aU, pU).then((UU => {
+               cU(UU)
+             })).catch((UU => {
+               XU({
+                 message: UU
+               })
+             }))
+           }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L656-L666` → after: `L272-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L272-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L272-L281) · [Before (L656-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L656-L666)

```diff
-       if (1 === Xm.type) switch (am) {
-         case nx.Float:
-           Xm.getter = Gm, Xm.inputSize = cm;
-           break;
-         case nx.HalfFloat:
-           Xm.getter = Tm, Xm.inputSize = cm
-       } else {
-         if (2 !== Xm.type) throw new Error("Unsupported pixelType " + Xm.type + " for " + mm.compression);
-         switch (am) {
-           case nx.Float:
-             Xm.getter = sm, Xm.inputSize = gm;
+       _createTexture(UU, pU, aU) {
+         if ((UU.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, pU), aU && (aU.transcodedFormat = UU.transcodedFormat, aU.isInGammaSpace = UU.isInGammaSpace, aU.hasAlpha = UU.hasAlpha, aU.transcoderName = UU.transcoderName);
+         let EU = !0;
+         switch (UU.transcodedFormat) {
+           case 32856:
+             pU.type = 0, pU.format = 5;
+             break;
+           case 33321:
+             pU.type = 0, pU.format = 6;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L668-L669` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L283-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L283-L293) · [Before (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L668-L669)

```diff
-           case nx.HalfFloat:
-             Xm.getter = fm, Xm.inputSize = gm
+           case 33323:
+             pU.type = 0, pU.format = 7;
+             break;
+           default:
+             pU.format = UU.transcodedFormat, EU = !1
+         }
+         if (pU._gammaSpace = UU.isInGammaSpace, pU.generateMipMaps = UU.mipmaps.length > 1, pU.width = UU.mipmaps[0].width, pU.height = UU.mipmaps[0].height, UU.errors) throw new Error("KTX2 container - could not transcode the data. " + UU.errors);
+         for (let cU = 0; cU < UU.mipmaps.length; ++cU) {
+           const aU = UU.mipmaps[cU];
+           if (!aU || !aU.data) throw new Error("KTX2 container - could not transcode one of the image");
+           EU ? (pU.width = aU.width, pU.height = aU.height, this._engine._uploadDataToTextureDirectly(pU, aU.data, 0, cU, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(pU, UU.transcodedFormat, aU.width, aU.height, aU.data, 0, cU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L690-L714` → after: `L306-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L306-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L306-L417) · [Before (L690-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L690-L714)

```diff
-     function cx(mm, xm, Qm, am) {
-       const Xm = {
-         value: 0
-       };
-       for (let Om = 0; Om < mm.height / mm.scanlineBlockSize; Om++) {
-         const nm = km(Qm, am) - xm.dataWindow.yMin;
-         mm.size = om(Qm, am), mm.lines = nm + mm.scanlineBlockSize > mm.height ? mm.height - nm : mm.scanlineBlockSize;
-         const gm = mm.size < mm.lines * mm.bytesPerLine && mm.uncompress ? mm.uncompress(mm) : xx(mm);
-         am.value += mm.size;
-         for (let Qm = 0; Qm < mm.scanlineBlockSize; Qm++) {
-           const am = Om * mm.scanlineBlockSize,
-             nm = Qm + mm.scanOrder(am);
-           if (nm >= mm.height) continue;
-           const Ym = Qm * mm.bytesPerLine,
-             cm = (mm.height - 1 - nm) * mm.outLineWidth;
-           for (let Qm = 0; Qm < mm.channels; Qm++) {
- ... (9 more removed lines; see GitHub link above)
+     function KU(UU) {
+       switch (UU) {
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
+ ... (96 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L717` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L420) · [Before (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L717)

```diff
-         }
+         }), this._ktx2DecoderOptions = UU, UU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L719-L720` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L422) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L719-L720)

```diff
-     }
-     Yx.DefaultOutputType = nx.HalfFloat, Yx.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
+     };
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L725-L726` → after: `L427-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L427-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L427-L435) · [Before (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L725-L726)

```diff
-       loadCubeData(mm, xm, Qm, am, Xm) {
-         throw ".exr not supported in Cube."
+       loadCubeData(UU, pU, aU, EU) {
+         if (Array.isArray(UU)) return;
+         pU._invertVScale = !pU.invertY;
+         const XU = pU.KV(),
+           dU = new cU(UU, 6),
+           HU = KU(dU.glInternalFormat);
+         null !== HU ? (pU.format = HU, pU._useSRGBBuffer = XU._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = dU.glInternalFormat;
+         const sU = dU.numberOfMipmapLevels > 1 && pU.generateMipMaps;
+         XU._unpackFlipY(!0), dU.uploadLevels(pU, pU.generateMipMaps), pU.width = dU.pixelWidth, pU.height = dU.pixelHeight, XU._setCubeMapTextureParams(pU, sU, dU.numberOfMipmapLevels - 1), pU.isReady = !0, pU.onLoadedObservable.notifyObservers(pU), pU.onLoadedObservable.clear(), … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L728-L740` → after: `L437-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L437-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L437-L449) · [Before (L728-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L728-L740)

```diff
-       loadData(mm, xm, Qm) {
-         const Xm = new DataView(mm.buffer),
-           Om = {
-             value: 0
-           },
-           nm = Im(Xm, Om);
-         vx(nm, Xm, Om, Yx.DefaultOutputType).then((mm => {
-           cx(mm, nm, Xm, Om);
-           const am = nm.dataWindow.xMax - nm.dataWindow.xMin + 1,
-             gm = nm.dataWindow.yMax - nm.dataWindow.yMin + 1;
-           Qm(am, gm, xm.generateMipMaps, !1, (() => {
-             const Qm = xm.mD();
-             xm.format = nm.format, xm.type = mm.textureType, xm.invertY = !1, xm._gammaSpace = !nm.linearSpace, mm.byteArray && Qm._uploadDataToTextureDirectly(xm, mm.byteArray, 0, 0, void 0, !0)
+       loadData(UU, pU, aU, XU) {
+         if (cU.IsValid(UU)) {
+           pU._invertVScale = !pU.invertY;
+           const EU = new cU(UU, 1),
+             XU = KU(EU.glInternalFormat);
+           null !== XU ? (pU.format = XU, pU._useSRGBBuffer = pU.KV()._getUseSRGBBuffer(!0, !pU.generateMipMaps), pU._gammaSpace = !0) : pU.format = EU.glInternalFormat, aU(EU.pixelWidth, EU.pixelHeight, pU.generateMipMaps, !0, (() => {
+             EU.uploadLevels(pU, pU.generateMipMaps)
+           }), EU.isInvalid)
+         } else if (MU.IsValid(UU)) {
+           new MU(pU.KV())._uploadAsync(UU, pU, XU).then((() => {
+             aU(pU.width, pU.height, pU.generateMipMaps, !0, (() => {}), !1)
+           }), (UU => {
+             EU.b.Warn(`Failed to load KTX2 texture data: ${UU.message}`), aU(0, 0, !1, !1, (() => {}), !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/384.js` (Changed code · before: `L742-L770` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7bR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c826c2d664ddc5f0822628b20f01e341fa45b96e775d35c96d243ba3bf31ba7b) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/384.js#L451) · [Before (L742-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/384.js#L742-L770)

```diff
-         })).catch((mm => {
-           am.c.Error("Failed to load EXR texture: ", mm)
-         }))
-       }
-     }
-     async function yx(mm) {
-       const xm = new DataView(mm),
-         Qm = {
-           value: 0
-         },
-         Xm = Im(xm, Qm);
-       try {
-         const mm = await vx(Xm, xm, Qm, nx.Float);
-         return cx(mm, Xm, xm, Qm), mm.byteArray ? {
-           width: Xm.dataWindow.xMax - Xm.dataWindow.xMin + 1,
-           height: Xm.dataWindow.yMax - Xm.dataWindow.yMin + 1,
- ... (13 more removed lines; see GitHub link above)
+         } else EU.b.Error("texture missing KTX identifier"), aU(0, 0, !1, !1, (() => {}), !0)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/385.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/385.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/385.js#L4-L6)

```diff
-   55658: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => nm
+   56247: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       _TGATextureLoader: () => HU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L8-L11` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L8-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L86) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/385.js#L8-L11)

```diff
-     var am = Qm(43758);
-     const Xm = "bakedVertexAnimation",
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     var EU = aU(44317);
+ 
+     function cU(UU) {
+       let pU = 0;
+       return {
+         id_length: UU[pU++],
+         colormap_type: UU[pU++],
+         image_type: UU[pU++],
+         colormap_index: UU[pU++] | UU[pU++] << 8,
+         colormap_length: UU[pU++] | UU[pU++] << 8,
+         colormap_size: UU[pU++],
+         origin: [UU[pU++] | UU[pU++] << 8, UU[pU++] | UU[pU++] << 8],
+         width: UU[pU++] | UU[pU++] << 8,
+         height: UU[pU++] | UU[pU++] << 8,
+         pixel_size: UU[pU++],
+         flags: UU[17]
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L13-L236` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L88-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/385.js#L88-L99) · [Before (L13-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/385.js#L13-L236)

```diff
-       name: Xm,
-       shader: Om
-     }
-   },
-   55609: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "bakedVertexAnimationDeclaration",
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
- ... (208 more removed lines; see GitHub link above)
+       GetTGAHeader: cU,
+       UploadContent: XU,
+       _getImageData8bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+         const hU = aU,
+           DU = pU,
+           vU = UU.width,
+           AU = UU.height;
+         let nU, MU, KU, VU = 0;
+         const bU = new Uint8Array(vU * AU * 4);
+         for (KU = EU; KU !== XU; KU += cU)
+           for (MU = dU; MU !== sU; MU += HU, VU++) nU = hU[VU], bU[4 * (MU + vU * KU) + 3] = 255, bU[4 * (MU + vU * KU) + 2] = DU[3 * nU + 0], bU[4 * (MU + vU * KU) + 1] = DU[3 * nU + 1], bU[4 * (MU + vU * KU) + 0] = DU[3 * nU + 2];
+         return bU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L238-L243` → after: `L101-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L101-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/385.js#L101-L156) · [Before (L238-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/385.js#L238-L243)

```diff
-       gm = "defaultVertexDeclaration",
-       Ym = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
-     const cm = {
-       name: gm,
-       shader: Ym
+       _getImageData16bits: function(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+         const hU = aU,
+           DU = UU.width,
+           vU = UU.height;
+         let AU, nU, MU, KU = 0;
+         const VU = new Uint8Array(DU * vU * 4);
+         for (MU = EU; MU !== XU; MU += cU)
+           for (nU = dU; nU !== sU; nU += HU, KU += 2) {
+             AU = hU[KU + 0] + (hU[KU + 1] << 8);
+             const UU = 255 * ((31744 & AU) >> 10) / 31 | 0,
+               pU = 255 * ((992 & AU) >> 5) / 31 | 0,
+               aU = 255 * (31 & AU) / 31 | 0;
+             VU[4 * (nU + DU * MU) + 0] = UU, VU[4 * (nU + DU * MU) + 1] = pU, VU[4 * (nU + DU * MU) + 2] = aU, VU[4 * (nU + DU * MU) + 3] = 32768 & AU ? 0 : 255
+           }
+         return VU
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/385.js` (Changed code · before: `L245-L388` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-de380cedd7dd937f0ce03bc11acb906447ae23e701678980e59c30a96f477703) · [After (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/385.js#L158-L171) · [Before (L245-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/385.js#L245-L388)

```diff
-     var Km = Qm(55580),
-       ym = Qm(55587),
-       em = Qm(55594);
-     const Fm = "uvAttributeDeclaration",
-       bm = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
-     am.d.IncludesShadersStore[Fm] || (am.d.IncludesShadersStore[Fm] = bm);
-     const Vm = {
-       name: Fm,
-       shader: bm
-     };
-     var Dm = Qm(55600),
-       um = Qm(55602),
-       Pm = Qm(55609),
-       tm = Qm(55615);
-     const Jm = "prePassVertexDeclaration",
-       Am = "#ifdef PREPASS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vec3 vPosition;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vec3 vViewPos;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying float vNormViewDepth;\n#endif\n#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY … [truncated]
- ... (128 more removed lines; see GitHub link above)
+     class HU {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(UU, pU, aU) {
+         const EU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
+           dU = cU(EU);
+         aU(dU.width, dU.height, pU.generateMipMaps, !1, (() => {
+           XU(pU, EU)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/386.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/386.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L135` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/386.js#L4) · [Before (L4-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/386.js#L4-L135)

```diff
-   55701: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "clipPlaneFragment",
-       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55686: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm
- ... (116 more removed lines; see GitHub link above)
+   56255: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L137` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/386.js#L6-L7) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/386.js#L137)

```diff
-       defaultPixelShader: () => Wx
+       ReadExrDataAsync: () => Ip,
+       _ExrTextureLoader: () => Pp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/386.js` (Changed code · before: `L139-L339` → after: `L9-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-85ddbb5c8dcecf97483550c985fe9634b1bf2b0dc35b7b826154a2e62b065d9e) · [After (L9-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/386.js#L9-L808) · [Before (L139-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/386.js#L139-L339)

```diff
-     var am = Qm(43758);
-     const Xm = "decalFragmentDeclaration",
-       Om = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-         name: Xm,
-         shader: Om
-       },
-       gm = "defaultFragmentDeclaration",
-       Ym = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     am.d.IncludesShadersStore[gm] || (am.d.IncludesShadersStore[gm] = Ym);
-     const cm = {
-       name: gm,
-       shader: Ym
-     };
-     var Km = Qm(55580),
- ... (185 more removed lines; see GitHub link above)
+     var EU = aU(44317),
+       cU = aU(44477),
+       XU = aU(44557);
+     const dU = 4,
+       HU = 4,
+       sU = 1,
+       hU = 2,
+       DU = 8,
+       vU = 65536,
+       AU = vU >> 3,
+       nU = 14,
+       MU = 65537,
+       KU = 1 << nU,
+       VU = KU - 1,
+       bU = 59,
+       CU = 63,
+ ... (784 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/387.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/387.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358)

#### 1. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/387.js#L4-L17) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/387.js#L4)

```diff
-   55600: (mm, xm, Qm) => {
+   56343: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimation",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56295: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L8` → after: `L21-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L21-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/387.js#L21-L126) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/387.js#L8)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimationDeclaration",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56292: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bonesDeclaration",
+       XU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L11-L17` → after: `L129-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L129-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/387.js#L129-L226) · [Before (L11-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/387.js#L11-L17)

```diff
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   66727: (mm, xm, Qm) => {
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56303: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "instancesDeclaration",
+       XU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (82 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/387.js` (Changed code · before: `L19-L27` → after: `L228-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-bbed0cd75350073ed4cc8d514e3fc003c0ebee9e0ea9d5156357fdcb6a698358) · [After (L228-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/387.js#L228-L385) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/387.js#L19-L27)

```diff
-       rgbdDecodePixelShader: () => Ym
-     });
-     var am = Qm(43758),
-       Xm = Qm(55600);
-     const Om = "rgbdDecodePixelShader",
-       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     am.d.ShadersStore[Om] || (am.d.ShadersStore[Om] = nm);
-     const gm = [Xm.c];
-     for (const cm of gm) am.d.IncludesShadersStore[cm.name] || (am.d.IncludesShadersStore[cm.name] = cm.shader);
+       defaultVertexShader: () => Zp
+     });
+     var EU = aU(44324);
+     const cU = "decalVertexDeclaration",
+       XU = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+         name: cU,
+         shader: XU
+       },
+       HU = "defaultVertexDeclaration",
+       sU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     EU.e.IncludesShadersStore[HU] || (EU.e.IncludesShadersStore[HU] = sU);
+     const hU = {
+       name: HU,
+       shader: sU
+ ... (142 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/388.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/388.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L4)

```diff
-   55600: (mm, xm, Qm) => {
+   56392: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L6` → after: `L6-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L6-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L6-L59) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L6)

```diff
-       c: () => nm
+       e: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "clipPlaneFragment",
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56377: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+ ... (38 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L8` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L61-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L61-L74) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L8)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
+     const cU = "fogFragmentDeclaration",
+       XU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56290: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L11` → after: `L77-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L77-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L77-L103) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L11)

```diff
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56329: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "logDepthDeclaration",
+       XU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L109-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L109-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L109-L135) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L17)

```diff
-   66739: (mm, xm, Qm) => {
+   56276: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "meshUboDeclaration",
+       XU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56267: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/388.js` (Changed code · before: `L19-L27` → after: `L137-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1b18d8db289535a11573968e2caeb8db51d1225995a344ea288dc19d1d7d1ff3) · [After (L137-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/388.js#L137-L336) · [Before (L19-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/388.js#L19-L27)

```diff
-       rgbdEncodePixelShader: () => Ym
-     });
-     var am = Qm(43758),
-       Xm = Qm(55600);
-     const Om = "rgbdEncodePixelShader",
-       nm = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     am.d.ShadersStore[Om] || (am.d.ShadersStore[Om] = nm);
-     const gm = [Xm.c];
-     for (const cm of gm) am.d.IncludesShadersStore[cm.name] || (am.d.IncludesShadersStore[cm.name] = cm.shader);
+       defaultPixelShader: () => Jp
+     });
+     var EU = aU(44324);
+     const cU = "decalFragmentDeclaration",
+       XU = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
+     const dU = {
+         name: cU,
+         shader: XU
+       },
+       HU = "defaultFragmentDeclaration",
+       sU = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     EU.e.IncludesShadersStore[HU] || (EU.e.IncludesShadersStore[HU] = sU);
+     const hU = {
+       name: HU,
+       shader: sU
+ ... (184 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/389.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/389.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/389.js#L4)

```diff
-   55658: (mm, xm, Qm) => {
+   56290: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/389.js#L8-L11)

```diff
-     var am = Qm(43758);
-     const Xm = "bakedVertexAnimation",
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/389.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/389.js#L17-L19)

```diff
-   55609: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm
+   67618: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdDecodePixelShader: () => sU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/389.js` (Changed code · before: `L21-L167` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3bcb84effecda5ab47139460f5cb2c01aa94fe6ecde266bf4a273aec2ac755e1) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/389.js#L21-L27) · [Before (L21-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/389.js#L21-L167)

```diff
-     var am = Qm(43758);
-     const Xm = "bakedVertexAnimationDeclaration",
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55602: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "bonesDeclaration",
-       Om = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
- ... (131 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56290);
+     const XU = "rgbdDecodePixelShader",
+       dU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     EU.e.ShadersStore[XU] || (EU.e.ShadersStore[XU] = dU);
+     const HU = [cU.d];
+     for (const hU of HU) EU.e.IncludesShadersStore[hU.name] || (EU.e.IncludesShadersStore[hU.name] = hU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/390.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/390.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/390.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/390.js#L4)

```diff
-   55701: (mm, xm, Qm) => {
+   56290: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/390.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/390.js#L6)

```diff
-       e: () => nm
+       d: () => dU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/390.js#L8-L11)

```diff
-     var am = Qm(43758);
-     const Xm = "clipPlaneFragment",
-       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
+     var EU = aU(44324);
+     const cU = "helperFunctions",
+       XU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/390.js#L17-L19) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/390.js#L17-L19)

```diff
-   55686: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm
+   67634: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       rgbdEncodePixelShader: () => sU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L69` → after: `L21-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-590987ee7b5a7f5f8f5495bc1fb1fafa0bf91f8f2e379b8afe5476b273487ce2) · [After (L21-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L27) · [Before (L21-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/390.js#L21-L69)

```diff
-     var am = Qm(43758);
-     const Xm = "clipPlaneFragmentDeclaration",
-       Om = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     am.d.IncludesShadersStore[Xm] || (am.d.IncludesShadersStore[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55707: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "fogFragment",
-       Om = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
- ... (33 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56290);
+     const XU = "rgbdEncodePixelShader",
+       dU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
+     EU.e.ShadersStore[XU] || (EU.e.ShadersStore[XU] = dU);
+     const HU = [cU.d];
+     for (const hU of HU) EU.e.IncludesShadersStore[hU.name] || (EU.e.IncludesShadersStore[hU.name] = hU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/391.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/391.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L4)

```diff
-   55809: (mm, xm, Qm) => {
+   56343: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L8)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L10-L11)

```diff
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L17)

```diff
-   55765: (mm, xm, Qm) => {
+   56295: (UU, pU, aU) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L21)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L23-L24) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L23-L24)

```diff
-       Om = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform bakedVertexAnimationTime: f32;uniform bakedVertexAnimationSettings: vec4<f32>;var bakedVertexAnimationTexture : texture_2d<f32>;\n#ifdef INSTANCES\nattribute bakedVertexAnimationSettingsInstanced : vec4<f32>;\n#endif\nfn  … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L30)

```diff
-   55756: (mm, xm, Qm) => {
+   56292: (UU, pU, aU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L32)

```diff
-       e: () => nm
+       c: () => dU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L34)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L36-L37)

```diff
-       Om = "#if NUM_BONE_INFLUENCERS>0\n#ifndef USE_VERTEX_PULLING\nattribute matricesIndices : vec4f;attribute matricesWeights : vec4f;\n#if NUM_BONE_INFLUENCERS>4\nattribute matricesIndicesExtra : vec4f;attribute matricesWeightsExtra : vec4f;\n#endif\n#endif\n#ifndef BAKED_VERT … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L43)

```diff
-   55801: (mm, xm, Qm) => {
+   56338: (UU, pU, aU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L45)

```diff
-       c: () => nm
+       b: () => dU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L47)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L49-L50` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L49-L50) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L49-L50)

```diff
-       Om = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nvar influence : mat4x4<f32>;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,vertexInputs.matricesIndices[0])*vertexInputs.matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluenc … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L56) · [Before (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L56)

```diff
-   55812: (mm, xm, Qm) => {
+   56346: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L58)

```diff
-       b: () => nm
+       e: () => dU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L60)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L62-L63` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L62-L63) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L62-L63)

```diff
-       Om = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L69) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L69)

```diff
-   55775: (mm, xm, Qm) => {
+   56319: (UU, pU, aU) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L71)

```diff
-       e: () => nm
+       d: () => dU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L73)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L75-L76` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L75-L76) · [Before (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L75-L76)

```diff
-       Om = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L82) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L82)

```diff
-   55740: (mm, xm, Qm) => {
+   56354: (UU, pU, aU) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L84-L98` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L84) · [Before (L84-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L84-L98)

```diff
-       c: () => nm
-     });
-     var am = Qm(43758);
-     Qm(55723), Qm(55732);
-     const Xm = "defaultUboDeclaration",
-       Om = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55816: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => nm
+       b: () => dU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L100` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L86) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L100)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L102-L103` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L88-L89) · [Before (L102-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L102-L103)

```diff
-       Om = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L109` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L95) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L109)

```diff
-   55777: (mm, xm, Qm) => {
+   56325: (UU, pU, aU) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L111` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L97) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L111)

```diff
-       e: () => nm
+       c: () => dU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L113` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L99) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L113)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L115-L116` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L101-L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L101-L102) · [Before (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L115-L116)

```diff
-       Om = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L122` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L108) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L122)

```diff
-   55748: (mm, xm, Qm) => {
+   56303: (UU, pU, aU) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L124-L137` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L110) · [Before (L124-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L124-L137)

```diff
-       e: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "helperFunctions",
-       Om = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55768: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => nm
+       d: () => dU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L139` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L112) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L139)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L141-L142` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L114-L115) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L141-L142)

```diff
-       Om = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L148` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L121) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L148)

```diff
-   55793: (mm, xm, Qm) => {
+   56333: (UU, pU, aU) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L150` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L123) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L150)

```diff
-       e: () => nm
+       b: () => dU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L152` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L125) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L152)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L154-L155` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L127-L128) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L154-L155)

```diff
-       Om = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L161` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L134) · [Before (L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L161)

```diff
-   55785: (mm, xm, Qm) => {
+   56363: (UU, pU, aU) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L165-L217` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L138) · [Before (L165-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L165-L217)

```diff
-     var am = Qm(43758);
-     const Xm = "logDepthDeclaration",
-       Om = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55772: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "mainUVVaryingDeclaration",
-       Om = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
- ... (37 more removed lines; see GitHub link above)
+     var EU = aU(44324);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L219-L220` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L140-L141) · [Before (L219-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L219-L220)

```diff
-       Om = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L226` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L147) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L226)

```diff
-   55715: (mm, xm, Qm) => {
+   56561: (UU, pU, aU) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/391.js` (Changed code · before: `L228-L378` → after: `L149-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fc2fa7cf5787f7b68eb33dd14be729956504c25d199f1672f8c3e2aa16abfee0) · [After (L149-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/391.js#L149-L167) · [Before (L228-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/391.js#L228-L378)

```diff
-       defaultVertexShaderWGSL: () => Tx
-     });
-     var am = Qm(43758),
-       Xm = Qm(55723),
-       Om = Qm(55732),
-       nm = Qm(55740);
-     const gm = "uvAttributeDeclaration",
-       Ym = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     am.d.IncludesShadersStoreWGSL[gm] || (am.d.IncludesShadersStoreWGSL[gm] = Ym);
-     const cm = {
-       name: gm,
-       shader: Ym
-     };
-     var Km = Qm(55748),
-       ym = Qm(55756),
-       em = Qm(55765),
- ... (135 more removed lines; see GitHub link above)
+       colorVertexShader: () => CU
+     });
+     var EU = aU(44324),
+       cU = aU(56292),
+       XU = aU(56295),
+       dU = aU(56319),
+       HU = aU(56325),
+       sU = aU(56303),
+       hU = aU(56333),
+       DU = aU(56338),
+       vU = aU(56343),
+       AU = aU(56346),
+       nU = aU(56354),
+       MU = aU(56363);
+     const KU = "colorVertexShader",
+       VU = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/392.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/392.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610)

#### 1. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L4)

```diff
-   55843: (mm, xm, Qm) => {
+   56392: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L6)

```diff
-       d: () => nm
+       e: () => dU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L8)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L10-L11) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L10-L11)

```diff
-       Om = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L17)

```diff
-   55831: (mm, xm, Qm) => {
+   56377: (UU, pU, aU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L19)

```diff
-       d: () => nm
+       b: () => dU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L21)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L23-L38` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L23-L24) · [Before (L23-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L23-L38)

```diff
-       Om = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55740: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm
-     });
-     var am = Qm(43758);
-     Qm(55723), Qm(55732);
-     const Xm = "defaultUboDeclaration",
-       Om = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L44` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L30) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L44)

```diff
-   55850: (mm, xm, Qm) => {
+   56396: (UU, pU, aU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L46` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L32) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L46)

```diff
-       c: () => nm
+       e: () => dU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L48` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L34) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L48)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L50-L51` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L36-L37) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L50-L51)

```diff
-       Om = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
+       XU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L57-L70` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L43) · [Before (L57-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L57-L70)

```diff
-   55838: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "fogFragmentDeclaration",
-       Om = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55748: (mm, xm, Qm) => {
+   56383: (UU, pU, aU) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L74-L129` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L47-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L47-L50) · [Before (L74-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L74-L129)

```diff
-     var am = Qm(43758);
-     const Xm = "helperFunctions",
-       Om = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     am.d.IncludesShadersStoreWGSL[Xm] || (am.d.IncludesShadersStoreWGSL[Xm] = Om);
-     const nm = {
-       name: Xm,
-       shader: Om
-     }
-   },
-   55785: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => nm
-     });
-     var am = Qm(43758);
-     const Xm = "logDepthDeclaration",
-       Om = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
- ... (40 more removed lines; see GitHub link above)
+     var EU = aU(44324);
+     const cU = "fogFragmentDeclaration",
+       XU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     EU.e.IncludesShadersStore[cU] || (EU.e.IncludesShadersStore[cU] = XU);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L56) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L135)

```diff
-   55826: (mm, xm, Qm) => {
+   56570: (UU, pU, aU) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L137` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L58) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L137)

```diff
-       defaultPixelShaderWGSL: () => lx
+       colorPixelShader: () => vU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/392.js` (Changed code · before: `L139-L329` → after: `L60-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ae5e25c927d084e5cc1f04b3a66429d581d057d515b0febf4ebd6893b9290610) · [After (L60-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/392.js#L60-L69) · [Before (L139-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/392.js#L139-L329)

```diff
-     var am = Qm(43758),
-       Xm = Qm(55723),
-       Om = Qm(55732),
-       nm = Qm(55740);
-     const gm = "objectIdFunctions",
-       Ym = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     am.d.IncludesShadersStoreWGSL[gm] || (am.d.IncludesShadersStoreWGSL[gm] = Ym);
-     const cm = {
-         name: gm,
-         shader: Ym
-       },
-       Km = "prePassDeclaration",
-       ym = "#ifdef PREPASS\n#ifndef PREPASS_CUSTOM_VARYINGS\n#ifdef PREPASS_LOCAL_POSITION\nvarying vPosition : vec3f;\n#endif\n#ifdef PREPASS_DEPTH\nvarying vViewPos: vec3f;\n#endif\n#ifdef PREPASS_NORMALIZED_VIEW_DEPTH\nvarying vNormViewDepth: f32;\n#endif\n#if (defined(PREPASS … [truncated]
-     am.d.IncludesShadersStoreWGSL[Km] || (am.d.IncludesShadersStoreWGSL[Km] = ym);
-     const em = {
-         name: Km,
- ... (175 more removed lines; see GitHub link above)
+     var EU = aU(44324),
+       cU = aU(56377),
+       XU = aU(56383),
+       dU = aU(56392),
+       HU = aU(56396);
+     const sU = "colorPixelShader",
+       hU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     EU.e.ShadersStore[sU] || (EU.e.ShadersStore[sU] = hU);
+     const DU = [cU.b, XU.e, dU.e, HU.e];
+     for (const AU of DU) EU.e.IncludesShadersStore[AU.name] || (EU.e.IncludesShadersStore[AU.name] = AU.shader);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/393.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/393.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L4-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/393.js#L4-L122) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/393.js#L4)

```diff
-   55748: (mm, xm, Qm) => {
+   56485: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => dU
+     });
+     var EU = aU(44324);
+     const cU = "bakedVertexAnimation",
+       XU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
+     EU.e.IncludesShadersStoreWGSL[cU] || (EU.e.IncludesShadersStoreWGSL[cU] = XU);
+     const dU = {
+       name: cU,
+       shader: XU
+     }
+   },
+   56430: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => dU
+ ... (103 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/393.js` (Changed code · before: `L8` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2aR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d4a8410082d828caff5c447c296b3a23798afd0e599c853f90a945c4a13a1e2a) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/393.js#L126) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/393.js#L8)

```diff
-     var am = Qm(43758);
+     var EU = aU(44324);
```
