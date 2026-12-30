# Changed — Bundle Modifications Report (Part 113 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `113 / 182` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 112](part-112.md) · [Part 114 →](part-114.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (595 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 53. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1206-L1210` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L552-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L552-L554) · [Before (L1206-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1206-L1210)

```diff
-         rawColon(hh) {
-           let bh;
-           return hh.walkDecls((hh => {
-             if ("undefined" !== typeof hh.raws.between) return bh = hh.raws.between.replace(/[^\s:]/g, ""), !1
-           })), bh
+         set mode(mm) {
+           this._mode = mm;
+           for (const xm of this._rigCameras) xm.mode = mm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1212-L1216` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L556-L557) · [Before (L1212-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1212-L1216)

```diff
-         rawEmptyBody(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if (hh.nodes && 0 === hh.nodes.length && (bh = hh.raws.after, "undefined" !== typeof bh)) return !1
-           })), bh
+         get mode() {
+           return this._mode
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1218-L1227` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L559-L560) · [Before (L1218-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1218-L1227)

```diff
-         rawIndent(hh) {
-           if (hh.raws.indent) return hh.raws.indent;
-           let bh;
-           return hh.walk((Bh => {
-             let xh = Bh.parent;
-             if (xh && xh !== hh && xh.parent && xh.parent === hh && "undefined" !== typeof Bh.raws.before) {
-               let hh = Bh.raws.before.split("\n");
-               return bh = hh[hh.length - 1], bh = bh.replace(/\S/g, ""), !1
-             }
-           })), bh
+         get hasMoved() {
+           return this._hasMoved
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1229-L1233` → after: `L562-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L562-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L562-L564) · [Before (L1229-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1229-L1233)

```diff
-         rawSemicolon(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if (hh.nodes && hh.nodes.length && "decl" === hh.last.type && (bh = hh.raws.semicolon, "undefined" !== typeof bh)) return !1
-           })), bh
+         constructor(xm, Qm, Xm) {
+           let Ym = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+           (0, Fm.c)(), super(xm, Xm, !1), this.inputs = (0, am.j)(this, hm), this._position = (0, am.j)(this, Um, gm.n.Zero()), this._upVector = ((0, am.j)(this, Nm), (0, am.j)(this, wm, gm.n.Up())), this.oblique = ((0, am.j)(this, Im), null), this._orthoLeft = null, this._orthoR … [truncated]
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1235-L1238` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L566-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L566-L567) · [Before (L1235-L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1235-L1238)

```diff
-         rawValue(hh, bh) {
-           let Bh = hh[bh],
-             xh = hh.raws[bh];
-           return xh && xh.value === Bh ? xh.raw : Bh
+         storeState() {
+           return this._stateStored = !0, this._storedFov = this.fov, this
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1240-L1241` → after: `L569-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L569-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L569-L570) · [Before (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1240-L1241)

```diff
-         root(hh) {
-           this.body(hh), hh.raws.after && this.builder(hh.raws.after)
+         hasStateStored() {
+           return !!this._stateStored
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1243-L1244` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L572-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L572-L573) · [Before (L1243-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1243-L1244)

```diff
-         rule(hh) {
-           this.block(hh, this.rawValue(hh, "selector")), hh.raws.ownSemicolon && this.builder(hh.raws.ownSemicolon, hh, "end")
+         _restoreStateValues() {
+           return !!this._stateStored && (this.fov = this._storedFov, !0)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1246-L1248` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L575-L576) · [Before (L1246-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1246-L1248)

```diff
-         stringify(hh, bh) {
-           if (!this[hh.type]) throw new Error("Unknown AST node type " + hh.type + ". Maybe you need to change PostCSS stringifier.");
-           this[hh.type](hh, bh)
+         restoreState() {
+           return !!this._restoreStateValues() && (this.onRestoreStateObservable.notifyObservers(this), !0)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1250-L1280` → after: `L578-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L578-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L578-L579) · [Before (L1250-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1250-L1280)

```diff
-       }
-       return Cb = bh, bh.default = bh, Cb
-     }
- 
-     function QB() {
-       if (Qb) return Yb;
-       Qb = 1;
-       let hh = YB();
- 
-       function bh(bh, Bh) {
-         new hh(Bh).stringify(bh)
-       }
-       return Yb = bh, bh.default = bh, Yb
-     }
- 
-     function LB() {
- ... (15 more removed lines; see GitHub link above)
+         getClassName() {
+           return "uF"
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1282-L1298` → after: `L581-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L581-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L581-L584) · [Before (L1282-L1298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1282-L1298)

```diff
-         return Bh
-       }
-       class Oh {
-         constructor() {
-           let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[hh] = !1, this[bh] = !0;
-           for (let hh in Bh)
-             if ("nodes" === hh) {
-               this.nodes = [];
-               for (let bh of Bh[hh]) "function" === typeof bh.clone ? this.append(bh.clone()) : this.append(bh)
-             } else this[hh] = Bh[hh]
-         }
-         addToError(hh) {
-           if (hh.postcssNode = this, hh.stack && this.source && /\n\s{4}at /.test(hh.stack)) {
-             let bh = this.source;
-             hh.stack = hh.stack.replace(/\n\s{4}at /, `$&${bh.input.from}:${bh.start.line}:${bh.start.column}$&`)
- ... (1 more removed lines; see GitHub link above)
+         toString(mm) {
+           let xm = "Name: " + this.name;
+           if (xm += ", type: " + this.getClassName(), this.animations)
+             for (let Qm = 0; Qm < this.animations.length; Qm++) xm += ", animation[0]: " + this.animations[Qm].toString(mm);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1301-L1302` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L587-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L587-L589) · [Before (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1301-L1302)

```diff
-         after(hh) {
-           return this.parent.insertAfter(this, hh), this
+         applyVerticalCorrection() {
+           const mm = this.absoluteRotation.toEulerAngles();
+           this.projectionPlaneTilt = this._scene.useRightHandedSystem ? -mm.x : mm.x
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1304-L1307` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L591-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L591-L592) · [Before (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1304-L1307)

```diff
-         assign() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           for (let bh in hh) this[bh] = hh[bh];
-           return this
+         get globalPosition() {
+           return this._globalPosition
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1309-L1310` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L594-L595) · [Before (L1309-L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1309-L1310)

```diff
-         before(hh) {
-           return this.parent.insertBefore(this, hh), this
+         getActiveMeshes() {
+           return this._activeMeshes
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1312-L1313` → after: `L597-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L597-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L597-L598) · [Before (L1312-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1312-L1313)

```diff
-         cleanRaws(hh) {
-           delete this.raws.before, delete this.raws.after, hh || delete this.raws.between
+         isActiveMesh(mm) {
+           return -1 !== this._activeMeshes.indexOf(mm)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1315-L1319` → after: `L600-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L600-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L600-L605) · [Before (L1315-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1315-L1319)

```diff
-         clone() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             bh = kh(this);
-           for (let Bh in hh) bh[Bh] = hh[Bh];
-           return bh
+         isReady() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           if (mm)
+             for (const xm of this._postProcesses)
+               if (xm && !xm.isReady()) return !1;
+           return super.isReady(mm)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1321-L1346` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L607-L608) · [Before (L1321-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1321-L1346)

```diff
-         cloneAfter() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             bh = this.clone(hh);
-           return this.parent.insertAfter(this, bh), bh
-         }
-         cloneBefore() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-             bh = this.clone(hh);
-           return this.parent.insertBefore(this, bh), bh
-         }
-         error(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.source) {
-             let {
-               end: Bh,
-               start: xh
- ... (10 more removed lines; see GitHub link above)
+         _initCache() {
+           super._initCache(), this._cache.position = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.upVector = new gm.n(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE), this._cache.mode = void 0, this._cache.minZ = void 0, this._cache.maxZ = voi … [truncated]
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1348-L1352` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L610-L611) · [Before (L1348-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1348-L1352)

```diff
-         getProxyProcessor() {
-           return {
-             get: (hh, bh) => "proxyOf" === bh ? hh : "root" === bh ? () => hh.root().toProxy() : hh[bh],
-             set: (hh, bh, Bh) => (hh[bh] === Bh || (hh[bh] = Bh, "prop" !== bh && "value" !== bh && "name" !== bh && "params" !== bh && "important" !== bh && "text" !== bh || hh.markDirty()), !0)
-           }
+         _updateCache(mm) {
+           mm || super._updateCache(), this._cache.position.Dmm(this.position), this._cache.upVector.Dmm(this.upVector)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1354-L1359` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L613-L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L613-L614) · [Before (L1354-L1359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1354-L1359)

```diff
-         markDirty() {
-           if (this[hh]) {
-             this[hh] = !1;
-             let bh = this;
-             for (; bh = bh.parent;) bh[hh] = !1
-           }
+         _isSynchronized() {
+           return this._isSynchronizedViewMatrix() && this._isSynchronizedProjectionMatrix()
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1361-L1364` → after: `L616-L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L616-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L616-L617) · [Before (L1361-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1361-L1364)

```diff
-         next() {
-           if (!this.parent) return;
-           let hh = this.parent.index(this);
-           return this.parent.nodes[hh + 1]
+         _isSynchronizedViewMatrix() {
+           return !!super._isSynchronized() && (this._cache.position.equals(this.position) && this._cache.upVector.equals(this.upVector) && this.isSynchronizedWithParent())
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1366-L1372` → after: `L619-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L619-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L619-L624) · [Before (L1366-L1372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1366-L1372)

```diff
-         positionBy(hh, bh) {
-           let Bh = this.source.start;
-           if (hh.index) Bh = this.positionInside(hh.index, bh);
-           else if (hh.word) {
-             let xh = (bh = this.toString()).indexOf(hh.word); - 1 !== xh && (Bh = this.positionInside(xh, bh))
-           }
-           return Bh
+         _isSynchronizedProjectionMatrix() {
+           const xm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           let Qm = this._cache.mode === this.mode && this._cache.minZ === this.minZ && this._cache.maxZ === xm;
+           if (!Qm) return !1;
+           const am = this.mD();
+           return this.mode === mm.PERSPECTIVE_CAMERA ? Qm = this._cache.fov === this.fov && this._cache.fovMode === this.fovMode && this._cache.aspectRatio === am.getAspectRatio(this) && this._cache.projectionPlaneTilt === this.projectionPlaneTilt : (Qm = this._cache.orthoLeft == … [truncated]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1374-L1417` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L626-L629) · [Before (L1374-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1374-L1417)

```diff
-         positionInside(hh, bh) {
-           let Bh = bh || this.toString(),
-             xh = this.source.start.column,
-             Vh = this.source.start.line;
-           for (let kh = 0; kh < hh; kh++) "\n" === Bh[kh] ? (xh = 1, Vh += 1) : xh += 1;
-           return {
-             column: xh,
-             line: Vh
-           }
-         }
-         prev() {
-           if (!this.parent) return;
-           let hh = this.parent.index(this);
-           return this.parent.nodes[hh - 1]
-         }
-         rangeBy(hh) {
- ... (28 more removed lines; see GitHub link above)
+         attachControl(mm, xm) {}
+         detachControl(mm) {}
+         update() {
+           this._hasMoved = !1, this._checkInputs(), this.cameraRigMode !== mm.RIG_MODE_NONE && this._updateRigCameras(), this.getViewMatrix(), this.getProjectionMatrix()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1419-L1420` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L631-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L631-L632) · [Before (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1419-L1420)

```diff
-         raw(hh, bh) {
-           return (new xh).raw(this, hh, bh)
+         _checkInputs() {
+           this.onAfterCheckInputsObservable.notifyObservers(this)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1422-L1423` → after: `L634-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L634-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L634-L635) · [Before (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1422-L1423)

```diff
-         remove() {
-           return this.parent && this.parent.removeChild(this), this.parent = void 0, this
+         get rigCameras() {
+           return this._rigCameras
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1425-L1433` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L637-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L637-L638) · [Before (L1425-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1425-L1433)

```diff
-         replaceWith() {
-           if (this.parent) {
-             let xh = this,
-               Vh = !1;
-             for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-             for (let hh of bh) hh === this ? Vh = !0 : Vh ? (this.parent.insertAfter(xh, hh), xh = hh) : this.parent.insertBefore(xh, hh);
-             Vh || this.remove()
-           }
-           return this
+         get rigPostProcess() {
+           return this._rigPostProcess
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1435-L1438` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L640-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L640-L643) · [Before (L1435-L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1435-L1438)

```diff
-         root() {
-           let hh = this;
-           for (; hh.parent && "document" !== hh.parent.type;) hh = hh.parent;
-           return hh
+         _getFirstPostProcess() {
+           for (let mm = 0; mm < this._postProcesses.length; mm++)
+             if (null !== this._postProcesses[mm]) return this._postProcesses[mm];
+           return null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1440-L1463` → after: `L645-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L645-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L645-L654) · [Before (L1440-L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1440-L1463)

```diff
-         toJSON(hh, bh) {
-           let Bh = {},
-             xh = null == bh;
-           bh = bh || new Map;
-           let Vh = 0;
-           for (let kh in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, kh)) continue;
-             if ("parent" === kh || "proxyCache" === kh) continue;
-             let hh = this[kh];
-             if (Array.isArray(hh)) Bh[kh] = hh.map((hh => "object" === typeof hh && hh.toJSON ? hh.toJSON(null, bh) : hh));
-             else if ("object" === typeof hh && hh.toJSON) Bh[kh] = hh.toJSON(null, bh);
-             else if ("source" === kh) {
-               let xh = bh.get(hh.input);
-               null == xh && (xh = Vh, bh.set(hh.input, Vh), Vh++), Bh[kh] = {
-                 end: hh.end,
-                 inputId: xh,
- ... (8 more removed lines; see GitHub link above)
+         _cascadePostProcessesToRigCams() {
+           const mm = this._getFirstPostProcess();
+           mm && mm.markTextureDirty();
+           for (let xm = 0, Qm = this._rigCameras.length; xm < Qm; xm++) {
+             const mm = this._rigCameras[xm],
+               Qm = mm._rigPostProcess;
+             if (Qm) {
+               "pass" === Qm.getEffectName() && (mm.isIntermediate = 0 === this._postProcesses.length), mm._postProcesses = this._postProcesses.slice(0).concat(Qm), Qm.markTextureDirty()
+             } else mm._postProcesses = this._postProcesses.slice(0)
+           }
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1465-L1471` → after: `L656-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L656-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L656-L658) · [Before (L1465-L1471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1465-L1471)

```diff
-         toString() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh;
-           hh.stringify && (hh = hh.stringify);
-           let bh = "";
-           return hh(this, (hh => {
-             bh += hh
-           })), bh
+         attachPostProcess(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           return !mm.isReusable() && this._postProcesses.indexOf(mm) > -1 ? (cm.c.Error("You're trying to reuse a post process not defined as reusable."), 0) : (null == xm || xm < 0 ? this._postProcesses.push(mm) : null === this._postProcesses[xm] ? this._postProcesses[xm] = mm : … [truncated]
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1473-L1478` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L660-L661) · [Before (L1473-L1478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1473-L1478)

```diff
-         warn(hh, bh, Bh) {
-           let xh = {
-             node: this
-           };
-           for (let Vh in Bh) xh[Vh] = Bh[Vh];
-           return hh.warn(bh, xh)
+         detachPostProcess(mm) {
+           const xm = this._postProcesses.indexOf(mm); - 1 !== xm && (this._postProcesses[xm] = null), this._scene.prePassRenderer && this._scene.prePassRenderer.markAsDirty(), this._cascadePostProcessesToRigCams()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1480-L1481` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L663-L664) · [Before (L1480-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1480-L1481)

```diff
-         get proxyOf() {
-           return this
+         getWorldMatrix() {
+           return this._isSynchronizedViewMatrix() || this.getViewMatrix(), this._worldMatrix
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1483-L1496` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L666-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L666-L667) · [Before (L1483-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1483-L1496)

```diff
-       }
-       return Lb = Oh, Oh.default = Oh, Lb
-     }
- 
-     function pB() {
-       if (Ib) return db;
-       Ib = 1;
-       let hh = LB();
-       class bh extends hh {
-         constructor(hh) {
-           hh && "undefined" !== typeof hh.value && "string" !== typeof hh.value && (hh = {
-             ...hh,
-             value: String(hh.value)
-           }), super(hh), this.type = "decl"
+         _getViewMatrix() {
+           return gm.b.Identity()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1498-L1499` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L669-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L669-L670) · [Before (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1498-L1499)

```diff
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
+         getViewMatrix(mm) {
+           return !mm && this._isSynchronizedViewMatrix() || (this._hasMoved = !0, this.updateCache(), this._computedViewMatrix = this._getViewMatrix(), this._currentRenderId = this.Vxm().getRenderId(), this._childUpdateId++, this._refreshFrustumPlanes = !0, this._cameraRigParams  … [truncated]
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1501-L1522` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L672-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L672-L673) · [Before (L1501-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1501-L1522)

```diff
-       }
-       return db = bh, bh.default = bh, db
-     }
- 
-     function dB() {
-       if (Sb) return Jb;
-       Sb = 1;
-       return Jb = {
-         nanoid: function() {
-           let hh = "",
-             bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; bh--;) hh += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return hh
-         },
-         customAlphabet: function(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
- ... (6 more removed lines; see GitHub link above)
+         freezeProjectionMatrix(mm) {
+           this._doNotComputeProjectionMatrix = !0, void 0 !== mm && (this._projectionMatrix = mm)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1524-L1556` → after: `L675-L676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L675-L676) · [Before (L1524-L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1524-L1556)

```diff
-       }, Jb
-     }
- 
-     function IB() {
-       if (Nb) return ab;
-       Nb = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = Xb, {
-         existsSync: Bh,
-         readFileSync: xh
-       } = Xb, {
-         dirname: Vh,
-         join: kh
-       } = Xb;
- ... (17 more removed lines; see GitHub link above)
+         unfreezeProjectionMatrix() {
+           this._doNotComputeProjectionMatrix = !1
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1558-L1559` → after: `L678-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L678-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L678-L693) · [Before (L1558-L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1558-L1559)

```diff
-         getAnnotationURL(hh) {
-           return hh.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
+         getProjectionMatrix(xm) {
+           if (this._doNotComputeProjectionMatrix || !xm && this._isSynchronizedProjectionMatrix()) return this._projectionMatrix;
+           const Qm = this.ignoreCameraMaxZ ? 0 : this.maxZ;
+           this._cache.mode = this.mode, this._cache.minZ = this.minZ, this._cache.maxZ = Qm, this._refreshFrustumPlanes = !0;
+           const am = this.mD(),
+             Xm = this.Vxm(),
+             Om = am.useReverseDepthBuffer;
+           if (this.mode === mm.PERSPECTIVE_CAMERA) {
+             let xm;
+             this._cache.fov = this.fov, this._cache.fovMode = this.fovMode, this._cache.aspectRatio = am.getAspectRatio(this), this._cache.projectionPlaneTilt = this.projectionPlaneTilt, this.minZ <= 0 && (this.minZ = .1), xm = Xm.useRightHandedSystem ? gm.b.PerspectiveFovRHToRef … [truncated]
+           } else {
+             const mm = am.getRenderWidth() / 2,
+               xm = am.getRenderHeight() / 2;
+             Xm.useRightHandedSystem ? this.oblique ? gm.b.ObliqueOffCenterRHToRef(this.orthoLeft ?? -mm, this.orthoRight ?? mm, this.orthoBottom ?? -xm, this.orthoTop ?? xm, Om ? Qm : this.minZ, Om ? this.minZ : Qm, this.oblique.length, this.oblique.angle, this._computeObliqueDis … [truncated]
+           }
+           return this.onProjectionMatrixChangedObservable.notifyObservers(this), this._projectionMatrix
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1561-L1562` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L695-L696) · [Before (L1561-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1561-L1562)

```diff
-         isMap(hh) {
-           return "object" === typeof hh && ("string" === typeof hh.mappings || "string" === typeof hh._mappings || Array.isArray(hh.sections))
+         getTransformationMatrix() {
+           return this._computedViewMatrix.multiplyToRef(this._projectionMatrix, this._transformMatrix), this._transformMatrix
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1564-L1569` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L698-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L698-L699) · [Before (L1564-L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1564-L1569)

```diff
-         loadAnnotation(hh) {
-           let bh = hh.match(/\/\*\s*# sourceMappingURL=/gm);
-           if (!bh) return;
-           let Bh = hh.lastIndexOf(bh.pop()),
-             xh = hh.indexOf("*/", Bh);
-           Bh > -1 && xh > -1 && (this.annotation = this.getAnnotationURL(hh.substring(Bh, xh)))
+         _computeObliqueDistance(mm) {
+           return (this.radius || (this.target ? gm.n.Distance(this.position, this.target) : this.position.length())) + mm
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1571-L1572` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L701-L702) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1571-L1572)

```diff
-         loadFile(hh) {
-           if (this.root = Vh(hh), Bh(hh)) return this.mapFile = hh, xh(hh, "utf-8").toString().trim()
+         _updateFrustumPlanes() {
+           this._refreshFrustumPlanes && (this.getTransformationMatrix(), this._frustumPlanes ? em.d.GetPlanesToRef(this._transformMatrix, this._frustumPlanes) : this._frustumPlanes = em.d.GetPlanes(this._transformMatrix), this._refreshFrustumPlanes = !1)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1574-L1596` → after: `L704-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L704-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L704-L709) · [Before (L1574-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1574-L1596)

```diff
-         loadMap(Bh, xh) {
-           if (!1 === xh) return !1;
-           if (xh) {
-             if ("string" === typeof xh) return xh;
-             if ("function" !== typeof xh) {
-               if (xh instanceof hh) return bh.fromSourceMap(xh).toString();
-               if (xh instanceof bh) return xh.toString();
-               if (this.isMap(xh)) return JSON.stringify(xh);
-               throw new Error("Unsupported previous source map format: " + xh.toString())
-             } {
-               let hh = xh(Bh);
-               if (hh) {
-                 let bh = this.loadFile(hh);
-                 if (!bh) throw new Error("Unable to load previous source map: " + hh.toString());
-                 return bh
-               }
- ... (7 more removed lines; see GitHub link above)
+         isInFrustum(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (this._updateFrustumPlanes(), xm && this.rigCameras.length > 0) {
+             let xm = !1;
+             for (const Qm of this.rigCameras) Qm._updateFrustumPlanes(), xm = xm || mm.isInFrustum(Qm._frustumPlanes);
+             return xm
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1599-L1600` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L713-L714) · [Before (L1599-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1599-L1600)

```diff
-         startWith(hh, bh) {
-           return !!hh && hh.substr(0, bh.length) === bh
+         isCompletelyInFrustum(mm) {
+           return this._updateFrustumPlanes(), mm.isCompletelyInFrustum(this._frustumPlanes)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1602-L1603` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L716-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L716-L717) · [Before (L1602-L1603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1602-L1603)

```diff
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         getForwardRay() {
+           throw (0, Km.j)("Ray")
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1605-L1636` → after: `L719-L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L719-L720) · [Before (L1605-L1636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1605-L1636)

```diff
-       }
-       return ab = Oh, Oh.default = Oh, ab
-     }
- 
-     function JB() {
-       if (Fb) return gb;
-       Fb = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = Xb, {
-         fileURLToPath: Bh,
-         pathToFileURL: xh
-       } = Xb, {
-         isAbsolute: Vh,
-         resolve: kh
- ... (16 more removed lines; see GitHub link above)
+         getForwardRayToRef(mm) {
+           throw (0, Km.j)("Ray")
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1638-L1684` → after: `L722-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L722-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L722-L726) · [Before (L1638-L1684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1638-L1684)

```diff
-         error(hh, bh, Bh) {
-           let Vh, kh, Oh, vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (bh && "object" === typeof bh) {
-             let hh = bh,
-               xh = Bh;
-             if ("number" === typeof hh.offset) {
-               let xh = this.fromOffset(hh.offset);
-               bh = xh.line, Bh = xh.col
-             } else bh = hh.line, Bh = hh.column;
-             if ("number" === typeof xh.offset) {
-               let hh = this.fromOffset(xh.offset);
-               kh = hh.line, Oh = hh.col
-             } else kh = xh.line, Oh = xh.column
-           } else if (!Bh) {
-             let hh = this.fromOffset(bh);
-             bh = hh.line, Bh = hh.col
- ... (31 more removed lines; see GitHub link above)
+         dispose(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           for (this.onViewMatrixChangedObservable.clear(), this.onProjectionMatrixChangedObservable.clear(), this.onAfterCheckInputsObservable.clear(), this.onRestoreStateObservable.clear(), this.inputs && this.inputs.clear(), this.Vxm().stopAnimation(this), this.Vxm().removeCame … [truncated]
+             const mm = this._rigCameras.pop();
+             mm && mm.dispose()
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1686-L1699` → after: `L728-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L728-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L728-L730) · [Before (L1686-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1686-L1699)

```diff
-           bh = Bh[Bh.length - 1];
-           let xh = 0;
-           if (hh >= bh) xh = Bh.length - 1;
-           else {
-             let bh, Vh = Bh.length - 2;
-             for (; xh < Vh;)
-               if (bh = xh + (Vh - xh >> 1), hh < Bh[bh]) Vh = bh - 1;
-               else {
-                 if (!(hh >= Bh[bh + 1])) {
-                   xh = bh;
-                   break
-                 }
-                 xh = bh + 1
-               }
+           if (this._parentContainer) {
+             const mm = this._parentContainer.cameras.indexOf(this);
+             mm > -1 && this._parentContainer.cameras.splice(mm, 1), this._parentContainer = null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1701-L1703` → after: `L732-L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L732-L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L732-L739) · [Before (L1701-L1703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1701-L1703)

```diff
-           return {
-             col: hh - Bh[xh] + 1,
-             line: xh + 1
+           if (this._rigPostProcess) this._rigPostProcess.dispose(this), this._rigPostProcess = null, this._postProcesses.length = 0;
+           else if (this.cameraRigMode !== mm.RIG_MODE_NONE) this._rigPostProcess = null, this._postProcesses.length = 0;
+           else {
+             let mm = this._postProcesses.length;
+             for (; --mm >= 0;) {
+               const xm = this._postProcesses[mm];
+               xm && xm.dispose(this)
+             }
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1706-L1707` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L745-L746) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1706-L1707)

```diff
-         mapResolve(hh) {
-           return /^\w+:\/\//.test(hh) ? hh : kh(this.map.consumer().sourceRoot || this.map.root || ".", hh)
+         get isLeftCamera() {
+           return this._isLeftCamera
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1709-L1733` → after: `L748-L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L748-L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L748-L749) · [Before (L1709-L1733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1709-L1733)

```diff
-         origin(hh, bh, kh, Oh) {
-           if (!this.map) return !1;
-           let vh, Zh, Rh = this.map.consumer(),
-             nh = Rh.originalPositionFor({
-               column: bh,
-               line: hh
-             });
-           if (!nh.source) return !1;
-           "number" === typeof kh && (vh = Rh.originalPositionFor({
-             column: Oh,
-             line: kh
-           })), Zh = Vh(nh.source) ? xh(nh.source) : new URL(nh.source, this.map.consumer().sourceRoot || xh(this.map.mapFile));
-           let oh = {
-             column: nh.column,
-             endColumn: vh && vh.column,
-             endLine: vh && vh.line,
- ... (9 more removed lines; see GitHub link above)
+         get isRightCamera() {
+           return this._isRightCamera
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1735-L1740` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L751-L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L751-L752) · [Before (L1735-L1740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1735-L1740)

```diff
-         toJSON() {
-           let hh = {};
-           for (let bh of ["hasBOM", "css", "file", "id"]) null != this[bh] && (hh[bh] = this[bh]);
-           return this.map && (hh.map = {
-             ...this.map
-           }, hh.map.consumerCache && (hh.map.consumerCache = void 0)), hh
+         get leftCamera() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1742-L1743` → after: `L754-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L754-L755) · [Before (L1742-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1742-L1743)

```diff
-         get from() {
-           return this.file || this.id
+         get rightCamera() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1]
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1745-L1765` → after: `L757-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L757-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L757-L758) · [Before (L1745-L1765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1745-L1765)

```diff
-       }
-       return gb = Th, Th.default = Th, vh && vh.registerInput && vh.registerInput(Th), gb
-     }
- 
-     function SB() {
-       if (qb) return sb;
-       qb = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = Xb, {
-         dirname: Bh,
-         relative: xh,
-         resolve: Vh,
-         sep: kh
-       } = Xb, {
- ... (5 more removed lines; see GitHub link above)
+         getLeftTarget() {
+           return this._rigCameras.length < 1 ? null : this._rigCameras[0].getTarget()
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1767-L1771` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L760-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L760-L761) · [Before (L1767-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1767-L1771)

```diff
-         addAnnotation() {
-           let hh;
-           hh = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this. … [truncated]
-           let bh = "\n";
-           this.css.includes("\r\n") && (bh = "\r\n"), this.css += bh + "/*# sourceMappingURL=" + hh + " */"
+         getRightTarget() {
+           return this._rigCameras.length < 2 ? null : this._rigCameras[1].getTarget()
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1773-L1777` → after: `L763-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L763-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L763-L775) · [Before (L1773-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1773-L1777)

```diff
-         applyPrevMaps() {
-           for (let bh of this.previous()) {
-             let xh, Vh = this.toUrl(this.path(bh.file)),
-               kh = bh.root || Bh(bh.file);
-             !1 === this.mapOpts.sourcesContent ? (xh = new hh(bh.text), xh.sourcesContent && (xh.sourcesContent = null)) : xh = bh.consumer(), this.map.applySourceMap(xh, Vh, this.toUrl(this.path(kh)))
+         setCameraRigMode(xm, Qm) {
+           if (this.cameraRigMode !== xm) {
+             for (; this._rigCameras.length > 0;) {
+               const mm = this._rigCameras.pop();
+               mm && mm.dispose()
+             }
+             if (this.cameraRigMode = xm, this._cameraRigParams = {}, this._cameraRigParams.interaxialDistance = Qm.interaxialDistance || .0637, this._cameraRigParams.stereoHalfAngle = this._cameraRigParams.interaxialDistance / .0637 * (Math.PI / 180), this.cameraRigMode !== mm.RI … [truncated]
+               const mm = this.createRigCamera(this.name + "_L", 0);
+               mm && (mm._isLeftCamera = !0);
+               const xm = this.createRigCamera(this.name + "_R", 1);
+               xm && (xm._isRightCamera = !0), mm && xm && (this._rigCameras.push(mm), this._rigCameras.push(xm))
+             }
+             this._setRigMode(Qm), this._cascadePostProcessesToRigCams(), this.update()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1780-L1794` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L778-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L778-L780) · [Before (L1780-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1780-L1794)

```diff
-         clearAnnotation() {
-           if (!1 !== this.mapOpts.annotation)
-             if (this.root) {
-               let hh;
-               for (let bh = this.root.nodes.length - 1; bh >= 0; bh--) hh = this.root.nodes[bh], "comment" === hh.type && 0 === hh.text.indexOf("# sourceMappingURL=") && this.root.removeChild(bh)
-             } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
-         }
-         generate() {
-           if (this.clearAnnotation(), Rh && Zh && this.isMap()) return this.generateMap();
-           {
-             let hh = "";
-             return this.stringify(this.root, (bh => {
-               hh += bh
-             })), [hh]
-           }
+         _setRigMode(mm) {}
+         _getVRProjectionMatrix() {
+           return gm.b.PerspectiveFovLHToRef(this._cameraRigParams.vrMetrics.aspectRatioFov, this._cameraRigParams.vrMetrics.aspectRatio, this.minZ, this.ignoreCameraMaxZ ? 0 : this.maxZ, this._cameraRigParams.vrWorkMatrix, !0, this.mD().isNDCHalfZRange), this._cameraRigParams.vrW … [truncated]
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1796-L1817` → after: `L782-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L782-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L782-L783) · [Before (L1796-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1796-L1817)

```diff
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let hh = this.previous()[0].consumer();
-             hh.file = this.outputFile(), this.map = bh.fromSourceMap(hh, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new bh({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
-             original: {
- ... (6 more removed lines; see GitHub link above)
+         setCameraRigParameter(mm, xm) {
+           this._cameraRigParams || (this._cameraRigParams = {}), this._cameraRigParams[mm] = xm, "interaxialDistance" === mm && (this._cameraRigParams.stereoHalfAngle = xm / .0637 * (Math.PI / 180))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1819-L1845` → after: `L785-L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L785-L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L785-L786) · [Before (L1819-L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1819-L1845)

```diff
-         generateString() {
-           this.css = "", this.map = new bh({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           });
-           let hh, Bh, xh = 1,
-             Vh = 1,
-             kh = "<no source>",
-             Oh = {
-               generated: {
-                 column: 0,
-                 line: 0
-               },
-               original: {
-                 column: 0,
-                 line: 0
- ... (11 more removed lines; see GitHub link above)
+         createRigCamera(mm, xm) {
+           return null
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1847-L1886` → after: `L788-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L788-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L788-L790) · [Before (L1847-L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1847-L1886)

```diff
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((hh => hh.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let hh = this.mapOpts.annotation;
-           return ("undefined" === typeof hh || !0 === hh) && (!this.previous().length || this.previous().some((hh => hh.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
-           return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((hh => hh.withContent()))
-         }
-         outputFile() {
-           return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
- ... (24 more removed lines; see GitHub link above)
+         _updateRigCameras() {
+           for (let mm = 0; mm < this._rigCameras.length; mm++) this._rigCameras[mm].minZ = this.minZ, this._rigCameras[mm].maxZ = this.ignoreCameraMaxZ ? 0 : this.maxZ, this._rigCameras[mm].fov = this.fov, this._rigCameras[mm].upVector.Dmm(this.upVector);
+           this.cameraRigMode === mm.RIG_MODE_STEREOSCOPIC_ANAGLYPH && (this._rigCameras[0].viewport = this._rigCameras[1].viewport = this.viewport)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1888-L1903` → after: `L792-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L792-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L792-L795) · [Before (L1888-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1888-L1903)

```diff
-         setSourcesContent() {
-           let hh = {};
-           if (this.root) this.root.walk((bh => {
-             if (bh.source) {
-               let Bh = bh.source.input.from;
-               if (Bh && !hh[Bh]) {
-                 hh[Bh] = !0;
-                 let xh = this.usesFileUrls ? this.toFileUrl(Bh) : this.toUrl(this.path(Bh));
-                 this.map.setSourceContent(xh, bh.source.input.css)
-               }
-             }
-           }));
-           else if (this.css) {
-             let hh = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(hh, this.css)
-           }
+         _setupInputs() {}
+         serialize() {
+           const mm = bm.d.Serialize(this);
+           return mm.uniqueId = this.uniqueId, mm.type = this.getClassName(), this.parent && this.parent._serializeAsParent(mm), this.inputs && this.inputs.serialize(mm), bm.d.AppendSerializedAnimations(this, mm), mm.iy = this.serializeAnimationRanges(), mm.isEnabled = this.isEnab … [truncated]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1905-L1906` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L797-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L797-L800) · [Before (L1905-L1906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1905-L1906)

```diff
-         sourcePath(hh) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(hh.source.input.from) : this.toUrl(this.path(hh.source.input.from))
+         clone(xm) {
+           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+           const am = bm.d.Clone(mm.GetConstructorFromName(this.getClassName(), xm, this.Vxm(), this.interaxialDistance, this.isStereoscopicSideBySide), this);
+           return am.name = xm, am.parent = Qm, this.onClonedObservable.notifyObservers(am), am
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1908-L1909` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L802-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L802-L804) · [Before (L1908-L1909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1908-L1909)

```diff
-         toBase64(hh) {
-           return Buffer ? Buffer.from(hh).toString("base64") : window.btoa(unescape(encodeURIComponent(hh)))
+         getDirection(mm) {
+           const xm = gm.n.Zero();
+           return this.getDirectionToRef(mm, xm), xm
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1911-L1918` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L806-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L806-L807) · [Before (L1911-L1918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1911-L1918)

```diff
-         toFileUrl(hh) {
-           let bh = this.memoizedFileURLs.get(hh);
-           if (bh) return bh;
-           if (Oh) {
-             let bh = Oh(hh).toString();
-             return this.memoizedFileURLs.set(hh, bh), bh
-           }
-           throw new Error("`map.absolute` option is not available in this PostCSS build")
+         get absoluteRotation() {
+           return this.getWorldMatrix().decompose(void 0, this._absoluteRotation), this._absoluteRotation
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1920-L1936` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L809-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L809-L810) · [Before (L1920-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1920-L1936)

```diff
-         toUrl(hh) {
-           let bh = this.memoizedURLs.get(hh);
-           if (bh) return bh;
-           "\\" === kh && (hh = hh.replace(/\\/g, "/"));
-           let Bh = encodeURI(hh).replace(/[#?]/g, encodeURIComponent);
-           return this.memoizedURLs.set(hh, Bh), Bh
-         }
-       }
-     }
- 
-     function aB() {
-       if (cb) return zb;
-       cb = 1;
-       let hh = LB();
-       class bh extends hh {
-         constructor(hh) {
- ... (1 more removed lines; see GitHub link above)
+         getDirectionToRef(mm, xm) {
+           gm.n.TransformNormalToRef(mm, this.getWorldMatrix(), xm)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1941-L1954` → after: `L1117-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1117-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1117-L1119) · [Before (L1941-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1941-L1954)

```diff
- 
-     function NB() {
-       if (jb) return Db;
-       jb = 1;
-       let hh, bh, Bh, xh, {
-           isClean: Vh,
-           my: kh
-         } = iB(),
-         Oh = pB(),
-         vh = aB(),
-         Zh = LB();
- 
-       function Rh(hh) {
-         return hh.map((hh => (hh.nodes && (hh.nodes = Rh(hh.nodes)), delete hh.source, hh)))
+     class Km {
+       constructor(mm, xm) {
+         this.inputMap = [], this.handlers = mm, this._createDefaultEntries = xm, this.resetInputMap()
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1956-L1959` → after: `L1121-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1121-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1121-L1124) · [Before (L1956-L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1956-L1959)

```diff
- 
-       function nh(hh) {
-         if (hh[Vh] = !1, hh.proxyOf.nodes)
-           for (let bh of hh.proxyOf.nodes) nh(bh)
+       resolveInteraction(mm, xm) {
+         for (const Qm of this.inputMap)
+           if (Qm.source === mm && this._entryMatches(Qm, xm)) return Qm;
+         return null
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L1961-L2056` → after: `L1126-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1126-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1126-L1133) · [Before (L1961-L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L1961-L2056)

```diff
-       class oh extends Zh {
-         append() {
-           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-           for (let xh of bh) {
-             let hh = this.normalize(xh, this.last);
-             for (let bh of hh) this.proxyOf.nodes.push(bh)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(hh) {
-           if (super.cleanRaws(hh), this.nodes)
-             for (let bh of this.nodes) bh.cleanRaws(hh)
-         }
-         each(hh) {
-           if (!this.proxyOf.nodes) return;
-           let bh, Bh, xh = this.getIterator();
- ... (80 more removed lines; see GitHub link above)
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
+       }
+       getEntry(mm, xm, Qm) {
+         const am = this.inputMap;
+         for (let Xm = 0; Xm < am.length; Xm++) {
+           const Om = am[Xm];
+           if (Om.source === mm && Om.interaction === xm && this._entryConditionsMatch(Om, Qm)) return Om
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2058-L2062` → after: `L1135-L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1135-L1141) · [Before (L2058-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2058-L2062)

```diff
-         removeChild(hh) {
-           let bh;
-           hh = this.index(hh), this.proxyOf.nodes[hh].parent = void 0, this.proxyOf.nodes.splice(hh, 1);
-           for (let Bh in this.indexes) bh = this.indexes[Bh], bh >= hh && (this.indexes[Bh] = bh - 1);
-           return this.markDirty(), this
+       }
+       getEntries(mm, xm, Qm) {
+         const am = [],
+           Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && nm.interaction === xm && this._entryConditionsMatch(nm, Qm) && am.push(nm)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2064-L2067` → after: `L1143-L1172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1143-L1172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1143-L1172) · [Before (L2064-L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2064-L2067)

```diff
-         replaceValues(hh, bh, Bh) {
-           return Bh || (Bh = bh, bh = {}), this.walkDecls((xh => {
-             bh.props && !bh.props.includes(xh.prop) || bh.fast && !xh.value.includes(bh.fast) || (xh.value = xh.value.replace(hh, Bh))
-           })), this.markDirty(), this
+         return am
+       }
+       addEntry(mm) {
+         const xm = this._entrySpecificity(mm);
+         let Qm = this.inputMap.length;
+         for (let am = 0; am < this.inputMap.length; am++)
+           if (this._entrySpecificity(this.inputMap[am]) < xm) {
+             Qm = am;
+             break
+           } this.inputMap.splice(Qm, 0, mm)
+       }
+       setInteraction(mm, xm, Qm) {
+         const am = this.resolveInteraction(mm, xm);
+         return am && this._entryCoversAllConditionsOf(am, xm) ? (am.interaction = Qm, !0) : (this.addEntry({
+           source: mm,
+           ...xm ?? {},
+ ... (14 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2069-L2070` → after: `L1174-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1174-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1174-L1181) · [Before (L2069-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2069-L2070)

```diff
-         some(hh) {
-           return this.nodes.some(hh)
+         return !0
+       }
+       setInteractions(mm, xm, Qm) {
+         let am = 0;
+         const Xm = this.inputMap;
+         for (let Om = 0; Om < Xm.length; Om++) {
+           const nm = Xm[Om];
+           nm.source === mm && this._entryMatches(nm, xm) && (nm.interaction = Qm, am++)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2072-L2078` → after: `L1183-L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1183-L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1183-L1209) · [Before (L2072-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2072-L2078)

```diff
-         walk(hh) {
-           return this.each(((bh, Bh) => {
-             let xh;
-             try {
-               xh = hh(bh, Bh)
-             } catch (Vh) {
-               throw bh.addToError(Vh)
+         return am
+       }
+       _entryMatches(mm, xm) {
+         switch (mm.source) {
+           case "pointer":
+             return (void 0 === mm.button || mm.button === xm?.button) && this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "wheel":
+             return this._matchModifiers(mm.modifiers, xm?.modifiers);
+           case "touch":
+             return void 0 === mm.touchCount || mm.touchCount === xm?.touchCount;
+           case "keyboard":
+             return (void 0 === mm.key || (Array.isArray(mm.key) ? -1 !== mm.key.indexOf(xm?.key ?? -1) : mm.key === xm?.key)) && this._matchModifiers(mm.modifiers, xm?.modifiers)
+         }
+       }
+       _entryConditionsMatch(mm, xm) {
+         if (!xm) return !0;
+ ... (11 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2080-L2119` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1211) · [Before (L2080-L2119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2080-L2119)

```diff
-             return !1 !== xh && bh.walk && (xh = bh.walk(hh)), xh
-           }))
-         }
-         walkAtRules(hh, bh) {
-           return bh ? hh instanceof RegExp ? this.walk(((Bh, xh) => {
-             if ("atrule" === Bh.type && hh.test(Bh.name)) return bh(Bh, xh)
-           })) : this.walk(((Bh, xh) => {
-             if ("atrule" === Bh.type && Bh.name === hh) return bh(Bh, xh)
-           })) : (bh = hh, this.walk(((hh, Bh) => {
-             if ("atrule" === hh.type) return bh(hh, Bh)
-           })))
-         }
-         walkComments(hh) {
-           return this.walk(((bh, Bh) => {
-             if ("comment" === bh.type) return hh(bh, Bh)
-           }))
- ... (24 more removed lines; see GitHub link above)
+             return !("modifiers" in xm) || this._entryModifiersMatch(mm.modifiers, xm.modifiers)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2122-L2151` → after: `L1214-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1214-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1214-L1216) · [Before (L2122-L2151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2122-L2151)

```diff
-       return oh.registerParse = bh => {
-         hh = bh
-       }, oh.registerRule = hh => {
-         bh = hh
-       }, oh.registerAtRule = hh => {
-         Bh = hh
-       }, oh.registerRoot = hh => {
-         xh = hh
-       }, Db = oh, oh.default = oh, oh.rebuild = hh => {
-         "atrule" === hh.type ? Object.setPrototypeOf(hh, Bh.prototype) : "rule" === hh.type ? Object.setPrototypeOf(hh, bh.prototype) : "decl" === hh.type ? Object.setPrototypeOf(hh, Oh.prototype) : "comment" === hh.type ? Object.setPrototypeOf(hh, vh.prototype) : "root" === hh.t … [truncated]
-           oh.rebuild(hh)
-         }))
-       }, Db
-     }
- 
-     function gB() {
- ... (14 more removed lines; see GitHub link above)
+       _entrySpecificity(mm) {
+         let xm = 0;
+         return "button" in mm && void 0 !== mm.button && xm++, "key" in mm && void 0 !== mm.key && xm++, "touchCount" in mm && void 0 !== mm.touchCount && xm++, "modifiers" in mm && mm.modifiers && xm++, xm
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2153-L2165` → after: `L1218-L1223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1218-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1218-L1223) · [Before (L2153-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2153-L2165)

```diff
-       return xh.registerLazyResult = bh => {
-         hh = bh
-       }, xh.registerProcessor = hh => {
-         bh = hh
-       }, eb = xh, xh.default = xh, eb
-     }
- 
-     function FB() {
-       if (Pb) return yb;
-       Pb = 1;
-       let hh = {};
-       return yb = function(bh) {
-         hh[bh] || (hh[bh] = !0, "undefined" !== typeof console && console.warn && console.warn(bh))
+       _matchModifiers(mm, xm) {
+         return !mm || (void 0 === mm.ctrl || mm.ctrl === (xm?.ctrl ?? !1)) && ((void 0 === mm.shift || mm.shift === (xm?.shift ?? !1)) && (void 0 === mm.alt || mm.alt === (xm?.alt ?? !1)))
+       }
+       _entryModifiersMatch(mm, xm) {
+         if (!xm) return !mm;
+         return void 0 !== xm.ctrl || void 0 !== xm.shift || void 0 !== xm.alt ? (void 0 === xm.ctrl || mm?.ctrl === xm.ctrl) && ((void 0 === xm.shift || mm?.shift === xm.shift) && (void 0 === xm.alt || mm?.alt === xm.alt)) : !mm || void 0 === mm.ctrl && void 0 === mm.shift && voi … [truncated]
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2168-L2177` → after: `L1226-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1226-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1226-L1233) · [Before (L2168-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2168-L2177)

```diff
- 
-     function sB() {
-       if (Ub) return rb;
-       Ub = 1;
-       class hh {
-         constructor(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = hh, bh.node && bh.node.source) {
-             let hh = bh.node.rangeBy(bh);
-             this.line = hh.start.line, this.column = hh.start.column, this.endLine = hh.end.line, this.endColumn = hh.end.column
+     class ym extends cm {
+       constructor(mm, xm, Qm) {
+         super(mm, xm, Qm), this.input = new Km({
+           translate: (mm, xm, Qm) => {
+             this.panAccumulatedPixels.x += mm, this.panAccumulatedPixels.y += xm, this.panAccumulatedPixels.z += Qm
+           },
+           rotate: (mm, xm) => {
+             this.rotationAccumulatedPixels.x += mm, this.rotationAccumulatedPixels.y += xm
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2179-L2187` → after: `L1235-L1253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1235-L1253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1235-L1253) · [Before (L2179-L2187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2179-L2187)

```diff
-           for (let Bh in bh) this[Bh] = bh[Bh]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
-             word: this.word
-           }).message : this.plugin ? this.plugin + ": " + this.text : this.text
-         }
+         }, (() => this._createDefaultInputMap()))
+       }
+       _createDefaultInputMap() {
+         return [{
+           source: "pointer",
+           interaction: "rotate"
+         }, {
+           source: "keyboard",
+           interaction: "translate"
+         }, {
+           source: "keyboard",
+           interaction: "rotate"
+         }, {
+           source: "touch",
+           interaction: "rotate"
+         }, {
+ ... (3 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2191-L2198` → after: `L1256-L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1256-L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1256-L1271) · [Before (L2191-L2198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2191-L2198)

```diff
- 
-     function qB() {
-       if (Mb) return Ab;
-       Mb = 1;
-       let hh = sB();
-       class bh {
-         constructor(hh, bh, Bh) {
-           this.processor = hh, this.messages = [], this.root = bh, this.opts = Bh, this.css = void 0, this.map = void 0
+     const em = Om.b.Zero(),
+       Fm = Om.f.Identity();
+     let bm = (() => {
+       var mm;
+       let xm, Qm, cm, Km, bm = nm.d,
+         Vm = [],
+         Dm = [],
+         um = [],
+         Pm = [],
+         tm = [],
+         Jm = [],
+         Am = [],
+         Zm = [];
+       return mm = class extends bm {
+         get inertia() {
+           return this._targetInertia
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2200-L2201` → after: `L1273-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1273-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1273-L1274) · [Before (L2200-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2200-L2201)

```diff
-         toString() {
-           return this.css
+         set inertia(mm) {
+           this._targetInertia = mm, this.movement && (this.movement.panInertia = mm, this.movement.rotationInertia = mm)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2203-L2207` → after: `L1276-L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1276-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1276-L1355) · [Before (L2203-L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2203-L2207)

```diff
-         warn(bh) {
-           let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Bh.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bh.plugin = this.lastPlugin.postcssPlugin);
-           let xh = new hh(bh, Bh);
-           return this.messages.push(xh), xh
+         constructor(mm, xm, Qm) {
+           super(mm, xm, Qm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), this.cameraDirection = new Om.n(0, 0, 0), this.cameraRotation = new Om.m(0, 0), this._targetInertia = .9, this.updateUpVectorFromRotation = (0, am.j)(this, Vm, !1), this.rotation = (( … [truncated]
+         }
+         getFrontPosition(mm) {
+           this.getWorldMatrix();
+           const xm = Om.l.JG[0],
+             Qm = Om.l.JG[1];
+           return Qm.set(0, 0, this._scene.useRightHandedSystem ? -1 : 1), this.getDirectionToRef(Qm, xm), xm.scaleInPlace(mm), this.globalPosition.add(xm)
+         }
+         _getLockedTargetPosition() {
+           if (!this.lockedTarget) return null;
+           if (this.lockedTarget.absolutePosition) {
+             const mm = this.lockedTarget;
+             mm.computeWorldMatrix().getTranslationToRef(mm.absolutePosition)
+           }
+           return this.lockedTarget.absolutePosition || this.lockedTarget
+ ... (64 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2209-L2210` → after: `L1357-L1358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1357-L1358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1357-L1358) · [Before (L2209-L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2209-L2210)

```diff
-         warnings() {
-           return this.messages.filter((hh => "warning" === hh.type))
+         _updateCameraRotationMatrix() {
+           this.rotationQuaternion ? this.rotationQuaternion.toRotationMatrix(this._cameraRotationMatrix) : Om.b.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, this._cameraRotationMatrix)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2212-L2213` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1360-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1360-L1361) · [Before (L2212-L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2212-L2213)

```diff
-         get content() {
-           return this.css
+         _rotateUpVectorWithCameraRotationMatrix() {
+           return Om.n.TransformNormalToRef(Om.n.UpReadOnly, this._cameraRotationMatrix, this.upVector), this
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2215-L2225` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1363-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1363-L1364) · [Before (L2215-L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2215-L2225)

```diff
-       }
-       return Ab = bh, bh.default = bh, Ab
-     }
- 
-     function zB() {
-       if (bB) return hB;
-       bB = 1;
-       let hh = NB();
-       class bh extends hh {
-         constructor(hh) {
-           super(hh), this.type = "atrule"
+         _getViewMatrix() {
+           return this.lockedTarget && this.setTarget(this._getLockedTargetPosition()), this._updateCameraRotationMatrix(), this.rotationQuaternion && this._cachedQuaternionRotationZ != this.rotationQuaternion.z ? (this._rotateUpVectorWithCameraRotationMatrix(), this._cachedQuater … [truncated]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2227-L2228` → after: `L1366-L1370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1366-L1370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1366-L1370) · [Before (L2227-L2228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2227-L2228)

```diff
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         _computeViewMatrix(mm, xm, Qm) {
+           if (this.Vxm().useRightHandedSystem ? Om.b.LookAtRHToRef(mm, xm, Qm, this._viewMatrix) : Om.b.LookAtLHToRef(mm, xm, Qm, this._viewMatrix), this.parent) {
+             const mm = this.parent.getWorldMatrix();
+             this._viewMatrix.invert(), this._viewMatrix.multiplyToRef(mm, this._viewMatrix), this._viewMatrix.invert(), this._markSyncedWithParent()
+           }
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2230-L2231` → after: `L1372-L1377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1372-L1377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1372-L1377) · [Before (L2230-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2230-L2231)

```diff
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         createRigCamera(xm, Qm) {
+           if (this.cameraRigMode !== nm.d.RIG_MODE_NONE) {
+             const Qm = new mm(xm, this.position.clone(), this.Vxm());
+             return Qm.isRigCamera = !0, Qm.rigParent = this, this.cameraRigMode === nm.d.RIG_MODE_VR && (this.rotationQuaternion || (this.rotationQuaternion = new Om.f), Qm._cameraRigParams = {}, Qm.rotationQuaternion = new Om.f), Qm.mode = this.mode, Qm.orthoLeft = this.orthoLef … [truncated]
+           }
+           return null
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2234-L2255` → after: `L1475-L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1475-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1475-L1482) · [Before (L2234-L2255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2234-L2255)

```diff
-       return hB = bh, bh.default = bh, hh.registerAtRule(bh), hB
-     }
- 
-     function cB() {
-       if (xB) return BB;
-       xB = 1;
-       let hh, bh, Bh = NB();
-       class xh extends Bh {
-         constructor(hh) {
-           super(hh), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(hh, bh, Bh) {
-           let xh = super.normalize(hh);
-           if (bh)
-             if ("prepend" === Bh) this.nodes.length > 1 ? bh.raws.before = this.nodes[1].raws.before : delete bh.raws.before;
-             else if (this.first !== bh)
- ... (6 more removed lines; see GitHub link above)
+       add(mm) {
+         const xm = mm.getSimpleName();
+         this.attached[xm] ? Vm.c.Warn("camera input of type " + xm + " already exists on camera") : (this.attached[xm] = mm, mm.camera = this.camera, mm.checkInputs && (this.checkInputs = this._addCheckInputs(mm.checkInputs.bind(mm))), this.attachedToElement && mm.attachControl(t … [truncated]
+       }
+       remove(mm) {
+         for (const xm in this.attached) {
+           const Qm = this.attached[xm];
+           if (Qm === mm) return Qm.detachControl(), Qm.camera = null, delete this.attached[xm], void this.rebuildInputCheck()
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2257-L2259` → after: `L1484-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1484-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1484-L1488) · [Before (L2257-L2259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2257-L2259)

```diff
-         toResult() {
-           let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           return new hh(new bh, this, Bh).stringify()
+       }
+       removeByType(mm) {
+         for (const xm in this.attached) {
+           const Qm = this.attached[xm];
+           Qm.getClassName() === mm && (Qm.detachControl(), Qm.camera = null, delete this.attached[xm], this.rebuildInputCheck())
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2262-L2284` → after: `L1491-L1494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1491-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1491-L1494) · [Before (L2262-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2262-L2284)

```diff
-       return xh.registerLazyResult = bh => {
-         hh = bh
-       }, xh.registerProcessor = hh => {
-         bh = hh
-       }, BB = xh, xh.default = xh, Bh.registerRoot(xh), BB
-     }
- 
-     function DB() {
-       if (kB) return VB;
-       kB = 1;
-       let hh = {
-         comma: bh => hh.split(bh, [","], !0),
-         space: bh => hh.split(bh, [" ", "\n", "\t"]),
-         split(hh, bh, Bh) {
-           let xh = [],
-             Vh = "",
- ... (7 more removed lines; see GitHub link above)
+       _addCheckInputs(mm) {
+         const xm = this.checkInputs;
+         return () => {
+           xm(), mm()
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2286-L2297` → after: `L1496-L1504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1496-L1504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1496-L1504) · [Before (L2286-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2286-L2297)

```diff
-       };
-       return VB = hh, hh.default = hh, VB
-     }
- 
-     function jB() {
-       if (vB) return OB;
-       vB = 1;
-       let hh = NB(),
-         bh = DB();
-       class Bh extends hh {
-         constructor(hh) {
-           super(hh), this.type = "rule", this.nodes || (this.nodes = [])
+       }
+       attachInput(mm) {
+         this.attachedToElement && mm.attachControl(this.noPreventDefault)
+       }
+       attachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           mm = !nm.d.ForceAttachControlToAlwaysPreventDefault && mm, this.attachedToElement = !0, this.noPreventDefault = mm;
+           for (const xm in this.attached) this.attached[xm].attachControl(mm)
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2299-L2300` → after: `L1506-L1516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1506-L1516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1506-L1516) · [Before (L2299-L2300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2299-L2300)

```diff
-         get selectors() {
-           return bh.comma(this.selector)
+       }
+       detachElement() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const xm in this.attached) this.attached[xm].detachControl(), mm && (this.attached[xm].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const mm in this.attached) {
+           const xm = this.attached[mm];
+           xm.checkInputs && (this.checkInputs = this._addCheckInputs(xm.checkInputs.bind(xm)))
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2302-L2305` → after: `L1518-L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1518-L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1518-L1527) · [Before (L2302-L2305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2302-L2305)

```diff
-         set selectors(hh) {
-           let bh = this.selector ? this.selector.match(/,\s*/) : null,
-             Bh = bh ? bh[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = hh.join(Bh)
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(mm) {
+         const xm = {};
+         for (const Qm in this.attached) {
+           const mm = this.attached[Qm],
+             am = Dm.d.Serialize(mm);
+           xm[mm.getClassName()] = am
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2308-L2436` → after: `L1531-L1540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1531-L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1531-L1540) · [Before (L2308-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2308-L2436)

```diff
-       return OB = Bh, Bh.default = Bh, hh.registerRule(Bh), OB
-     }
- 
-     function eB() {
-       if (RB) return ZB;
-       RB = 1;
-       let hh = pB(),
-         bh = function() {
-           if (ub) return Eb;
-           ub = 1;
-           const hh = "'".charCodeAt(0),
-             bh = '"'.charCodeAt(0),
-             Bh = "\\".charCodeAt(0),
-             xh = "/".charCodeAt(0),
-             Vh = "\n".charCodeAt(0),
-             kh = " ".charCodeAt(0),
- ... (113 more removed lines; see GitHub link above)
+       parse(mm) {
+         const xm = mm.inputsmgr;
+         if (xm) {
+           this.clear();
+           for (const mm in xm) {
+             const Qm = um[mm];
+             if (Qm) {
+               const am = xm[mm],
+                 Xm = Dm.d.Parse((() => new Qm), am, null);
+               this.add(Xm)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2438-L2455` → after: `L1542-L1548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1542-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1542-L1548) · [Before (L2438-L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2438-L2455)

```diff
-           }, Eb
-         }(),
-         Bh = aB(),
-         xh = zB(),
-         Vh = cB(),
-         kh = jB();
-       const Oh = {
-         empty: !0,
-         space: !0
-       };
-       return ZB = class {
-         constructor(hh) {
-           this.input = hh, this.root = new Vh, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
-             input: hh,
-             start: {
-               column: 1,
- ... (2 more removed lines; see GitHub link above)
+           }
+         } else
+           for (const Qm in this.attached) {
+             const xm = um[this.attached[Qm].getClassName()];
+             if (xm) {
+               const am = Dm.d.Parse((() => new xm), mm, null);
+               this.remove(this.attached[Qm]), this.add(am)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2458-L2479` → after: `L1551-L1591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1551-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1551-L1591) · [Before (L2458-L2479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2458-L2479)

```diff
-         }
-         atrule(hh) {
-           let bh, Bh, Vh, kh = new xh;
-           kh.name = hh[1].slice(1), "" === kh.name && this.unnamedAtrule(kh, hh), this.init(kh, hh[2]);
-           let Oh = !1,
-             vh = !1,
-             Zh = [],
-             Rh = [];
-           for (; !this.tokenizer.endOfFile();) {
-             if (bh = (hh = this.tokenizer.nextToken())[0], "(" === bh || "[" === bh ? Rh.push("(" === bh ? ")" : "]") : "{" === bh && Rh.length > 0 ? Rh.push("}") : bh === Rh[Rh.length - 1] && Rh.pop(), 0 === Rh.length) {
-               if (";" === bh) {
-                 kh.source.end = this.mC(hh[2]), kh.source.end.offset++, this.semicolon = !0;
-                 break
-               }
-               if ("{" === bh) {
-                 vh = !0;
- ... (6 more removed lines; see GitHub link above)
+       }
+     }
+     var tm = Qm(44070),
+       Jm = Qm(44001);
+     let Am = (() => {
+       var mm;
+       let xm, Qm, nm, gm, Ym, cm, Km, ym, em, Fm, bm, Vm = [],
+         Dm = [],
+         um = [],
+         Pm = [],
+         Am = [],
+         Zm = [],
+         km = [],
+         om = [],
+         Sm = [],
+         Tm = [],
+ ... (25 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2481-L2488` → after: `L1593-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1593-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1593-L1595) · [Before (L2481-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2481-L2488)

```diff
-                 this.end(hh);
-                 break
-               }
-               Zh.push(hh)
-             } else Zh.push(hh);
-             if (this.tokenizer.endOfFile()) {
-               Oh = !0;
-               break
+               } else if (-1 !== this.keysUp.indexOf(Qm.keyCode) || -1 !== this.keysDown.indexOf(Qm.keyCode) || -1 !== this.keysLeft.indexOf(Qm.keyCode) || -1 !== this.keysRight.indexOf(Qm.keyCode) || -1 !== this.keysUpward.indexOf(Qm.keyCode) || -1 !== this.keysDownward.indexOf(Q … [truncated]
+               const xm = this._keys.indexOf(Qm.keyCode);
+               xm >= 0 && this._keys.splice(xm, 1), mm || Qm.preventDefault()
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2490-L2498` → after: `L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1597) · [Before (L2490-L2498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2490-L2498)

```diff
-           }
-           kh.raws.between = this.spacesAndCommentsFromEnd(Zh), Zh.length ? (kh.raws.afterName = this.spacesAndCommentsFromStart(Zh), this.raw(kh, "params", Zh), Oh && (hh = Zh[Zh.length - 1], kh.source.end = this.mC(hh[3] || hh[2]), kh.source.end.offset++, this.spaces = kh.raws.b … [truncated]
-         }
-         checkMissedSemicolon(hh) {
-           let bh = this.colon(hh);
-           if (!1 === bh) return;
-           let Bh, xh = 0;
-           for (let Vh = bh - 1; Vh >= 0 && (Bh = hh[Vh], "space" === Bh[0] || (xh += 1, 2 !== xh)); Vh--);
-           throw this.input.error("Missed semicolon", "word" === Bh[0] ? Bh[3] + 1 : Bh[2])
+           })))
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2500-L2508` → after: `L1599-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1599-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1599-L1615) · [Before (L2500-L2508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2500-L2508)

```diff
-         colon(hh) {
-           let bh, Bh, xh, Vh = 0;
-           for (let [kh, Oh] of hh.entries()) {
-             if (bh = Oh, Bh = bh[0], "(" === Bh && (Vh += 1), ")" === Bh && (Vh -= 1), 0 === Vh && ":" === Bh) {
-               if (xh) {
-                 if ("word" === xh[0] && "progid" === xh[1]) continue;
-                 return kh
-               }
-               this.doubleColon(bh)
+         detachControl() {
+           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
+         }
+         checkInputs() {
+           if (this._onKeyboardObserver) {
+             const mm = this.camera,
+               xm = mm.movement.input,
+               Qm = xm.getEntry("keyboard", "translate"),
+               am = xm.getEntry("keyboard", "rotate"),
+               Xm = am?.sensitivity ?? 1,
+               nm = mm._localDirection.copyFromFloats(0, 0, 0);
+             for (let Om = 0; Om < this._keys.length; Om++) {
+               const xm = this._keys[Om]; - 1 !== this.keysLeft.indexOf(xm) ? nm.x -= 1 : -1 !== this.keysUp.indexOf(xm) ? nm.z += 1 : -1 !== this.keysRight.indexOf(xm) ? nm.x += 1 : -1 !== this.keysDown.indexOf(xm) ? nm.z -= 1 : -1 !== this.keysUpward.indexOf(xm) ? nm.y += 1 : -1 … [truncated]
+             }
+             if (Qm && (0 !== nm.x || 0 !== nm.y || 0 !== nm.z)) {
+               const xm = mm._computeLocalCameraSpeed() * (Qm.sensitivity ?? 1);
+ ... (1 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2514-L2547` → after: `L1619-L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1619-L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1619-L1643) · [Before (L2514-L2547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2514-L2547)

```diff
-         comment(hh) {
-           let bh = new Bh;
-           this.init(bh, hh[2]), bh.source.end = this.mC(hh[3] || hh[2]), bh.source.end.offset++;
-           let xh = hh[1].slice(2, -2);
-           if (/^\s*$/.test(xh)) bh.text = "", bh.raws.left = xh, bh.raws.right = "";
-           else {
-             let hh = xh.match(/^(\s*)([^]*\S)(\s*)$/);
-             bh.text = hh[2], bh.raws.left = hh[1], bh.raws.right = hh[3]
-           }
-         }
-         createTokenizer() {
-           this.tokenizer = bh(this.input)
-         }
-         decl(bh, Bh) {
-           let xh = new hh;
-           this.init(xh, bh[0][2]);
- ... (18 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraKeyboardMoveInput"
+         }
+         _onLostFocus() {
+           this._keys.length = 0
+         }
+         getSimpleName() {
+           return "keyboard"
+         }
+         _getLocalRotation() {
+           const mm = this.camera._calculateHandednessMultiplier();
+           return this.rotationSpeed * this._engine.getDeltaTime() / 1e3 * mm
+         }
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], (0, am.i)(null, null, xm, {
+ ... (9 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2549-L2560` → after: `L1645-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1645-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1645-L1656) · [Before (L2549-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2549-L2560)

```diff
-             "word" === Vh[0] && /\w/.test(Vh[1]) && this.unknownWord([Vh]), xh.raws.between += Vh[1]
-           }
-           "_" !== xh.prop[0] && "*" !== xh.prop[0] || (xh.raws.before += xh.prop[0], xh.prop = xh.prop.slice(1));
-           let Oh, vh = [];
-           for (; bh.length && (Oh = bh[0][0], "space" === Oh || "comment" === Oh);) vh.push(bh.shift());
-           this.precheckMissedSemicolon(bh);
-           for (let hh = bh.length - 1; hh >= 0; hh--) {
-             if (Vh = bh[hh], "!important" === Vh[1].toLowerCase()) {
-               xh.important = !0;
-               let Bh = this.stringFrom(bh, hh);
-               Bh = this.spacesFromEnd(bh) + Bh, " !important" !== Bh && (xh.raws.important = Bh);
-               break
+           },
+           metadata: Om
+         }, Vm, Dm), (0, am.i)(null, null, Qm, {
+           kind: "field",
+           name: "keysUpward",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "keysUpward" in mm,
+             get: mm => mm.keysUpward,
+             set: (mm, xm) => {
+               mm.keysUpward = xm
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2562-L2570` → after: `L1658-L1669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1658-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1658-L1669) · [Before (L2562-L2570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2562-L2570)

```diff
-             if ("important" === Vh[1].toLowerCase()) {
-               let Bh = bh.slice(0),
-                 Vh = "";
-               for (let bh = hh; bh > 0; bh--) {
-                 let hh = Bh[bh][0];
-                 if (0 === Vh.trim().indexOf("!") && "space" !== hh) break;
-                 Vh = Bh.pop()[1] + Vh
-               }
-               0 === Vh.trim().indexOf("!") && (xh.important = !0, xh.raws.important = Vh, bh = Bh)
+           },
+           metadata: Om
+         }, um, Pm), (0, am.i)(null, null, nm, {
+           kind: "field",
+           name: "keysDown",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "keysDown" in mm,
+             get: mm => mm.keysDown,
+             set: (mm, xm) => {
+               mm.keysDown = xm
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2572-L2597` → after: `L1671-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1671-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1671-L1801) · [Before (L2572-L2597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2572-L2597)

```diff
-             if ("space" !== Vh[0] && "comment" !== Vh[0]) break
-           }
-           bh.some((hh => "space" !== hh[0] && "comment" !== hh[0])) && (xh.raws.between += vh.map((hh => hh[1])).join(""), vh = []), this.raw(xh, "value", vh.concat(bh), Bh), xh.value.includes(":") && !Bh && this.checkMissedSemicolon(bh)
-         }
-         doubleColon(hh) {
-           throw this.input.error("Double colon", {
-             offset: hh[2]
-           }, {
-             offset: hh[2] + hh[1].length
-           })
-         }
-         emptyRule(hh) {
-           let bh = new kh;
-           this.init(bh, hh[2]), bh.selector = "", bh.raws.between = "", this.current = bh
-         }
-         end(hh) {
- ... (10 more removed lines; see GitHub link above)
+           },
+           metadata: Om
+         }, Am, Zm), (0, am.i)(null, null, gm, {
+           kind: "field",
+           name: "keysDownward",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "keysDownward" in mm,
+             get: mm => mm.keysDownward,
+             set: (mm, xm) => {
+               mm.keysDownward = xm
+             }
+           },
+           metadata: Om
+         }, km, om), (0, am.i)(null, null, Ym, {
+ ... (115 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2599-L2604` → after: `L1803-L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L1803-L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L1803-L1861) · [Before (L2599-L2604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2599-L2604)

```diff
-         mC(hh) {
-           let bh = this.input.fromOffset(hh);
-           return {
-             column: bh.col,
-             line: bh.line,
-             offset: hh
+         constructor() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           this.touchEnabled = mm, this.buttons = (0, am.j)(this, Om, [0, 1, 2]), this.angularSensibility = ((0, am.j)(this, nm), (0, am.j)(this, gm, 2e3)), this._pointerInput = (0, am.j)(this, Ym), this._previousPosition = null, this.onPointerMovedObservable = new Zm.b, this._all … [truncated]
+         }
+         attachControl(mm) {
+           mm = Jm.f.BackCompatCameraNoPreventDefault(arguments);
+           const xm = this.camera.mD(),
+             Qm = xm.getInputElement();
+           this._pointerInput || (this._pointerInput = am => {
+             const Xm = am.event,
+               Om = "touch" === Xm.pointerType;
+             if (!this.touchEnabled && Om) return;
+             if (am.type !== km.b.POINTERMOVE && -1 === this.buttons.indexOf(Xm.button)) return;
+             const nm = Xm.target;
+             if (am.type === km.b.POINTERDOWN) {
+               if (Om && -1 !== this._activePointerId || !Om && -1 !== this._currentActiveButton) return;
+ ... (43 more added lines; see GitHub link above)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2607-L2643` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2006-L2007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2006-L2007) · [Before (L2607-L2643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2607-L2643)

```diff
-         init(hh, bh) {
-           this.current.push(hh), hh.source = {
-             input: this.input,
-             start: this.mC(bh)
-           }, hh.raws.before = this.spaces, this.spaces = "", "comment" !== hh.type && (this.semicolon = !1)
-         }
-         other(hh) {
-           let bh = !1,
-             Bh = null,
-             xh = !1,
-             Vh = null,
-             kh = [],
-             Oh = hh[1].startsWith("--"),
-             vh = [],
-             Zh = hh;
-           for (; Zh;) {
- ... (21 more removed lines; see GitHub link above)
+         getClassName() {
+           return "FreeCameraMouseWheelInput"
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2645-L2669` → after: `L2009-L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2009-L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2009-L2010) · [Before (L2645-L2669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2645-L2669)

```diff
-         parse() {
-           let hh;
-           for (; !this.tokenizer.endOfFile();) switch (hh = this.tokenizer.nextToken(), hh[0]) {
-             case "space":
-               this.spaces += hh[1];
-               break;
-             case ";":
-               this.freeSemicolon(hh);
-               break;
-             case "}":
-               this.end(hh);
-               break;
-             case "comment":
-               this.comment(hh);
-               break;
-             case "at-word":
- ... (9 more removed lines; see GitHub link above)
+         set wheelXMoveRelative(mm) {
+           null === mm && this._wheelXAction !== rm.MoveRelative || (this._wheelXAction = rm.MoveRelative, this._wheelXActionCoordinate = mm)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2671-L2684` → after: `L2012-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2012-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2012-L2013) · [Before (L2671-L2684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2671-L2684)

```diff
-         precheckMissedSemicolon() {}
-         raw(hh, bh, Bh, xh) {
-           let Vh, kh, vh, Zh, Rh = Bh.length,
-             nh = "",
-             oh = !0;
-           for (let Wh = 0; Wh < Rh; Wh += 1) Vh = Bh[Wh], kh = Vh[0], "space" !== kh || Wh !== Rh - 1 || xh ? "comment" === kh ? (Zh = Bh[Wh - 1] ? Bh[Wh - 1][0] : "empty", vh = Bh[Wh + 1] ? Bh[Wh + 1][0] : "empty", Oh[Zh] || Oh[vh] || "," === nh.slice(-1) ? oh = !1 : nh += Vh[1] … [truncated]
-           if (!oh) {
-             let xh = Bh.reduce(((hh, bh) => hh + bh[1]), "");
-             hh.raws[bh] = {
-               raw: xh,
-               value: nh
-             }
-           }
-           hh[bh] = nh
+         get wheelXMoveRelative() {
+           return this._wheelXAction !== rm.MoveRelative ? null : this._wheelXActionCoordinate
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2686-L2689` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2015-L2016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2015-L2016) · [Before (L2686-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2686-L2689)

```diff
-         rule(hh) {
-           hh.pop();
-           let bh = new kh;
-           this.init(bh, hh[0][2]), bh.raws.between = this.spacesAndCommentsFromEnd(hh), this.raw(bh, "selector", hh), this.current = bh
+         set wheelYMoveRelative(mm) {
+           null === mm && this._wheelYAction !== rm.MoveRelative || (this._wheelYAction = rm.MoveRelative, this._wheelYActionCoordinate = mm)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2691-L2694` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2018-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2018-L2019) · [Before (L2691-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2691-L2694)

```diff
-         spacesAndCommentsFromEnd(hh) {
-           let bh, Bh = "";
-           for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh || "comment" === bh);) Bh = hh.pop()[1] + Bh;
-           return Bh
+         get wheelYMoveRelative() {
+           return this._wheelYAction !== rm.MoveRelative ? null : this._wheelYActionCoordinate
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2696-L2699` → after: `L2021-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2021-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2021-L2022) · [Before (L2696-L2699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2696-L2699)

```diff
-         spacesAndCommentsFromStart(hh) {
-           let bh, Bh = "";
-           for (; hh.length && (bh = hh[0][0], "space" === bh || "comment" === bh);) Bh += hh.shift()[1];
-           return Bh
+         set wheelZMoveRelative(mm) {
+           null === mm && this._wheelZAction !== rm.MoveRelative || (this._wheelZAction = rm.MoveRelative, this._wheelZActionCoordinate = mm)
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2701-L2704` → after: `L2024-L2025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2024-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2024-L2025) · [Before (L2701-L2704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2701-L2704)

```diff
-         spacesFromEnd(hh) {
-           let bh, Bh = "";
-           for (; hh.length && (bh = hh[hh.length - 1][0], "space" === bh);) Bh = hh.pop()[1] + Bh;
-           return Bh
+         get wheelZMoveRelative() {
+           return this._wheelZAction !== rm.MoveRelative ? null : this._wheelZActionCoordinate
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2706-L2720` → after: `L2027-L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2027-L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2027-L2028) · [Before (L2706-L2720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2706-L2720)

```diff
-         stringFrom(hh, bh) {
-           let Bh = "";
-           for (let xh = bh; xh < hh.length; xh++) Bh += hh[xh][1];
-           return hh.splice(bh, hh.length - bh), Bh
-         }
-         unclosedBlock() {
-           let hh = this.current.source.start;
-           throw this.input.error("Unclosed block", hh.line, hh.column)
-         }
-         unclosedBracket(hh) {
-           throw this.input.error("Unclosed bracket", {
-             offset: hh[2]
-           }, {
-             offset: hh[2] + 1
-           })
+         set wheelXRotateRelative(mm) {
+           null === mm && this._wheelXAction !== rm.RotateRelative || (this._wheelXAction = rm.RotateRelative, this._wheelXActionCoordinate = mm)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2722-L2727` → after: `L2030-L2031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2030-L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2030-L2031) · [Before (L2722-L2727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2722-L2727)

```diff
-         unexpectedClose(hh) {
-           throw this.input.error("Unexpected }", {
-             offset: hh[2]
-           }, {
-             offset: hh[2] + 1
-           })
+         get wheelXRotateRelative() {
+           return this._wheelXAction !== rm.RotateRelative ? null : this._wheelXActionCoordinate
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2729-L2734` → after: `L2033-L2034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2033-L2034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2033-L2034) · [Before (L2729-L2734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2729-L2734)

```diff
-         unknownWord(hh) {
-           throw this.input.error("Unknown word", {
-             offset: hh[0][2]
-           }, {
-             offset: hh[0][2] + hh[0][1].length
-           })
+         set wheelYRotateRelative(mm) {
+           null === mm && this._wheelYAction !== rm.RotateRelative || (this._wheelYAction = rm.RotateRelative, this._wheelYActionCoordinate = mm)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2736-L2741` → after: `L2036-L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2036-L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2036-L2037) · [Before (L2736-L2741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2736-L2741)

```diff
-         unnamedAtrule(hh, bh) {
-           throw this.input.error("At-rule without name", {
-             offset: bh[2]
-           }, {
-             offset: bh[2] + bh[1].length
-           })
+         get wheelYRotateRelative() {
+           return this._wheelYAction !== rm.RotateRelative ? null : this._wheelYActionCoordinate
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2743-L2759` → after: `L2039-L2040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2039-L2040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2039-L2040) · [Before (L2743-L2759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2743-L2759)

```diff
-       }
-     }
- 
-     function GB() {
-       if (oB) return nB;
-       oB = 1;
-       let hh = NB(),
-         bh = eB(),
-         Bh = JB();
- 
-       function xh(hh, xh) {
-         let Vh = new Bh(hh, xh),
-           kh = new bh(Vh);
-         try {
-           kh.parse()
-         } catch (Oh) {
- ... (1 more removed lines; see GitHub link above)
+         set wheelZRotateRelative(mm) {
+           null === mm && this._wheelZAction !== rm.RotateRelative || (this._wheelZAction = rm.RotateRelative, this._wheelZActionCoordinate = mm)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2761-L2823` → after: `L2042-L2043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2042-L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2042-L2043) · [Before (L2761-L2823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2761-L2823)

```diff
-         return kh.root
-       }
-       return nB = xh, xh.default = xh, hh.registerParse(xh), nB
-     }
- 
-     function yB() {
-       if (TB) return WB;
-       TB = 1;
-       let {
-         isClean: hh,
-         my: bh
-       } = iB(), Bh = SB(), xh = QB(), Vh = NB(), kh = gB(), Oh = (FB(), qB()), vh = GB(), Zh = cB();
-       const Rh = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
- ... (47 more removed lines; see GitHub link above)
+         get wheelZRotateRelative() {
+           return this._wheelZAction !== rm.RotateRelative ? null : this._wheelZActionCoordinate
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2825-L2861` → after: `L2045-L2046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2045-L2046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2045-L2046) · [Before (L2825-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2825-L2861)

```diff
-       }
- 
-       function th(bh) {
-         return bh[hh] = !1, bh.nodes && bh.nodes.forEach((hh => th(hh))), bh
-       }
-       let fh = {};
-       class Xh {
-         constructor(hh, Bh, xh) {
-           let kh;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Bh || null === Bh || "root" !== Bh.type && "document" !== Bh.type)
-             if (Bh instanceof Xh || Bh instanceof Oh) kh = th(Bh.root), Bh.map && ("undefined" === typeof xh.map && (xh.map = {}), xh.map.inline || (xh.map.inline = !1), xh.map.prev = Bh.map);
-             else {
-               let hh = vh;
-               xh.syntax && (hh = xh.syntax.parse), xh.parser && (hh = xh.parser), hh.parse && (hh = hh.parse);
-               try {
-                 kh = hh(Bh, xh)
- ... (21 more removed lines; see GitHub link above)
+         set wheelXMoveScene(mm) {
+           null === mm && this._wheelXAction !== rm.MoveScene || (this._wheelXAction = rm.MoveScene, this._wheelXActionCoordinate = mm)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2863-L2864` → after: `L2048-L2049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2048-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2048-L2049) · [Before (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2863-L2864)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
+         get wheelXMoveScene() {
+           return this._wheelXAction !== rm.MoveScene ? null : this._wheelXActionCoordinate
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2866-L2873` → after: `L2051-L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2051-L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2051-L2052) · [Before (L2866-L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2866-L2873)

```diff
-         handleError(hh, bh) {
-           let Bh = this.result.lastPlugin;
-           try {
-             bh && bh.addToError(hh), this.error = hh, "CssSyntaxError" !== hh.name || hh.plugin ? Bh.postcssVersion : (hh.plugin = Bh.postcssPlugin, hh.setMessage())
-           } catch (xh) {
-             console && console.error && console.error(xh)
-           }
-           return hh
+         set wheelYMoveScene(mm) {
+           null === mm && this._wheelYAction !== rm.MoveScene || (this._wheelYAction = rm.MoveScene, this._wheelYActionCoordinate = mm)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2875-L2930` → after: `L2054-L2055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2054-L2055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2054-L2055) · [Before (L2875-L2930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2875-L2930)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let hh = (hh, bh, Bh) => {
-             this.listeners[bh] || (this.listeners[bh] = []), this.listeners[bh].push([hh, Bh])
-           };
-           for (let bh of this.plugins)
-             if ("object" === typeof bh)
-               for (let Bh in bh) {
-                 if (!nh[Bh] && /^[A-Z]/.test(Bh)) throw new Error(`Unknown event ${Bh} in ${bh.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!oh[Bh])
-                   if ("object" === typeof bh[Bh])
-                     for (let xh in bh[Bh]) hh(bh, "*" === xh ? Bh : Bh + "-" + xh.toLowerCase(), bh[Bh][xh]);
-                   else "function" === typeof bh[Bh] && hh(bh, Bh, bh[Bh])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
- ... (40 more removed lines; see GitHub link above)
+         get wheelYMoveScene() {
+           return this._wheelYAction !== rm.MoveScene ? null : this._wheelYActionCoordinate
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2932-L2945` → after: `L2057-L2058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2057-L2058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2057-L2058) · [Before (L2932-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2932-L2945)

```diff
-         runOnRoot(hh) {
-           this.result.lastPlugin = hh;
-           try {
-             if ("object" === typeof hh && hh.Once) {
-               if ("document" === this.result.root.type) {
-                 let bh = this.result.root.nodes.map((bh => hh.Once(bh, this.helpers)));
-                 return Wh(bh[0]) ? Promise.all(bh) : bh
-               }
-               return hh.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof hh) return hh(this.result.root, this.result)
-           } catch (bh) {
-             throw this.handleError(bh)
-           }
+         set wheelZMoveScene(mm) {
+           null === mm && this._wheelZAction !== rm.MoveScene || (this._wheelZAction = rm.MoveScene, this._wheelZActionCoordinate = mm)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2947-L2975` → after: `L2060-L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2060-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2060-L2061) · [Before (L2947-L2975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2947-L2975)

```diff
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let hh = this.result.opts,
-             bh = xh;
-           hh.syntax && (bh = hh.syntax.stringify), hh.stringifier && (bh = hh.stringifier), bh.stringify && (bh = bh.stringify);
-           let Vh = new Bh(bh, this.result.root, this.result.opts).generate();
-           return this.result.css = Vh[0], this.result.map = Vh[1], this.result
-         }
-         sync() {
-           if (this.error) throw this.error;
-           if (this.processed) return this.result;
-           if (this.processed = !0, this.processing) throw this.getAsyncError();
-           for (let hh of this.plugins) {
-             if (Wh(this.runOnRoot(hh))) throw this.getAsyncError()
- ... (13 more removed lines; see GitHub link above)
+         get wheelZMoveScene() {
+           return this._wheelZAction !== rm.MoveScene ? null : this._wheelZActionCoordinate
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2977-L2978` → after: `L2063-L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2063-L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2063-L2069) · [Before (L2977-L2978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2977-L2978)

```diff
-         toString() {
-           return this.css
+         checkInputs() {
+           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
+           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.Vxm().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const mm = Om.b.Zero();
+           this.camera.getViewMatrix().invertToRef(mm);
+           const xm = Om.n.Zero();
+           Om.n.TransformNormalToRef(this._moveRelative, mm, xm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(xm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2980-L2991` → after: `L2071-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2071-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2071-L2072) · [Before (L2980-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2980-L2991)

```diff
-         visitSync(hh, bh) {
-           for (let [xh, Vh] of hh) {
-             let hh;
-             this.result.lastPlugin = xh;
-             try {
-               hh = Vh(bh, this.helpers)
-             } catch (Bh) {
-               throw this.handleError(Bh, bh.proxyOf)
-             }
-             if ("root" !== bh.type && "document" !== bh.type && !bh.parent) return !0;
-             if (Wh(hh)) throw this.getAsyncError()
-           }
+         _updateCamera() {
+           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L2993-L3013` → after: `L2074-L2086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2074-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2074-L2086) · [Before (L2993-L3013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L2993-L3013)

```diff
-         visitTick(bh) {
-           let Bh = bh[bh.length - 1],
-             {
-               node: xh,
-               visitors: Vh
-             } = Bh;
-           if ("root" !== xh.type && "document" !== xh.type && !xh.parent) return void bh.pop();
-           if (Vh.length > 0 && Bh.visitorIndex < Vh.length) {
-             let [hh, bh] = Vh[Bh.visitorIndex];
-             Bh.visitorIndex += 1, Bh.visitorIndex === Vh.length && (Bh.visitors = [], Bh.visitorIndex = 0), this.result.lastPlugin = hh;
-             try {
-               return bh(xh.toProxy(), this.helpers)
-             } catch (Oh) {
-               throw this.handleError(Oh, xh)
-             }
-           }
- ... (5 more removed lines; see GitHub link above)
+         _updateCameraProperty(mm, xm, Qm) {
+           if (0 === mm) return;
+           if (null === xm || null === Qm) return;
+           let am = null;
+           switch (xm) {
+             case rm.MoveRelative:
+               am = this._moveRelative;
+               break;
+             case rm.RotateRelative:
+               am = this._rotateRelative;
+               break;
+             case rm.MoveScene:
+               am = this._moveScene
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3015-L3019` → after: `L2088-L2096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2088-L2096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2088-L2096) · [Before (L3015-L3019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3015-L3019)

```diff
-           let kh = Bh.events;
-           for (; Bh.eventIndex < kh.length;) {
-             let bh = kh[Bh.eventIndex];
-             if (Bh.eventIndex += 1, 0 === bh) return void(xh.nodes && xh.nodes.length && (xh[hh] = !0, Bh.iterator = xh.getIterator()));
-             if (this.listeners[bh]) return void(Bh.visitors = this.listeners[bh])
+           switch (Qm) {
+             case 0:
+               am.set(mm, 0, 0);
+               break;
+             case 1:
+               am.set(0, mm, 0);
+               break;
+             case 2:
+               am.set(0, 0, mm)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3056-L3103` → after: `L2099-L2109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2099-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2099-L2109) · [Before (L3056-L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3056-L3103)

```diff
-         get root() {
-           return this.sync().root
-         }
-         get[Symbol.toStringTag]() {
-           return "LazyResult"
-         }
-       }
-       return Xh.registerPostcss = hh => {
-         fh = hh
-       }, WB = Xh, Xh.default = Xh, Zh.registerLazyResult(Xh), kh.registerLazyResult(Xh), WB
-     }
- 
-     function PB() {
-       if (XB) return fB;
-       XB = 1;
-       let hh = function() {
- ... (32 more removed lines; see GitHub link above)
+       }, (() => {
+         const Om = "function" === typeof Symbol && Symbol.metadata ? Object.create(Fm[Symbol.metadata] ?? null) : void 0;
+         xm = [(0, Xm.D)()], Qm = [(0, Xm.D)()], nm = [(0, Xm.D)()], gm = [(0, Xm.D)()], Ym = [(0, Xm.D)()], cm = [(0, Xm.D)()], Km = [(0, Xm.D)()], ym = [(0, Xm.D)()], em = [(0, Xm.D)()], (0, am.i)(mm, null, xm, {
+           kind: "setter",
+           name: "wheelXMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelXMoveRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelXMoveRelative = xm
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3105-L3115` → after: `L2111-L2121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2111-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2111-L2121) · [Before (L3105-L3115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3105-L3115)

```diff
-             then(hh, bh) {
-               return this.async().then(hh, bh)
-             }
-             toString() {
-               return this._css
-             }
-             warnings() {
-               return []
-             }
-             get content() {
-               return this.result.css
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, Qm, {
+           kind: "setter",
+           name: "wheelYMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelYMoveRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelYMoveRelative = xm
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3117-L3118` → after: `L2123-L2133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2123-L2133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2123-L2133) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3117-L3118)

```diff
-             get css() {
-               return this.result.css
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, nm, {
+           kind: "setter",
+           name: "wheelZMoveRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelZMoveRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelZMoveRelative = xm
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3120-L3121` → after: `L2135-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2135-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2135-L2145) · [Before (L3120-L3121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3120-L3121)

```diff
-             get map() {
-               return this.result.map
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, gm, {
+           kind: "setter",
+           name: "wheelXRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelXRotateRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelXRotateRelative = xm
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3123-L3124` → after: `L2147-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2147-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2147-L2157) · [Before (L3123-L3124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3123-L3124)

```diff
-             get messages() {
-               return []
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, Ym, {
+           kind: "setter",
+           name: "wheelYRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelYRotateRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelYRotateRelative = xm
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3126-L3127` → after: `L2159-L2169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2159-L2169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2159-L2169) · [Before (L3126-L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3126-L3127)

```diff
-             get opts() {
-               return this.result.opts
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, cm, {
+           kind: "setter",
+           name: "wheelZRotateRelative",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelZRotateRelative" in mm,
+             set: (mm, xm) => {
+               mm.wheelZRotateRelative = xm
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3129-L3130` → after: `L2171-L2181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2171-L2181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2171-L2181) · [Before (L3129-L3130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3129-L3130)

```diff
-             get processor() {
-               return this.result.processor
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, Km, {
+           kind: "setter",
+           name: "wheelXMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelXMoveScene" in mm,
+             set: (mm, xm) => {
+               mm.wheelXMoveScene = xm
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3132-L3141` → after: `L2183-L2193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2183-L2193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2183-L2193) · [Before (L3132-L3141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3132-L3141)

```diff
-             get root() {
-               if (this._root) return this._root;
-               let hh, bh = Bh;
-               try {
-                 hh = bh(this._css, this._opts)
-               } catch (xh) {
-                 this.error = xh
-               }
-               if (this.error) throw this.error;
-               return this._root = hh, hh
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, ym, {
+           kind: "setter",
+           name: "wheelYMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelYMoveScene" in mm,
+             set: (mm, xm) => {
+               mm.wheelYMoveScene = xm
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3143-L3144` → after: `L2195-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2195-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2195-L2205) · [Before (L3143-L3144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3143-L3144)

```diff
-             get[Symbol.toStringTag]() {
-               return "NoWorkResult"
+           },
+           metadata: Om
+         }, null, bm), (0, am.i)(mm, null, em, {
+           kind: "setter",
+           name: "wheelZMoveScene",
+           static: !1,
+           private: !1,
+           access: {
+             has: mm => "wheelZMoveScene" in mm,
+             set: (mm, xm) => {
+               mm.wheelZMoveScene = xm
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3146-L3152` → after: `L2207-L2224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2207-L2224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2207-L2224) · [Before (L3146-L3152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3146-L3152)

```diff
-           }
-           return HB = Vh, Vh.default = Vh, HB
-         }(),
-         bh = yB(),
-         Bh = gB(),
-         xh = cB();
-       class Vh {
+           },
+           metadata: Om
+         }, null, bm), Om && Object.defineProperty(mm, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+           value: Om
+         })
+       })(), mm
+     })();
+     um.FreeCameraMouseWheelInput = dm;
+     let sm = (() => {
+       var mm;
+       let xm, Qm, nm = [],
+         gm = [],
+         Ym = [],
+ ... (2 more added lines; see GitHub link above)
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3154-L3164` → after: `L2226-L2257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2226-L2257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2226-L2257) · [Before (L3154-L3164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3154-L3164)

```diff
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-           this.version = "8.4.38", this.plugins = this.normalize(hh)
-         }
-         normalize(hh) {
-           let bh = [];
-           for (let Bh of hh)
-             if (!0 === Bh.postcss ? Bh = Bh() : Bh.postcss && (Bh = Bh.postcss), "object" === typeof Bh && Array.isArray(Bh.plugins)) bh = bh.concat(Bh.plugins);
-             else if ("object" === typeof Bh && Bh.postcssPlugin) bh.push(Bh);
-           else if ("function" === typeof Bh) bh.push(Bh);
-           else {
-             if ("object" !== typeof Bh || !Bh.parse && !Bh.stringify) throw new Error(Bh + " is not a PostCSS plugin")
+           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+           this.allowMouse = mm, this.touchAngularSensibility = (0, am.j)(this, nm, 2e5), this.touchMoveSensibility = ((0, am.j)(this, gm), (0, am.j)(this, Ym, 250)), this.singleFingerRotate = ((0, am.j)(this, cm), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+         }
+         attachControl(mm) {
+           mm = Jm.f.BackCompatCameraNoPreventDefault(arguments);
+           let xm = null;
+           if (void 0 === this._pointerInput && (this._onLostFocus = () => {
+               this._offsetX = null, this._offsetY = null
+             }, this._pointerInput = Qm => {
+               const am = Qm.event,
+                 Xm = "mouse" === am.pointerType || this._isSafari && "undefined" === typeof am.pointerType;
+               if (this.allowMouse || !Xm)
+                 if (Qm.type === km.b.POINTERDOWN) {
+                   if (mm || am.preventDefault(), this._pointerPressed.push(am.pointerId), 1 !== this._pointerPressed.length) return;
+                   xm = {
+                     x: am.clientX,
+ ... (16 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3168-L3170` → after: `L2260-L2267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2260-L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2260-L2267) · [Before (L3168-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3168-L3170)

```diff
-         process(Bh) {
-           let xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           return this.plugins.length || xh.parser || xh.stringifier || xh.syntax ? new bh(this, Bh, xh) : new hh(this, Bh, xh)
+         detachControl() {
+           if (this._pointerInput) {
+             if (this._observer && (this.camera.Vxm()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const mm = this.camera.mD().getInputElement();
+               mm && mm.removeEventListener("blur", this._onLostFocus), this._onLostFocus = null
+             }
+             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+           }
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3172-L3173` → after: `L2269-L2287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2269-L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2269-L2287) · [Before (L3172-L3173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3172-L3173)

```diff
-         use(hh) {
-           return this.plugins = this.plugins.concat(this.normalize([hh])), this
+         checkInputs() {
+           if (null === this._offsetX || null === this._offsetY) return;
+           if (0 === this._offsetX && 0 === this._offsetY) return;
+           const mm = this.camera,
+             xm = mm.movement.input,
+             Qm = xm.getEntry("touch", "rotate"),
+             am = xm.getEntry("touch", "translate"),
+             Xm = mm._calculateHandednessMultiplier(),
+             nm = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
+           if (Qm) {
+             const xm = Qm.sensitivity ?? 1 / this.touchAngularSensibility;
+             mm.cameraRotation.y = this._offsetX * Xm * xm, nm && (mm.cameraRotation.x = -this._offsetY * Xm * xm)
+           }
+           if (!nm && am) {
+             const xm = mm._computeLocalCameraSpeed(),
+               Qm = am.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
+ ... (3 more added lines; see GitHub link above)
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3176-L3247` → after: `L2337-L2338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2337-L2338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2337-L2338) · [Before (L3176-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3176-L3247)

```diff
-       return fB = Vh, Vh.default = Vh, xh.registerProcessor(Vh), Bh.registerProcessor(Vh), fB
-     }
-     const rB = Wb(function() {
-       if (lB) return wB;
-       lB = 1;
-       let hh = wb(),
-         bh = pB(),
-         Bh = yB(),
-         xh = NB(),
-         Vh = PB(),
-         kh = QB(),
-         Oh = function() {
-           if (mB) return KB;
-           mB = 1;
-           let hh = pB(),
-             bh = IB(),
- ... (56 more removed lines; see GitHub link above)
+       addKeyboard() {
+         return this.add(new Am), this
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3249-L3328` → after: `L2340-L2342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2340-L2342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2340-L2342) · [Before (L3249-L3328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3249-L3328)

```diff
-       return Kh.plugin = function(hh, bh) {
-         let Bh, xh = !1;
- 
-         function kh() {
-           console && console.warn && !xh && (xh = !0, console.warn(hh + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         return this._mouseInput || (this._mouseInput = new om(mm), this.add(this._mouseInput)), this
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3330-L3335` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2344-L2345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2344-L2345) · [Before (L3330-L3335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3330-L3335)

```diff
-       return null == bh || bh.stylesWithHoverClass.set(hh, xh), xh
-     }
- 
-     function MB() {
-       return {
-         stylesWithHoverClass: new Map
+       removeMouse() {
+         return this._mouseInput && this.remove(this._mouseInput), this
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3337-L3381` → after: `L2347-L2560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2347-L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2347-L2560) · [Before (L3337-L3381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3337-L3381)

```diff
-     }
-     const EB = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
-       uB = new WeakSet;
- 
-     function hx(hh) {
-       if (hh.UNSAFE_allowUnprotectedRebuild) return;
-       const bh = hh.doc.defaultView;
-       if (bh && (!uB.has(hh.doc) || ! function(hh) {
-           if (!hh || "IFRAME" !== hh.tagName) return !1;
-           if (!("sandbox" in hh)) return !1;
-           const bh = Array.from(hh.sandbox);
-           return 1 === bh.length && "allow-same-origin" === bh[0]
-         }(bh.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
-     }
- 
-     function bx(hh, bh, Bh, xh) {
- ... (29 more removed lines; see GitHub link above)
+       addMouseWheel() {
+         return this._mouseWheelInput || (this._mouseWheelInput = new dm, this.add(this._mouseWheelInput)), this
+       }
+       removeMouseWheel() {
+         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       }
+       addTouch() {
+         return this.add(new sm), this
+       }
+       clear() {
+         super.clear(), this._mouseInput = null
+       }
+     }(Gm = Nm.prototype).addDeviceOrientation ?? (Gm.addDeviceOrientation = (0, Um.h)("FreeCameraInputsManager", "addDeviceOrientation")), (fm = Nm.prototype).addVirtualJoystick ?? (fm.addVirtualJoystick = (0, Um.h)("FreeCameraInputsManager", "addVirtualJoystick")), (hm = Nm.prot … [truncated]
+     var wm = Qm(43796),
+       Im = Qm(43903);
+     let Em = (() => {
+ ... (198 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3384-L3385` → after: `L2617-L2623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2617-L2623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2617-L2623) · [Before (L3384-L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3384-L3385)

```diff
-             Vh || (hh += bh.length), bh = Oh.substring(vh, hh), vh = hh
-           } else Bh && (bh = Oh.substring(vh)); - 1 !== Rh && (bh = bh.substring(Rh)), xh && (-1 !== Rh || bh.endsWith("0p") && xh.startsWith("x")) && (Rh = xh.indexOf("}"), -1 !== Rh && (Rh += 1, bh += xh.substring(0, Rh))), hh.textContent = bh
+           }
+           let Qm = mm.getWorldMatrix();
+           mm.nonUniformScaling && (am.l.Matrix[0].Dmm(Qm), Qm = am.l.Matrix[0], Qm.setTranslationFromFloats(0, 0, 0), Qm.invert(), Qm.transposeToRef(am.l.Matrix[1]), Qm = am.l.Matrix[1]), am.n.TransformNormalToRef(xm, Qm, xm)
+         };
+         if (mm && cm(this.pickedMesh, Qm), this.ray) {
+           const xm = am.l.JG[0].Dmm(Qm);
+           mm || cm(this.pickedMesh, xm), am.n.Dot(xm, this.ray.direction) > 0 && Qm.negateInPlace()
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3387` → after: `L2625-L2638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2625-L2638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2625-L2638) · [Before (L3387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3387)

```diff
-       }(hh, Bh, kh, Oh) : (kh && (Bh = AB(Bh, Oh)), bh.appendChild(Vh.createTextNode(Bh)))
+         return Qm.normalize(), Qm
+       }
+       getTextureCoordinates() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.j.UVKind;
+         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(mm)) return null;
+         const xm = this.pickedMesh.sxm();
+         if (!xm) return null;
+         const Qm = this.pickedMesh.getVerticesData(mm);
+         if (!Qm) return null;
+         let Om = am.m.FromArray(Qm, 2 * xm[3 * this.faceId]),
+           nm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 1]),
+           gm = am.m.FromArray(Qm, 2 * xm[3 * this.faceId + 2]);
+         return Om = Om.scale(this.bu), nm = nm.scale(this.bv), gm = gm.scale(1 - this.bu - this.bv), new am.m(Om.x + nm.x + gm.x, Om.y + nm.y + gm.y)
+       }
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3389-L3440` → after: `L2640-L2694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2640-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2640-L2694) · [Before (L3389-L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3389-L3440)

```diff
- 
-     function Bx(hh, bh) {
-       var Bh;
-       const {
-         doc: xh,
-         hackCss: Vh,
-         cache: kh
-       } = bh;
-       switch (hh.type) {
-         case Zh.Document:
-           return xh.implementation.createDocument(null, "", null);
-         case Zh.DocumentType:
-           return xh.implementation.createDocumentType(hh.name || "html", hh.publicId, hh.systemId);
-         case Zh.Element: {
-           const Vh = function(hh) {
-             let bh = UB[hh.tagName] ? UB[hh.tagName] : hh.tagName;
- ... (36 more removed lines; see GitHub link above)
+   },
+   44243: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     let am = !1
+   },
+   44158: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => em
+     });
+     var am = Qm(43888),
+       Xm = Qm(43874),
+       Om = Qm(43881);
+     class nm {
+       constructor(mm, xm, Qm) {
+ ... (39 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3442-L3478` → after: `L2696-L2760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2696-L2760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2696-L2760) · [Before (L3442-L3478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3442-L3478)

```diff
-             if ("canvas" === Vh && "rr_dataURL" === bh) {
-               const hh = xh.createElement("img");
-               hh.onload = () => {
-                 const bh = kh.getContext("2d");
-                 bh && bh.drawImage(hh, 0, 0, hh.width, hh.height)
-               }, hh.src = Bh.toString(), kh.RRNodeType && (kh.rr_dataURL = Bh.toString())
-             } else if ("img" === Vh && "rr_dataURL" === bh) {
-               const bh = kh;
-               bh.currentSrc.startsWith("data:") || (bh.setAttribute("rrweb-original-src", hh.attributes.src), bh.src = Bh.toString())
-             }
-             if ("rr_width" === bh) kh.style.setProperty("width", Bh.toString());
-             else if ("rr_height" === bh) kh.style.setProperty("height", Bh.toString());
-             else if ("rr_mediaCurrentTime" === bh && "number" === typeof Bh) kh.currentTime = Bh;
-             else if ("rr_mediaState" === bh) switch (Bh) {
-               case "played":
-                 kh.play().catch((hh => console.warn("media playback error", hh)));
- ... (21 more removed lines; see GitHub link above)
+             Xm.n.TransformCoordinatesToRef(nm[am], mm, gm), xm.minimizeInPlace(gm), Qm.maximizeInPlace(gm)
+           }
+           Qm.subtractToRef(xm, this.extendSizeWorld).scaleInPlace(.5), Qm.addToRef(xm, this.centerWorld).scaleInPlace(.5)
+         }
+         Xm.n.FromArrayToRef(mm.m, 0, am[0]), Xm.n.FromArrayToRef(mm.m, 4, am[1]), Xm.n.FromArrayToRef(mm.m, 8, am[2]), this._worldMatrix = mm
+       }
+       isInFrustum(mm) {
+         return nm.IsInFrustum(this.vectorsWorld, mm)
+       }
+       isCompletelyInFrustum(mm) {
+         return nm.IsCompletelyInFrustum(this.vectorsWorld, mm)
+       }
+       intersectsPoint(mm) {
+         const xm = this.minimumWorld,
+           Qm = this.maximumWorld,
+           am = xm.x,
+ ... (49 more added lines; see GitHub link above)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3480-L3523` → after: `L2762-L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2762-L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2762-L2770) · [Before (L3480-L3523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3480-L3523)

```diff
-     }
- 
-     function xx(hh, bh) {
-       const {
-         doc: Bh,
-         mirror: xh,
-         skipChild: Vh = !1,
-         hackCss: kh = !0,
-         afterAppend: Oh,
-         cache: vh
-       } = bh;
-       if (xh.has(hh.id)) {
-         const bh = xh.getNode(hh.id),
-           Bh = xh.getMeta(bh);
-         if (nh = hh, (Rh = Bh) && nh && Rh.type === nh.type && (Rh.type === Zh.Document ? Rh.compatMode === nh.compatMode : Rh.type === Zh.DocumentType ? Rh.name === nh.name && Rh.publicId === nh.publicId && Rh.systemId === nh.systemId : Rh.type === Zh.Comment || Rh.type === Zh.T … [truncated]
-       }
- ... (28 more removed lines; see GitHub link above)
+       static IsInFrustum(mm, xm) {
+         for (let Qm = 0; Qm < 6; ++Qm) {
+           let am = !0;
+           const Xm = xm[Qm];
+           for (let xm = 0; xm < 8; ++xm)
+             if (Xm.dotCoordinate(mm[xm]) >= 0) {
+               am = !1;
+               break
+             } if (am) return !1
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3525` → after: `L2772-L2773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2772-L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2772-L2773) · [Before (L3525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3525)

```diff
-       return oh
+         return !0
+       }
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3527-L3560` → after: `L2775-L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2775-L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2775-L2833) · [Before (L3527-L3560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3527-L3560)

```diff
- 
-     function Vx(hh, bh) {
-       hx(bh);
-       const {
-         doc: Bh,
-         onVisit: xh,
-         hackCss: Vh = !0,
-         afterAppend: kh,
-         cache: Oh,
-         mirror: vh = new Qh
-       } = bh, Rh = xx(hh, {
-         doc: Bh,
-         mirror: vh,
-         skipChild: !1,
-         hackCss: Vh,
-         afterAppend: kh,
- ... (18 more removed lines; see GitHub link above)
+     nm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     class gm {
+       constructor(mm, xm, Qm) {
+         this.center = Xm.n.Zero(), this.centerWorld = Xm.n.Zero(), this.minimum = Xm.n.Zero(), this.maximum = Xm.n.Zero(), this.reConstruct(mm, xm, Qm)
+       }
+       reConstruct(mm, xm, Qm) {
+         this.minimum.Dmm(mm), this.maximum.Dmm(xm);
+         const am = Xm.n.Distance(mm, xm);
+         xm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * am, this._update(Qm || Xm.b.IdentityReadOnly)
+       }
+       scale(mm) {
+         const xm = gm._TmpVector3,
+           Qm = this.maximum.subtractToRef(this.minimum, xm[0]),
+           am = Qm.length();
+         Qm.normalizeFromLength(am);
+         const Xm = am * mm,
+ ... (43 more added lines; see GitHub link above)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3562-L3579` → after: `L2835-L2852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2835-L2852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2835-L2852) · [Before (L3562-L3579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3562-L3579)

```diff
-     var kx = Object.defineProperty,
-       Ox = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? kx(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh),
-       vx = Object.defineProperty,
-       Zx = (hh, bh, Bh) => ((hh, bh, Bh) => bh in hh ? vx(hh, bh, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: Bh
-       }) : hh[bh] = Bh)(hh, "symbol" !== typeof bh ? bh + "" : bh, Bh);
-     Date.now().toString();
-     let Rx = class {
- ... (2 more removed lines; see GitHub link above)
+     gm._TmpVector3 = (0, am.e)(3, Xm.n.Zero);
+     const Ym = {
+         min: 0,
+         max: 0
+       },
+       cm = {
+         min: 0,
+         max: 0
+       },
+       Km = (mm, xm, Qm) => {
+         const am = Xm.n.Dot(xm.centerWorld, mm),
+           Om = Math.abs(Xm.n.Dot(xm.directions[0], mm)) * xm.extendSize.x + Math.abs(Xm.n.Dot(xm.directions[1], mm)) * xm.extendSize.y + Math.abs(Xm.n.Dot(xm.directions[2], mm)) * xm.extendSize.z;
+         Qm.min = am - Om, Qm.max = am + Om
+       },
+       ym = (mm, xm, Qm) => (Km(mm, xm, Ym), Km(mm, Qm, cm), !(Ym.min > cm.max || cm.min > Ym.max));
+     class em {
+ ... (2 more added lines; see GitHub link above)
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3581-L3584` → after: `L2854-L2855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2854-L2855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2854-L2855) · [Before (L3581-L3584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3581-L3584)

```diff
-       getId(hh) {
-         var bh;
-         if (!hh) return -1;
-         return (null == (bh = this.getMeta(hh)) ? void 0 : bh.id) ?? -1
+       reConstruct(mm, xm, Qm) {
+         this.boundingBox.reConstruct(mm, xm, Qm), this.boundingSphere.reConstruct(mm, xm, Qm)
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3586-L3587` → after: `L2857-L2858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2857-L2858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2857-L2858) · [Before (L3586-L3587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3586-L3587)

```diff
-       getNode(hh) {
-         return this.idNodeMap.get(hh) || null
+       get minimum() {
+         return this.boundingBox.minimum
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3589-L3590` → after: `L2860-L2861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2860-L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2860-L2861) · [Before (L3589-L3590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3589-L3590)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       get maximum() {
+         return this.boundingBox.maximum
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3592-L3593` → after: `L2863-L2864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2863-L2864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2863-L2864) · [Before (L3592-L3593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3592-L3593)

```diff
-       getMeta(hh) {
-         return this.nodeMetaMap.get(hh) || null
+       get isLocked() {
+         return this._isLocked
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3595-L3597` → after: `L2866-L2867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2866-L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2866-L2867) · [Before (L3595-L3597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3595-L3597)

```diff
-       removeNodeFromMap(hh) {
-         const bh = this.getId(hh);
-         this.idNodeMap.delete(bh), hh.childNodes && hh.childNodes.forEach((hh => this.removeNodeFromMap(hh)))
+       set isLocked(mm) {
+         this._isLocked = mm
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3599-L3600` → after: `L2869-L2870`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2869-L2870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2869-L2870) · [Before (L3599-L3600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3599-L3600)

```diff
-       has(hh) {
-         return this.idNodeMap.has(hh)
+       update(mm) {
+         this._isLocked || (this.boundingBox._update(mm), this.boundingSphere._update(mm))
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3602-L3603` → after: `L2872-L2875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2872-L2875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2872-L2875) · [Before (L3602-L3603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3602-L3603)

```diff
-       hasNode(hh) {
-         return this.nodeMetaMap.has(hh)
+       centerOn(mm, xm) {
+         const Qm = em._TmpVector3[0].Dmm(mm).subtractInPlace(xm),
+           am = em._TmpVector3[1].Dmm(mm).addInPlace(xm);
+         return this.boundingBox.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this.boundingSphere.reConstruct(Qm, am, this.boundingBox.getWorldMatrix()), this
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3605-L3607` → after: `L2877-L2880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2877-L2880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2877-L2880) · [Before (L3605-L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3605-L3607)

```diff
-       add(hh, bh) {
-         const Bh = bh.id;
-         this.idNodeMap.set(Bh, hh), this.nodeMetaMap.set(hh, bh)
+       encapsulate(mm) {
+         const xm = Xm.n.Minimize(this.minimum, mm),
+           Qm = Xm.n.Maximize(this.maximum, mm);
+         return this.reConstruct(xm, Qm, this.boundingBox.getWorldMatrix()), this
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3609-L3615` → after: `L2882-L2886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2882-L2886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2882-L2886) · [Before (L3609-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3609-L3615)

```diff
-       replace(hh, bh) {
-         const Bh = this.getNode(hh);
-         if (Bh) {
-           const hh = this.nodeMetaMap.get(Bh);
-           hh && this.nodeMetaMap.set(bh, hh)
-         }
-         this.idNodeMap.set(hh, bh)
+       encapsulateBoundingInfo(mm) {
+         const xm = Xm.l.Matrix[0];
+         this.boundingBox.getWorldMatrix().invertToRef(xm);
+         const Qm = Xm.l.JG[0];
+         return Xm.n.TransformCoordinatesToRef(mm.boundingBox.minimumWorld, xm, Qm), this.encapsulate(Qm), Xm.n.TransformCoordinatesToRef(mm.boundingBox.maximumWorld, xm, Qm), this.encapsulate(Qm), this
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3617-L3618` → after: `L2888-L2916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2888-L2916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2888-L2916) · [Before (L3617-L3618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3617-L3618)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       scale(mm) {
+         return this.boundingBox.scale(mm), this.boundingSphere.scale(mm), this
+       }
+       isInFrustum(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if ((2 === xm || 3 === xm) && this.boundingSphere.isCenterInFrustum(mm)) return !0;
+         if (!this.boundingSphere.isInFrustum(mm)) return !1;
+         return !(1 !== xm && 3 !== xm) || this.boundingBox.isInFrustum(mm)
+       }
+       get diagonalLength() {
+         const mm = this.boundingBox;
+         return mm.maximumWorld.subtractToRef(mm.minimumWorld, em._TmpVector3[0]).length()
+       }
+       isCompletelyInFrustum(mm) {
+         return this.boundingBox.isCompletelyInFrustum(mm)
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3647-L3649` → after: `L2919-L2926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2919-L2926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2919-L2926) · [Before (L3647-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3647-L3649)

```diff
-     var Wx, Tx = {
-       exports: {}
-     };
+     em._TmpVector3 = (0, am.e)(2, Xm.n.Zero)
+   },
+   43861: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Om
+     });
+     var am = Qm(43796);
+     let Xm = !1;
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3652-L3682` → after: `L2929-L2945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2929-L2945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2929-L2945) · [Before (L3652-L3682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3652-L3682)

```diff
-       if (Wx) return Tx.exports;
-       Wx = 1;
-       var hh = String,
-         bh = function() {
-           return {
-             isColorSupported: !1,
-             reset: hh,
-             bold: hh,
-             dim: hh,
-             italic: hh,
-             underline: hh,
-             inverse: hh,
-             hidden: hh,
-             strikethrough: hh,
-             black: hh,
-             red: hh,
- ... (15 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.d.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, am.d.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, am.d.prototype.createRenderPassId = function(mm) {
+         const xm = ++am.d._RenderPassIdCounter;
+         return this._renderPassNames[xm] = mm ?? "NONAME", xm
+       }, am.d.prototype.releaseRenderPassId = function(mm) {
+         this._renderPassNames[mm] = void 0;
+         for (let xm = 0; xm < this.scenes.length; ++xm) {
+           const Qm = this.scenes[xm];
+           for (let xm = 0; xm < Qm.meshes.length; ++xm) {
+             const am = Qm.meshes[xm];
+             if (am._releaseRenderPassId(mm), am.uxm)
+               for (let xm = 0; xm < am.uxm.length; ++xm) {
+                 am.uxm[xm]._removeDrawWrapper(mm)
+ ... (1 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3684-L3685` → after: `L2947-L2949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2947-L2949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2947-L2949) · [Before (L3684-L3685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3684-L3685)

```diff
-         };
-       return Tx.exports = bh(), Tx.exports.createColors = bh, Tx.exports
+         }
+         this._onReleaseRenderPassObservable?.notifyObservers(mm)
+       })
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3687-L3693` → after: `L2951-L2957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2951-L2957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2951-L2957) · [Before (L3687-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3687-L3693)

```diff
-     const tx = ox(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var fx, Xx;
+   },
+   43863: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om
+     });
+     var am = Qm(43745);
+     let Xm = !1;
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3696-L3714` → after: `L2960-L2989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2960-L2989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2960-L2989) · [Before (L3696-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3696-L3714)

```diff
-       if (Xx) return fx;
-       Xx = 1;
-       let hh = Hx(),
-         bh = tx;
-       class Bh extends Error {
-         constructor(hh, bh, xh, Vh, kh, Oh) {
-           super(hh), this.name = "CssSyntaxError", this.reason = hh, kh && (this.file = kh), Vh && (this.source = Vh), Oh && (this.plugin = Oh), "undefined" !== typeof bh && "undefined" !== typeof xh && ("number" === typeof bh ? (this.line = bh, this.column = xh) : (this.line = b … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Bh) {
-           if (!this.source) return "";
-           let xh = this.source;
-           null == Bh && (Bh = hh.isColorSupported), bh && Bh && (xh = bh(xh));
-           let Vh, kh, Oh = xh.split(/\r?\n/),
- ... (3 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.ThinEngine.prototype.updateDynamicIndexBuffer = function(mm, xm) {
+         let Qm;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Qm = mm.is32Bits ? xm instanceof Uint32Array ? xm : new Uint32Array(xm) : xm instanceof Uint16Array ? xm : new Uint16Array(xm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Qm, … [truncated]
+       }, am.ThinEngine.prototype.updateDynamicVertexBuffer = function(mm, xm, Qm, am) {
+         this.bindArrayBuffer(mm), void 0 === Qm && (Qm = 0);
+         const Xm = xm.byteLength || xm.length;
+         void 0 === am || am >= Xm && 0 === Qm ? xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Float32Array(xm)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, xm) : xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Floa … [truncated]
+       })
+     }
+   },
+   43788: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => om,
+       e: () => Zm,
+       j: () => km,
+       h: () => fm,
+ ... (14 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3716-L3735` → after: `L2991-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2991-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L2991-L3004) · [Before (L3716-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3716-L3735)

```diff
-             let {
-               bold: bh,
-               gray: Bh,
-               red: xh
-             } = hh.createColors(!0);
-             Vh = hh => bh(xh(hh)), kh = hh => Bh(hh)
-           } else Vh = kh = hh => hh;
-           return Oh.slice(vh, Zh).map(((hh, bh) => {
-             let Bh = vh + 1 + bh,
-               xh = " " + (" " + Bh).slice(-Rh) + " | ";
-             if (Bh === this.line) {
-               let bh = kh(xh.replace(/\d/g, " ")) + hh.slice(0, this.column - 1).replace(/[^\t]/g, " ");
-               return Vh(">") + kh(xh) + hh + "\n " + bh + Vh("^")
-             }
-             return " " + kh(xh) + hh
-           })).join("\n")
- ... (4 more removed lines; see GitHub link above)
+             Xm.lineProcessor && (Qm = Xm.lineProcessor(Qm, xm.isFragment, xm.processingContext));
+             const am = xm.processor?.attributeKeywordName ?? "attribute",
+               Om = xm.isFragment && xm.processor?.varyingFragmentKeywordName ? xm.processor?.varyingFragmentKeywordName : !xm.isFragment && xm.processor?.varyingVertexKeywordName ? xm.processor?.varyingVertexKeywordName : "varying";
+             if (!xm.isFragment && Xm.attributeProcessor && this.line.startsWith(am)) Qm = Xm.attributeProcessor(this.line, mm, xm.processingContext);
+             else if (Xm.varyingProcessor && (Xm.varyingCheck?.(this.line, xm.isFragment) || !Xm.varyingCheck && this.line.startsWith(Om))) Qm = Xm.varyingProcessor(this.line, xm.isFragment, mm, xm.processingContext);
+             else if (Xm.uniformProcessor && Xm.uniformRegexp && Xm.uniformRegexp.test(this.line)) xm.lookForClosingBracketForUniformBuffer || (Qm = Xm.uniformProcessor(this.line, xm.isFragment, mm, xm.processingContext));
+             else if (Xm.uniformBufferProcessor && Xm.uniformBufferRegexp && Xm.uniformBufferRegexp.test(this.line)) xm.lookForClosingBracketForUniformBuffer || (Qm = Xm.uniformBufferProcessor(this.line, xm.isFragment, xm.processingContext), xm.lookForClosingBracketForUniformBuffe … [truncated]
+             else if (Xm.textureProcessor && Xm.textureRegexp && Xm.textureRegexp.test(this.line)) Qm = Xm.textureProcessor(this.line, xm.isFragment, mm, xm.processingContext);
+             else if ((Xm.uniformProcessor || Xm.uniformBufferProcessor) && this.line.startsWith("uniform") && !xm.lookForClosingBracketForUniformBuffer) {
+               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? Xm.uniformProcessor && (Qm = Xm.uniformProcessor(this.line, xm.isFragment, mm, xm.processingContext)) : Xm.uniformBufferProcessor && (Qm = Xm.uniformBufferProcessor(this.line, xm.isFragment,  … [truncated]
+             }
+             xm.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (xm.lookForClosingBracketForUniformBuffer = !1, Xm.endOfUniformBufferProcessor && (Qm = Xm.endOfUniformBufferProcessor(this.line, xm.isFragment, xm.processingContext)))
+           }
+           am += Qm + "\n"
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3740-L3800` → after: `L3010-L3026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3010-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3010-L3026) · [Before (L3740-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3740-L3800)

```diff
-     var mx, wx, lx, Cx, ix, Yx, Qx, Lx, px, dx, Ix, Jx, Sx, ax, Nx, gx, Fx, sx, qx, zx, cx, Dx, jx, ex, Gx, yx, Px, rx, Ux, Ax, Mx, Ex, ux, hV, bV, BV, xV, VV, kV, OV, vV, ZV, RV, nV, oV, WV, TV, HV, tV, fV, XV, KV, mV, wV = {};
- 
-     function lV() {
-       return mx || (mx = 1, wV.isClean = Symbol("isClean"), wV.my = Symbol("my")), wV
-     }
- 
-     function CV() {
-       if (lx) return wx;
-       lx = 1;
-       const hh = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
- ... (45 more removed lines; see GitHub link above)
+     class Xm {
+       constructor() {
+         this._lines = []
+       }
+       get currentLine() {
+         return this._lines[this.lineIndex]
+       }
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
+       }
+       set lines(mm) {
+         this._lines.length = 0;
+         for (const xm of mm) {
+           if (!xm || "\r" === xm) continue;
+           if ("#" === xm[0]) {
+             this._lines.push(xm);
+ ... (1 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3802-L3832` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3028-L3032) · [Before (L3802-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3802-L3832)

```diff
-         }
-         comment(hh) {
-           let bh = this.raw(hh, "left", "commentLeft"),
-             Bh = this.raw(hh, "right", "commentRight");
-           this.builder("/*" + bh + hh.text + Bh + "*/", hh)
-         }
-         decl(hh, bh) {
-           let Bh = this.raw(hh, "between", "colon"),
-             xh = hh.prop + Bh + this.rawValue(hh, "value");
-           hh.important && (xh += hh.raws.important || " !important"), bh && (xh += ";"), this.builder(xh, hh)
-         }
-         document(hh) {
-           this.body(hh)
-         }
-         raw(bh, Bh, xh) {
-           let Vh;
- ... (15 more removed lines; see GitHub link above)
+           const mm = xm.trim();
+           if (!mm) continue;
+           if (mm.startsWith("//")) {
+             this._lines.push(xm);
+             continue
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3834-L3886` → after: `L3034-L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3034-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3034-L3041) · [Before (L3834-L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3834-L3886)

```diff
-           var vh;
-           return "undefined" === typeof Vh && (Vh = hh[xh]), Oh.rawCache[xh] = Vh, Vh
-         }
-         rawBeforeClose(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if (hh.nodes && hh.nodes.length > 0 && "undefined" !== typeof hh.raws.after) return bh = hh.raws.after, bh.includes("\n") && (bh = bh.replace(/[^\n]+$/, "")), !1
-           })), bh && (bh = bh.replace(/\S/g, "")), bh
-         }
-         rawBeforeComment(hh, bh) {
-           let Bh;
-           return hh.walkComments((hh => {
-             if ("undefined" !== typeof hh.raws.before) return Bh = hh.raws.before, Bh.includes("\n") && (Bh = Bh.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Bh ? Bh = this.raw(bh, null, "beforeDecl") : Bh && (Bh = Bh.replace(/\S/g, "")), Bh
-         }
-         rawBeforeDecl(hh, bh) {
- ... (37 more removed lines; see GitHub link above)
+           const Qm = mm.indexOf(";");
+           if (-1 === Qm) this._lines.push(mm);
+           else if (Qm === mm.length - 1) mm.length > 1 && this._lines.push(mm);
+           else {
+             const mm = xm.split(";");
+             for (let xm = 0; xm < mm.length; xm++) {
+               let Qm = mm[xm];
+               Qm && (Qm = Qm.trim(), Qm && this._lines.push(Qm + (xm !== mm.length - 1 ? ";" : "")))
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3888-L3905` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3043) · [Before (L3888-L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3888-L3905)

```diff
-           })), bh
-         }
-         rawSemicolon(hh) {
-           let bh;
-           return hh.walk((hh => {
-             if (hh.nodes && hh.nodes.length && "decl" === hh.last.type && (bh = hh.raws.semicolon, "undefined" !== typeof bh)) return !1
-           })), bh
-         }
-         rawValue(hh, bh) {
-           let Bh = hh[bh],
-             xh = hh.raws[bh];
-           return xh && xh.value === Bh ? xh.raw : Bh
-         }
-         root(hh) {
-           this.body(hh), hh.raws.after && this.builder(hh.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3907-L3909` → after: `L3045-L3051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3045-L3051) · [Before (L3907-L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3907-L3909)

```diff
-         stringify(hh, bh) {
-           if (!this[hh.type]) throw new Error("Unknown AST node type " + hh.type + ". Maybe you need to change PostCSS stringifier.");
-           this[hh.type](hh, bh)
+       }
+     }
+     class Om extends am {
+       process(mm, xm, Qm) {
+         for (let am = 0; am < this.children.length; am++) {
+           const Xm = this.children[am];
+           if (Xm.isValid(mm)) return Xm.process(mm, xm, Qm)
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3914-L3921` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3056-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3056-L3058) · [Before (L3914-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3914-L3921)

```diff
- 
-     function iV() {
-       if (ix) return Cx;
-       ix = 1;
-       let hh = CV();
- 
-       function bh(bh, Bh) {
-         new hh(Bh).stringify(bh)
+     class nm extends am {
+       isValid(mm) {
+         return this.testExpression.isTrue(mm)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3925-L3941` → after: `L3061-L3170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3061-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3061-L3170) · [Before (L3925-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3925-L3941)

```diff
- 
-     function YV() {
-       if (Qx) return Yx;
-       Qx = 1;
-       let {
-         isClean: hh,
-         my: bh
-       } = lV(), Bh = Kx(), xh = CV(), Vh = iV();
- 
-       function kh(hh, bh) {
-         let Bh = new hh.constructor;
-         for (let xh in hh) {
-           if (!Object.prototype.hasOwnProperty.call(hh, xh)) continue;
-           if ("proxyCache" === xh) continue;
-           let Vh = hh[xh],
-             Oh = typeof Vh;
- ... (1 more removed lines; see GitHub link above)
+     class gm {
+       isTrue(mm) {
+         return !0
+       }
+       static postfixToInfix(mm) {
+         const xm = [];
+         for (const Qm of mm)
+           if (void 0 === gm._OperatorPriority[Qm]) xm.push(Qm);
+           else {
+             const mm = xm[xm.length - 1],
+               am = xm[xm.length - 2];
+             xm.length -= 2, xm.push(`(${am}${Qm}${mm})`)
+           } return xm[xm.length - 1]
+       }
+       static infixToPostfix(mm) {
+         const xm = gm._InfixToPostfixCache.get(mm);
+ ... (94 more added lines; see GitHub link above)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3945-L4098` → after: `L3174-L3208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3174-L3208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3174-L3208) · [Before (L3945-L4098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L3945-L4098)

```diff
-       class Oh {
-         constructor() {
-           let Bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[hh] = !1, this[bh] = !0;
-           for (let hh in Bh)
-             if ("nodes" === hh) {
-               this.nodes = [];
-               for (let bh of Bh[hh]) "function" === typeof bh.clone ? this.append(bh.clone()) : this.append(bh)
-             } else this[hh] = Bh[hh]
-         }
-         addToError(hh) {
-           if (hh.postcssNode = this, hh.stack && this.source && /\n\s{4}at /.test(hh.stack)) {
-             let bh = this.source;
-             hh.stack = hh.stack.replace(/\n\s{4}at /, `$&${bh.input.from}:${bh.start.line}:${bh.start.column}$&`)
-           }
-           return hh
- ... (138 more removed lines; see GitHub link above)
+     }
+     var em = Qm(43785),
+       Fm = Qm(43782);
+     const bm = /defined\s*?\((.+?)\)/g,
+       Vm = /defined\s*?\[(.+?)\]/g,
+       Dm = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       um = /__decl__/,
+       Pm = /light\{X\}.(\w*)/g,
+       tm = /\{X\}/g,
+       Jm = [],
+       Am = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
+ 
+     function Zm(mm) {
+       mm.processor && mm.processor.initializeShaders && mm.processor.initializeShaders(mm.processingContext)
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4100-L4145` → after: `L3210-L3212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3210-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3210-L3212) · [Before (L4100-L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4100-L4145)

```diff
-         }
-         toJSON(hh, bh) {
-           let Bh = {},
-             xh = null == bh;
-           bh = bh || new Map;
-           let Vh = 0;
-           for (let kh in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, kh)) continue;
-             if ("parent" === kh || "proxyCache" === kh) continue;
-             let hh = this[kh];
-             if (Array.isArray(hh)) Bh[kh] = hh.map((hh => "object" === typeof hh && hh.toJSON ? hh.toJSON(null, bh) : hh));
-             else if ("object" === typeof hh && hh.toJSON) Bh[kh] = hh.toJSON(null, bh);
-             else if ("source" === kh) {
-               let xh = bh.get(hh.input);
-               null == xh && (xh = Vh, bh.set(hh.input, Vh), Vh++), Bh[kh] = {
-                 end: hh.end,
- ... (30 more removed lines; see GitHub link above)
+         }(mm, xm, am);
+         Qm(Xm, mm)
+       }))
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4148-L4161` → after: `L3215-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3215-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3215-L3218) · [Before (L4148-L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4148-L4161)

```diff
-     function QV() {
-       if (px) return Lx;
-       px = 1;
-       let hh = YV();
-       class bh extends hh {
-         constructor(hh) {
-           hh && "undefined" !== typeof hh.value && "string" !== typeof hh.value && (hh = {
-             ...hh,
-             value: String(hh.value)
-           }), super(hh), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function om(mm, xm, Qm) {
+       return Qm.processor && Qm.processor.finalizeShaders ? Qm.processor.finalizeShaders(mm, xm, Qm.processingContext) : {
+         vertexCode: mm,
+         fragmentCode: xm
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4166-L4185` → after: `L3222-L3233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3222-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3222-L3233) · [Before (L4166-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4166-L4185)

```diff
-     function LV() {
-       if (Ix) return dx;
-       Ix = 1;
-       return dx = {
-         nanoid: function() {
-           let hh = "",
-             bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; bh--;) hh += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return hh
-         },
-         customAlphabet: function(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Bh = "",
-               xh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bh;
-             for (; xh--;) Bh += hh[Math.random() * hh.length | 0];
- ... (4 more removed lines; see GitHub link above)
+     function Sm(mm) {
+       const xm = /defined\((.+)\)/.exec(mm);
+       if (xm && xm.length) return new Ym(xm[1].trim(), "!" === mm[0]);
+       const Qm = ["==", "!=", ">=", "<=", "<", ">"];
+       let am = "",
+         Xm = 0;
+       for (am of Qm)
+         if (Xm = mm.indexOf(am), Xm > -1) break;
+       if (-1 === Xm) return new Ym(mm);
+       const Om = mm.substring(0, Xm).trim(),
+         nm = mm.substring(Xm + am.length).trim();
+       return new ym(Om, am, nm)
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4188-L4230` → after: `L3236-L3265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3236-L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3236-L3265) · [Before (L4188-L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4188-L4230)

```diff
-     function pV() {
-       if (Sx) return Jx;
-       Sx = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = tx, {
-         existsSync: Bh,
-         readFileSync: xh
-       } = tx, {
-         dirname: Vh,
-         join: kh
-       } = tx;
-       class Oh {
-         constructor(hh, bh) {
-           if (!1 === bh.map) return;
- ... (27 more removed lines; see GitHub link above)
+     function Tm(mm, xm) {
+       const Qm = new nm,
+         am = mm.substring(0, xm);
+       let Xm = mm.substring(xm);
+       return Xm = Xm.substring(0, (Xm.indexOf("//") + 1 || Xm.length + 1) - 1).trim(), Qm.testExpression = "#ifdef" === am ? new Ym(Xm) : "#ifndef" === am ? new Ym(Xm, !0) : function(mm) {
+         mm = mm.replace(bm, "defined[$1]");
+         const xm = gm.infixToPostfix(mm),
+           Qm = [];
+         for (const Xm of xm)
+           if ("||" !== Xm && "&&" !== Xm) Qm.push(Xm);
+           else if (Qm.length >= 2) {
+           let mm = Qm[Qm.length - 1],
+             xm = Qm[Qm.length - 2];
+           Qm.length -= 2;
+           const am = "&&" == Xm ? new Km : new cm;
+           "string" === typeof mm && (mm = mm.replace(Vm, "defined($1)")), "string" === typeof xm && (xm = xm.replace(Vm, "defined($1)")), am.leftOperand = "string" === typeof xm ? Sm(xm) : xm, am.rightOperand = "string" === typeof mm ? Sm(mm) : mm, Qm.push(am)
+ ... (14 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4232-L4233` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3267-L3269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3267-L3269) · [Before (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4232-L4233)

```diff
-         loadFile(hh) {
-           if (this.root = Vh(hh), Bh(hh)) return this.mapFile = hh, xh(hh, "utf-8").toString().trim()
+         if ("#elif" === nm) {
+           const mm = Tm(Om, 5);
+           xm.children.push(mm), Qm = mm
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4235-L4249` → after: `L3271-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3271-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3271-L3305) · [Before (L4235-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4235-L4249)

```diff
-         loadMap(Bh, xh) {
-           if (!1 === xh) return !1;
-           if (xh) {
-             if ("string" === typeof xh) return xh;
-             if ("function" !== typeof xh) {
-               if (xh instanceof hh) return bh.fromSourceMap(xh).toString();
-               if (xh instanceof bh) return xh.toString();
-               if (this.isMap(xh)) return JSON.stringify(xh);
-               throw new Error("Unsupported previous source map format: " + xh.toString())
-             } {
-               let hh = xh(Bh);
-               if (hh) {
-                 let bh = this.loadFile(hh);
-                 if (!bh) throw new Error("Unable to load previous source map: " + hh.toString());
-                 return bh
+       }
+     }
+ 
+     function dm(mm, xm, Qm) {
+       for (; mm.canRead;) {
+         mm.lineIndex++;
+         const Xm = mm.currentLine;
+         if (Xm.indexOf("#") >= 0) {
+           const am = Am.exec(Xm);
+           if (am && am.length) {
+             switch (am[0]) {
+               case "#ifdef": {
+                 const am = new Om;
+                 xm.children.push(am);
+                 const nm = Tm(Xm, 6);
+                 am.children.push(nm), rm(mm, am, nm, Qm);
+ ... (19 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4252-L4257` → after: `L3308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3308) · [Before (L4252-L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let hh = this.annotation;
-               return Bh && (hh = kh(Vh(Bh), hh)), this.loadFile(hh)
-             }
+             continue
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4260-L4264` → after: `L3311-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3311-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3311-L3314) · [Before (L4260-L4264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4260-L4264)

```diff
-         startWith(hh, bh) {
-           return !!hh && hh.substr(0, bh.length) === bh
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const nm = new am;
+         if (nm.line = Xm, xm.children.push(nm), "#" === Xm[0] && "d" === Xm[1]) {
+           const mm = Xm.replace(";", "").split(" ");
+           nm.additionalDefineKey = mm[1], 3 === mm.length && (nm.additionalDefineValue = mm[2])
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4267` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3317) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4267)

```diff
-       return Jx = Oh, Oh.default = Oh, Jx
+       return !1
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4270-L4294` → after: `L3320-L3355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3320-L3355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3320-L3355) · [Before (L4270-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4270-L4294)

```diff
-     function dV() {
-       if (Nx) return ax;
-       Nx = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = tx, {
-         fileURLToPath: Bh,
-         pathToFileURL: xh
-       } = tx, {
-         isAbsolute: Vh,
-         resolve: kh
-       } = tx, {
-         nanoid: Oh
-       } = LV(), vh = tx, Zh = Kx(), Rh = pV(), nh = Symbol("fromOffsetCache"), oh = Boolean(hh && bh), Wh = Boolean(kh && Vh);
-       class Th {
- ... (9 more removed lines; see GitHub link above)
+     function sm(mm, xm, Qm, Om) {
+       const nm = new am,
+         gm = new Xm;
+       return gm.lineIndex = -1, gm.lines = mm.split("\n"), dm(gm, nm, Om), nm.process(xm, Qm, Om)
+     }
+ 
+     function Gm(mm, xm) {
+       const Qm = mm.defines,
+         am = {};
+       for (const Xm of Qm) {
+         const mm = Xm.replace("#define", "").replace(";", "").trim().split(" ");
+         am[mm[0]] = mm.length > 1 ? mm[1] : ""
+       }
+       return 0 === mm.processor?.shaderLanguage && (am.GL_ES = "true"), am.__VERSION__ = mm.version, am[mm.platformName] = "true", (0, Fm.h)(am, xm?.isNDCHalfZRange, xm?.useReverseDepthBuffer, xm?.useExactSrgbConversions), am
+     }
+ 
+ ... (20 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4297-L4364` → after: `L3358-L3367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3358-L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3358-L3367) · [Before (L4297-L4364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4297-L4364)

```diff
-           this.file || (this.id = "<input css " + Oh(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(hh, bh, Bh) {
-           let Vh, kh, Oh, vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (bh && "object" === typeof bh) {
-             let hh = bh,
-               xh = Bh;
-             if ("number" === typeof hh.offset) {
-               let xh = this.fromOffset(hh.offset);
-               bh = xh.line, Bh = xh.col
-             } else bh = hh.line, Bh = hh.column;
-             if ("number" === typeof xh.offset) {
-               let hh = this.fromOffset(xh.offset);
-               kh = hh.line, Oh = hh.col
-             } else kh = xh.line, Oh = xh.column
-           } else if (!Bh) {
- ... (52 more removed lines; see GitHub link above)
+           if (gm[4]) {
+             const mm = gm[5];
+             if (-1 !== mm.indexOf("..")) {
+               const am = mm.split(".."),
+                 Xm = parseInt(am[0]);
+               let Om = parseInt(am[1]),
+                 nm = Qm.slice(0);
+               Qm = "", isNaN(Om) && (Om = xm.indexParameters[am[1]]);
+               for (let mm = Xm; mm < Om; mm++) xm.supportsUniformBuffers || (nm = nm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm += nm.replace(tm, mm.toString()) + "\n"
+             } else xm.supportsUniformBuffers || (Qm = Qm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm = Qm.replace(tm, mm)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4366-L4391` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3369-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3369-L3373) · [Before (L4366-L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4366-L4391)

```diff
-         }
-         mapResolve(hh) {
-           return /^\w+:\/\//.test(hh) ? hh : kh(this.map.consumer().sourceRoot || this.map.root || ".", hh)
-         }
-         origin(hh, bh, kh, Oh) {
-           if (!this.map) return !1;
-           let vh, Zh, Rh = this.map.consumer(),
-             nh = Rh.originalPositionFor({
-               column: bh,
-               line: hh
-             });
-           if (!nh.source) return !1;
-           "number" === typeof kh && (vh = Rh.originalPositionFor({
-             column: Oh,
-             line: kh
-           })), Zh = Vh(nh.source) ? xh(nh.source) : new URL(nh.source, this.map.consumer().sourceRoot || xh(this.map.mapFile));
- ... (10 more removed lines; see GitHub link above)
+           const am = [];
+           for (const mm of Xm) {
+             const xm = mm.split(gm[0]);
+             for (let mm = 0; mm < xm.length - 1; mm++) am.push(xm[mm]), am.push(Qm);
+             am.push(xm[xm.length - 1])
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4393-L4404` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3375) · [Before (L4393-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4393-L4404)

```diff
-           let Wh = Rh.sourceContentFor(nh.source);
-           return Wh && (oh.source = Wh), oh
-         }
-         toJSON() {
-           let hh = {};
-           for (let bh of ["hasBOM", "css", "file", "id"]) null != this[bh] && (hh[bh] = this[bh]);
-           return this.map && (hh.map = {
-             ...this.map
-           }, hh.map.consumerCache && (hh.map.consumerCache = void 0)), hh
-         }
-         get from() {
-           return this.file || this.id
+           Xm = am, Om = Om || Qm.indexOf("#include<") >= 0 || Qm.indexOf("#include <") >= 0
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4407` → after: `L3378-L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3378-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3378-L3380) · [Before (L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4407)

```diff
-       return ax = Th, Th.default = Th, vh && vh.registerInput && vh.registerInput(Th), ax
+       Jm.length = 0;
+       const nm = Xm.join("");
+       Om ? fm(nm.toString(), xm, Qm) : Qm(nm)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4409-L4587` → after: `L3382-L3384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3382-L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3382-L3384) · [Before (L4409-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4409-L4587)

```diff
- 
-     function IV() {
-       if (Fx) return gx;
-       Fx = 1;
-       let {
-         SourceMapConsumer: hh,
-         SourceMapGenerator: bh
-       } = tx, {
-         dirname: Bh,
-         relative: xh,
-         resolve: Vh,
-         sep: kh
-       } = tx, {
-         pathToFileURL: Oh
-       } = tx, vh = dV(), Zh = Boolean(hh && bh), Rh = Boolean(Bh && Vh && xh && kh);
-       return gx = class {
- ... (163 more removed lines; see GitHub link above)
+     const hm = {
+       loadFile: (mm, xm, Qm, am, Xm, Om) => {
+         throw (0, em.j)("FileTools")
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4590-L4598` → after: `L3387-L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3387-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3387-L3394) · [Before (L4590-L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4590-L4598)

```diff
- 
-     function JV() {
-       if (qx) return sx;
-       qx = 1;
-       let hh = YV();
-       class bh extends hh {
-         constructor(hh) {
-           super(hh), this.type = "comment"
-         }
+   },
+   43844: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => am
+     });
+     class am {
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4600-L4615` → after: `L3396-L3400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3396-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3396-L3400) · [Before (L4600-L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4600-L4615)

```diff
-       return sx = bh, bh.default = bh, sx
-     }
- 
-     function SV() {
-       if (cx) return zx;
-       cx = 1;
-       let hh, bh, Bh, xh, {
-           isClean: Vh,
-           my: kh
-         } = lV(),
-         Oh = QV(),
-         vh = JV(),
-         Zh = YV();
- 
-       function Rh(hh) {
-         return hh.map((hh => (hh.nodes && (hh.nodes = Rh(hh.nodes)), delete hh.source, hh)))
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           xm = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = xm, !mm && (mm = xm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
+         this.set(mm)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4617-L4620` → after: `L3402-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3402-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3402-L3404) · [Before (L4617-L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4617-L4620)

```diff
- 
-       function nh(hh) {
-         if (hh[Vh] = !1, hh.proxyOf.nodes)
-           for (let bh of hh.proxyOf.nodes) nh(bh)
+       setUsage() {}
+       set(mm) {
+         this._webGLTexture = mm
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4622-L4781` → after: `L3406-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3406-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3406-L3407) · [Before (L4622-L4781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4622-L4781)

```diff
-       class oh extends Zh {
-         append() {
-           for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-           for (let xh of bh) {
-             let hh = this.normalize(xh, this.last);
-             for (let bh of hh) this.proxyOf.nodes.push(bh)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(hh) {
-           if (super.cleanRaws(hh), this.nodes)
-             for (let bh of this.nodes) bh.cleanRaws(hh)
-         }
-         each(hh) {
-           if (!this.proxyOf.nodes) return;
-           let bh, Bh, xh = this.getIterator();
- ... (144 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4783-L4811` → after: `L3409-L3415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3409-L3415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3409-L3415) · [Before (L4783-L4811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4783-L4811)

```diff
-       return oh.registerParse = bh => {
-         hh = bh
-       }, oh.registerRule = hh => {
-         bh = hh
-       }, oh.registerAtRule = hh => {
-         Bh = hh
-       }, oh.registerRoot = hh => {
-         xh = hh
-       }, zx = oh, oh.default = oh, oh.rebuild = hh => {
-         "atrule" === hh.type ? Object.setPrototypeOf(hh, Bh.prototype) : "rule" === hh.type ? Object.setPrototypeOf(hh, bh.prototype) : "decl" === hh.type ? Object.setPrototypeOf(hh, Oh.prototype) : "comment" === hh.type ? Object.setPrototypeOf(hh, vh.prototype) : "root" === hh.t … [truncated]
-           oh.rebuild(hh)
-         }))
-       }, zx
-     }
- 
-     function aV() {
- ... (13 more removed lines; see GitHub link above)
+       addMSAARenderBuffer(mm) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(mm)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const mm of this._MSAARenderBuffers) this._context.deleteRenderbuffer(mm);
+           this._MSAARenderBuffers = null
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4814-L4818` → after: `L3418-L3424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3418-L3424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3418-L3424) · [Before (L4814-L4818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4814-L4818)

```diff
-       return xh.registerLazyResult = bh => {
-         hh = bh
-       }, xh.registerProcessor = hh => {
-         bh = hh
-       }, Dx = xh, xh.default = xh, Dx
+       getMSAARenderBuffer() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[mm] ?? null
+       }
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       }
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4821-L4827` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3438-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3438-L3439) · [Before (L4821-L4827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4821-L4827)

```diff
-     function NV() {
-       if (Gx) return ex;
-       Gx = 1;
-       let hh = {};
-       return ex = function(bh) {
-         hh[bh] || (hh[bh] = !0, "undefined" !== typeof console && console.warn && console.warn(bh))
-       }
+     function Om(mm, xm) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (xm ? xm + "\n" : "") + mm
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4830-L4850` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3442-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3442-L3445) · [Before (L4830-L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4830-L4850)

```diff
-     function gV() {
-       if (Px) return yx;
-       Px = 1;
-       class hh {
-         constructor(hh) {
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = hh, bh.node && bh.node.source) {
-             let hh = bh.node.rangeBy(bh);
-             this.line = hh.start.line, this.column = hh.start.column, this.endLine = hh.end.line, this.endColumn = hh.end.column
-           }
-           for (let Bh in bh) this[Bh] = bh[Bh]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
-             index: this.index,
-             plugin: this.plugin,
- ... (5 more removed lines; see GitHub link above)
+     function nm(mm, xm, Qm, Om, nm, gm, Ym) {
+       const cm = Ym || Xm.loadFile;
+       if (!cm) throw (0, am.j)("FileTools");
+       return cm(mm, xm, Qm, Om, nm, gm)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4853-L4875` → after: `L3448-L3452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3448-L3452) · [Before (L4853-L4875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4853-L4875)

```diff
-     function FV() {
-       if (Ux) return rx;
-       Ux = 1;
-       let hh = gV();
-       class bh {
-         constructor(hh, bh, Bh) {
-           this.processor = hh, this.messages = [], this.root = bh, this.opts = Bh, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(bh) {
-           let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Bh.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Bh.plugin = this.lastPlugin.postcssPlugin);
-           let xh = new hh(bh, Bh);
-           return this.messages.push(xh), xh
- ... (7 more removed lines; see GitHub link above)
+     function gm(mm, xm, Qm, am) {
+       if (mm) return xm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Qm ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(am ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let mm = "";
+         return xm && (mm += "#define IS_NDC_HALF_ZRANGE"), Qm && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), am && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4880-L4893` → after: `L3456-L3572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3456-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3456-L3572) · [Before (L4880-L4893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4880-L4893)

```diff
-     function sV() {
-       if (ux) return Ex;
-       ux = 1;
-       let hh = SV();
-       class bh extends hh {
-         constructor(hh) {
-           super(hh), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
+     function Ym(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         am = arguments.length > 3 ? arguments[3] : void 0;
+       switch (mm) {
+         case 3: {
+           const mm = new Int8Array(xm);
+           return am && mm.set(new Int8Array(am)), mm
+         }
+         case 0: {
+           const mm = new Uint8Array(xm);
+           return am && mm.set(new Uint8Array(am)), mm
+         }
+         case 4: {
+           const mm = "number" !== typeof xm ? new Int16Array(xm) : new Int16Array(Qm ? xm / 2 : xm);
+           return am && mm.set(new Int16Array(am)), mm
+         }
+ ... (101 more added lines; see GitHub link above)
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4897-L4921` → after: `L3575-L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3575-L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3575-L3661) · [Before (L4897-L4921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4897-L4921)

```diff
- 
-     function qV() {
-       if (bV) return hV;
-       bV = 1;
-       let hh, bh, Bh = SV();
-       class xh extends Bh {
-         constructor(hh) {
-           super(hh), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(hh, bh, Bh) {
-           let xh = super.normalize(hh);
-           if (bh)
-             if ("prepend" === Bh) this.nodes.length > 1 ? bh.raws.before = this.nodes[1].raws.before : delete bh.raws.before;
-             else if (this.first !== bh)
-             for (let Vh of xh) Vh.raws.before = bh.raws.before;
-           return xh
- ... (9 more removed lines; see GitHub link above)
+     class Km {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
+       }
+       get func() {
+         return this._func
+       }
+       set func(mm) {
+         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
+       }
+       get backFunc() {
+         return this._func
+       }
+       set backFunc(mm) {
+         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4929-L4948` → after: `L3664-L3742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3664-L3742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3664-L3742) · [Before (L4929-L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4929-L4948)

```diff
- 
-     function zV() {
-       if (xV) return BV;
-       xV = 1;
-       let hh = {
-         comma: bh => hh.split(bh, [","], !0),
-         space: bh => hh.split(bh, [" ", "\n", "\t"]),
-         split(hh, bh, Bh) {
-           let xh = [],
-             Vh = "",
-             kh = !1,
-             Oh = 0,
-             vh = !1,
-             Zh = "",
-             Rh = !1;
-           for (let nh of hh) Rh ? Rh = !1 : "\\" === nh ? Rh = !0 : vh ? nh === Zh && (vh = !1) : '"' === nh || "'" === nh ? (vh = !0, Zh = nh) : "(" === nh ? Oh += 1 : ")" === nh ? Oh > 0 && (Oh -= 1) : 0 === Oh && bh.includes(nh) && (kh = !0), kh ? ("" !== Vh && xh.push(Vh.trim … [truncated]
- ... (4 more removed lines; see GitHub link above)
+     class ym {
+       constructor() {
+         this.reset()
+       }
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ym.ALWAYS, this.opStencilFail = ym.KEEP, this.opDepthFail = ym.KEEP, this.opStencilDepthPass = ym.REPLACE, this.backFunc = ym.ALWAYS, this.backOpStencilFail = ym.KEEP, this.backOpDepthF … [truncated]
+       }
+       get stencilFunc() {
+         return this.func
+       }
+       set stencilFunc(mm) {
+         this.func = mm
+       }
+       get stencilBackFunc() {
+         return this.backFunc
+       }
+ ... (63 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4951-L4967` → after: `L3751-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3751-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3751-L3756) · [Before (L4951-L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4951-L4967)

```diff
-     function cV() {
-       if (kV) return VV;
-       kV = 1;
-       let hh = SV(),
-         bh = zV();
-       class Bh extends hh {
-         constructor(hh) {
-           super(hh), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return bh.comma(this.selector)
-         }
-         set selectors(hh) {
-           let bh = this.selector ? this.selector.match(/,\s*/) : null,
-             Bh = bh ? bh[0] : "," + this.raw("between", "beforeOpen");
-           this.selector = hh.join(Bh)
- ... (1 more removed lines; see GitHub link above)
+     function um(mm, xm) {
+       if (xm) {
+         const {
+           requestAnimationFrame: Qm
+         } = xm;
+         if ("function" === typeof Qm) return Qm(mm)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4969` → after: `L3758-L3764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3758-L3764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3758-L3764) · [Before (L4969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4969)

```diff
-       return VV = Bh, Bh.default = Bh, hh.registerRule(Bh), VV
+       if ((0, Vm.m)()) {
+         const {
+           requestAnimationFrame: Qm
+         } = xm || window;
+         if ("function" === typeof Qm) return Qm(mm)
+       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(mm);
+       return setTimeout(mm, 16)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4971-L5367` → after: `L3766-L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3766-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3766-L3811) · [Before (L4971-L5367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L4971-L5367)

```diff
- 
-     function DV() {
-       if (vV) return OV;
-       vV = 1;
-       let hh = QV(),
-         bh = function() {
-           if (Mx) return Ax;
-           Mx = 1;
-           const hh = "'".charCodeAt(0),
-             bh = '"'.charCodeAt(0),
-             Bh = "\\".charCodeAt(0),
-             xh = "/".charCodeAt(0),
-             Vh = "\n".charCodeAt(0),
-             kh = " ".charCodeAt(0),
-             Oh = "\f".charCodeAt(0),
-             vh = "\t".charCodeAt(0),
- ... (381 more removed lines; see GitHub link above)
+     class Pm {
+       get frameId() {
+         return this._frameId
+       }
+       get isWebGPU() {
+         return this._isWebGPU
+       }
+       _getShaderProcessor(mm) {
+         return this._shaderProcessor
+       }
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
+       }
+       get shaderPlatformName() {
+         return this._shaderPlatformName
+       }
+ ... (30 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5369-L5402` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3813) · [Before (L5369-L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5369-L5402)

```diff
-           for (let xh = bh; xh < hh.length; xh++) Bh += hh[xh][1];
-           return hh.splice(bh, hh.length - bh), Bh
-         }
-         unclosedBlock() {
-           let hh = this.current.source.start;
-           throw this.input.error("Unclosed block", hh.line, hh.column)
-         }
-         unclosedBracket(hh) {
-           throw this.input.error("Unclosed bracket", {
-             offset: hh[2]
-           }, {
-             offset: hh[2] + 1
-           })
-         }
-         unexpectedClose(hh) {
-           throw this.input.error("Unexpected }", {
- ... (18 more removed lines; see GitHub link above)
+           return this.isNDCHalfZRange && (mm += "#define IS_NDC_HALF_ZRANGE"), this.useReverseDepthBuffer && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5405-L5420` → after: `L3816-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3816-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3816-L3827) · [Before (L5405-L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5405-L5420)

```diff
-     }
- 
-     function jV() {
-       if (RV) return ZV;
-       RV = 1;
-       let hh = SV(),
-         bh = DV(),
-         Bh = dV();
- 
-       function xh(hh, xh) {
-         let Vh = new Bh(hh, xh),
-           kh = new bh(Vh);
-         try {
-           kh.parse()
-         } catch (Oh) {
-           throw Oh
+       _rebuildInternalTextures() {
+         const mm = this._internalTexturesCache.slice();
+         for (const xm of mm) xm._rebuild()
+       }
+       _rebuildRenderTargetWrappers() {
+         const mm = this._renderTargetWrapperCache.slice();
+         for (const xm of mm) xm.textures?.some((mm => 15 === mm.source)) || xm._rebuild()
+       }
+       _rebuildEffects() {
+         for (const mm in this._compiledEffects) {
+           const xm = this._compiledEffects[mm];
+           xm._pipelineContext = null, xm._prepareEffect()
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5422` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3829) · [Before (L5422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5422)

```diff
-         return kh.root
+         Xm.b.ResetCache()
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5424-L5467` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3831-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3831-L3832) · [Before (L5424-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5424-L5467)

```diff
-       return ZV = xh, xh.default = xh, hh.registerParse(xh), ZV
-     }
- 
-     function eV() {
-       if (oV) return nV;
-       oV = 1;
-       let {
-         isClean: hh,
-         my: bh
-       } = lV(), Bh = IV(), xh = iV(), Vh = SV(), kh = aV(), Oh = (NV(), FV()), vh = jV(), Zh = qV();
-       const Rh = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5469-L5473` → after: `L3834-L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3834-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3834-L3835) · [Before (L5469-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5469-L5473)

```diff
- 
-       function Th(hh) {
-         let bh = !1,
-           Bh = Rh[hh.type];
-         return "decl" === hh.type ? bh = hh.prop.toLowerCase() : "atrule" === hh.type && (bh = hh.name.toLowerCase()), bh && hh.append ? [Bh, Bh + "-" + bh, 0, Bh + "Exit", Bh + "Exit-" + bh] : bh ? [Bh, Bh + "-" + bh, Bh + "Exit", Bh + "Exit-" + bh] : hh.append ? [Bh, 0, Bh + "E … [truncated]
+       _flagContextRestored() {
+         nm.c.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5475-L5484` → after: `L3837-L3874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3837-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3837-L3874) · [Before (L5475-L5484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5475-L5484)

```diff
- 
-       function Hh(hh) {
-         let bh;
-         return bh = "document" === hh.type ? ["Document", 0, "DocumentExit"] : "root" === hh.type ? ["Root", 0, "RootExit"] : Th(hh), {
-           eventIndex: 0,
-           events: bh,
-           iterator: 0,
-           node: hh,
-           visitorIndex: 0,
-           visitors: []
+       _restoreEngineAfterContextLost(mm) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const xm = this._depthCullingState.depthTest,
+             Qm = this._depthCullingState.depthFunc,
+             am = this._depthCullingState.depthMask,
+             Xm = this._stencilState.stencilTest;
+           mm(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = xm, this._depthCullingState.depthFunc = Qm, this._depthCullingState.depthMask = am, this._stencilState.stencilTest = Xm, this._flagContextRestored()
+         }), 0)
+       }
+       get Pxm() {
+         return this._isDisposed
+       }
+       get snapshotRendering() {
+         return !1
+       }
+ ... (22 more added lines; see GitHub link above)
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5487-L5489` → after: `L3878-L3879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3878-L3879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3878-L3879) · [Before (L5487-L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5487-L5489)

```diff
- 
-       function th(bh) {
-         return bh[hh] = !1, bh.nodes && bh.nodes.forEach((hh => th(hh))), bh
+       set framebufferDimensionsObject(mm) {
+         this._framebufferDimensionsObject = mm
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5491-L5522` → after: `L3881-L3906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3881-L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3881-L3906) · [Before (L5491-L5522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5491-L5522)

```diff
-       let fh = {};
-       class Xh {
-         constructor(hh, Bh, xh) {
-           let kh;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Bh || null === Bh || "root" !== Bh.type && "document" !== Bh.type)
-             if (Bh instanceof Xh || Bh instanceof Oh) kh = th(Bh.root), Bh.map && ("undefined" === typeof xh.map && (xh.map = {}), xh.map.inline || (xh.map.inline = !1), xh.map.prev = Bh.map);
-             else {
-               let hh = vh;
-               xh.syntax && (hh = xh.syntax.parse), xh.parser && (hh = xh.parser), hh.parse && (hh = hh.parse);
-               try {
-                 kh = hh(Bh, xh)
-               } catch (Zh) {
-                 this.processed = !0, this.error = Zh
-               }
-               kh && !kh[bh] && Vh.rebuild(kh)
-             }
- ... (16 more removed lines; see GitHub link above)
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(mm) {
+         if (!mm) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const xm = this._activeRenderLoops.indexOf(mm);
+         xm >= 0 && (this._activeRenderLoops.splice(xm, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+               cancelAnimationFrame: mm
+             } = this.customAnimationFrameRequester;
+             mm && mm(this.customAnimationFrameRequester.Gxm), delete this.customAnimationFrameRequester.Gxm
+ ... (10 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5524-L5525` → after: `L3908-L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3908-L3929) · [Before (L5524-L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5524-L5525)

```diff
-         getAsyncError() {
-           throw new Error("Use process(css).then(cb) to work with async plugins")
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
+       set maxFPS(mm) {
+         this._maxFPS = mm, void 0 !== mm && (this._minFrameTime = mm <= 0 ? Number.MAX_VALUE : 1e3 / mm)
+       }
+       _isOverFrameTime(mm) {
+         if (!mm || void 0 === this._maxFPS) return !1;
+         const xm = mm - this._lastFrameTime;
+ ... (6 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5527-L5534` → after: `L3931-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3931-L3937) · [Before (L5527-L5534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5527-L5534)

```diff
-         handleError(hh, bh) {
-           let Bh = this.result.lastPlugin;
-           try {
-             bh && bh.addToError(hh), this.error = hh, "CssSyntaxError" !== hh.name || hh.plugin ? Bh.postcssVersion : (hh.plugin = Bh.postcssPlugin, hh.setMessage())
-           } catch (xh) {
-             console && console.error && console.error(xh)
-           }
-           return hh
+       }
+       _renderLoop(mm) {
+         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
+           (0, this._activeRenderLoops[mm])()
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5536-L5539` → after: `L3939-L4048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3939-L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L3939-L4048) · [Before (L5536-L5539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5536-L5539)

```diff
-         prepareVisitors() {
-           this.listeners = {};
-           let hh = (hh, bh, Bh) => {
-             this.listeners[bh] || (this.listeners[bh] = []), this.listeners[bh].push([hh, Bh])
+       }
+       _renderViews() {
+         return !1
+       }
+       _queueNewFrame(mm, xm) {
+         return um(mm, xm)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Gxm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
+       }
+       runRenderLoop(mm) {
+         -1 === this._activeRenderLoops.indexOf(mm) && (this._activeRenderLoops.push(mm), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
+       }
+ ... (94 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5541-L5599` → after: `L4050-L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4050-L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4050-L4055) · [Before (L5541-L5599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5541-L5599)

```diff
-           for (let bh of this.plugins)
-             if ("object" === typeof bh)
-               for (let Bh in bh) {
-                 if (!nh[Bh] && /^[A-Z]/.test(Bh)) throw new Error(`Unknown event ${Bh} in ${bh.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
-                 if (!oh[Bh])
-                   if ("object" === typeof bh[Bh])
-                     for (let xh in bh[Bh]) hh(bh, "*" === xh ? Bh : Bh + "-" + xh.toLowerCase(), bh[Bh][xh]);
-                   else "function" === typeof bh[Bh] && hh(bh, Bh, bh[Bh])
-               }
-           this.hasListener = Object.keys(this.listeners).length > 0
-         }
-         async runAsync() {
-           this.plugin = 0;
-           for (let hh = 0; hh < this.plugins.length; hh++) {
-             let Bh = this.plugins[hh],
-               xh = this.runOnRoot(Bh);
- ... (43 more removed lines; see GitHub link above)
+           if (ym) {
+             const mm = async mm => {
+               try {
+                 await xm(mm)
+               } catch (Qm) {
+                 sm("Failed to parse texture data", Qm)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5601-L5644` → after: `L4057-L4059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4057-L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4057-L4059) · [Before (L5601-L5644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5601-L5644)

```diff
-               return hh.Once(this.result.root, this.helpers)
-             }
-             if ("function" === typeof hh) return hh(this.result.root, this.result)
-           } catch (bh) {
-             throw this.handleError(bh)
-           }
-         }
-         stringify() {
-           if (this.error) throw this.error;
-           if (this.stringified) return this.result;
-           this.stringified = !0, this.sync();
-           let hh = this.result.opts,
-             bh = xh;
-           hh.syntax && (bh = hh.syntax.stringify), hh.stringifier && (bh = hh.stringifier), bh.stringify && (bh = bh.stringify);
-           let Vh = new Bh(bh, this.result.root, this.result.opts).generate();
-           return this.result.css = Vh[0], this.result.map = Vh[1], this.result
- ... (28 more removed lines; see GitHub link above)
+             };
+             ym instanceof ArrayBuffer ? mm(new Uint8Array(ym)) : ArrayBuffer.isView(ym) ? mm(ym) : Ym && Ym("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
+           } else this._loadFile(mm, (async mm => {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5646` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4061) · [Before (L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5646)

```diff
-               hh = Vh(bh, this.helpers)
+               await xm(new Uint8Array(mm))
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5648` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4063) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5648)

```diff
-               throw this.handleError(Bh, bh.proxyOf)
+               sm("Failed to parse texture data", Qm)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5650-L5721` → after: `L4065-L4076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4065-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4065-L4076) · [Before (L5650-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5650-L5721)

```diff
-             if ("root" !== bh.type && "document" !== bh.type && !bh.parent) return !0;
-             if (Wh(hh)) throw this.getAsyncError()
-           }
-         }
-         visitTick(bh) {
-           let Bh = bh[bh.length - 1],
-             {
-               node: xh,
-               visitors: Vh
-             } = Bh;
-           if ("root" !== xh.type && "document" !== xh.type && !xh.parent) return void bh.pop();
-           if (Vh.length > 0 && Bh.visitorIndex < Vh.length) {
-             let [hh, bh] = Vh[Bh.visitorIndex];
-             Bh.visitorIndex += 1, Bh.visitorIndex === Vh.length && (Bh.visitors = [], Bh.visitorIndex = 0), this.result.lastPlugin = hh;
-             try {
-               return bh(xh.toProxy(), this.helpers)
- ... (56 more removed lines; see GitHub link above)
+           }), void 0, am ? am.offlineProvider : void 0, !0, ((mm, xm) => {
+             sm("Unable to load " + (mm && mm.responseURL, xm))
+           }))
+         } else {
+           const Qm = mm => {
+             Am && !this._doNotHandleContextLost && (km._buffer = mm), cm(km, Tm, am, mm, km.invertY, xm, !1, Km, Xm)
+           };
+           !Jm || Zm ? ym && ("string" === typeof ym.decoding || ym.close) ? Qm(ym) : Pm._FileToolsLoadImage(mm || "", Qm, sm, am ? am.offlineProvider : null, Dm, km.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : "string" === typeof ym || ym instanceof ArrayBuffer || ArrayBuffer.isView(ym) || ym instanceof Blob ? Pm._FileToolsLoadImage(ym, Qm, sm, am ? am.offlineProvider : null, Dm, km.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : ym && Qm(ym)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5724-L5835` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4080-L4081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4080-L4081) · [Before (L5724-L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5724-L5835)

```diff
-       return Xh.registerPostcss = hh => {
-         fh = hh
-       }, nV = Xh, Xh.default = Xh, Zh.registerLazyResult(Xh), kh.registerLazyResult(Xh), nV
-     }
- 
-     function GV() {
-       if (tV) return HV;
-       tV = 1;
-       let hh = function() {
-           if (TV) return WV;
-           TV = 1;
-           let hh = IV(),
-             bh = iV(),
-             Bh = (NV(), jV());
-           const xh = FV();
-           class Vh {
- ... (96 more removed lines; see GitHub link above)
+       _rebuildBuffers() {
+         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5837-L5908` → after: `L4083-L4084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4083-L4084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4083-L4084) · [Before (L5837-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5837-L5908)

```diff
-       return HV = Vh, Vh.default = Vh, xh.registerProcessor(Vh), Bh.registerProcessor(Vh), HV
-     }
-     const yV = nx(function() {
-       if (mV) return KV;
-       mV = 1;
-       let hh = Kx(),
-         bh = QV(),
-         Bh = eV(),
-         xh = SV(),
-         Vh = GV(),
-         kh = iV(),
-         Oh = function() {
-           if (XV) return fV;
-           XV = 1;
-           let hh = QV(),
-             bh = pV(),
- ... (56 more removed lines; see GitHub link above)
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5910-L5950` → after: `L4086-L4087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4086-L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4086-L4087) · [Before (L5910-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5910-L5950)

```diff
-       return Kh.plugin = function(hh, bh) {
-         let Bh, xh = !1;
- 
-         function kh() {
-           console && console.warn && !xh && (xh = !0, console.warn(hh + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
- ... (25 more removed lines; see GitHub link above)
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Vm.h)() ? document : null
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5952-L5961` → after: `L4089-L4090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4089-L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4089-L4090) · [Before (L5952-L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5952-L5961)

```diff
-       return bh.join(" ")
-     }
-     const UV = /-([a-z])/g,
-       AV = /^--[a-zA-Z0-9-]+$/,
-       MV = hh => AV.test(hh) ? hh : hh.replace(UV, ((hh, bh) => bh ? bh.toUpperCase() : "")),
-       EV = /\B([A-Z])/g,
-       uV = hh => hh.replace(EV, "-$1").toLowerCase();
-     class hk {
-       constructor() {
-         Ox(this, "parentElement", null), Ox(this, "parentNode", null), Ox(this, "ownerDocument"), Ox(this, "firstChild", null), Ox(this, "lastChild", null), Ox(this, "previousSibling", null), Ox(this, "nextSibling", null), Ox(this, "ELEMENT_NODE", 1), Ox(this, "TEXT_NODE", 3), Ox … [truncated]
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5963-L5967` → after: `L4092-L4093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4092-L4093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4092-L4093) · [Before (L5963-L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5963-L5967)

```diff
-       get childNodes() {
-         const hh = [];
-         let bh = this.firstChild;
-         for (; bh;) hh.push(bh), bh = bh.nextSibling;
-         return hh
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5969-L5977` → after: `L4095-L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4095-L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4095-L4096) · [Before (L5969-L5977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5969-L5977)

```diff
-       contains(hh) {
-         if (!(hh instanceof hk)) return !1;
-         if (hh.ownerDocument !== this.ownerDocument) return !1;
-         if (hh === this) return !0;
-         for (; hh.parentNode;) {
-           if (hh.parentNode === this) return !0;
-           hh = hh.parentNode
-         }
-         return !1
+       getCaps() {
+         return this._caps
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5979-L5980` → after: `L4098-L4100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4098-L4100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4098-L4100) · [Before (L5979-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5979-L5980)

```diff
-       appendChild(hh) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       resetTextureCache() {
+         for (const mm in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, mm) && (this._boundTexturesCache[mm] = null);
+         this._currentTextureChannel = -1
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5982-L5983` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4102-L4103) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5982-L5983)

```diff
-       insertBefore(hh, bh) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       get name() {
+         return this._name
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5985-L5986` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4105-L4106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4105-L4106) · [Before (L5985-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5985-L5986)

```diff
-       removeChild(hh) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       set name(mm) {
+         this._name = mm
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5988-L5989` → after: `L4108-L4109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4108-L4109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4108-L4109) · [Before (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       static get NpmPackage() {
+         return "babylonjs@9.28.0"
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5991-L5995` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4111-L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4111-L4112) · [Before (L5991-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5991-L5995)

```diff
-     }
-     class bk extends hk {
-       constructor() {
-         for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-         super(bh), Ox(this, "nodeType", 9), Ox(this, "nodeName", "#document"), Ox(this, "compatMode", "CSS1Compat"), Ox(this, "RRNodeType", PV.Document), Ox(this, "textContent", null), this.ownerDocument = this
+       static get Version() {
+         return "9.28.0"
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5997-L5998` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4114-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4114-L4115) · [Before (L5997-L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((hh => hh.RRNodeType === PV.Element && "HTML" === hh.tagName)) || null
+       getRenderingCanvas() {
+         return this._renderingCanvas
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6000-L6002` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4117-L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4117-L4118) · [Before (L6000-L6002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6000-L6002)

```diff
-       get body() {
-         var hh;
-         return (null == (hh = this.documentElement) ? void 0 : hh.childNodes.find((hh => hh.RRNodeType === PV.Element && "BODY" === hh.tagName))) || null
+       getAudioContext() {
+         return this._audioContext
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6004-L6006` → after: `L4120-L4121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4120-L4121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4120-L4121) · [Before (L6004-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6004-L6006)

```diff
-       get head() {
-         var hh;
-         return (null == (hh = this.documentElement) ? void 0 : hh.childNodes.find((hh => hh.RRNodeType === PV.Element && "HEAD" === hh.tagName))) || null
+       getAudioDestination() {
+         return this._audioDestination
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6008-L6009` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4123-L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4123-L4124) · [Before (L6008-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       setHardwareScalingLevel(mm) {
+         this._hardwareScalingLevel = mm, this.resize()
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6011-L6012` → after: `L4126-L4127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4126-L4127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4126-L4127) · [Before (L6011-L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       getHardwareScalingLevel() {
+         return this._hardwareScalingLevel
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6014-L6018` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4129-L4130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4129-L4130) · [Before (L6014-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6014-L6018)

```diff
-       appendChild(hh) {
-         const bh = hh.RRNodeType;
-         if ((bh === PV.Element || bh === PV.DocumentType) && this.childNodes.some((hh => hh.RRNodeType === bh))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${bh===PV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const Bh = nk(this, hh);
-         return Bh.parentElement = null, Bh
+       get doNotHandleContextLost() {
+         return this._doNotHandleContextLost
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6020-L6024` → after: `L4132-L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4132-L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4132-L4133) · [Before (L6020-L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6020-L6024)

```diff
-       insertBefore(hh, bh) {
-         const Bh = hh.RRNodeType;
-         if ((Bh === PV.Element || Bh === PV.DocumentType) && this.childNodes.some((hh => hh.RRNodeType === Bh))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Bh===PV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const xh = Wk(this, hh, bh);
-         return xh.parentElement = null, xh
+       set doNotHandleContextLost(mm) {
+         this._doNotHandleContextLost = mm
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6026-L6027` → after: `L4135-L4136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4135-L4136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4135-L4136) · [Before (L6026-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6026-L6027)

```diff
-       removeChild(hh) {
-         return Tk(this, hh)
+       get isStencilEnable() {
+         return this._isStencilEnable
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6029-L6030` → after: `L4138-L4139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4138-L4139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4138-L4139) · [Before (L6029-L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       getCreationOptions() {
+         return this._creationOptions
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6032-L6037` → after: `L4141-L4180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4141-L4180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4141-L4180) · [Before (L6032-L6037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6032-L6037)

```diff
-       close() {}
-       write(hh) {
-         let bh;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === hh ? bh = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === hh && (bh = "-//W3C//DTD HTML 4.0 Transitional//EN"), bh) {
-           const hh = this.createDocumentType("html", bh, "");
-           this.open(), this.appendChild(hh)
+       constructor(mm, xm, Qm) {
+         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new cm, this._stencilStateComposer = new Km, this._stencilState = new ym, this._alphaState = new em.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
+           x: 0,
+           y: 0,
+           z: 0,
+           w: 0
+         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new am.b, this.onCanvasFocusObservable = new am.b, this.onNewSceneAddedObservable = new am.b, this.onResizeObservable = new am.b, this.onCanvasPointerOutObservable = new am.b, this.onE … [truncated]
+           isMobile: !1
+         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
+         const Xm = (0, Vm.m)() && window.devicePixelRatio || 1,
+           nm = xm.limitDeviceRatio || Xm;
+         Qm = Qm || xm.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Qm, this._hardwareScalingLevel = Qm ? 1 / Math.min(nm, Xm) : 1, this._lastDevicePixelRatio = Xm, this._creationOptions = xm
+       }
+       resize() {
+         let mm, xm, Qm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this.adaptToDeviceRatio) {
+ ... (24 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6040-L6045` → after: `L4184-L4185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4184-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4184-L4185) · [Before (L6040-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6040-L6045)

```diff
-       createDocument(hh, bh, Bh) {
-         return new bk
-       }
-       createDocumentType(hh, bh, Bh) {
-         const xh = new Bk(hh, bh, Bh);
-         return xh.ownerDocument = this, xh
+       createRawTexture(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6047-L6049` → after: `L4187-L4188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4187-L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4187-L4188) · [Before (L6047-L6049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6047-L6049)

```diff
-       createElement(hh) {
-         const bh = new xk(hh);
-         return bh.ownerDocument = this, bh
+       createRawCubeTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6051-L6052` → after: `L4190-L4191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4190-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4190-L4191) · [Before (L6051-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6051-L6052)

```diff
-       createElementNS(hh, bh) {
-         return this.createElement(bh)
+       createRawTexture3D(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6054-L6056` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4193-L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4193-L4194) · [Before (L6054-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6054-L6056)

```diff
-       createTextNode(hh) {
-         const bh = new Ok(hh);
-         return bh.ownerDocument = this, bh
+       createRawTexture2DArray(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6058-L6060` → after: `L4196-L4197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4196-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4196-L4197) · [Before (L6058-L6060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6058-L6060)

```diff
-       createComment(hh) {
-         const bh = new vk(hh);
-         return bh.ownerDocument = this, bh
+       _sharedInit(mm) {
+         this._renderingCanvas = mm
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6062-L6064` → after: `L4199-L4203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4199-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4199-L4203) · [Before (L6062-L6064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6062-L6064)

```diff
-       createCDATASection(hh) {
-         const bh = new Zk(hh);
-         return bh.ownerDocument = this, bh
+       _setupMobileChecks() {
+         navigator && navigator.userAgent && (this._checkForMobile = () => {
+           const mm = navigator.userAgent;
+           this.hostInformation.isMobile = -1 !== mm.indexOf("Mobile") || -1 !== mm.indexOf("Mac") && (0, Vm.h)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Vm.m)() && window.addEventListener("resize", this._checkForMobile))
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6066-L6067` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4205-L4206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4205-L4206) · [Before (L6066-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       createVideoElement(mm) {
+         return document.createElement("video")
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6069-L6072` → after: `L4208-L4210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4208-L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4208-L4210) · [Before (L6069-L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6069-L6072)

```diff
-     }
-     class Bk extends hk {
-       constructor(hh, bh, Bh) {
-         super(), Ox(this, "nodeType", 10), Ox(this, "RRNodeType", PV.DocumentType), Ox(this, "name"), Ox(this, "publicId"), Ox(this, "systemId"), Ox(this, "textContent", null), this.name = hh, this.publicId = bh, this.systemId = Bh, this.nodeName = hh
+       _reportDrawCall() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         this._drawCalls?.addCount(mm, !1)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6074-L6075` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4212-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4212-L4213) · [Before (L6074-L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       getFps() {
+         return this._fps
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6077-L6080` → after: `L4215-L4216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4215-L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4215-L4216) · [Before (L6077-L6080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6077-L6080)

```diff
-     }
-     class xk extends hk {
-       constructor(hh) {
-         super(), Ox(this, "nodeType", 1), Ox(this, "RRNodeType", PV.Element), Ox(this, "tagName"), Ox(this, "attributes", {}), Ox(this, "shadowRoot", null), Ox(this, "scrollLeft"), Ox(this, "scrollTop"), this.tagName = hh.toUpperCase(), this.nodeName = hh.toUpperCase()
+       getDeltaTime() {
+         return this._deltaTime
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6082-L6084` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4218-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4218-L4219) · [Before (L6082-L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6082-L6084)

```diff
-       get textContent() {
-         let hh = "";
-         return this.childNodes.forEach((bh => hh += bh.textContent)), hh
+       isDeterministicLockStep() {
+         return this._deterministicLockstep
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6086-L6087` → after: `L4221-L4222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4221-L4222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4221-L4222) · [Before (L6086-L6087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6086-L6087)

```diff
-       set textContent(hh) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(hh))
+       getLockstepMaxSteps() {
+         return this._lockstepMaxSteps
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6089-L6092` → after: `L4224-L4225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4224-L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4224-L4225) · [Before (L6089-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6089-L6092)

```diff
-       get classList() {
-         return new Rk(this.attributes.class, (hh => {
-           this.attributes.class = hh
-         }))
+       getTimeStep() {
+         return 1e3 * this._timeStep
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6094-L6095` → after: `L4227-L4228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4227-L4228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4227-L4228) · [Before (L6094-L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       _createImageBitmapFromSource(mm, xm) {
+         throw new Error("createImageBitmapFromSource is not implemented")
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6097-L6098` → after: `L4230-L4231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4230-L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4230-L4231) · [Before (L6097-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       createImageBitmap(mm, xm) {
+         return createImageBitmap(mm, xm)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6100-L6121` → after: `L4233-L4234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4233-L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4233-L4234) · [Before (L6100-L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6100-L6121)

```diff
-       get style() {
-         const hh = this.attributes.style ? function(hh) {
-             const bh = {},
-               Bh = /:(.+)/;
-             return hh.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(hh) {
-               if (hh) {
-                 const xh = hh.split(Bh);
-                 xh.length > 1 && (bh[MV(xh[0].trim())] = xh[1].trim())
-               }
-             })), bh
-           }(this.attributes.style) : {},
-           bh = /\B([A-Z])/g;
-         return hh.setProperty = (Bh, xh, Vh) => {
-           if (bh.test(Bh)) return;
-           const kh = MV(Bh);
-           xh ? hh[kh] = xh : delete hh[kh], "important" === Vh && (hh[kh] += " !important"), this.attributes.style = rV(hh)
- ... (6 more removed lines; see GitHub link above)
+       resizeImageBitmap(mm, xm, Qm) {
+         throw new Error("resizeImageBitmap is not implemented")
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6123-L6124` → after: `L4236-L4237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4236-L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4236-L4237) · [Before (L6123-L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6123-L6124)

```diff
-       getAttribute(hh) {
-         return void 0 === this.attributes[hh] ? null : this.attributes[hh]
+       getFontOffset(mm) {
+         throw new Error("getFontOffset is not implemented")
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6126-L6127` → after: `L4239-L4242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4239-L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4239-L4242) · [Before (L6126-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6126-L6127)

```diff
-       setAttribute(hh, bh) {
-         this.attributes[hh] = bh
+       static _CreateCanvas(mm, xm) {
+         if ("undefined" === typeof document) return new OffscreenCanvas(mm, xm);
+         const Qm = document.createElement("canvas");
+         return Qm.width = mm, Qm.height = xm, Qm
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6129-L6130` → after: `L4244-L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4244-L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4244-L4245) · [Before (L6129-L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6129-L6130)

```diff
-       setAttributeNS(hh, bh, Bh) {
-         this.setAttribute(bh, Bh)
+       createCanvas(mm, xm) {
+         return Pm._CreateCanvas(mm, xm)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6132-L6133` → after: `L4247-L4249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4247-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4247-L4249) · [Before (L6132-L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6132-L6133)

```diff
-       removeAttribute(hh) {
-         delete this.attributes[hh]
+       static _FileToolsLoadImage(mm, xm, Qm, am, Xm, Om, nm) {
+         if (!Dm.d.loadImage) throw (0, Fm.j)("FileTools");
+         return Dm.d.loadImage(mm, xm, Qm, am, Xm, Om, nm)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6135-L6136` → after: `L4251-L4255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4251-L4255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4251-L4255) · [Before (L6135-L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6135-L6136)

```diff
-       appendChild(hh) {
-         return nk(this, hh)
+       _loadFile(mm, xm, Qm, am, Xm, Om) {
+         const nm = (0, Dm.j)(mm, xm, Qm, am, Xm, Om);
+         return this._activeRequests.push(nm), nm.onCompleteObservable.add((() => {
+           const mm = this._activeRequests.indexOf(nm); - 1 !== mm && this._activeRequests.splice(mm, 1)
+         })), nm
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6138-L6139` → after: `L4257-L4259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4257-L4259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4257-L4259) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6138-L6139)

```diff
-       insertBefore(hh, bh) {
-         return Wk(this, hh, bh)
+       static _FileToolsLoadFile(mm, xm, Qm, am, Xm, Om) {
+         if (Dm.d.loadFile) return Dm.d.loadFile(mm, xm, Qm, am, Xm, Om);
+         throw (0, Fm.j)("FileTools")
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6141-L6142` → after: `L4261-L4269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4261-L4269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4261-L4269) · [Before (L6141-L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6141-L6142)

```diff
-       removeChild(hh) {
-         return Tk(this, hh)
+       dispose() {
+         for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null),  … [truncated]
+         for (; this.scenes.length;) this.scenes[0].dispose();
+         for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
+         this.releaseComputeEffects?.(), Xm.b.ResetCache();
+         for (const xm of this._activeRequests) xm.abort();
+         this._boundRenderFunction = null, this.Dxm.notifyObservers(this), this.Dxm.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
+         const mm = Om.b.Instances.indexOf(this);
+         mm >= 0 && Om.b.Instances.splice(mm, 1), Om.b.Instances.length || (Om.b.OnEnginesDisposedObservable.notifyObservers(this), Om.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6144-L6146` → after: `L4271-L4272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4271-L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4271-L4272) · [Before (L6144-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6144-L6146)

```diff
-       attachShadow(hh) {
-         const bh = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = bh, bh
+       static DefaultLoadingScreenFactory(mm) {
+         throw (0, Fm.j)("LoadingScreen")
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6148-L6149` → after: `L4274-L4278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4274-L4278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4274-L4278) · [Before (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6148-L6149)

```diff
-       dispatchEvent(hh) {
-         return !0
+       static MarkAllMaterialsAsDirty(mm, xm) {
+         for (let Qm = 0; Qm < Om.b.Instances.length; Qm++) {
+           const am = Om.b.Instances[Qm];
+           for (let Qm = 0; Qm < am.scenes.length; Qm++) am.scenes[Qm].markAllMaterialsAsDirty(mm, xm)
+         }
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6151-L6154` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4280-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4280-L4281) · [Before (L6151-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6151-L6154)

```diff
-       toString() {
-         let hh = "";
-         for (const bh in this.attributes) hh += `${bh}="${this.attributes[bh]}" `;
-         return `${this.tagName} ${hh}`
+       static GetCompatibleTextureLoader(mm, xm) {
+         return null
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6157` → after: `L4284-L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4284-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4284-L4294) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6157)

```diff
-     class Vk extends xk {
+     Pm._RenderPassIdCounter = 0, Pm._RescalePostProcessFactory = null, Pm.CollisionsEpsilon = .001, Pm.QueueNewFrame = um
+   },
+   43725: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Zm
+     });
+     var am = Qm(43734),
+       Xm = Qm(43742),
+       Om = Qm(43745),
+       nm = Qm(43812);
+     class gm {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6159` → after: `L4296-L4307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4296-L4307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4296-L4307) · [Before (L6159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6159)

```diff
-         super(...arguments), Ox(this, "currentTime"), Ox(this, "volume"), Ox(this, "paused"), Ox(this, "muted"), Ox(this, "playbackRate"), Ox(this, "loop")
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new Ym(mm)
+       }
+       sampleFrame() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.d.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const xm = mm - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(xm)
+           }
+           this._lastFrameTimeMs = mm
+         }
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6161-L6162` → after: `L4309-L4310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4309-L4310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4309-L4310) · [Before (L6161-L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6161-L6162)

```diff
-       attachShadow(hh) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       get averageFrameTime() {
+         return this._rollingFrameTime.average
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6164-L6165` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4312-L4313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4312-L4313) · [Before (L6164-L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       get averageFrameTimeVariance() {
+         return this._rollingFrameTime.variance
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6167-L6168` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4315-L4316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4315-L4316) · [Before (L6167-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       get instantaneousFrameTime() {
+         return this._rollingFrameTime.history(0)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6170-L6173` → after: `L4318-L4323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4318-L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4318-L4323) · [Before (L6170-L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6170-L6173)

```diff
-     }
-     class kk extends xk {
-       constructor() {
-         super(...arguments), Ox(this, "tagName", "DIALOG"), Ox(this, "nodeName", "DIALOG")
+       get averageFPS() {
+         return 1e3 / this._rollingFrameTime.average
+       }
+       get instantaneousFPS() {
+         const mm = this._rollingFrameTime.history(0);
+         return 0 === mm ? 0 : 1e3 / mm
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6175-L6176` → after: `L4325-L4326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4325-L4326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4325-L4326) · [Before (L6175-L6176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       get isSaturated() {
+         return this._rollingFrameTime.isSaturated()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6178-L6179` → after: `L4328-L4329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4328-L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4328-L4329) · [Before (L6178-L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       enable() {
+         this._enabled = !0
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6181-L6182` → after: `L4331-L4332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4331-L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4331-L4332) · [Before (L6181-L6182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       disable() {
+         this._enabled = !1, this._lastFrameTimeMs = null
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6184-L6185` → after: `L4334-L4335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4334-L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4334-L4335) · [Before (L6184-L6185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       get isEnabled() {
+         return this._enabled
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6187-L6188` → after: `L4337-L4338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4337-L4338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4337-L4338) · [Before (L6187-L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       reset() {
+         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6191` → after: `L4341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4341) · [Before (L6191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6191)

```diff
-     class Ok extends hk {
+     class Ym {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6193` → after: `L4343-L4351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4343-L4351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4343-L4351) · [Before (L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6193)

```diff
-         super(), Ox(this, "nodeType", 3), Ox(this, "nodeName", "#text"), Ox(this, "RRNodeType", PV.Text), Ox(this, "data"), this.data = hh
+         this._samples = new Array(mm), this.reset()
+       }
+       add(mm) {
+         let xm;
+         if (this.isSaturated()) {
+           const mm = this._samples[this._pos];
+           xm = mm - this.average, this.average -= xm / (this._sampleCount - 1), this._m2 -= xm * (mm - this.average)
+         } else this._sampleCount++;
+         xm = mm - this.average, this.average += xm / this._sampleCount, this._m2 += xm * (mm - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = mm, this._pos++, this._pos %= this._samples.length
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6195-L6196` → after: `L4353-L4356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4353-L4356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4353-L4356) · [Before (L6195-L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       history(mm) {
+         if (mm >= this._sampleCount || mm >= this._samples.length) return 0;
+         const xm = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(xm - mm)]
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6198-L6199` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4358-L4359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4358-L4359) · [Before (L6198-L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6198-L6199)

```diff
-       set textContent(hh) {
-         this.data = hh
+       isSaturated() {
+         return this._sampleCount >= this._samples.length
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6201-L6202` → after: `L4361-L4366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4361-L4366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4361-L4366) · [Before (L6201-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       reset() {
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
+       }
+       _wrapPosition(mm) {
+         const xm = this._samples.length;
+         return (mm % xm + xm) % xm
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6205-L6207` → after: `L4369-L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4369-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4369-L4472) · [Before (L6205-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6205-L6207)

```diff
-     class vk extends hk {
-       constructor(hh) {
-         super(), Ox(this, "nodeType", 8), Ox(this, "nodeName", "#comment"), Ox(this, "RRNodeType", PV.Comment), Ox(this, "data"), this.data = hh
+     var cm = Qm(43826),
+       Km = Qm(43756),
+       ym = Qm(43844),
+       em = Qm(43796),
+       Fm = Qm(43769);
+ 
+     function bm(mm) {
+       const xm = function(mm) {
+         if (!(0, Fm.h)() || !document.body) return null;
+         const xm = document.createElement("span");
+         xm.textContent = "Hg", xm.style.font = mm;
+         const Qm = document.createElement("div");
+         Qm.style.display = "inline-block", Qm.style.width = "1px", Qm.style.height = "0px", Qm.style.verticalAlign = "bottom";
+         const am = document.createElement("div");
+         let Xm, Om;
+         am.style.whiteSpace = "nowrap", am.appendChild(xm), am.appendChild(Qm), document.body.appendChild(am);
+ ... (88 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6209-L6210` → after: `L4474-L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4474-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4474-L4475) · [Before (L6209-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       static get Version() {
+         return em.d.Version
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6212-L6213` → after: `L4477-L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4477-L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4477-L4478) · [Before (L6212-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6212-L6213)

```diff
-       set textContent(hh) {
-         this.data = hh
+       static get Instances() {
+         return Xm.b.Instances
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6215-L6216` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4480-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4480-L4481) · [Before (L6215-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       static get LastCreatedEngine() {
+         return Xm.b.LastCreatedEngine
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6218-L6221` → after: `L4483-L4484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4483-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4483-L4484) · [Before (L6218-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6218-L6221)

```diff
-     }
-     class Zk extends hk {
-       constructor(hh) {
-         super(), Ox(this, "nodeName", "#cdata-section"), Ox(this, "nodeType", 4), Ox(this, "RRNodeType", PV.CDATA), Ox(this, "data"), this.data = hh
+       static get LastCreatedScene() {
+         return Xm.b.LastCreatedScene
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6223-L6224` → after: `L4486-L4487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4486-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4486-L4487) · [Before (L6223-L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       static DefaultLoadingScreenFactory(mm) {
+         return em.d.DefaultLoadingScreenFactory(mm)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6226-L6227` → after: `L4489-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4489-L4490) · [Before (L6226-L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6226-L6227)

```diff
-       set textContent(hh) {
-         this.data = hh
+       get _supportsHardwareTextureRescaling() {
+         return !!Zm._RescalePostProcessFactory
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6229-L6230` → after: `L4492-L4493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/340.js#L4492-L4493) · [Before (L6229-L6230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/340.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```
