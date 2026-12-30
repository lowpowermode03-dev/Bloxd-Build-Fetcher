# Changed — Bundle Modifications Report (Part 025 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `25 / 182` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (572 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 206. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3696-L3743` → after: `L2960-L2967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2960-L2967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2960-L2967) · [Before (L3696-L3743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3696-L3743)

```diff
-       if (sd) return Nd;
-       sd = 1;
-       let mm = ld(),
-         Hm = Id;
-       class Um extends Error {
-         constructor(mm, Hm, dm, xm, Am, Dm) {
-           super(mm), this.name = "CssSyntaxError", this.reason = mm, Am && (this.file = Am), xm && (this.source = xm), Dm && (this.plugin = Dm), "undefined" !== typeof Hm && "undefined" !== typeof dm && ("number" === typeof Hm ? (this.line = Hm, this.column = dm) : (this.line = H … [truncated]
-         }
-         setMessage() {
-           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
-         }
-         showSourceCode(Um) {
-           if (!this.source) return "";
-           let dm = this.source;
-           null == Um && (Um = mm.isColorSupported), Hm && Um && (dm = Hm(dm));
-           let xm, Am, Dm = dm.split(/\r?\n/),
- ... (32 more removed lines; see GitHub link above)
+       Xm || (Xm = !0, am.ThinEngine.prototype.updateDynamicIndexBuffer = function(mm, xm) {
+         let Qm;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Qm = mm.is32Bits ? xm instanceof Uint32Array ? xm : new Uint32Array(xm) : xm instanceof Uint16Array ? xm : new Uint16Array(xm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Qm, … [truncated]
+       }, am.ThinEngine.prototype.updateDynamicVertexBuffer = function(mm, xm, Qm, am) {
+         this.bindArrayBuffer(mm), void 0 === Qm && (Qm = 0);
+         const Xm = xm.byteLength || xm.length;
+         void 0 === am || am >= Xm && 0 === Qm ? xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Float32Array(xm)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, xm) : xm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Qm, new Floa … [truncated]
+       })
```

#### 207. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3745-L3785` → after: `L2969-L3002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR2969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L2969-L3002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L2969-L3002) · [Before (L3745-L3785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3745-L3785)

```diff
- 
-     function cx() {
-       if (Qd) return Kd;
-       Qd = 1;
-       const mm = {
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
- ... (25 more removed lines; see GitHub link above)
+   },
+   43788: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => om,
+       e: () => Zm,
+       j: () => km,
+       h: () => fm,
+       n: () => hm
+     });
+     class am {
+       constructor() {
+         this.children = []
+       }
+       isValid(mm) {
+         return !0
+       }
+ ... (18 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3787-L3791` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3004) · [Before (L3787-L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3787-L3791)

```diff
-           return Um
-         }
-         block(mm, Hm) {
-           let Um, dm = this.raw(mm, "between", "beforeOpen");
-           this.builder(Hm + dm + "{", mm, "start"), mm.nodes && mm.nodes.length ? (this.body(mm), Um = this.raw(mm, "after")) : Um = this.raw(mm, "after", "emptyBody"), Um && this.builder(Um), this.builder("}", mm, "end")
+           am += Qm + "\n"
```

#### 209. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3793-L3800` → after: `L3006-L3026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3006-L3026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3006-L3026) · [Before (L3793-L3800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3793-L3800)

```diff
-         body(mm) {
-           let Hm = mm.nodes.length - 1;
-           for (; Hm > 0 && "comment" === mm.nodes[Hm].type;) Hm -= 1;
-           let Um = this.raw(mm, "semicolon");
-           for (let dm = 0; dm < mm.nodes.length; dm++) {
-             let xm = mm.nodes[dm],
-               Am = this.raw(xm, "before");
-             Am && this.builder(Am), this.stringify(xm, Hm !== dm || Um)
+         for (const Xm of this.children) am += Xm.process(mm, xm, Qm);
+         return this.additionalDefineKey && (mm[this.additionalDefineKey] = this.additionalDefineValue || "true", Qm[this.additionalDefineKey] = mm[this.additionalDefineKey]), am
+       }
+     }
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
+ ... (5 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3802-L3832` → after: `L3028-L3032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3028-L3032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3028-L3032) · [Before (L3802-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3802-L3832)

```diff
-         }
-         comment(mm) {
-           let Hm = this.raw(mm, "left", "commentLeft"),
-             Um = this.raw(mm, "right", "commentRight");
-           this.builder("/*" + Hm + mm.text + Um + "*/", mm)
-         }
-         decl(mm, Hm) {
-           let Um = this.raw(mm, "between", "colon"),
-             dm = mm.prop + Um + this.rawValue(mm, "value");
-           mm.important && (dm += mm.raws.important || " !important"), Hm && (dm += ";"), this.builder(dm, mm)
-         }
-         document(mm) {
-           this.body(mm)
-         }
-         raw(Hm, Um, dm) {
-           let xm;
- ... (15 more removed lines; see GitHub link above)
+           const mm = xm.trim();
+           if (!mm) continue;
+           if (mm.startsWith("//")) {
+             this._lines.push(xm);
+             continue
```

#### 211. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3834-L3886` → after: `L3034-L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3034-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3034-L3041) · [Before (L3834-L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3834-L3886)

```diff
-           var Bm;
-           return "undefined" === typeof xm && (xm = mm[dm]), Dm.rawCache[dm] = xm, xm
-         }
-         rawBeforeClose(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length > 0 && "undefined" !== typeof mm.raws.after) return Hm = mm.raws.after, Hm.includes("\n") && (Hm = Hm.replace(/[^\n]+$/, "")), !1
-           })), Hm && (Hm = Hm.replace(/\S/g, "")), Hm
-         }
-         rawBeforeComment(mm, Hm) {
-           let Um;
-           return mm.walkComments((mm => {
-             if ("undefined" !== typeof mm.raws.before) return Um = mm.raws.before, Um.includes("\n") && (Um = Um.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof Um ? Um = this.raw(Hm, null, "beforeDecl") : Um && (Um = Um.replace(/\S/g, "")), Um
-         }
-         rawBeforeDecl(mm, Hm) {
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

#### 212. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3888-L3905` → after: `L3043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3043) · [Before (L3888-L3905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3888-L3905)

```diff
-           })), Hm
-         }
-         rawSemicolon(mm) {
-           let Hm;
-           return mm.walk((mm => {
-             if (mm.nodes && mm.nodes.length && "decl" === mm.last.type && (Hm = mm.raws.semicolon, "undefined" !== typeof Hm)) return !1
-           })), Hm
-         }
-         rawValue(mm, Hm) {
-           let Um = mm[Hm],
-             dm = mm.raws[Hm];
-           return dm && dm.value === Um ? dm.raw : Um
-         }
-         root(mm) {
-           this.body(mm), mm.raws.after && this.builder(mm.raws.after)
-         }
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 213. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3907-L3909` → after: `L3045-L3051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3045-L3051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3045-L3051) · [Before (L3907-L3909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3907-L3909)

```diff
-         stringify(mm, Hm) {
-           if (!this[mm.type]) throw new Error("Unknown AST node type " + mm.type + ". Maybe you need to change PostCSS stringifier.");
-           this[mm.type](mm, Hm)
+       }
+     }
+     class Om extends am {
+       process(mm, xm, Qm) {
+         for (let am = 0; am < this.children.length; am++) {
+           const Xm = this.children[am];
+           if (Xm.isValid(mm)) return Xm.process(mm, xm, Qm)
```

#### 214. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3914-L3921` → after: `L3056-L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3056-L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3056-L3058) · [Before (L3914-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3914-L3921)

```diff
- 
-     function vx() {
-       if (cd) return qd;
-       cd = 1;
-       let mm = cx();
- 
-       function Hm(Hm, Um) {
-         new mm(Um).stringify(Hm)
+     class nm extends am {
+       isValid(mm) {
+         return this.testExpression.isTrue(mm)
```

#### 215. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3925-L3941` → after: `L3061-L3170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3061-L3170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3061-L3170) · [Before (L3925-L3941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3925-L3941)

```diff
- 
-     function Xx() {
-       if (Xd) return vd;
-       Xd = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qx(), Um = pd(), dm = cx(), xm = vx();
- 
-       function Am(mm, Hm) {
-         let Um = new mm.constructor;
-         for (let dm in mm) {
-           if (!Object.prototype.hasOwnProperty.call(mm, dm)) continue;
-           if ("proxyCache" === dm) continue;
-           let xm = mm[dm],
-             Dm = typeof xm;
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

#### 216. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L3945-L4098` → after: `L3174-L3208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3174-L3208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3174-L3208) · [Before (L3945-L4098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L3945-L4098)

```diff
-       class Dm {
-         constructor() {
-           let Um = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[mm] = !1, this[Hm] = !0;
-           for (let mm in Um)
-             if ("nodes" === mm) {
-               this.nodes = [];
-               for (let Hm of Um[mm]) "function" === typeof Hm.clone ? this.append(Hm.clone()) : this.append(Hm)
-             } else this[mm] = Um[mm]
-         }
-         addToError(mm) {
-           if (mm.postcssNode = this, mm.stack && this.source && /\n\s{4}at /.test(mm.stack)) {
-             let Hm = this.source;
-             mm.stack = mm.stack.replace(/\n\s{4}at /, `$&${Hm.input.from}:${Hm.start.line}:${Hm.start.column}$&`)
-           }
-           return mm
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

#### 217. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4100-L4145` → after: `L3210-L3212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3210-L3212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3210-L3212) · [Before (L4100-L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4100-L4145)

```diff
-         }
-         toJSON(mm, Hm) {
-           let Um = {},
-             dm = null == Hm;
-           Hm = Hm || new Map;
-           let xm = 0;
-           for (let Am in this) {
-             if (!Object.prototype.hasOwnProperty.call(this, Am)) continue;
-             if ("parent" === Am || "proxyCache" === Am) continue;
-             let mm = this[Am];
-             if (Array.isArray(mm)) Um[Am] = mm.map((mm => "object" === typeof mm && mm.toJSON ? mm.toJSON(null, Hm) : mm));
-             else if ("object" === typeof mm && mm.toJSON) Um[Am] = mm.toJSON(null, Hm);
-             else if ("source" === Am) {
-               let dm = Hm.get(mm.input);
-               null == dm && (dm = xm, Hm.set(mm.input, xm), xm++), Um[Am] = {
-                 end: mm.end,
- ... (30 more removed lines; see GitHub link above)
+         }(mm, xm, am);
+         Qm(Xm, mm)
+       }))
```

#### 218. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4148-L4161` → after: `L3215-L3218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3215-L3218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3215-L3218) · [Before (L4148-L4161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4148-L4161)

```diff
-     function tx() {
-       if (jd) return td;
-       jd = 1;
-       let mm = Xx();
-       class Hm extends mm {
-         constructor(mm) {
-           mm && "undefined" !== typeof mm.value && "string" !== typeof mm.value && (mm = {
-             ...mm,
-             value: String(mm.value)
-           }), super(mm), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
+     function om(mm, xm, Qm) {
+       return Qm.processor && Qm.processor.finalizeShaders ? Qm.processor.finalizeShaders(mm, xm, Qm.processingContext) : {
+         vertexCode: mm,
+         fragmentCode: xm
```

#### 219. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4166-L4185` → after: `L3222-L3233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3222-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3222-L3233) · [Before (L4166-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4166-L4185)

```diff
-     function jx() {
-       if (Cd) return Zd;
-       Cd = 1;
-       return Zd = {
-         nanoid: function() {
-           let mm = "",
-             Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Hm--;) mm += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return mm
-         },
-         customAlphabet: function(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let Um = "",
-               dm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
-             for (; dm--;) Um += mm[Math.random() * mm.length | 0];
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

#### 220. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4188-L4230` → after: `L3236-L3265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3236-L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3236-L3265) · [Before (L4188-L4230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4188-L4230)

```diff
-     function Zx() {
-       if (od) return nd;
-       od = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         existsSync: Um,
-         readFileSync: dm
-       } = Id, {
-         dirname: xm,
-         join: Am
-       } = Id;
-       class Dm {
-         constructor(mm, Hm) {
-           if (!1 === Hm.map) return;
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

#### 221. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4232-L4233` → after: `L3267-L3269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3267-L3269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3267-L3269) · [Before (L4232-L4233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4232-L4233)

```diff
-         loadFile(mm) {
-           if (this.root = xm(mm), Um(mm)) return this.mapFile = mm, dm(mm, "utf-8").toString().trim()
+         if ("#elif" === nm) {
+           const mm = Tm(Om, 5);
+           xm.children.push(mm), Qm = mm
```

#### 222. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4235-L4249` → after: `L3271-L3305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3271-L3305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3271-L3305) · [Before (L4235-L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4235-L4249)

```diff
-         loadMap(Um, dm) {
-           if (!1 === dm) return !1;
-           if (dm) {
-             if ("string" === typeof dm) return dm;
-             if ("function" !== typeof dm) {
-               if (dm instanceof mm) return Hm.fromSourceMap(dm).toString();
-               if (dm instanceof Hm) return dm.toString();
-               if (this.isMap(dm)) return JSON.stringify(dm);
-               throw new Error("Unsupported previous source map format: " + dm.toString())
-             } {
-               let mm = dm(Um);
-               if (mm) {
-                 let Hm = this.loadFile(mm);
-                 if (!Hm) throw new Error("Unable to load previous source map: " + mm.toString());
-                 return Hm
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

#### 223. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4252-L4257` → after: `L3308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3308) · [Before (L4252-L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4252-L4257)

```diff
-           } else {
-             if (this.inline) return this.decodeInline(this.annotation);
-             if (this.annotation) {
-               let mm = this.annotation;
-               return Um && (mm = Am(xm(Um), mm)), this.loadFile(mm)
-             }
+             continue
```

#### 224. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4260-L4264` → after: `L3311-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3311-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3311-L3314) · [Before (L4260-L4264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4260-L4264)

```diff
-         startWith(mm, Hm) {
-           return !!mm && mm.substr(0, Hm.length) === Hm
-         }
-         withContent() {
-           return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
+         const nm = new am;
+         if (nm.line = Xm, xm.children.push(nm), "#" === Xm[0] && "d" === Xm[1]) {
+           const mm = Xm.replace(";", "").split(" ");
+           nm.additionalDefineKey = mm[1], 3 === mm.length && (nm.additionalDefineValue = mm[2])
```

#### 225. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4267` → after: `L3317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3317) · [Before (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4267)

```diff
-       return nd = Dm, Dm.default = Dm, nd
+       return !1
```

#### 226. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4270-L4294` → after: `L3320-L3355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3320-L3355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3320-L3355) · [Before (L4270-L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4270-L4294)

```diff
-     function Cx() {
-       if (Jd) return zd;
-       Jd = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         fileURLToPath: Um,
-         pathToFileURL: dm
-       } = Id, {
-         isAbsolute: xm,
-         resolve: Am
-       } = Id, {
-         nanoid: Dm
-       } = jx(), Bm = Id, Pm = pd(), Lm = Zx(), Fm = Symbol("fromOffsetCache"), hm = Boolean(mm && Hm), bm = Boolean(Am && xm);
-       class am {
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

#### 227. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4297-L4345` → after: `L3358-L3367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3358-L3367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3358-L3367) · [Before (L4297-L4345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4297-L4345)

```diff
-           this.file || (this.id = "<input css " + Dm(6) + ">"), this.map && (this.map.file = this.from)
-         }
-         error(mm, Hm, Um) {
-           let xm, Am, Dm, Bm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-           if (Hm && "object" === typeof Hm) {
-             let mm = Hm,
-               dm = Um;
-             if ("number" === typeof mm.offset) {
-               let dm = this.fromOffset(mm.offset);
-               Hm = dm.line, Um = dm.col
-             } else Hm = mm.line, Um = mm.column;
-             if ("number" === typeof dm.offset) {
-               let mm = this.fromOffset(dm.offset);
-               Am = mm.line, Dm = mm.col
-             } else Am = dm.line, Dm = dm.column
-           } else if (!Um) {
- ... (33 more removed lines; see GitHub link above)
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

#### 228. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4347-L4391` → after: `L3369-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3369-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3369-L3373) · [Before (L4347-L4391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4347-L4391)

```diff
-           Hm = Um[Um.length - 1];
-           let dm = 0;
-           if (mm >= Hm) dm = Um.length - 1;
-           else {
-             let Hm, xm = Um.length - 2;
-             for (; dm < xm;)
-               if (Hm = dm + (xm - dm >> 1), mm < Um[Hm]) xm = Hm - 1;
-               else {
-                 if (!(mm >= Um[Hm + 1])) {
-                   dm = Hm;
-                   break
-                 }
-                 dm = Hm + 1
-               }
-           }
-           return {
- ... (29 more removed lines; see GitHub link above)
+           const am = [];
+           for (const mm of Xm) {
+             const xm = mm.split(gm[0]);
+             for (let mm = 0; mm < xm.length - 1; mm++) am.push(xm[mm]), am.push(Qm);
+             am.push(xm[xm.length - 1])
```

#### 229. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4393-L4404` → after: `L3375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3375) · [Before (L4393-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4393-L4404)

```diff
-           let bm = Lm.sourceContentFor(Fm.source);
-           return bm && (hm.source = bm), hm
-         }
-         toJSON() {
-           let mm = {};
-           for (let Hm of ["hasBOM", "css", "file", "id"]) null != this[Hm] && (mm[Hm] = this[Hm]);
-           return this.map && (mm.map = {
-             ...this.map
-           }, mm.map.consumerCache && (mm.map.consumerCache = void 0)), mm
-         }
-         get from() {
-           return this.file || this.id
+           Xm = am, Om = Om || Qm.indexOf("#include<") >= 0 || Qm.indexOf("#include <") >= 0
```

#### 230. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4407` → after: `L3378-L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3378-L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3378-L3380) · [Before (L4407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4407)

```diff
-       return zd = am, am.default = am, Bm && Bm.registerInput && Bm.registerInput(am), zd
+       Jm.length = 0;
+       const nm = Xm.join("");
+       Om ? fm(nm.toString(), xm, Qm) : Qm(nm)
```

#### 231. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4409-L4587` → after: `L3382-L3384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3382-L3384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3382-L3384) · [Before (L4409-L4587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4409-L4587)

```diff
- 
-     function nx() {
-       if (Td) return ud;
-       Td = 1;
-       let {
-         SourceMapConsumer: mm,
-         SourceMapGenerator: Hm
-       } = Id, {
-         dirname: Um,
-         relative: dm,
-         resolve: xm,
-         sep: Am
-       } = Id, {
-         pathToFileURL: Dm
-       } = Id, Bm = Cx(), Pm = Boolean(mm && Hm), Lm = Boolean(Um && xm && dm && Am);
-       return ud = class {
- ... (163 more removed lines; see GitHub link above)
+     const hm = {
+       loadFile: (mm, xm, Qm, am, Xm, Om) => {
+         throw (0, em.j)("FileTools")
```

#### 232. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4590-L4598` → after: `L3387-L3394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3387-L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3387-L3394) · [Before (L4590-L4598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4590-L4598)

```diff
- 
-     function ox() {
-       if (Sd) return ed;
-       Sd = 1;
-       let mm = Xx();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "comment"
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

#### 233. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4600-L4615` → after: `L3396-L3400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3396-L3400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3396-L3400) · [Before (L4600-L4615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4600-L4615)

```diff
-       return ed = Hm, Hm.default = Hm, ed
-     }
- 
-     function zx() {
-       if (gd) return rd;
-       gd = 1;
-       let mm, Hm, Um, dm, {
-           isClean: xm,
-           my: Am
-         } = qx(),
-         Dm = tx(),
-         Bm = ox(),
-         Pm = Xx();
- 
-       function Lm(mm) {
-         return mm.map((mm => (mm.nodes && (mm.nodes = Lm(mm.nodes)), delete mm.source, mm)))
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           xm = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = xm, !mm && (mm = xm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
+         this.set(mm)
```

#### 234. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4617-L4620` → after: `L3402-L3404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3402-L3404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3402-L3404) · [Before (L4617-L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4617-L4620)

```diff
- 
-       function Fm(mm) {
-         if (mm[xm] = !1, mm.proxyOf.nodes)
-           for (let Hm of mm.proxyOf.nodes) Fm(Hm)
+       setUsage() {}
+       set(mm) {
+         this._webGLTexture = mm
```

#### 235. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4622-L4781` → after: `L3406-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3406-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3406-L3407) · [Before (L4622-L4781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4622-L4781)

```diff
-       class hm extends Pm {
-         append() {
-           for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-           for (let dm of Hm) {
-             let mm = this.normalize(dm, this.last);
-             for (let Hm of mm) this.proxyOf.nodes.push(Hm)
-           }
-           return this.markDirty(), this
-         }
-         cleanRaws(mm) {
-           if (super.cleanRaws(mm), this.nodes)
-             for (let Hm of this.nodes) Hm.cleanRaws(mm)
-         }
-         each(mm) {
-           if (!this.proxyOf.nodes) return;
-           let Hm, Um, dm = this.getIterator();
- ... (144 more removed lines; see GitHub link above)
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
```

#### 236. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4783-L4811` → after: `L3409-L3415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3409-L3415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3409-L3415) · [Before (L4783-L4811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4783-L4811)

```diff
-       return hm.registerParse = Hm => {
-         mm = Hm
-       }, hm.registerRule = mm => {
-         Hm = mm
-       }, hm.registerAtRule = mm => {
-         Um = mm
-       }, hm.registerRoot = mm => {
-         dm = mm
-       }, rd = hm, hm.default = hm, hm.rebuild = mm => {
-         "atrule" === mm.type ? Object.setPrototypeOf(mm, Um.prototype) : "rule" === mm.type ? Object.setPrototypeOf(mm, Hm.prototype) : "decl" === mm.type ? Object.setPrototypeOf(mm, Dm.prototype) : "comment" === mm.type ? Object.setPrototypeOf(mm, Bm.prototype) : "root" === mm.t … [truncated]
-           hm.rebuild(mm)
-         }))
-       }, rd
-     }
- 
-     function Jx() {
- ... (13 more removed lines; see GitHub link above)
+       addMSAARenderBuffer(mm) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(mm)
+       }
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const mm of this._MSAARenderBuffers) this._context.deleteRenderbuffer(mm);
+           this._MSAARenderBuffers = null
```

#### 237. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4814-L4826` → after: `L3418-L3420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3418-L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3418-L3420) · [Before (L4814-L4826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4814-L4826)

```diff
-       return dm.registerLazyResult = Hm => {
-         mm = Hm
-       }, dm.registerProcessor = mm => {
-         Hm = mm
-       }, yd = dm, dm.default = dm, yd
-     }
- 
-     function ux() {
-       if (Wd) return Vd;
-       Wd = 1;
-       let mm = {};
-       return Vd = function(Hm) {
-         mm[Hm] || (mm[Hm] = !0, "undefined" !== typeof console && console.warn && console.warn(Hm))
+       getMSAARenderBuffer() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[mm] ?? null
```

#### 238. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4828-L4848` → after: `L3422-L3423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3422-L3423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3422-L3423) · [Before (L4828-L4848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4828-L4848)

```diff
-     }
- 
-     function Tx() {
-       if (fd) return Od;
-       fd = 1;
-       class mm {
-         constructor(mm) {
-           let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           if (this.type = "warning", this.text = mm, Hm.node && Hm.node.source) {
-             let mm = Hm.node.rangeBy(Hm);
-             this.line = mm.start.line, this.column = mm.start.column, this.endLine = mm.end.line, this.endColumn = mm.end.column
-           }
-           for (let Um in Hm) this[Um] = Hm[Um]
-         }
-         toString() {
-           return this.node ? this.node.error(this.text, {
- ... (5 more removed lines; see GitHub link above)
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
```

#### 239. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4853-L4877` → after: `L3438-L3439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3438-L3439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3438-L3439) · [Before (L4853-L4877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4853-L4877)

```diff
-     function ex() {
-       if (wd) return Gd;
-       wd = 1;
-       let mm = Tx();
-       class Hm {
-         constructor(mm, Hm, Um) {
-           this.processor = mm, this.messages = [], this.root = Hm, this.opts = Um, this.css = void 0, this.map = void 0
-         }
-         toString() {
-           return this.css
-         }
-         warn(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-           Um.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Um.plugin = this.lastPlugin.postcssPlugin);
-           let dm = new mm(Hm, Um);
-           return this.messages.push(dm), dm
- ... (9 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (xm ? xm + "\n" : "") + mm
```

#### 240. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4880-L4895` → after: `L3442-L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3442-L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3442-L3445) · [Before (L4880-L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4880-L4895)

```diff
-     function Sx() {
-       if (Ux) return Hx;
-       Ux = 1;
-       let mm = zx();
-       class Hm extends mm {
-         constructor(mm) {
-           super(mm), this.type = "atrule"
-         }
-         append() {
-           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
-         }
-         prepend() {
-           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
-         }
-       }
-       return Hx = Hm, Hm.default = Hm, mm.registerAtRule(Hm), Hx
+     function nm(mm, xm, Qm, Om, nm, gm, Ym) {
+       const cm = Ym || Xm.loadFile;
+       if (!cm) throw (0, am.j)("FileTools");
+       return cm(mm, xm, Qm, Om, nm, gm)
```

#### 241. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4898-L4921` → after: `L3448-L3452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3448-L3452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3448-L3452) · [Before (L4898-L4921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4898-L4921)

```diff
-     function rx() {
-       if (xx) return dx;
-       xx = 1;
-       let mm, Hm, Um = zx();
-       class dm extends Um {
-         constructor(mm) {
-           super(mm), this.type = "root", this.nodes || (this.nodes = [])
-         }
-         normalize(mm, Hm, Um) {
-           let dm = super.normalize(mm);
-           if (Hm)
-             if ("prepend" === Um) this.nodes.length > 1 ? Hm.raws.before = this.nodes[1].raws.before : delete Hm.raws.before;
-             else if (this.first !== Hm)
-             for (let xm of dm) xm.raws.before = Hm.raws.before;
-           return dm
-         }
- ... (8 more removed lines; see GitHub link above)
+     function gm(mm, xm, Qm, am) {
+       if (mm) return xm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Qm ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(am ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
+       {
+         let mm = "";
+         return xm && (mm += "#define IS_NDC_HALF_ZRANGE"), Qm && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), am && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
```

#### 242. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4930-L4948` → after: `L3456-L3499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3456-L3499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3456-L3499) · [Before (L4930-L4948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4930-L4948)

```diff
-     function gx() {
-       if (Dx) return Ax;
-       Dx = 1;
-       let mm = {
-         comma: Hm => mm.split(Hm, [","], !0),
-         space: Hm => mm.split(Hm, [" ", "\n", "\t"]),
-         split(mm, Hm, Um) {
-           let dm = [],
-             xm = "",
-             Am = !1,
-             Dm = 0,
-             Bm = !1,
-             Pm = "",
-             Lm = !1;
-           for (let Fm of mm) Lm ? Lm = !1 : "\\" === Fm ? Lm = !0 : Bm ? Fm === Pm && (Bm = !1) : '"' === Fm || "'" === Fm ? (Bm = !0, Pm = Fm) : "(" === Fm ? Dm += 1 : ")" === Fm ? Dm > 0 && (Dm -= 1) : 0 === Dm && Hm.includes(Fm) && (Am = !0), Am ? ("" !== xm && dm.push(xm.trim … [truncated]
-           return (Um || "" !== xm) && dm.push(xm.trim()), dm
- ... (3 more removed lines; see GitHub link above)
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
+ ... (28 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4950-L4967` → after: `L3501-L3572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3501-L3572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3501-L3572) · [Before (L4950-L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4950-L4967)

```diff
- 
-     function yx() {
-       if (Px) return Bx;
-       Px = 1;
-       let mm = zx(),
-         Hm = gx();
-       class Um extends mm {
-         constructor(mm) {
-           super(mm), this.type = "rule", this.nodes || (this.nodes = [])
-         }
-         get selectors() {
-           return Hm.comma(this.selector)
-         }
-         set selectors(mm) {
-           let Hm = this.selector ? this.selector.match(/,\s*/) : null,
-             Um = Hm ? Hm[0] : "," + this.raw("between", "beforeOpen");
- ... (2 more removed lines; see GitHub link above)
+   },
+   43796: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Pm
+     });
+     var am = Qm(43736),
+       Xm = Qm(43753),
+       Om = Qm(43742),
+       nm = Qm(43756),
+       gm = Qm(43803),
+       Ym = Qm(43812);
+     class cm {
+       constructor() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, mm && this.reset()
+       }
+ ... (56 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L4971-L5403` → after: `L3575-L3577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3575-L3577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3575-L3577) · [Before (L4971-L5403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L4971-L5403)

```diff
- 
-     function Ex() {
-       if (Fx) return Lx;
-       Fx = 1;
-       let mm = tx(),
-         Hm = function() {
-           if (mx) return Yd;
-           mx = 1;
-           const mm = "'".charCodeAt(0),
-             Hm = '"'.charCodeAt(0),
-             Um = "\\".charCodeAt(0),
-             dm = "/".charCodeAt(0),
-             xm = "\n".charCodeAt(0),
-             Am = " ".charCodeAt(0),
-             Dm = "\f".charCodeAt(0),
-             Bm = "\t".charCodeAt(0),
- ... (417 more removed lines; see GitHub link above)
+     class Km {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
```

#### 245. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5405-L5422` → after: `L3579-L3580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3579-L3580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3579-L3580) · [Before (L5405-L5422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5405-L5422)

```diff
-     }
- 
-     function Vx() {
-       if (bx) return hx;
-       bx = 1;
-       let mm = zx(),
-         Hm = Ex(),
-         Um = Cx();
- 
-       function dm(mm, dm) {
-         let xm = new Um(mm, dm),
-           Am = new Hm(xm);
-         try {
-           Am.parse()
-         } catch (Dm) {
-           throw Dm
- ... (2 more removed lines; see GitHub link above)
+       get func() {
+         return this._func
```

#### 246. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5424-L5467` → after: `L3582-L3583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3582-L3583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3582-L3583) · [Before (L5424-L5467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5424-L5467)

```diff
-       return hx = dm, dm.default = dm, mm.registerParse(dm), hx
-     }
- 
-     function Wx() {
-       if (kx) return ax;
-       kx = 1;
-       let {
-         isClean: mm,
-         my: Hm
-       } = qx(), Um = nx(), dm = vx(), xm = zx(), Am = Jx(), Dm = (ux(), ex()), Bm = Vx(), Pm = rx();
-       const Lm = {
-           atrule: "AtRule",
-           comment: "Comment",
-           decl: "Declaration",
-           document: "Document",
-           root: "Root",
- ... (28 more removed lines; see GitHub link above)
+       set func(mm) {
+         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
```

#### 247. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5469-L5473` → after: `L3585-L3586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3585-L3586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3585-L3586) · [Before (L5469-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5469-L5473)

```diff
- 
-       function am(mm) {
-         let Hm = !1,
-           Um = Lm[mm.type];
-         return "decl" === mm.type ? Hm = mm.prop.toLowerCase() : "atrule" === mm.type && (Hm = mm.name.toLowerCase()), Hm && mm.append ? [Um, Um + "-" + Hm, 0, Um + "Exit", Um + "Exit-" + Hm] : Hm ? [Um, Um + "-" + Hm, Um + "Exit", Um + "Exit-" + Hm] : mm.append ? [Um, 0, Um + "E … [truncated]
+       get backFunc() {
+         return this._func
```

#### 248. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5475-L5485` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3588-L3589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3588-L3589) · [Before (L5475-L5485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5475-L5485)

```diff
- 
-       function km(mm) {
-         let Hm;
-         return Hm = "document" === mm.type ? ["Document", 0, "DocumentExit"] : "root" === mm.type ? ["Root", 0, "RootExit"] : am(mm), {
-           eventIndex: 0,
-           events: Hm,
-           iterator: 0,
-           node: mm,
-           visitorIndex: 0,
-           visitors: []
-         }
+       set backFunc(mm) {
+         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
```

#### 249. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5487-L5489` → after: `L3591-L3592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3591-L3592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3591-L3592) · [Before (L5487-L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5487-L5489)

```diff
- 
-       function Rm(Hm) {
-         return Hm[mm] = !1, Hm.nodes && Hm.nodes.forEach((mm => Rm(mm))), Hm
+       get funcRef() {
+         return this._funcRef
```

#### 250. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5491-L5722` → after: `L3594-L3595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3594-L3595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3594-L3595) · [Before (L5491-L5722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5491-L5722)

```diff
-       let lm = {};
-       class Im {
-         constructor(mm, Um, dm) {
-           let Am;
-           if (this.stringified = !1, this.processed = !1, "object" !== typeof Um || null === Um || "root" !== Um.type && "document" !== Um.type)
-             if (Um instanceof Im || Um instanceof Dm) Am = Rm(Um.root), Um.map && ("undefined" === typeof dm.map && (dm.map = {}), dm.map.inline || (dm.map.inline = !1), dm.map.prev = Um.map);
-             else {
-               let mm = Bm;
-               dm.syntax && (mm = dm.syntax.parse), dm.parser && (mm = dm.parser), mm.parse && (mm = mm.parse);
-               try {
-                 Am = mm(Um, dm)
-               } catch (Pm) {
-                 this.processed = !0, this.error = Pm
-               }
-               Am && !Am[Hm] && xm.rebuild(Am)
-             }
- ... (216 more removed lines; see GitHub link above)
+       set funcRef(mm) {
+         this._funcRef !== mm && (this._funcRef = mm, this._isStencilFuncDirty = !0)
```

#### 251. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5724-L5835` → after: `L3597-L3598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3597-L3598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3597-L3598) · [Before (L5724-L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5724-L5835)

```diff
-       return Im.registerPostcss = mm => {
-         lm = mm
-       }, ax = Im, Im.default = Im, Pm.registerLazyResult(Im), Am.registerLazyResult(Im), ax
-     }
- 
-     function Ox() {
-       if (Nx) return Ix;
-       Nx = 1;
-       let mm = function() {
-           if (lx) return Rx;
-           lx = 1;
-           let mm = nx(),
-             Hm = vx(),
-             Um = (ux(), Vx());
-           const dm = ex();
-           class xm {
- ... (96 more removed lines; see GitHub link above)
+       get funcMask() {
+         return this._funcMask
```

#### 252. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5837-L5908` → after: `L3600-L3601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3600-L3601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3600-L3601) · [Before (L5837-L5908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5837-L5908)

```diff
-       return Ix = xm, xm.default = xm, dm.registerProcessor(xm), Um.registerProcessor(xm), Ix
-     }
-     const fx = hd(function() {
-       if (Kx) return Mx;
-       Kx = 1;
-       let mm = pd(),
-         Hm = tx(),
-         Um = Wx(),
-         dm = zx(),
-         xm = Ox(),
-         Am = vx(),
-         Dm = function() {
-           if (px) return sx;
-           px = 1;
-           let mm = tx(),
-             Hm = Zx(),
- ... (56 more removed lines; see GitHub link above)
+       set funcMask(mm) {
+         this._funcMask !== mm && (this._funcMask = mm, this._isStencilFuncDirty = !0)
```

#### 253. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5910-L5950` → after: `L3603-L3604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3603-L3604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3603-L3604) · [Before (L5910-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5910-L5950)

```diff
-       return Nm.plugin = function(mm, Hm) {
-         let Um, dm = !1;
- 
-         function Am() {
-           console && console.warn && !dm && (dm = !0, console.warn(mm + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
+       get opStencilFail() {
+         return this._opStencilFail
```

#### 254. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5952-L5961` → after: `L3606-L3607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3606-L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3606-L3607) · [Before (L5952-L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5952-L5961)

```diff
-       return Hm.join(" ")
-     }
-     const Yx = /-([a-z])/g,
-       ix = /^--[a-zA-Z0-9-]+$/,
-       mA = mm => ix.test(mm) ? mm : mm.replace(Yx, ((mm, Hm) => Hm ? Hm.toUpperCase() : "")),
-       HA = /\B([A-Z])/g,
-       UA = mm => mm.replace(HA, "-$1").toLowerCase();
-     class dA {
-       constructor() {
-         Bd(this, "parentElement", null), Bd(this, "parentNode", null), Bd(this, "ownerDocument"), Bd(this, "firstChild", null), Bd(this, "lastChild", null), Bd(this, "previousSibling", null), Bd(this, "nextSibling", null), Bd(this, "ELEMENT_NODE", 1), Bd(this, "TEXT_NODE", 3), Bd … [truncated]
+       set opStencilFail(mm) {
+         this._opStencilFail !== mm && (this._opStencilFail = mm, this._isStencilOpDirty = !0)
```

#### 255. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5963-L5967` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3609-L3610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3609-L3610) · [Before (L5963-L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5963-L5967)

```diff
-       get childNodes() {
-         const mm = [];
-         let Hm = this.firstChild;
-         for (; Hm;) mm.push(Hm), Hm = Hm.nextSibling;
-         return mm
+       get opDepthFail() {
+         return this._opDepthFail
```

#### 256. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5969-L5977` → after: `L3612-L3613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3612-L3613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3612-L3613) · [Before (L5969-L5977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5969-L5977)

```diff
-       contains(mm) {
-         if (!(mm instanceof dA)) return !1;
-         if (mm.ownerDocument !== this.ownerDocument) return !1;
-         if (mm === this) return !0;
-         for (; mm.parentNode;) {
-           if (mm.parentNode === this) return !0;
-           mm = mm.parentNode
-         }
-         return !1
+       set opDepthFail(mm) {
+         this._opDepthFail !== mm && (this._opDepthFail = mm, this._isStencilOpDirty = !0)
```

#### 257. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5979-L5980` → after: `L3615-L3616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3615-L3616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3615-L3616) · [Before (L5979-L5980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5979-L5980)

```diff
-       appendChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
+       get opStencilDepthPass() {
+         return this._opStencilDepthPass
```

#### 258. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5982-L5983` → after: `L3618-L3619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3618-L3619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3618-L3619) · [Before (L5982-L5983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5982-L5983)

```diff
-       insertBefore(mm, Hm) {
-         throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
+       set opStencilDepthPass(mm) {
+         this._opStencilDepthPass !== mm && (this._opStencilDepthPass = mm, this._isStencilOpDirty = !0)
```

#### 259. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5985-L5986` → after: `L3621-L3622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3621-L3622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3621-L3622) · [Before (L5985-L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5985-L5986)

```diff
-       removeChild(mm) {
-         throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
+       get backOpStencilFail() {
+         return this._backOpStencilFail
```

#### 260. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5988-L5989` → after: `L3624-L3625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3624-L3625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3624-L3625) · [Before (L5988-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5988-L5989)

```diff
-       toString() {
-         return "RRNode"
+       set backOpStencilFail(mm) {
+         this._backOpStencilFail !== mm && (this._backOpStencilFail = mm, this._isStencilOpDirty = !0)
```

#### 261. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5991-L5995` → after: `L3627-L3628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3627-L3628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3627-L3628) · [Before (L5991-L5995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5991-L5995)

```diff
-     }
-     class xA extends dA {
-       constructor() {
-         for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-         super(Hm), Bd(this, "nodeType", 9), Bd(this, "nodeName", "#document"), Bd(this, "compatMode", "CSS1Compat"), Bd(this, "RRNodeType", Gx.Document), Bd(this, "textContent", null), this.ownerDocument = this
+       get backOpDepthFail() {
+         return this._backOpDepthFail
```

#### 262. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5997-L5998` → after: `L3630-L3631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3630-L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3630-L3631) · [Before (L5997-L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L5997-L5998)

```diff
-       get documentElement() {
-         return this.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HTML" === mm.tagName)) || null
+       set backOpDepthFail(mm) {
+         this._backOpDepthFail !== mm && (this._backOpDepthFail = mm, this._isStencilOpDirty = !0)
```

#### 263. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6000-L6002` → after: `L3633-L3634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3633-L3634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3633-L3634) · [Before (L6000-L6002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6000-L6002)

```diff
-       get body() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "BODY" === mm.tagName))) || null
+       get backOpStencilDepthPass() {
+         return this._backOpStencilDepthPass
```

#### 264. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6004-L6006` → after: `L3636-L3637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3636-L3637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3636-L3637) · [Before (L6004-L6006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6004-L6006)

```diff
-       get head() {
-         var mm;
-         return (null == (mm = this.documentElement) ? void 0 : mm.childNodes.find((mm => mm.RRNodeType === Gx.Element && "HEAD" === mm.tagName))) || null
+       set backOpStencilDepthPass(mm) {
+         this._backOpStencilDepthPass !== mm && (this._backOpStencilDepthPass = mm, this._isStencilOpDirty = !0)
```

#### 265. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6008-L6009` → after: `L3639-L3640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3639-L3640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3639-L3640) · [Before (L6008-L6009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6008-L6009)

```diff
-       get implementation() {
-         return this
+       get mask() {
+         return this._mask
```

#### 266. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6011-L6012` → after: `L3642-L3643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3642-L3643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3642-L3643) · [Before (L6011-L6012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6011-L6012)

```diff
-       get firstElementChild() {
-         return this.documentElement
+       set mask(mm) {
+         this._mask !== mm && (this._mask = mm, this._isStencilMaskDirty = !0)
```

#### 267. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6014-L6018` → after: `L3645-L3646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3645-L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3645-L3646) · [Before (L6014-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6014-L6018)

```diff
-       appendChild(mm) {
-         const Hm = mm.RRNodeType;
-         if ((Hm === Gx.Element || Hm === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Hm))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Hm===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const Um = aA(this, mm);
-         return Um.parentElement = null, Um
+       get enabled() {
+         return this._enabled
```

#### 268. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6020-L6024` → after: `L3648-L3649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3648-L3649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3648-L3649) · [Before (L6020-L6024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6020-L6024)

```diff
-       insertBefore(mm, Hm) {
-         const Um = mm.RRNodeType;
-         if ((Um === Gx.Element || Um === Gx.DocumentType) && this.childNodes.some((mm => mm.RRNodeType === Um))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Um===Gx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
-         const dm = kA(this, mm, Hm);
-         return dm.parentElement = null, dm
+       set enabled(mm) {
+         this._enabled !== mm && (this._enabled = mm, this._isStencilTestDirty = !0)
```

#### 269. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6026-L6027` → after: `L3651-L3653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3651-L3653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3651-L3653) · [Before (L6026-L6027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6026-L6027)

```diff
-       removeChild(mm) {
-         return RA(this, mm)
+       constructor() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, mm && this.reset()
```

#### 270. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6029-L6030` → after: `L3655-L3656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3655-L3656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3655-L3656) · [Before (L6029-L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6029-L6030)

```diff
-       open() {
-         this.firstChild = null, this.lastChild = null
+       reset() {
+         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
```

#### 271. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6032-L6038` → after: `L3658-L3661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3658-L3661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3658-L3661) · [Before (L6032-L6038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6032-L6038)

```diff
-       close() {}
-       write(mm) {
-         let Hm;
-         if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === mm ? Hm = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === mm && (Hm = "-//W3C//DTD HTML 4.0 Transitional//EN"), Hm) {
-           const mm = this.createDocumentType("html", Hm, "");
-           this.open(), this.appendChild(mm)
-         }
+       apply(mm) {
+         if (!mm) return;
+         const xm = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
+         this.enabled = xm ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = xm ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = xm ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = xm ? this.stencilMaterial. … [truncated]
```

#### 272. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6040-L6041` → after: `L3663-L3666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3663-L3666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3663-L3666) · [Before (L6040-L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6040-L6041)

```diff
-       createDocument(mm, Hm, Um) {
-         return new xA
+     }
+     class ym {
+       constructor() {
+         this.reset()
```

#### 273. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6043-L6045` → after: `L3668-L3669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3668-L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3668-L3669) · [Before (L6043-L6045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6043-L6045)

```diff
-       createDocumentType(mm, Hm, Um) {
-         const dm = new AA(mm, Hm, Um);
-         return dm.ownerDocument = this, dm
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ym.ALWAYS, this.opStencilFail = ym.KEEP, this.opDepthFail = ym.KEEP, this.opStencilDepthPass = ym.REPLACE, this.backFunc = ym.ALWAYS, this.backOpStencilFail = ym.KEEP, this.backOpDepthF … [truncated]
```

#### 274. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6047-L6049` → after: `L3671-L3672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3671-L3672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3671-L3672) · [Before (L6047-L6049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6047-L6049)

```diff
-       createElement(mm) {
-         const Hm = new DA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilFunc() {
+         return this.func
```

#### 275. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6051-L6052` → after: `L3674-L3675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3674-L3675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3674-L3675) · [Before (L6051-L6052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6051-L6052)

```diff
-       createElementNS(mm, Hm) {
-         return this.createElement(Hm)
+       set stencilFunc(mm) {
+         this.func = mm
```

#### 276. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6054-L6056` → after: `L3677-L3678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3677-L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3677-L3678) · [Before (L6054-L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6054-L6056)

```diff
-       createTextNode(mm) {
-         const Hm = new LA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilBackFunc() {
+         return this.backFunc
```

#### 277. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6058-L6060` → after: `L3680-L3681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3680-L3681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3680-L3681) · [Before (L6058-L6060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6058-L6060)

```diff
-       createComment(mm) {
-         const Hm = new FA(mm);
-         return Hm.ownerDocument = this, Hm
+       set stencilBackFunc(mm) {
+         this.backFunc = mm
```

#### 278. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6062-L6064` → after: `L3683-L3684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3683-L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3683-L3684) · [Before (L6062-L6064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6062-L6064)

```diff
-       createCDATASection(mm) {
-         const Hm = new hA(mm);
-         return Hm.ownerDocument = this, Hm
+       get stencilFuncRef() {
+         return this.funcRef
```

#### 279. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6066-L6067` → after: `L3686-L3687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3686-L3687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3686-L3687) · [Before (L6066-L6067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6066-L6067)

```diff
-       toString() {
-         return "RRDocument"
+       set stencilFuncRef(mm) {
+         this.funcRef = mm
```

#### 280. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6069-L6072` → after: `L3689-L3690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3689-L3690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3689-L3690) · [Before (L6069-L6072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6069-L6072)

```diff
-     }
-     class AA extends dA {
-       constructor(mm, Hm, Um) {
-         super(), Bd(this, "nodeType", 10), Bd(this, "RRNodeType", Gx.DocumentType), Bd(this, "name"), Bd(this, "publicId"), Bd(this, "systemId"), Bd(this, "textContent", null), this.name = mm, this.publicId = Hm, this.systemId = Um, this.nodeName = mm
+       get stencilFuncMask() {
+         return this.funcMask
```

#### 281. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6074-L6075` → after: `L3692-L3693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3692-L3693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3692-L3693) · [Before (L6074-L6075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6074-L6075)

```diff
-       toString() {
-         return "RRDocumentType"
+       set stencilFuncMask(mm) {
+         this.funcMask = mm
```

#### 282. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6077-L6080` → after: `L3695-L3696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3695-L3696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3695-L3696) · [Before (L6077-L6080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6077-L6080)

```diff
-     }
-     class DA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 1), Bd(this, "RRNodeType", Gx.Element), Bd(this, "tagName"), Bd(this, "attributes", {}), Bd(this, "shadowRoot", null), Bd(this, "scrollLeft"), Bd(this, "scrollTop"), this.tagName = mm.toUpperCase(), this.nodeName = mm.toUpperCase()
+       get stencilOpStencilFail() {
+         return this.opStencilFail
```

#### 283. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6082-L6084` → after: `L3698-L3699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3698-L3699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3698-L3699) · [Before (L6082-L6084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6082-L6084)

```diff
-       get textContent() {
-         let mm = "";
-         return this.childNodes.forEach((Hm => mm += Hm.textContent)), mm
+       set stencilOpStencilFail(mm) {
+         this.opStencilFail = mm
```

#### 284. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6086-L6087` → after: `L3701-L3702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3701-L3702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3701-L3702) · [Before (L6086-L6087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6086-L6087)

```diff
-       set textContent(mm) {
-         this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(mm))
+       get stencilOpDepthFail() {
+         return this.opDepthFail
```

#### 285. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6089-L6092` → after: `L3704-L3705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3704-L3705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3704-L3705) · [Before (L6089-L6092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6089-L6092)

```diff
-       get classList() {
-         return new bA(this.attributes.class, (mm => {
-           this.attributes.class = mm
-         }))
+       set stencilOpDepthFail(mm) {
+         this.opDepthFail = mm
```

#### 286. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6094-L6095` → after: `L3707-L3708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3707-L3708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3707-L3708) · [Before (L6094-L6095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6094-L6095)

```diff
-       get id() {
-         return this.attributes.id || ""
+       get stencilOpStencilDepthPass() {
+         return this.opStencilDepthPass
```

#### 287. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6097-L6098` → after: `L3710-L3711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3710-L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3710-L3711) · [Before (L6097-L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6097-L6098)

```diff
-       get className() {
-         return this.attributes.class || ""
+       set stencilOpStencilDepthPass(mm) {
+         this.opStencilDepthPass = mm
```

#### 288. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6100-L6121` → after: `L3713-L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3713-L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3713-L3714) · [Before (L6100-L6121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6100-L6121)

```diff
-       get style() {
-         const mm = this.attributes.style ? function(mm) {
-             const Hm = {},
-               Um = /:(.+)/;
-             return mm.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(mm) {
-               if (mm) {
-                 const dm = mm.split(Um);
-                 dm.length > 1 && (Hm[mA(dm[0].trim())] = dm[1].trim())
-               }
-             })), Hm
-           }(this.attributes.style) : {},
-           Hm = /\B([A-Z])/g;
-         return mm.setProperty = (Um, dm, xm) => {
-           if (Hm.test(Um)) return;
-           const Am = mA(Um);
-           dm ? mm[Am] = dm : delete mm[Am], "important" === xm && (mm[Am] += " !important"), this.attributes.style = wx(mm)
- ... (6 more removed lines; see GitHub link above)
+       get stencilBackOpStencilFail() {
+         return this.backOpStencilFail
```

#### 289. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6123-L6124` → after: `L3716-L3717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3716-L3717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3716-L3717) · [Before (L6123-L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6123-L6124)

```diff
-       getAttribute(mm) {
-         return void 0 === this.attributes[mm] ? null : this.attributes[mm]
+       set stencilBackOpStencilFail(mm) {
+         this.backOpStencilFail = mm
```

#### 290. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6126-L6127` → after: `L3719-L3720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3719-L3720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3719-L3720) · [Before (L6126-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6126-L6127)

```diff
-       setAttribute(mm, Hm) {
-         this.attributes[mm] = Hm
+       get stencilBackOpDepthFail() {
+         return this.backOpDepthFail
```

#### 291. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6129-L6130` → after: `L3722-L3723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3722-L3723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3722-L3723) · [Before (L6129-L6130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6129-L6130)

```diff
-       setAttributeNS(mm, Hm, Um) {
-         this.setAttribute(Hm, Um)
+       set stencilBackOpDepthFail(mm) {
+         this.backOpDepthFail = mm
```

#### 292. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6132-L6133` → after: `L3725-L3726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3725-L3726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3725-L3726) · [Before (L6132-L6133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6132-L6133)

```diff
-       removeAttribute(mm) {
-         delete this.attributes[mm]
+       get stencilBackOpStencilDepthPass() {
+         return this.backOpStencilDepthPass
```

#### 293. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6135-L6136` → after: `L3728-L3729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3728-L3729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3728-L3729) · [Before (L6135-L6136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6135-L6136)

```diff
-       appendChild(mm) {
-         return aA(this, mm)
+       set stencilBackOpStencilDepthPass(mm) {
+         this.backOpStencilDepthPass = mm
```

#### 294. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6138-L6139` → after: `L3731-L3732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3731-L3732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3731-L3732) · [Before (L6138-L6139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6138-L6139)

```diff
-       insertBefore(mm, Hm) {
-         return kA(this, mm, Hm)
+       get stencilMask() {
+         return this.mask
```

#### 295. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6141-L6142` → after: `L3734-L3735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3734-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3734-L3735) · [Before (L6141-L6142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6141-L6142)

```diff
-       removeChild(mm) {
-         return RA(this, mm)
+       set stencilMask(mm) {
+         this.mask = mm
```

#### 296. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6144-L6146` → after: `L3737-L3738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3737-L3738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3737-L3738) · [Before (L6144-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6144-L6146)

```diff
-       attachShadow(mm) {
-         const Hm = this.ownerDocument.createElement("SHADOWROOT");
-         return this.shadowRoot = Hm, Hm
+       get stencilTest() {
+         return this.enabled
```

#### 297. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6148-L6149` → after: `L3740-L3741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3740-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3740-L3741) · [Before (L6148-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6148-L6149)

```diff
-       dispatchEvent(mm) {
-         return !0
+       set stencilTest(mm) {
+         this.enabled = mm
```

#### 298. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6151-L6154` → after: `L3743-L3756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3743-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3743-L3756) · [Before (L6151-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6151-L6154)

```diff
-       toString() {
-         let mm = "";
-         for (const Hm in this.attributes) mm += `${Hm}="${this.attributes[Hm]}" `;
-         return `${this.tagName} ${mm}`
+     }
+     ym.ALWAYS = 519, ym.KEEP = 7680, ym.REPLACE = 7681;
+     var em = Qm(43820),
+       Fm = Qm(43785),
+       bm = Qm(43734),
+       Vm = Qm(43769),
+       Dm = Qm(43782);
+ 
+     function um(mm, xm) {
+       if (xm) {
+         const {
+           requestAnimationFrame: Qm
+         } = xm;
+         if ("function" === typeof Qm) return Qm(mm)
```

#### 299. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6157-L6159` → after: `L3766-L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3766-L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3766-L3768) · [Before (L6157-L6159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6157-L6159)

```diff
-     class BA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "currentTime"), Bd(this, "volume"), Bd(this, "paused"), Bd(this, "muted"), Bd(this, "playbackRate"), Bd(this, "loop")
+     class Pm {
+       get frameId() {
+         return this._frameId
```

#### 300. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6161-L6162` → after: `L3770-L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3770-L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3770-L3771) · [Before (L6161-L6162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6161-L6162)

```diff
-       attachShadow(mm) {
-         throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
+       get isWebGPU() {
+         return this._isWebGPU
```

#### 301. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6164-L6165` → after: `L3773-L3774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3773-L3774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3773-L3774) · [Before (L6164-L6165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6164-L6165)

```diff
-       play() {
-         this.paused = !1
+       _getShaderProcessor(mm) {
+         return this._shaderProcessor
```

#### 302. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6167-L6168` → after: `L3776-L3777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3776-L3777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3776-L3777) · [Before (L6167-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6167-L6168)

```diff
-       pause() {
-         this.paused = !0
+       _resetAlphaMode() {
+         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
```

#### 303. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6170-L6173` → after: `L3779-L3780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3779-L3780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3779-L3780) · [Before (L6170-L6173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6170-L6173)

```diff
-     }
-     class PA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "tagName", "DIALOG"), Bd(this, "nodeName", "DIALOG")
+       get shaderPlatformName() {
+         return this._shaderPlatformName
```

#### 304. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6175-L6176` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3782-L3783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3782-L3783) · [Before (L6175-L6176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6175-L6176)

```diff
-       get isModal() {
-         return "modal" === this.getAttribute("rr_open_mode")
+       _clearEmptyResources() {
+         this._emptyTexture = null, this._emptyCubeTexture = null, this._emptyTexture3D = null, this._emptyTexture2DArray = null
```

#### 305. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6178-L6179` → after: `L3785-L3786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3785-L3786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3785-L3786) · [Before (L6178-L6179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6178-L6179)

```diff
-       get open() {
-         return null !== this.getAttribute("open")
+       get useReverseDepthBuffer() {
+         return this._useReverseDepthBuffer
```

#### 306. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6181-L6182` → after: `L3788-L3789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3788-L3789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3788-L3789) · [Before (L6181-L6182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6181-L6182)

```diff
-       close() {
-         this.removeAttribute("open"), this.removeAttribute("rr_open_mode")
+       set useReverseDepthBuffer(mm) {
+         mm !== this._useReverseDepthBuffer && (this._useReverseDepthBuffer = mm, this._depthCullingState.depthFunc = mm ? 518 : 515)
```

#### 307. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6184-L6185` → after: `L3791-L3792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3791-L3792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3791-L3792) · [Before (L6184-L6185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6184-L6185)

```diff
-       show() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "non-modal")
+       setColorWrite(mm) {
+         mm !== this._colorWrite && (this._colorWriteChanged = !0, this._colorWrite = mm)
```

#### 308. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6187-L6188` → after: `L3794-L3795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3794-L3795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3794-L3795) · [Before (L6187-L6188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6187-L6188)

```diff
-       showModal() {
-         this.setAttribute("open", ""), this.setAttribute("rr_open_mode", "modal")
+       getColorWrite() {
+         return this._colorWrite
```

#### 309. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6190-L6193` → after: `L3797-L3798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3797-L3798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3797-L3798) · [Before (L6190-L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6190-L6193)

```diff
-     }
-     class LA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 3), Bd(this, "nodeName", "#text"), Bd(this, "RRNodeType", Gx.Text), Bd(this, "data"), this.data = mm
+       get depthCullingState() {
+         return this._depthCullingState
```

#### 310. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6195-L6196` → after: `L3800-L3801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3800-L3801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3800-L3801) · [Before (L6195-L6196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6195-L6196)

```diff
-       get textContent() {
-         return this.data
+       get alphaState() {
+         return this._alphaState
```

#### 311. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6198-L6199` → after: `L3803-L3804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3803-L3804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3803-L3804) · [Before (L6198-L6199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6198-L6199)

```diff
-       set textContent(mm) {
-         this.data = mm
+       get stencilState() {
+         return this._stencilState
```

#### 312. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6201-L6202` → after: `L3806-L3807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3806-L3807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3806-L3807) · [Before (L6201-L6202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6201-L6202)

```diff
-       toString() {
-         return `RRText text=${JSON.stringify(this.data)}`
+       get stencilStateComposer() {
+         return this._stencilStateComposer
```

#### 313. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6204-L6207` → after: `L3809-L3814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3809-L3814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3809-L3814) · [Before (L6204-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6204-L6207)

```diff
-     }
-     class FA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeType", 8), Bd(this, "nodeName", "#comment"), Bd(this, "RRNodeType", Gx.Comment), Bd(this, "data"), this.data = mm
+       _getGlobalDefines(mm) {
+         if (mm) return this.isNDCHalfZRange ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, this.useReverseDepthBuffer ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(this.useExactSrgbConversions ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : dele … [truncated]
+         {
+           let mm = "";
+           return this.isNDCHalfZRange && (mm += "#define IS_NDC_HALF_ZRANGE"), this.useReverseDepthBuffer && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), this.useExactSrgbConversions && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
+         }
```

#### 314. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6209-L6210` → after: `L3816-L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3816-L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3816-L3818) · [Before (L6209-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6209-L6210)

```diff
-       get textContent() {
-         return this.data
+       _rebuildInternalTextures() {
+         const mm = this._internalTexturesCache.slice();
+         for (const xm of mm) xm._rebuild()
```

#### 315. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6212-L6213` → after: `L3820-L3822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3820-L3822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3820-L3822) · [Before (L6212-L6213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6212-L6213)

```diff
-       set textContent(mm) {
-         this.data = mm
+       _rebuildRenderTargetWrappers() {
+         const mm = this._renderTargetWrapperCache.slice();
+         for (const xm of mm) xm.textures?.some((mm => 15 === mm.source)) || xm._rebuild()
```

#### 316. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6215-L6216` → after: `L3824-L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3824-L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3824-L3829) · [Before (L6215-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6215-L6216)

```diff
-       toString() {
-         return `RRComment text=${JSON.stringify(this.data)}`
+       _rebuildEffects() {
+         for (const mm in this._compiledEffects) {
+           const xm = this._compiledEffects[mm];
+           xm._pipelineContext = null, xm._prepareEffect()
+         }
+         Xm.b.ResetCache()
```

#### 317. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6218-L6221` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3831-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3831-L3832) · [Before (L6218-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6218-L6221)

```diff
-     }
-     class hA extends dA {
-       constructor(mm) {
-         super(), Bd(this, "nodeName", "#cdata-section"), Bd(this, "nodeType", 4), Bd(this, "RRNodeType", Gx.CDATA), Bd(this, "data"), this.data = mm
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
```

#### 318. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6223-L6224` → after: `L3834-L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3834-L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3834-L3835) · [Before (L6223-L6224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6223-L6224)

```diff
-       get textContent() {
-         return this.data
+       _flagContextRestored() {
+         nm.c.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
```

#### 319. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6226-L6227` → after: `L3837-L3845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3837-L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3837-L3845) · [Before (L6226-L6227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6226-L6227)

```diff
-       set textContent(mm) {
-         this.data = mm
+       _restoreEngineAfterContextLost(mm) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const xm = this._depthCullingState.depthTest,
+             Qm = this._depthCullingState.depthFunc,
+             am = this._depthCullingState.depthMask,
+             Xm = this._stencilState.stencilTest;
+           mm(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = xm, this._depthCullingState.depthFunc = Qm, this._depthCullingState.depthMask = am, this._stencilState.stencilTest = Xm, this._flagContextRestored()
+         }), 0)
```

#### 320. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6229-L6230` → after: `L3847-L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3847-L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3847-L3848) · [Before (L6229-L6230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6229-L6230)

```diff
-       toString() {
-         return `RRCDATASection data=${JSON.stringify(this.data)}`
+       get Pxm() {
+         return this._isDisposed
```

#### 321. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6232-L6248` → after: `L3850-L3874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3850-L3874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3850-L3874) · [Before (L6232-L6248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6232-L6248)

```diff
-     }
-     class bA {
-       constructor(mm, Hm) {
-         var Um = this;
-         if (Bd(this, "onChange"), Bd(this, "classes", []), Bd(this, "add", (function() {
-             for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
-             for (const xm of Hm) {
-               const mm = String(xm);
-               Um.classes.indexOf(mm) >= 0 || Um.classes.push(mm)
-             }
-             Um.onChange && Um.onChange(Um.classes.join(" "))
-           })), Bd(this, "remove", (function() {
-             for (var mm = arguments.length, Hm = new Array(mm), dm = 0; dm < mm; dm++) Hm[dm] = arguments[dm];
-             Um.classes = Um.classes.filter((mm => -1 === Hm.indexOf(mm))), Um.onChange && Um.onChange(Um.classes.join(" "))
-           })), mm) {
-           const Hm = mm.trim().split(/\s+/);
- ... (1 more removed lines; see GitHub link above)
+       get snapshotRendering() {
+         return !1
+       }
+       set snapshotRendering(mm) {}
+       get snapshotRenderingMode() {
+         return 0
+       }
+       set snapshotRenderingMode(mm) {}
+       getClassName() {
+         return "AbstractEngine"
+       }
+       get emptyTexture() {
+         return this._emptyTexture || (this._emptyTexture = this.createRawTexture(new Uint8Array(4), 1, 1, 5, !1, !1, 1)), this._emptyTexture
+       }
+       get emptyTexture3D() {
+         return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
+ ... (9 more added lines; see GitHub link above)
```

#### 322. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6250` → after: `L3876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3876) · [Before (L6250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6250)

```diff
-         this.onChange = Hm
+         return this._emptyCubeTexture
```

#### 323. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6252-L6375` → after: `L3878-L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3878-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3878-L3896) · [Before (L6252-L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6252-L6375)

```diff
-     }
- 
-     function aA(mm, Hm) {
-       return Hm.parentNode && Hm.parentNode.removeChild(Hm), mm.lastChild ? (mm.lastChild.nextSibling = Hm, Hm.previousSibling = mm.lastChild) : (mm.firstChild = Hm, Hm.previousSibling = null), mm.lastChild = Hm, Hm.nextSibling = null, Hm.parentNode = mm, Hm.parentElement = mm, H … [truncated]
-     }
- 
-     function kA(mm, Hm, Um) {
-       if (!Um) return aA(mm, Hm);
-       if (Um.parentNode !== mm) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
-       return Hm === Um || (Hm.parentNode && Hm.parentNode.removeChild(Hm), Hm.previousSibling = Um.previousSibling, Um.previousSibling = Hm, Hm.nextSibling = Um, Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm : mm.firstChild = Hm, Hm.parentElement = mm, Hm.parentNode =  … [truncated]
-     }
- 
-     function RA(mm, Hm) {
-       if (Hm.parentNode !== mm) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
-       return Hm.previousSibling ? Hm.previousSibling.nextSibling = Hm.nextSibling : mm.firstChild = Hm.nextSibling, Hm.nextSibling ? Hm.nextSibling.previousSibling = Hm.previousSibling : mm.lastChild = Hm.previousSibling, Hm.previousSibling = null, Hm.nextSibling = null, Hm.paren … [truncated]
-     }
- ... (108 more removed lines; see GitHub link above)
+       set framebufferDimensionsObject(mm) {
+         this._framebufferDimensionsObject = mm
+       }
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
+ ... (3 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6377-L6470` → after: `L3898-L3906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3898-L3906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3898-L3906) · [Before (L6377-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6377-L6470)

```diff
-           return mm
-         }(mm, Hm, Um, dm), MA(mm, Hm, Um, dm),
-         function(mm, Hm, Um) {
-           var dm;
-           switch (Hm.RRNodeType) {
-             case Gx.Document: {
-               const mm = Hm.scrollData;
-               mm && Um.applyScroll(mm, !0);
-               break
-             }
-             case Gx.Element: {
-               const dm = mm,
-                 Am = Hm;
-               switch (Am.scrollData && Um.applyScroll(Am.scrollData, !0), Am.inputData && Um.applyInput(Am.inputData), Am.tagName) {
-                 case "AUDIO":
-                 case "VIDEO": {
- ... (78 more removed lines; see GitHub link above)
+         } else if (0 !== this._frameHandler) {
+           const mm = this._frameHandler;
+           if (this._frameHandler = 0, (0, Vm.m)()) {
+             const {
+               cancelAnimationFrame: xm
+             } = this.getHostWindow() || window;
+             if ("function" === typeof xm) return xm(mm)
+           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(mm);
+           return clearTimeout(mm)
```

#### 325. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6472-L6479` → after: `L3908-L3929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3908-L3929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3908-L3929) · [Before (L6472-L6479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6472-L6479)

```diff
-         am = xm[--Lm], km = Am[++Fm]
-       } else {
-         if (!Dm) {
-           Dm = {};
-           for (let mm = Pm; mm <= Lm; mm++) {
-             const Hm = xm[mm];
-             Hm && Um.mirror.hasNode(Hm) && (Dm[Um.mirror.getId(Hm)] = mm)
-           }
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

#### 326. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6481-L6497` → after: `L3931-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3931-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3931-L3937) · [Before (L6481-L6497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6481-L6497)

```diff
-         Bm = Dm[dm.getId(km)];
-         const Hm = xm[Bm];
-         if (void 0 !== Bm && Hm && qA(Hm, km, Um.mirror, dm)) {
-           try {
-             mm.insertBefore(Hm, bm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
-           xm[Bm] = void 0
-         } else {
-           const Hm = KA(km, Um.mirror, dm);
-           "#document" === mm.nodeName && bm && (Hm.nodeType === Hm.DOCUMENT_TYPE_NODE && bm.nodeType === bm.DOCUMENT_TYPE_NODE || Hm.nodeType === Hm.ELEMENT_NODE && bm.nodeType === bm.ELEMENT_NODE) && (mm.removeChild(bm), Um.mirror.removeNodeFromMap(bm), bm = xm[++Pm]);
-           try {
-             mm.insertBefore(Hm, bm || null)
-           } catch (Nm) {
-             console.warn(Nm)
- ... (1 more removed lines; see GitHub link above)
+       }
+       _renderLoop(mm) {
+         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
+       }
+       _renderFrame() {
+         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
+           (0, this._activeRenderLoops[mm])()
```

#### 327. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6501-L6502` → after: `L3940-L4032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR3940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L3940-L4032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L3940-L4032) · [Before (L6501-L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6501-L6502)

```diff
-       if (Pm > Lm) {
-         const Hm = Am[hm + 1];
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
+       setDepthBuffer(mm) {
+ ... (77 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6504-L6541` → after: `L4034-L4076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4034-L4076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4034-L4076) · [Before (L6504-L6541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6504-L6541)

```diff
-         for (Hm && (xm = Um.mirror.getNode(dm.getId(Hm))); Fm <= hm; ++Fm) {
-           const Hm = KA(Am[Fm], Um.mirror, dm);
-           try {
-             mm.insertBefore(Hm, xm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
-         }
-       } else if (Fm > hm)
-         for (; Pm <= Lm; Pm++) {
-           const Hm = xm[Pm];
-           if (Hm && Hm.parentNode === mm) try {
-             mm.removeChild(Hm), Um.mirror.removeNodeFromMap(Hm)
-           } catch (Nm) {
-             console.warn(Nm)
-           }
- ... (22 more removed lines; see GitHub link above)
+         gm && !em && (dm = km.onLoadedObservable.add(gm)), em || this._internalTexturesCache.push(km);
+         const sm = (Qm, em) => {
+           am && am.removePendingData(km), mm === om ? (dm && km.onLoadedObservable.remove(dm), Om.b.UseFallbackTexture && mm !== Om.b.FallbackTexture && this._createTextureBase(Om.b.FallbackTexture, xm, km.invertY, am, Xm, null, Ym, cm, Km, ym, km), Qm = (Qm || "Unknown error") + … [truncated]
+             message: Qm,
+             exception: em
+           }), Ym && Ym(Qm, em)) : (nm.c.Warn(`Failed to load ${mm}, falling back to ${om}`), this._createTextureBase(om, xm, km.invertY, am, Xm, gm, Ym, cm, Km, ym, km, Fm, Vm, Dm, um, tm))
+         };
+         if (rm) {
+           const xm = async mm => {
+             (await rm).loadData(mm, km, ((mm, xm, Qm, Om, nm, gm) => {
+               gm ? sm("TextureLoader failed to load data") : cm(km, Tm, am, {
+                 width: mm,
+                 height: xm
+               }, km.invertY, !Qm, Om, (() => (nm(), !1)), Xm)
+             }), um)
+           };
+ ... (27 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6543-L6550` → after: `L4078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4078) · [Before (L6543-L6550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6543-L6550)

```diff
-         case Gx.Text:
-           Am = document.createTextNode(mm.data);
-           break;
-         case Gx.Comment:
-           Am = document.createComment(mm.data);
-           break;
-         case Gx.CDATA:
-           Am = document.createCDATASection(mm.data)
+         return km
```

#### 330. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6552-L6572` → after: `L4080-L4081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4080-L4081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4080-L4081) · [Before (L6552-L6572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6552-L6572)

```diff
-       xm && Hm.add(Am, {
-         ...xm
-       });
-       try {
-         null == sA || sA.add(Am)
-       } catch (Dm) {}
-       return Am
-     }
- 
-     function QA(mm, Hm) {
-       return mm.nodeType === Hm.nodeType && (mm.nodeType !== mm.ELEMENT_NODE || mm.tagName.toUpperCase() === Hm.tagName)
-     }
- 
-     function qA(mm, Hm, Um, dm) {
-       const xm = Um.getId(mm),
-         Am = dm.getId(Hm);
- ... (5 more removed lines; see GitHub link above)
+       _rebuildBuffers() {
+         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
```

#### 331. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6574-L6575` → after: `L4083-L4084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4083-L4084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4083-L4084) · [Before (L6574-L6575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6574-L6575)

```diff
-       get unserializedId() {
-         return this._unserializedId--
+       get _shouldUseHighPrecisionShader() {
+         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
```

#### 332. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6577-L6578` → after: `L4086-L4087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4086-L4087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4086-L4087) · [Before (L6577-L6578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6577-L6578)

```diff
-       createDocument(mm, Hm, Um) {
-         return new cA
+       getHostDocument() {
+         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Vm.h)() ? document : null
```

#### 333. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6580-L6582` → after: `L4089-L4090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4089-L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4089-L4090) · [Before (L6580-L6582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6580-L6582)

```diff
-       createDocumentType(mm, Hm, Um) {
-         const dm = new vA(mm, Hm, Um);
-         return dm.ownerDocument = this, dm
+       getLoadedTexturesCache() {
+         return this._internalTexturesCache
```

#### 334. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6584-L6607` → after: `L4092-L4093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4092-L4093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4092-L4093) · [Before (L6584-L6607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6584-L6607)

```diff
-       createElement(mm) {
-         const Hm = mm.toUpperCase();
-         let Um;
-         switch (Hm) {
-           case "AUDIO":
-           case "VIDEO":
-             Um = new tA(Hm);
-             break;
-           case "IFRAME":
-             Um = new nA(Hm, this.mirror);
-             break;
-           case "CANVAS":
-             Um = new ZA(Hm);
-             break;
-           case "STYLE":
-             Um = new CA(Hm);
- ... (8 more removed lines; see GitHub link above)
+       clearInternalTexturesCache() {
+         this._internalTexturesCache.length = 0
```

#### 335. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6609-L6611` → after: `L4095-L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4095-L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4095-L4096) · [Before (L6609-L6611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6609-L6611)

```diff
-       createComment(mm) {
-         const Hm = new zA(mm);
-         return Hm.ownerDocument = this, Hm
+       getCaps() {
+         return this._caps
```

#### 336. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6613-L6615` → after: `L4098-L4100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4098-L4100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4098-L4100) · [Before (L6613-L6615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6613-L6615)

```diff
-       createCDATASection(mm) {
-         const Hm = new JA(mm);
-         return Hm.ownerDocument = this, Hm
+       resetTextureCache() {
+         for (const mm in this._boundTexturesCache) Object.prototype.hasOwnProperty.call(this._boundTexturesCache, mm) && (this._boundTexturesCache[mm] = null);
+         this._currentTextureChannel = -1
```

#### 337. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6617-L6619` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4102-L4103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4102-L4103) · [Before (L6617-L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6617-L6619)

```diff
-       createTextNode(mm) {
-         const Hm = new oA(mm);
-         return Hm.ownerDocument = this, Hm
+       get name() {
+         return this._name
```

#### 338. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6621-L6622` → after: `L4105-L4106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4105-L4106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4105-L4106) · [Before (L6621-L6622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6621-L6622)

```diff
-       destroyTree() {
-         this.firstChild = null, this.lastChild = null, this.mirror.reset()
+       set name(mm) {
+         this._name = mm
```

#### 339. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6624-L6625` → after: `L4108-L4109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4108-L4109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4108-L4109) · [Before (L6624-L6625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6624-L6625)

```diff
-       open() {
-         super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
+       static get NpmPackage() {
+         return "babylonjs@9.28.0"
```

#### 340. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6627-L6631` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4111-L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4111-L4112) · [Before (L6627-L6631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6627-L6631)

```diff
-     }
-     const vA = AA;
-     class XA extends DA {
-       constructor() {
-         super(...arguments), Bd(this, "inputData", null), Bd(this, "scrollData", null)
+       static get Version() {
+         return "9.28.0"
```

#### 341. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6633-L6638` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4114-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4114-L4115) · [Before (L6633-L6638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6633-L6638)

```diff
-     }
-     class tA extends BA {}
-     class jA extends PA {}
-     class ZA extends XA {
-       constructor() {
-         super(...arguments), Bd(this, "rr_dataURL", null), Bd(this, "canvasMutations", [])
+       getRenderingCanvas() {
+         return this._renderingCanvas
```

#### 342. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6640-L6641` → after: `L4117-L4118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4117-L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4117-L4118) · [Before (L6640-L6641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6640-L6641)

```diff
-       getContext() {
-         return null
+       getAudioContext() {
+         return this._audioContext
```

#### 343. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6643-L6646` → after: `L4120-L4121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4120-L4121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4120-L4121) · [Before (L6643-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6643-L6646)

```diff
-     }
-     class CA extends XA {
-       constructor() {
-         super(...arguments), Bd(this, "rules", [])
+       getAudioDestination() {
+         return this._audioDestination
```

#### 344. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6648-L6651` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4123-L4124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4123-L4124) · [Before (L6648-L6651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6648-L6651)

```diff
-     }
-     class nA extends XA {
-       constructor(mm, Hm) {
-         super(mm), Bd(this, "contentDocument", new cA), this.contentDocument.mirror = Hm
+       setHardwareScalingLevel(mm) {
+         this._hardwareScalingLevel = mm, this.resize()
```

#### 345. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6653-L6676` → after: `L4126-L4177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4126-L4177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4126-L4177) · [Before (L6653-L6676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6653-L6676)

```diff
-     }
-     const oA = LA,
-       zA = FA,
-       JA = hA;
- 
-     function uA(mm, Hm, Um, dm) {
-       let xm;
-       switch (mm.nodeType) {
-         case lA.DOCUMENT_NODE:
-           dm && "IFRAME" === dm.nodeName ? xm = dm.contentDocument : (xm = Hm, xm.compatMode = mm.compatMode);
-           break;
-         case lA.DOCUMENT_TYPE_NODE: {
-           const Um = mm;
-           xm = Hm.createDocumentType(Um.name, Um.publicId, Um.systemId);
-           break
-         }
- ... (8 more removed lines; see GitHub link above)
+       getHardwareScalingLevel() {
+         return this._hardwareScalingLevel
+       }
+       get doNotHandleContextLost() {
+         return this._doNotHandleContextLost
+       }
+       set doNotHandleContextLost(mm) {
+         this._doNotHandleContextLost = mm
+       }
+       get isStencilEnable() {
+         return this._isStencilEnable
+       }
+       getCreationOptions() {
+         return this._creationOptions
+       }
+       constructor(mm, xm, Qm) {
+ ... (36 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6678-L6680` → after: `L4179-L4180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4179-L4180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4179-L4180) · [Before (L6678-L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6678-L6680)

```diff
-             of Array.from(Um.attributes)) Dm.attributes[mm] = Hm;
-           Um.scrollLeft && (Dm.scrollLeft = Um.scrollLeft), Um.scrollTop && (Dm.scrollTop = Um.scrollTop);
-           break
+           }
+           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
```

#### 347. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6682-L6697` → after: `L4182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4182) · [Before (L6682-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6682-L6697)

```diff
-         case lA.TEXT_NODE:
-           xm = Hm.createTextNode(mm.textContent || "");
-           break;
-         case lA.CDATA_SECTION_NODE:
-           xm = Hm.createCDATASection(mm.data);
-           break;
-         case lA.COMMENT_NODE:
-           xm = Hm.createComment(mm.textContent || "");
-           break;
-         case lA.DOCUMENT_FRAGMENT_NODE:
-           xm = dm.attachShadow({
-             mode: "open"
-           });
-           break;
-         default:
-           return null
+         return !0
```

#### 348. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6699-L6720` → after: `L4184-L4185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4184-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4184-L4185) · [Before (L6699-L6720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6699-L6720)

```diff
-       var Am;
-       let Dm = Um.getMeta(mm);
-       return Hm instanceof cA && (Dm || (Dm = SA(xm, Hm.unserializedId), Um.add(mm, Dm)), Hm.mirror.add(xm, {
-         ...Dm
-       })), xm
-     }
- 
-     function TA(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Fd,
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cA;
-       return function mm(dm, xm) {
-         const Am = uA(dm, Um, Hm, xm);
-         if (null !== Am)
-           if ("IFRAME" !== (null == xm ? void 0 : xm.nodeName) && dm.nodeType !== lA.DOCUMENT_FRAGMENT_NODE && (null == xm || xm.appendChild(Am), Am.parentNode = xm, Am.parentElement = xm), "IFRAME" === dm.nodeName) {
-             const Hm = dm.contentDocument;
-             Hm && mm(Hm, Am)
- ... (6 more removed lines; see GitHub link above)
+       createRawTexture(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 349. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6722-L6725` → after: `L4187-L4188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4187-L4188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4187-L4188) · [Before (L6722-L6725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6722-L6725)

```diff
-       getId(mm) {
-         var Hm;
-         if (!mm) return -1;
-         return (null == (Hm = this.getMeta(mm)) ? void 0 : Hm.id) ?? -1
+       createRawCubeTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 350. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6727-L6728` → after: `L4190-L4191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4190-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4190-L4191) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6727-L6728)

```diff
-       getNode(mm) {
-         return this.idNodeMap.get(mm) || null
+       createRawTexture3D(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 351. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6730-L6731` → after: `L4193-L4194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4193-L4194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4193-L4194) · [Before (L6730-L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6730-L6731)

```diff
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
+       createRawTexture2DArray(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
+         throw (0, Fm.j)("engine.rawTexture")
```

#### 352. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6733-L6734` → after: `L4196-L4197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4196-L4197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4196-L4197) · [Before (L6733-L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6733-L6734)

```diff
-       getMeta(mm) {
-         return this.nodeMetaMap.get(mm) || null
+       _sharedInit(mm) {
+         this._renderingCanvas = mm
```

#### 353. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6736-L6738` → after: `L4199-L4203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4199-L4203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4199-L4203) · [Before (L6736-L6738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6736-L6738)

```diff
-       removeNodeFromMap(mm) {
-         const Hm = this.getId(mm);
-         this.idNodeMap.delete(Hm), mm.childNodes && mm.childNodes.forEach((mm => this.removeNodeFromMap(mm)))
+       _setupMobileChecks() {
+         navigator && navigator.userAgent && (this._checkForMobile = () => {
+           const mm = navigator.userAgent;
+           this.hostInformation.isMobile = -1 !== mm.indexOf("Mobile") || -1 !== mm.indexOf("Mac") && (0, Vm.h)() && "ontouchend" in document
+         }, this._checkForMobile(), (0, Vm.m)() && window.addEventListener("resize", this._checkForMobile))
```

#### 354. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6740-L6741` → after: `L4205-L4206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4205-L4206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4205-L4206) · [Before (L6740-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6740-L6741)

```diff
-       has(mm) {
-         return this.idNodeMap.has(mm)
+       createVideoElement(mm) {
+         return document.createElement("video")
```

#### 355. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6743-L6744` → after: `L4208-L4210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4208-L4210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4208-L4210) · [Before (L6743-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6743-L6744)

```diff
-       hasNode(mm) {
-         return this.nodeMetaMap.has(mm)
+       _reportDrawCall() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         this._drawCalls?.addCount(mm, !1)
```

#### 356. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6746-L6748` → after: `L4212-L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4212-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4212-L4213) · [Before (L6746-L6748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6746-L6748)

```diff
-       add(mm, Hm) {
-         const Um = Hm.id;
-         this.idNodeMap.set(Um, mm), this.nodeMetaMap.set(mm, Hm)
+       getFps() {
+         return this._fps
```

#### 357. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6750-L6756` → after: `L4215-L4216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4215-L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4215-L4216) · [Before (L6750-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6750-L6756)

```diff
-       replace(mm, Hm) {
-         const Um = this.getNode(mm);
-         if (Um) {
-           const mm = this.nodeMetaMap.get(Um);
-           mm && this.nodeMetaMap.set(Hm, mm)
-         }
-         this.idNodeMap.set(mm, Hm)
+       getDeltaTime() {
+         return this._deltaTime
```

#### 358. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6758-L6759` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4218-L4219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4218-L4219) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6758-L6759)

```diff
-       reset() {
-         this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
+       isDeterministicLockStep() {
+         return this._deterministicLockstep
```

#### 359. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6761-L6777` → after: `L4221-L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4221-L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4221-L4277) · [Before (L6761-L6777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6761-L6777)

```diff
-     }
- 
-     function SA(mm, Hm) {
-       switch (mm.RRNodeType) {
-         case Gx.Document:
-           return {
-             id: Hm, type: mm.RRNodeType, childNodes: []
-           };
-         case Gx.DocumentType: {
-           const Um = mm;
-           return {
-             id: Hm,
-             type: mm.RRNodeType,
-             name: Um.name,
-             publicId: Um.publicId,
-             systemId: Um.systemId
- ... (1 more removed lines; see GitHub link above)
+       getLockstepMaxSteps() {
+         return this._lockstepMaxSteps
+       }
+       getTimeStep() {
+         return 1e3 * this._timeStep
+       }
+       _createImageBitmapFromSource(mm, xm) {
+         throw new Error("createImageBitmapFromSource is not implemented")
+       }
+       createImageBitmap(mm, xm) {
+         return createImageBitmap(mm, xm)
+       }
+       resizeImageBitmap(mm, xm, Qm) {
+         throw new Error("resizeImageBitmap is not implemented")
+       }
+       getFontOffset(mm) {
+ ... (41 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6793-L6834` → after: `L4280-L4281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4280-L4281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4280-L4281) · [Before (L6793-L6834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6793-L6834)

```diff
-     }
-     const rA = {
-         Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
-         ShadowRoot: ["host", "styleSheets"],
-         Element: ["shadowRoot", "querySelector", "querySelectorAll"],
-         MutationObserver: []
-       },
-       gA = {
-         Node: ["contains", "getRootNode"],
-         ShadowRoot: ["getSelection"],
-         Element: [],
-         MutationObserver: ["constructor"]
-       },
-       yA = {},
-       EA = {};
- 
- ... (26 more removed lines; see GitHub link above)
+       static GetCompatibleTextureLoader(mm, xm) {
+         return null
```

#### 361. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6837-L6869` → after: `L4284-L4304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4284-L4304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4284-L4304) · [Before (L6837-L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6837-L6869)

```diff
-     const WA = {};
- 
-     function OA(mm, Hm, Um) {
-       var dm, xm;
-       const Am = null == (dm = WA[mm]) ? void 0 : dm[Um];
-       if (Am) return Am.call(Hm);
-       const Dm = VA(mm),
-         Bm = null == (xm = Object.getOwnPropertyDescriptor(Dm, Um)) ? void 0 : xm.get;
-       return Bm ? ((WA[mm] || (WA[mm] = {}))[Um] = Bm, Bm.call(Hm)) : Hm[Um]
-     }
-     const fA = {};
- 
-     function GA(mm, Hm, Um) {
-       const dm = `${mm}.${String(Um)}`;
-       if (fA[dm]) return fA[dm].bind(Hm);
-       const xm = VA(mm)[Um];
- ... (17 more removed lines; see GitHub link above)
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
+       constructor() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new Ym(mm)
+       }
+       sampleFrame() {
+ ... (5 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6871-L6872` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4306) · [Before (L6871-L6872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6871-L6872)

```diff
-         })), mm[Hm] = xm, () => {
-           mm[Hm] = dm
+           this._lastFrameTimeMs = mm
```

#### 363. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6874-L6875` → after: `L4308-L4338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4308-L4338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4308-L4338) · [Before (L6874-L6875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6874-L6875)

```diff
-       } catch {
-         return () => {}
+       }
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
+         const mm = this._rollingFrameTime.history(0);
+         return 0 === mm ? 0 : 1e3 / mm
+ ... (15 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6878-L6949` → after: `L4341-L4360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4341-L4360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4341-L4360) · [Before (L6878-L6949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6878-L6949)

```diff
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (YA = () => (new Date).getTime());
-     const mD = {
-       ownerDocument: function(mm) {
-         return OA("Node", mm, "ownerDocument")
-       },
-       childNodes: function(mm) {
-         return OA("Node", mm, "childNodes")
-       },
-       parentNode: function(mm) {
-         return OA("Node", mm, "parentNode")
-       },
-       parentElement: function(mm) {
-         return OA("Node", mm, "parentElement")
-       },
-       textContent: function(mm) {
-         return OA("Node", mm, "textContent")
- ... (56 more removed lines; see GitHub link above)
+     class Ym {
+       constructor(mm) {
+         this._samples = new Array(mm), this.reset()
+       }
+       add(mm) {
+         let xm;
+         if (this.isSaturated()) {
+           const mm = this._samples[this._pos];
+           xm = mm - this.average, this.average -= xm / (this._sampleCount - 1), this._m2 -= xm * (mm - this.average)
+         } else this._sampleCount++;
+         xm = mm - this.average, this.average += xm / this._sampleCount, this._m2 += xm * (mm - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = mm, this._pos++, this._pos %= this._samples.length
+       }
+       history(mm) {
+         if (mm >= this._sampleCount || mm >= this._samples.length) return 0;
+         const xm = this._wrapPosition(this._pos - 1);
+         return this._samples[this._wrapPosition(xm - mm)]
+ ... (4 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6951` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4362) · [Before (L6951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6951)

```diff
-         console.error(UD)
+         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
```

#### 366. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6953-L6967` → after: `L4364-L4366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4364-L4366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4364-L4366) · [Before (L6953-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6953-L6967)

```diff
-     };
- 
-     function xD(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         dm = null,
-         xm = 0;
-       return function() {
-         for (var Am = arguments.length, Dm = new Array(Am), Bm = 0; Bm < Am; Bm++) Dm[Bm] = arguments[Bm];
-         const Pm = Date.now();
-         xm || !1 !== Um.leading || (xm = Pm);
-         const Lm = Hm - (Pm - xm),
-           Fm = this;
-         Lm <= 0 || Lm > Hm ? (dm && (clearTimeout(dm), dm = null), xm = Pm, mm.apply(Fm, Dm)) : dm || !1 === Um.trailing || (dm = setTimeout((() => {
-           xm = !1 === Um.leading ? 0 : Date.now(), dm = null, mm.apply(Fm, Dm)
-         }), Lm))
+       _wrapPosition(mm) {
+         const xm = this._samples.length;
+         return (mm % xm + xm) % xm
```

#### 367. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6971-L6978` → after: `L4375-L4431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4375-L4431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4375-L4431) · [Before (L6971-L6978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6971-L6978)

```diff
-     function AD(mm, Hm, Um, dm) {
-       let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
-       const Am = xm.Object.getOwnPropertyDescriptor(mm, Hm);
-       return xm.Object.defineProperty(mm, Hm, dm ? Um : {
-         set(mm) {
-           setTimeout((() => {
-             Um.set.call(this, mm)
-           }), 0), Am && Am.set && Am.set.call(this, mm)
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
+         try {
+           Om = Qm.getBoundingClientRect().top - xm.getBoundingClientRect().top, Qm.style.verticalAlign = "baseline", Xm = Qm.getBoundingClientRect().top - xm.getBoundingClientRect().top
+         } finally {
+           document.body.removeChild(am)
+         }
+         const nm = {
+ ... (41 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6980` → after: `L4433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4433) · [Before (L6980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6980)

```diff
-       }), () => AD(mm, Hm, Am || {}, !0)
+       }(mm)
```

#### 369. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L6984-L6997` → after: `L4437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4437) · [Before (L6984-L6997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L6984-L6997)

```diff
-       var Hm, Um, dm, xm;
-       const Am = mm.document;
-       return {
-         left: Am.scrollingElement ? Am.scrollingElement.scrollLeft : void 0 !== mm.pageXOffset ? mm.pageXOffset : Am.documentElement.scrollLeft || (null == Am ? void 0 : Am.body) && (null == (Hm = mD.parentElement(Am.body)) ? void 0 : Hm.scrollLeft) || (null == (Um = null == Am ? … [truncated]
-         top: Am.scrollingElement ? Am.scrollingElement.scrollTop : void 0 !== mm.pageYOffset ? mm.pageYOffset : (null == Am ? void 0 : Am.documentElement.scrollTop) || (null == Am ? void 0 : Am.body) && (null == (dm = mD.parentElement(Am.body)) ? void 0 : dm.scrollTop) || (null = … [truncated]
-       }
-     }
- 
-     function BD() {
-       return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
-     }
- 
-     function PD() {
-       return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
+       return Number.isFinite(mm.ascent) && Number.isFinite(mm.height) && Number.isFinite(mm.descent) && mm.height > 0
```

#### 370. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7001-L7017` → after: `L4441-L4445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4441-L4445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4441-L4445) · [Before (L7001-L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7001-L7017)

```diff
-       if (!mm) return null;
-       return mm.nodeType === mm.ELEMENT_NODE ? mm : mD.parentElement(mm)
-     }
- 
-     function FD(mm, Hm, Um, dm) {
-       if (!mm) return !1;
-       const xm = LD(mm);
-       if (!xm) return !1;
-       try {
-         if ("string" === typeof Hm) {
-           if (xm.classList.contains(Hm)) return !0;
-           if (dm && null !== xm.closest("." + Hm)) return !0
-         } else if (xH(xm, Hm, dm)) return !0
-       } catch (Am) {}
-       if (Um) {
-         if (xm.matches(Um)) return !0;
- ... (1 more removed lines; see GitHub link above)
+       if (mm.requestPointerLock) {
+         const xm = mm.requestPointerLock();
+         xm instanceof Promise ? xm.then((() => {
+           mm.focus()
+         })).catch((() => {})) : mm.focus()
```

#### 371. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7043-L7044` → after: `L4453-L4467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4453-L4467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4453-L4467) · [Before (L7043-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7043-L7044)

```diff
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       "NodeList" in mm && !mm.NodeList.prototype.forEach && (mm.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in mm && !mm.DOMTokenList.prototype.forEach && (mm.DOMTokenList.prototype.forEach = Array.prototype.forEach)
+       tm || (tm = !0, em.d.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, em.d.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, em.d.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, em.d.prototype.getAspectRatio = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = mm.viewport;
+         return this.getRenderWidth(xm) * Qm.width / (this.getRenderHeight(xm) * Qm.height)
+       }, em.d.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, em.d.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 372. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7046-L7075` → after: `L4469-L4472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4469-L4472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4469-L4472) · [Before (L7046-L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7046-L7075)

```diff
- 
-     function lD(mm) {
-       const Hm = {},
-         Um = (mm, Um) => {
-           const dm = {
-             value: mm,
-             parent: Um,
-             children: []
-           };
-           return Hm[mm.node.id] = dm, dm
-         },
-         dm = [];
-       for (const xm of mm) {
-         const {
-           nextId: mm,
-           parentId: Am
- ... (14 more removed lines; see GitHub link above)
+     var Am = Qm(43861);
+     class Zm extends Om.ThinEngine {
+       static get NpmPackage() {
+         return em.d.NpmPackage
```

#### 373. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7077-L7109` → after: `L4474-L4475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4474-L4475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4474-L4475) · [Before (L7077-L7109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7077-L7109)

```diff
-       return dm
-     }
- 
-     function ID(mm, Hm) {
-       Hm(mm.value);
-       for (let Um = mm.children.length - 1; Um >= 0; Um--) ID(mm.children[Um], Hm)
-     }
- 
-     function ND(mm, Hm) {
-       return Boolean("IFRAME" === mm.nodeName && Hm.getMeta(mm))
-     }
- 
-     function sD(mm, Hm) {
-       return Boolean("LINK" === mm.nodeName && mm.nodeType === mm.ELEMENT_NODE && mm.getAttribute && "stylesheet" === mm.getAttribute("rel") && Hm.getMeta(mm))
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+       static get Version() {
+         return em.d.Version
```

#### 374. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7111-L7127` → after: `L4477-L4478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4477-L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4477-L4478) · [Before (L7111-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7111-L7127)

```diff
-     }
- 
-     function MD(mm) {
-       return !!mm && (mm instanceof dA && "shadowRoot" in mm ? Boolean(mm.shadowRoot) : Boolean(mD.shadowRoot(mm)))
-     }
- 
-     function KD(mm, Hm) {
-       const Um = null == mm ? void 0 : mm[Hm[0]];
-       return Um ? 1 === Hm.length ? Um : KD(Um.cssRules, Hm.slice(1)) : null
-     }
- 
-     function QD(mm) {
-       const Hm = [...mm],
-         Um = Hm.pop();
-       return {
-         positions: Hm,
- ... (1 more removed lines; see GitHub link above)
+       static get Instances() {
+         return Xm.b.Instances
```

#### 375. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7129-L7136` → after: `L4480-L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4480-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4480-L4481) · [Before (L7129-L7136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7129-L7136)

```diff
-     }
- 
-     function qD(mm) {
-       const Hm = new Set,
-         Um = [];
-       for (let dm = mm.length; dm--;) {
-         const xm = mm[dm];
-         Hm.has(xm.id) || (Um.push(xm), Hm.add(xm.id))
+       static get LastCreatedEngine() {
+         return Xm.b.LastCreatedEngine
```

#### 376. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7138-L7145` → after: `L4483-L4484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4483-L4484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4483-L4484) · [Before (L7138-L7145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7138-L7145)

```diff
-       return Um
-     }
-     "undefined" !== typeof window && window.Proxy && window.Reflect && (dD = new Proxy(dD, {
-       get: (mm, Hm, Um) => ("map" === Hm && console.error(UD), Reflect.get(mm, Hm, Um))
-     }));
-     class cD {
-       constructor() {
-         Am(this, "id", 1), Am(this, "styleIDMap", new WeakMap), Am(this, "idStyleMap", new Map)
+       static get LastCreatedScene() {
+         return Xm.b.LastCreatedScene
```

#### 377. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7147-L7148` → after: `L4486-L4487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4486-L4487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4486-L4487) · [Before (L7147-L7148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7147-L7148)

```diff
-       getId(mm) {
-         return this.styleIDMap.get(mm) ?? -1
+       static DefaultLoadingScreenFactory(mm) {
+         return em.d.DefaultLoadingScreenFactory(mm)
```

#### 378. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7150-L7151` → after: `L4489-L4490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4489-L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4489-L4490) · [Before (L7150-L7151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7150-L7151)

```diff
-       has(mm) {
-         return this.styleIDMap.has(mm)
+       get _supportsHardwareTextureRescaling() {
+         return !!Zm._RescalePostProcessFactory
```

#### 379. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7153-L7156` → after: `L4492-L4493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4492-L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4492-L4493) · [Before (L7153-L7156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7153-L7156)

```diff
-       add(mm, Hm) {
-         if (this.has(mm)) return this.getId(mm);
-         let Um;
-         return Um = void 0 === Hm ? this.id++ : Hm, this.styleIDMap.set(mm, Um), this.idStyleMap.set(Um, mm), Um
+       _measureFps() {
+         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
```

#### 380. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7158-L7159` → after: `L4495-L4496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4495-L4496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4495-L4496) · [Before (L7158-L7159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7158-L7159)

```diff
-       getStyle(mm) {
-         return this.idStyleMap.get(mm) || null
+       get performanceMonitor() {
+         return this._performanceMonitor
```

#### 381. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7161-L7162` → after: `L4498-L4552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4498-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4498-L4552) · [Before (L7161-L7162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7161-L7162)

```diff
-       reset() {
-         this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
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
+               mm.onCanvasBlurObservable.notifyObservers(mm)
+             }, mm._onCanvasContextMenu = xm => {
+               mm.disableContextMenu && xm.preventDefault()
+ ... (39 more added lines; see GitHub link above)
```

#### 382. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7164-L7165` → after: `L4554-L4750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4554-L4750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4554-L4750) · [Before (L7164-L7165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7164-L7165)

```diff
-       generateId() {
-         return this.id++
+       switchFullscreen(mm) {
+         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(mm)
+       }
+       enterFullscreen(mm) {
+         this.isFullscreen || (this._pointerLockRequested = mm, this._renderingCanvas && function(mm) {
+           const xm = mm.requestFullscreen || mm.webkitRequestFullscreen;
+           xm && xm.call(mm)
+         }(this._renderingCanvas))
+       }
+       exitFullscreen() {
+         this.isFullscreen && function() {
+           const mm = document;
+           document.exitFullscreen ? document.exitFullscreen() : mm.webkitCancelFullScreen && mm.webkitCancelFullScreen()
+         }()
+       }
+       setDitheringState(mm) {
+ ... (181 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7169-L7186` → after: `L4803-L4814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4803-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4803-L4814) · [Before (L7169-L7186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7169-L7186)

```diff
-     function vD(mm) {
-       var Hm;
-       let Um = null;
-       return "getRootNode" in mm && (null == (Hm = mD.getRootNode(mm)) ? void 0 : Hm.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && mD.host(mD.getRootNode(mm)) && (Um = mD.host(mD.getRootNode(mm))), Um
-     }
- 
-     function XD(mm) {
-       let Hm, Um = mm;
-       for (; Hm = vD(Um);) Um = Hm;
-       return Um
-     }
- 
-     function tD(mm) {
-       const Hm = mD.ownerDocument(mm);
-       if (!Hm) return !1;
-       const Um = XD(mm);
- ... (2 more removed lines; see GitHub link above)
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

#### 384. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7188-L7234` → after: `L4816-L4908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4816-L4908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4816-L4908) · [Before (L7188-L7234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7188-L7234)

```diff
-     function jD(mm) {
-       const Hm = mD.ownerDocument(mm);
-       return !!Hm && (mD.contains(Hm, mm) || tD(mm))
-     }
-     Symbol.toStringTag;
-     var ZD = (mm => (mm[mm.DomContentLoaded = 0] = "DomContentLoaded", mm[mm.Load = 1] = "Load", mm[mm.FullSnapshot = 2] = "FullSnapshot", mm[mm.IncrementalSnapshot = 3] = "IncrementalSnapshot", mm[mm.Meta = 4] = "Meta", mm[mm.Custom = 5] = "Custom", mm[mm.Plugin = 6] = "Plugin", … [truncated]
-       CD = (mm => (mm[mm.Mutation = 0] = "Mutation", mm[mm.MouseMove = 1] = "MouseMove", mm[mm.MouseInteraction = 2] = "MouseInteraction", mm[mm.Scroll = 3] = "Scroll", mm[mm.ViewportResize = 4] = "ViewportResize", mm[mm.Input = 5] = "Input", mm[mm.TouchMove = 6] = "TouchMove", m … [truncated]
-       nD = (mm => (mm[mm.MouseUp = 0] = "MouseUp", mm[mm.MouseDown = 1] = "MouseDown", mm[mm.Click = 2] = "Click", mm[mm.ContextMenu = 3] = "ContextMenu", mm[mm.DblClick = 4] = "DblClick", mm[mm.Focus = 5] = "Focus", mm[mm.Blur = 6] = "Blur", mm[mm.TouchStart = 7] = "TouchStart", … [truncated]
-       oD = (mm => (mm[mm.Mouse = 0] = "Mouse", mm[mm.Pen = 1] = "Pen", mm[mm.Touch = 2] = "Touch", mm))(oD || {}),
-       zD = (mm => (mm[mm["2D"] = 0] = "2D", mm[mm.WebGL = 1] = "WebGL", mm[mm.WebGL2 = 2] = "WebGL2", mm))(zD || {}),
-       JD = (mm => (mm[mm.Play = 0] = "Play", mm[mm.Pause = 1] = "Pause", mm[mm.Seeked = 2] = "Seeked", mm[mm.VolumeChange = 3] = "VolumeChange", mm[mm.RateChange = 4] = "RateChange", mm))(JD || {}),
-       uD = (mm => (mm.Start = "start", mm.Pause = "pause", mm.Resume = "resume", mm.Resize = "resize", mm.Finish = "finish", mm.FullsnapshotRebuilded = "fullsnapshot-rebuilded", mm.LoadStylesheetStart = "load-stylesheet-start", mm.LoadStylesheetEnd = "load-stylesheet-end", mm.Ski … [truncated]
-       TD = (mm => (mm[mm.Document = 0] = "Document", mm[mm.DocumentType = 1] = "DocumentType", mm[mm.Element = 2] = "Element", mm[mm.Text = 3] = "Text", mm[mm.CDATA = 4] = "CDATA", mm[mm.Comment = 5] = "Comment", mm))(TD || {});
-     const eD = (mm, Hm) => `${mm}@${Hm}`;
-     class SD {
-       constructor() {
- ... (31 more removed lines; see GitHub link above)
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

#### 385. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7237-L7316` → after: `L4911-L4913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4911-L4913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4911-L4913) · [Before (L7237-L7316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7237-L7316)

```diff
-             }
-             if (this.addedSet.delete(Um), !dm || -1 === xm) {
-               Bm.add(Um);
-               continue
-             }
-             if (Dm) {
-               this.droppedSet.add(Um);
-               continue
-             }
-             let Fm = !1;
-             if (Um.nodeType === Node.TEXT_NODE) {
-               const mm = dm.tagName;
-               if ("TEXTAREA" === mm) continue;
-               "STYLE" === mm && Hm.has(xm) && (Fm = !0)
-             }
-             let hm = Am ? this.mirror.getId(Am) : null;
- ... (64 more removed lines; see GitHub link above)
+               this._bindTextureDirectly(Fm.TEXTURE_CUBE_MAP, null)
+             } else this.updateRawCubeTexture(bm, nm, Xm, Om, em);
+             bm.isReady = !0, Qm?.removePendingData(bm), bm.onLoadedObservable.notifyObservers(bm), bm.onLoadedObservable.clear(), cm && cm()
```

#### 386. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7318-L7344` → after: `L4915-L5143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4915-L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L4915-L5143) · [Before (L7318-L7344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7318-L7344)

```diff
-           (Fm.texts.length || Fm.attributes.length || Fm.removes.length || Fm.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTr … [truncated]
-         })), Am(this, "genTextAreaValueMutation", (mm => {
-           let Hm = this.attributeMap.get(mm);
-           Hm || (Hm = {
-             node: mm,
-             attributes: {},
-             styleDiff: {},
-             _unchangedStyles: {}
-           }, this.attributes.push(Hm), this.attributeMap.set(mm, Hm));
-           const Um = Array.from(mD.childNodes(mm), (mm => mD.textContent(mm) || "")).join("");
-           Hm.attributes.value = tm({
-             element: mm,
-             maskInputOptions: this.maskInputOptions,
-             tagName: mm.tagName,
-             type: Cm(mm),
-             value: Um,
- ... (11 more removed lines; see GitHub link above)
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
+         Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         nm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         gm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         Ym = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+ ... (213 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7346-L7389` → after: `L5145-L5170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5145-L5170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5145-L5170) · [Before (L7346-L7389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7346-L7389)

```diff
-             case "attributes": {
-               const Um = mm.target,
-                 dm = jm(Um.tagName);
-               let xm = mm.attributeName,
-                 Am = mm.target.getAttribute(xm);
-               if ("value" === xm) {
-                 const mm = Cm(Um);
-                 Am = tm({
-                   element: Um,
-                   maskInputOptions: this.maskInputOptions,
-                   tagName: Um.tagName,
-                   type: mm,
-                   value: Am,
-                   maskInputFn: this.maskInputFn
-                 })
-               }
- ... (28 more removed lines; see GitHub link above)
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

#### 388. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7410-L7420` → after: `L5173-L5182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5173-L5182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5173-L5182) · [Before (L7410-L7420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7410-L7420)

```diff
-         })), Am(this, "genAdds", ((mm, Hm) => {
-           if (!this.processedNodeManager.inOtherBuffer(mm, this) && !this.addedSet.has(mm) && !this.movedSet.has(mm)) {
-             if (this.mirror.hasNode(mm)) {
-               if (bD(mm, this.mirror, this.slimDOMOptions)) return;
-               this.movedSet.add(mm);
-               let Um = null;
-               Hm && this.mirror.hasNode(Hm) && (Um = this.mirror.getId(Hm)), Um && -1 !== Um && (this.movedMap[eD(this.mirror.getId(mm), Um)] = !0)
-             } else this.addedSet.add(mm), this.droppedSet.delete(mm);
-             FD(mm, this.blockClass, this.blockSelector, !1) || (mD.childNodes(mm).forEach((mm => this.genAdds(mm))), MD(mm) && mD.childNodes(mD.shadowRoot(mm)).forEach((Hm => {
-               this.processedNodeManager.add(Hm, this), this.genAdds(Hm, mm)
-             })))
+         } else {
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

#### 389. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7422` → after: `L5184-L5186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5184-L5186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5184-L5186) · [Before (L7422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7422)

```diff
-         }))
+           mm.texture && (mm.texture.isReady = !0)
+         }
+         return mm
```

#### 390. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7424-L7427` → after: `L5188-L5191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5188-L5191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5188-L5191) · [Before (L7424-L7427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7424-L7427)

```diff
-       init(mm) {
-         ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", … [truncated]
-           this[Hm] = mm[Hm]
-         }))
+       _swapRenderTargetWrapper(mm) {
+         if (this._textures && mm._textures)
+           for (let xm = 0; xm < this._textures.length; ++xm) this._textures[xm]._swapAndDie(mm._textures[xm], !1), mm._textures[xm].isReady = !0;
+         this._depthStencilTexture && mm._depthStencilTexture && (this._depthStencilTexture._swapAndDie(mm._depthStencilTexture), mm._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
```

#### 391. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7429-L7430` → after: `L5193-L5203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5193-L5203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5193-L5203) · [Before (L7429-L7430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7429-L7430)

```diff
-       freeze() {
-         this.frozen = !0, this.canvasManager.freeze()
+       _rebuild() {
+         const mm = this._cloneRenderTargetWrapper();
+         if (mm) {
+           if (this._depthStencilTexture) {
+             const xm = this._depthStencilTexture.samplingMode,
+               Qm = this._depthStencilTexture.format,
+               am = 2 === xm || 3 === xm || 11 === xm;
+             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, am, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qm, this._depthStencilTextureLabel)
+           }
+           this.samples > 1 && mm.setSamples(this.samples), mm._swapRenderTargetWrapper(this), mm.dispose()
+         }
```

#### 392. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7432-L7433` → after: `L5205-L5208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5205-L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5205-L5208) · [Before (L7432-L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7432-L7433)

```diff
-       unfreeze() {
-         this.frozen = !1, this.canvasManager.unfreeze(), this.emit()
+       releaseTextures() {
+         if (this._textures)
+           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
+         this._textures = null
```

#### 393. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7435-L7436` → after: `L5210-L5211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5210-L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5210-L5211) · [Before (L7435-L7436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7435-L7436)

```diff
-       isFrozen() {
-         return this.frozen
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
```

#### 394. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7438-L7439` → after: `L5213-L5224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5213-L5224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5213-L5224) · [Before (L7438-L7439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7438-L7439)

```diff
-       lock() {
-         this.locked = !0, this.canvasManager.lock()
+     }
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
+         }
```

#### 395. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7441-L7442` → after: `L5226-L5227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5226-L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5226-L5227) · [Before (L7441-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7441-L7442)

```diff
-       unlock() {
-         this.locked = !1, this.canvasManager.unlock(), this.emit()
+       constructor(mm, xm, Qm, am, Xm) {
+         super(mm, xm, Qm, am), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Xm
```

#### 396. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7444-L7445` → after: `L5229-L5315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5229-L5315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5229-L5315) · [Before (L7444-L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7444-L7445)

```diff
-       reset() {
-         this.shadowDomManager.reset(), this.canvasManager.reset()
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
+           Om = arguments.length > 5 ? arguments[5] : void 0;
+         if (this._depthStencilBuffer) {
+           const mm = this._engine,
+ ... (71 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7450` → after: `L5616-L5618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5616-L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5616-L5618) · [Before (L7450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7450)

```diff
-       mm.delete(Hm), mD.childNodes(Hm).forEach((Hm => rD(mm, Hm)))
+       (function(mm) {
+         return zm.delete(mm)
+       })(mm) && Km.c.Warn(`Extension with the name '${mm}' already exists`), zm.set(mm, xm)
```

#### 398. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7454` → after: `L5622-L5624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5622-L5624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5622-L5624) · [Before (L7454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7454)

```diff
-       return 0 !== mm.size && yD(mm, Hm)
+       "image/ktx" !== xm && "image/ktx2" !== xm || (mm = ".ktx"), zm.has(mm) || (mm.endsWith(".ies") && Lm(".ies", (async () => await Qm.e(378).then((() => Qm(55511))).then((mm => new mm._IESTextureLoader)))), mm.endsWith(".dds") && Lm(".dds", (async () => await Qm.e(376).then((( … [truncated]
+       const am = zm.get(mm);
+       return am ? Promise.resolve(am(xm)) : null
```

#### 399. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7456-L7460` → after: `L5626-L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5626-L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5626-L5648) · [Before (L7456-L7460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7456-L7460)

```diff
- 
-     function yD(mm, Hm) {
-       if (mm.has(Hm)) return !0;
-       const Um = mD.parentNode(Hm);
-       return !!Um && yD(mm, Um)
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
+ ... (7 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7462-L7470` → after: `L5650-L5663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5650-L5663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5650-L5663) · [Before (L7462-L7470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7462-L7470)

```diff
-     let ED;
-     const VD = mm => {
-         if (!ED) return mm;
-         return function() {
-           try {
-             return mm(...arguments)
-           } catch (Hm) {
-             if (ED && !0 === ED(Hm)) return;
-             throw Hm
+     Xm.Instances = [], Xm.OnEnginesDisposedObservable = new am.b, Xm._LastCreatedScene = null, Xm.UseFallbackTexture = !0, Xm.FallbackTexture = ""
+   },
+   43803: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     class am {
+       static SetMatrixPrecision(mm) {
+         if (am.MatrixTrackPrecisionChange = !1, mm && !am.MatrixUse64Bits && am.MatrixTrackedMatrices)
+           for (let xm = 0; xm < am.MatrixTrackedMatrices.length; ++xm) {
+             const mm = am.MatrixTrackedMatrices[xm],
+               Qm = mm._m;
+             mm._m = new Array(16);
+             for (let xm = 0; xm < 16; ++xm) mm._m[xm] = Qm[xm]
```

#### 401. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7473-L7474` → after: `L5727-L5889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5727-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5727-L5889) · [Before (L7473-L7474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7473-L7474)

```diff
-       },
-       WD = [];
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
+         if (void 0 !== Qm && Qm === am) return !1;
+         const Xm = xm.bxm();
+         let Om = this._matrixValueCache[mm];
+         if (void 0 !== Qm && null !== Qm && void 0 !== Om) {
+           let xm = !0;
+ ... (147 more added lines; see GitHub link above)
```

#### 402. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7477-L7483` → after: `L5892-L5921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5892-L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5892-L5921) · [Before (L7477-L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7477-L7483)

```diff
-       try {
-         if ("composedPath" in mm) {
-           const Hm = mm.composedPath();
-           if (Hm.length) return Hm[0]
-         } else if ("path" in mm && mm.path.length) return mm.path[0]
-       } catch {}
-       return mm && mm.target
+       let xm = Om.get(mm);
+       if (!xm) {
+         if (!mm) return nm;
+         xm = {
+           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
+           _context: mm,
+           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
+           cachedPipelines: {}
+         }, Om.set(mm, xm)
+       }
+       return xm
+     }
+ 
+     function Ym(mm) {
+       Om.delete(mm)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7487-L7497` → after: `L5925-L5927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5925-L5927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5925-L5927) · [Before (L7487-L7497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7487-L7497)

```diff
-       const Um = new SD;
-       WD.push(Um), Um.init(mm);
-       const [dm, xm] = wA(), Am = new dm(VD(Um.processMutations.bind(Um)));
-       return Am.observe(Hm, {
-         attributes: !0,
-         attributeOldValue: !0,
-         characterData: !0,
-         characterDataOldValue: !0,
-         childList: !0,
-         subtree: !0
-       }), [Am, xm]
+       const Qm = new am,
+         Xm = gm(mm);
+       return Xm.parallelShaderCompile && !Xm.disableParallelShaderCompile && (Qm.isParallelCompiled = !0), Qm.context = Xm._context, Qm
```

#### 404. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7500-L7563` → after: `L5930-L5934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5930-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5930-L5934) · [Before (L7500-L7563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7500-L7563)

```diff
-     function GD(mm) {
-       let {
-         mouseInteractionCb: Hm,
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         sampling: Dm
-       } = mm;
-       if (!1 === Dm.mouseInteraction) return () => {};
-       const Bm = !0 === Dm.mouseInteraction || void 0 === Dm.mouseInteraction ? {} : Dm.mouseInteraction,
-         Pm = [];
-       let Lm = null;
-       return Object.keys(nD).filter((mm => Number.isNaN(Number(mm)) && !mm.endsWith("_Departed") && !1 !== Bm[mm])).forEach((mm => {
-         let Dm = jm(mm);
-         const Bm = (mm => Um => {
- ... (48 more removed lines; see GitHub link above)
+     function em(mm, xm, Qm, am) {
+       let Xm = arguments.length > 5 ? arguments[5] : void 0;
+       const Om = am.createProgram();
+       if (mm.program = Om, !Om) throw new Error("Unable to create program");
+       return am.attachShader(Om, xm), am.attachShader(Om, Qm), am.linkProgram(Om), mm.context = am, mm.vertexShader = xm, mm.fragmentShader = Qm, mm.isParallelCompiled || bm(mm, am, Xm), Om
```

#### 405. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7566-L7592` → after: `L5937-L5941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5937-L5941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5937-L5941) · [Before (L7566-L7592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7566-L7592)

```diff
-     function wD(mm) {
-       let {
-         scrollCb: Hm,
-         doc: Um,
-         mirror: dm,
-         blockClass: xm,
-         blockSelector: Am,
-         sampling: Dm
-       } = mm;
-       const Bm = VD(xD(VD((mm => {
-         const Dm = OD(mm);
-         if (!Dm || FD(Dm, xm, Am, !0)) return;
-         const Bm = dm.getId(Dm);
-         if (Dm === Um && Um.defaultView) {
-           const mm = DD(Um.defaultView);
-           Hm({
- ... (11 more removed lines; see GitHub link above)
+     function Fm(mm, xm, Qm) {
+       const am = mm;
+       if (am._isDisposed) return !1;
+       const Xm = gm(xm);
+       return !!(Xm && Xm.parallelShaderCompile && Xm.parallelShaderCompile.COMPLETION_STATUS_KHR && am.program && xm.getProgramParameter(am.program, Xm.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (bm(am, xm, Qm), !0)
```

#### 406. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7597-L7605` → after: `L5944-L5965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5944-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5944-L5965) · [Before (L7597-L7605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7597-L7605)

```diff
-     function mB(mm) {
-       return function mm(Hm, Um) {
-         if (xB("CSSGroupingRule") && Hm.parentRule instanceof CSSGroupingRule || xB("CSSMediaRule") && Hm.parentRule instanceof CSSMediaRule || xB("CSSSupportsRule") && Hm.parentRule instanceof CSSSupportsRule || xB("CSSConditionRule") && Hm.parentRule instanceof CSSConditionRule … [truncated]
-           const dm = Array.from(Hm.parentRule.cssRules).indexOf(Hm);
-           return Um.unshift(dm), mm(Hm.parentRule, Um)
-         }
-         if (Hm.parentStyleSheet) {
-           const mm = Array.from(Hm.parentStyleSheet.cssRules).indexOf(Hm);
-           Um.unshift(mm)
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
+ ... (6 more added lines; see GitHub link above)
```

#### 407. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7607-L7608` → after: `L5967-L5968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5967-L5968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5967-L5968) · [Before (L7607-L7608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7607-L7608)

```diff
-         return Um
-       }(mm, [])
+       }
+       am.deleteShader(Xm), am.deleteShader(Om), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
```

#### 408. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7611-L7616` → after: `L5971-L5993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5971-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5971-L5993) · [Before (L7611-L7616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7611-L7616)

```diff
-     function HB(mm, Hm, Um) {
-       let dm, xm;
-       return mm ? (mm.ownerNode ? dm = Hm.getId(mm.ownerNode) : xm = Um.getId(mm), {
-         styleId: xm,
-         id: dm
-       }) : {}
+     function Vm(mm, xm, Qm, am, Xm, Om, nm, Ym, ym) {
+       let em = arguments.length > 10 ? arguments[10] : void 0,
+         Fm = arguments.length > 11 ? arguments[11] : void 0,
+         bm = arguments.length > 12 ? arguments[12] : void 0;
+       const Vm = gm(mm.context);
+       Fm || (Fm = Vm.createRawShaderProgramInjection ?? cm), bm || (bm = Vm.createShaderProgramInjection ?? Km);
+       const Dm = mm;
+       Dm.program = am ? Fm(Dm, xm, Qm, Dm.context, ym) : bm(Dm, xm, Qm, Ym, Dm.context, ym), Dm.program.__SPECTOR_rebuildProgram = nm, em()
+     }
+ 
+     function Dm(mm, xm, Qm, am, Om, nm) {
+       return um((0, Xm.e)(mm, Qm, am), xm, Om, nm)
+     }
+ 
+     function um(mm, xm, Qm, am) {
+       const Xm = Qm.createShader("vertex" === xm ? Qm.VERTEX_SHADER : Qm.FRAGMENT_SHADER);
+ ... (7 more added lines; see GitHub link above)
```

#### 409. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7620-L7651` → after: `L5997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR5997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L5997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L5997) · [Before (L7620-L7651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7620-L7651)

```diff
-       let {
-         mirror: Um,
-         stylesheetManager: dm
-       } = mm;
-       var xm, Am, Dm;
-       let Bm = null;
-       Bm = "#document" === Hm.nodeName ? Um.getId(Hm) : Um.getId(mD.host(Hm));
-       const Pm = "#document" === Hm.nodeName ? null == (xm = Hm.defaultView) ? void 0 : xm.Document : null == (Dm = null == (Am = Hm.ownerDocument) ? void 0 : Am.defaultView) ? void 0 : Dm.ShadowRoot,
-         Lm = (null == Pm ? void 0 : Pm.prototype) ? Object.getOwnPropertyDescriptor(null == Pm ? void 0 : Pm.prototype, "adoptedStyleSheets") : void 0;
-       return null !== Bm && -1 !== Bm && Pm && Lm ? (Object.defineProperty(Hm, "adoptedStyleSheets", {
-         configurable: Lm.configurable,
-         enumerable: Lm.enumerable,
-         get() {
-           var mm;
-           return null == (mm = Lm.get) ? void 0 : mm.call(this)
-         },
- ... (16 more removed lines; see GitHub link above)
+       xm.useProgram(mm)
```

#### 410. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7654-L7700` → after: `L6000-L6026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6000-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6000-L6026) · [Before (L7654-L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7654-L7700)

```diff
-     function dB(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = mm.doc.defaultView;
-       if (!Um) return () => {};
-       let dm;
-       ! function(mm, Hm) {
-         const {
-           mutationCb: Um,
-           mousemoveCb: dm,
-           mouseInteractionCb: xm,
-           scrollCb: Am,
-           viewportResizeCb: Dm,
-           inputCb: Bm,
-           mediaInteractionCb: Pm,
-           styleSheetRuleCb: Lm,
-           styleDeclarationCb: Fm,
- ... (31 more removed lines; see GitHub link above)
+     function tm(mm, xm) {
+       const Qm = mm;
+       if (!Qm.isParallelCompiled) return void xm(mm);
+       const am = Qm.onCompiled;
+       Qm.onCompiled = () => {
+         am?.(), xm(mm)
+       }
+     }
+   },
+   43745: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       ThinEngine: () => Am
+     });
+     var am = Qm(43753),
+       Xm = Qm(43776),
+       Om = Qm(43796),
+ ... (11 more added lines; see GitHub link above)
```

#### 411. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7702-L7809` → after: `L6028-L6127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6028-L6127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6028-L6127) · [Before (L7702-L7809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7702-L7809)

```diff
-       }(mm, Hm);
-       let xm = () => {};
-       mm.recordDOM && ([dm, xm] = fD(mm, mm.doc));
-       const Am = function(mm) {
-           let {
-             mousemoveCb: Hm,
-             sampling: Um,
-             doc: dm,
-             mirror: xm
-           } = mm;
-           if (!1 === Um.mousemove) return () => {};
-           const Am = "number" === typeof Um.mousemove ? Um.mousemove : 50,
-             Dm = "number" === typeof Um.mousemoveCallback ? Um.mousemoveCallback : 500;
-           let Bm, Pm = [];
-           const Lm = xD(VD((mm => {
-               const Um = Date.now() - Bm;
- ... (92 more removed lines; see GitHub link above)
+         return mm
+       }
+     }
+     const Km = /(flat\s)?\s*varying\s*.*/;
+     class ym {
+       constructor() {
+         this.shaderLanguage = 0
+       }
+       attributeProcessor(mm) {
+         return mm.replace("attribute", "in")
+       }
+       varyingCheck(mm, xm) {
+         return Km.test(mm)
+       }
+       varyingProcessor(mm, xm) {
+         return mm.replace("varying", xm ? "in" : "out")
+ ... (84 more added lines; see GitHub link above)
```

#### 412. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7811` → after: `L6129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6129) · [Before (L7811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7811)

```diff
-             }))
+             }
```

#### 413. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7813-L7821` → after: `L6131-L6146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6131-L6146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6131-L6146) · [Before (L7813-L7821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7813-L7821)

```diff
- 
-           function am(mm, Um) {
-             const xm = iD.get(mm);
-             if (!xm || xm.text !== Um.text || xm.isChecked !== Um.isChecked) {
-               iD.set(mm, Um);
-               const xm = dm.getId(mm);
-               VD(Hm)({
-                 ...Um,
-                 id: xm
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
```

#### 414. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7825-L7828` → after: `L6150-L6287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6150-L6287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6150-L6287) · [Before (L7825-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7825-L7828)

```diff
-           const km = ("last" === Fm.input ? ["change"] : ["input", "change"]).map((mm => HD(mm, VD(bm), Um))),
-             Rm = Um.defaultView;
-           if (!Rm) return () => {
-             km.forEach((mm => mm()))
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
+ ... (122 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L7830-L8086` → after: `L6289-L6295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6289-L6295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6289-L6295) · [Before (L7830-L8086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L7830-L8086)

```diff
-           const lm = Rm.Object.getOwnPropertyDescriptor(Rm.HTMLInputElement.prototype, "value"),
-             Im = [
-               [Rm.HTMLInputElement.prototype, "value"],
-               [Rm.HTMLInputElement.prototype, "checked"],
-               [Rm.HTMLSelectElement.prototype, "value"],
-               [Rm.HTMLTextAreaElement.prototype, "value"],
-               [Rm.HTMLSelectElement.prototype, "selectedIndex"],
-               [Rm.HTMLOptionElement.prototype, "selected"]
-             ];
-           return lm && lm.set && km.push(...Im.map((mm => AD(mm[0], mm[1], {
-             set() {
-               VD(bm)({
-                 target: this,
-                 isTrusted: !1
-               })
-             }
- ... (241 more removed lines; see GitHub link above)
+           else {
+             const mm = this._gl.getExtension("EXT_sRGB");
+             null != mm && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
+               SRGB: mm.SRGB_EXT,
+               SRGB8: mm.SRGB_ALPHA_EXT,
+               SRGB8_ALPHA8: mm.SRGB_ALPHA_EXT
+             })
```

#### 416. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8088-L8102` → after: `L6297-L6374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6297-L6374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6297-L6374) · [Before (L8088-L8102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8088-L8102)

```diff
-         }));
-         return xm.push((() => {
-           dm.FontFace = Dm
-         })), xm.push(Bm), VD((() => {
-           xm.forEach((mm => mm()))
-         }))
-       }(mm)));
-       const Rm = function(mm) {
-           const {
-             doc: Hm,
-             mirror: Um,
-             blockClass: dm,
-             blockSelector: xm,
-             selectionCb: Am
-           } = mm;
+           if (this._creationOptions) {
+             const mm = this._creationOptions.forceSRGBBufferSupportState;
+             void 0 !== mm && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && mm)
+           }
+         }
+         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
+         for (let Qm = 0; Qm < this._maxSimultaneousTextures; Qm++) this._nextFreeTextureSlots.push(Qm);
+         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
+       }
+       _initFeatures() {
+         this._features = {
+           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
+           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
+           supportDepthStencilTexture: 1 !== this._webGLVersion,
+           supportShadowSamplers: 1 !== this._webGLVersion,
+           uniformBufferHardCheckMatrix: !1,
+ ... (62 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8104-L8123` → after: `L6376-L6380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6376-L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6376-L6380) · [Before (L8104-L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8104-L8123)

```diff
-           const Bm = VD((() => {
-             const mm = Hm.getSelection();
-             if (!mm || Dm && (null == mm ? void 0 : mm.isCollapsed)) return;
-             Dm = mm.isCollapsed || !1;
-             const Bm = [],
-               Pm = mm.rangeCount || 0;
-             for (let Hm = 0; Hm < Pm; Hm++) {
-               const Am = mm.getRangeAt(Hm),
-                 {
-                   startContainer: Dm,
-                   startOffset: Pm,
-                   endContainer: Lm,
-                   endOffset: Fm
-                 } = Am;
-               FD(Dm, dm, xm, !0) || FD(Lm, dm, xm, !0) || Bm.push({
-                 start: Um.getId(Dm),
- ... (4 more removed lines; see GitHub link above)
+           if (this._currentRenderTarget) {
+             const Qm = this._currentRenderTarget.texture?.format;
+             if (void 0 !== Qm && (0, Pm.f)(Qm)) {
+               const Qm = this._currentRenderTarget.texture?.type;
+               void 0 !== Qm && (0, Pm.h)(Qm) ? (Am._TempClearColorUint32[0] = 255 * mm.r, Am._TempClearColorUint32[1] = 255 * mm.g, Am._TempClearColorUint32[2] = 255 * mm.b, Am._TempClearColorUint32[3] = 255 * mm.a, this._gl.clearBufferuiv(this._gl.COLOR, 0, Am._TempClearColorUin … [truncated]
```

#### 418. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8125-L8148` → after: `L6382-L6566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6382-L6566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6382-L6566) · [Before (L8125-L8148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8125-L8148)

```diff
-             Am({
-               ub: Bm
-             })
-           }));
-           return Bm(), HD("selectionchange", Bm)
-         }(mm),
-         lm = function(mm) {
-           let {
-             doc: Hm,
-             customElementCb: Um
-           } = mm;
-           const dm = Hm.defaultView;
-           return dm && dm.customElements ? iA(dm.customElements, "define", (function(mm) {
-             return function(Hm, dm, xm) {
-               try {
-                 Um({
- ... (8 more removed lines; see GitHub link above)
+           }
+           xm && (this._gl.clearColor(mm.r, mm.g, mm.b, void 0 !== mm.a ? mm.a : 1), nm |= this._gl.COLOR_BUFFER_BIT)
+         }
+         Qm && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), nm |= this._gl.DEPTH_BUFFER_BIT), am && (this._gl.clearStencil(Xm), nm |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(nm)
+       }
+       _clearColorAttachment(mm, xm, Qm, am) {
+         if ((0, Pm.f)(Qm)) {
+           const Qm = (0, Pm.h)(am),
+             Xm = Qm ? Am._TempClearColorUint32 : Am._TempClearColorInt32;
+           return Xm[0] = xm.r, Xm[1] = xm.g, Xm[2] = xm.b, Xm[3] = xm.a, void(Qm ? this._gl.clearBufferuiv(this._gl.COLOR, mm, Xm) : this._gl.clearBufferiv(this._gl.COLOR, mm, Xm))
+         }
+         Am._TempClearColorFloat32[0] = xm.r, Am._TempClearColorFloat32[1] = xm.g, Am._TempClearColorFloat32[2] = xm.b, Am._TempClearColorFloat32[3] = xm.a, this._gl.clearBufferfv(this._gl.COLOR, mm, Am._TempClearColorFloat32)
+       }
+       _viewport(mm, xm, Qm, am) {
+         mm === this._viewportCached.x && xm === this._viewportCached.y && Qm === this._viewportCached.z && am === this._viewportCached.w || (this._viewportCached.x = mm, this._viewportCached.y = xm, this._viewportCached.z = Qm, this._viewportCached.w = am, this._gl.viewport(mm, x … [truncated]
+       }
+ ... (169 more added lines; see GitHub link above)
```

#### 419. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8150-L8162` → after: `L6568-L27863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR6568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L6568-L27863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L6568-L27863) · [Before (L8150-L8162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8150-L8162)

```diff
-           })) : () => {}
-         }(mm),
-         Im = [];
-       for (const Nm of mm.plugins) Im.push(Nm.observer(Nm.callback, Um, Nm.options));
-       return VD((() => {
-         WD.forEach((mm => mm.reset())), null == dm || dm.disconnect(), xm(), Am(), Dm(), Bm(), Pm(), Lm(), Fm(), hm(), bm(), am(), km(), Rm(), lm(), Im.forEach((mm => mm()))
-       }))
-     }
- 
-     function xB(mm) {
-       return "undefined" !== typeof window[mm]
-     }
- 
+         }
+         this._bindIndexBufferWithCache(xm)
+       }
+       _unbindVertexArrayObject() {
+         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       }
+       bindBuffers(mm, xm, Qm, am) {
+         this._cachedVertexBuffers === mm && this._cachedEffectForVertexBuffers === Qm || (this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Qm, this._bindVertexBuffersAttributes(mm, Qm, am)), this._bindIndexBufferWithCache(xm)
+       }
+       unbindInstanceAttributes() {
+         let mm;
+         for (let xm = 0, Qm = this._currentInstanceLocations.length; xm < Qm; xm++) {
+           const Qm = this._currentInstanceBuffers[xm];
+           mm != Qm && Qm.references && (mm = Qm, this.bindArrayBuffer(Qm));
+           const am = this._currentInstanceLocations[xm];
+           this._gl.vertexAttribDivisor(am, 0)
+ ... (21280 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8164` → after: `L27865-L29590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR27865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L27865-L29590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L27865-L29590) · [Before (L8164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8164)

```diff
-       return Boolean("undefined" !== typeof window[mm] && window[mm].prototype && "insertRule" in window[mm].prototype && "deleteRule" in window[mm].prototype)
+       return am[mm]
+     }
+   },
+   43967: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     class am {
+       constructor() {
+         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
+       }
+       static get IsCustomRequestAvailable() {
+         return Object.keys(am.CustomRequestHeaders).length > 0 || am.CustomRequestModifiers.length > 0
+       }
+       static _CleanUrl(mm) {
+         return mm = (mm = mm.replace("file:http:", "http:")).replace("file:https:", "https:")
+ ... (1710 more added lines; see GitHub link above)
```

#### 421. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8168` → after: `L29594-L30164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR29594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L29594-L30164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L29594-L30164) · [Before (L8168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8168)

```diff
-         Am(this, "iframeIdToRemoteIdMap", new WeakMap), Am(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = mm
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
+       set pointerX(mm) {
+         this._pointerX = mm
+ ... (555 more added lines; see GitHub link above)
```

#### 422. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8170-L8174` → after: `L30166-L30167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30166-L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30166-L30167) · [Before (L8170-L8174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8170-L8174)

```diff
-       getId(mm, Hm, Um, dm) {
-         const xm = Um || this.getIdToRemoteIdMap(mm),
-           Am = dm || this.getRemoteIdToIdMap(mm);
-         let Dm = xm.get(Hm);
-         return Dm || (Dm = this.generateIdFn(), xm.set(Hm, Dm), Am.set(Dm, Hm)), Dm
+       get activeCamera() {
+         return this._activeCamera
```

#### 423. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8176-L8179` → after: `L30169-L30170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30169-L30170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30169-L30170) · [Before (L8176-L8179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8176-L8179)

```diff
-       getIds(mm, Hm) {
-         const Um = this.getIdToRemoteIdMap(mm),
-           dm = this.getRemoteIdToIdMap(mm);
-         return Hm.map((Hm => this.getId(mm, Hm, Um, dm)))
+       set activeCamera(mm) {
+         mm !== this._activeCamera && (this._activeCamera = mm, this.onActiveCameraChanged.notifyObservers(this))
```

#### 424. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8181-L8185` → after: `L30172-L30173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30172-L30173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30172-L30173) · [Before (L8181-L8185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8181-L8185)

```diff
-       getRemoteId(mm, Hm, Um) {
-         const dm = Um || this.getRemoteIdToIdMap(mm);
-         if ("number" !== typeof Hm) return Hm;
-         const xm = dm.get(Hm);
-         return xm || -1
+       get _hasDefaultMaterial() {
+         return nQ.DefaultMaterialFactory !== nQ._OriginalDefaultMaterialFactory
```

#### 425. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8187-L8189` → after: `L30175-L30176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30175-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30175-L30176) · [Before (L8187-L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8187-L8189)

```diff
-       getRemoteIds(mm, Hm) {
-         const Um = this.getRemoteIdToIdMap(mm);
-         return Hm.map((Hm => this.getRemoteId(mm, Hm, Um)))
+       get defaultMaterial() {
+         return this._defaultMaterial || (this._defaultMaterial = nQ.DefaultMaterialFactory(this)), this._defaultMaterial
```

#### 426. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8191-L8193` → after: `L30178-L30179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30178-L30179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30178-L30179) · [Before (L8191-L8193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8191-L8193)

```diff
-       reset(mm) {
-         if (!mm) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
-         this.iframeIdToRemoteIdMap.delete(mm), this.iframeRemoteIdToIdMap.delete(mm)
+       set defaultMaterial(mm) {
+         this._defaultMaterial = mm
```

#### 427. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8195-L8197` → after: `L30181-L30182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30181-L30182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30181-L30182) · [Before (L8195-L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8195-L8197)

```diff
-       getIdToRemoteIdMap(mm) {
-         let Hm = this.iframeIdToRemoteIdMap.get(mm);
-         return Hm || (Hm = new Map, this.iframeIdToRemoteIdMap.set(mm, Hm)), Hm
+       set texturesEnabled(mm) {
+         this._texturesEnabled !== mm && (this._texturesEnabled = mm, this.markAllMaterialsAsDirty(1))
```

#### 428. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8199-L8201` → after: `L30184-L30185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30184-L30185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30184-L30185) · [Before (L8199-L8201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8199-L8201)

```diff
-       getRemoteIdToIdMap(mm) {
-         let Hm = this.iframeRemoteIdToIdMap.get(mm);
-         return Hm || (Hm = new Map, this.iframeRemoteIdToIdMap.set(mm, Hm)), Hm
+       get texturesEnabled() {
+         return this._texturesEnabled
```

#### 429. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8203-L8206` → after: `L30187-L30188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30187-L30188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30187-L30188) · [Before (L8203-L8206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8203-L8206)

```diff
-     }
-     class BB {
-       constructor(mm) {
-         Am(this, "iframes", new WeakMap), Am(this, "crossOriginIframeMap", new WeakMap), Am(this, "crossOriginIframeMirror", new DB(Wm)), Am(this, "crossOriginIframeStyleMirror"), Am(this, "crossOriginIframeRootIdMap", new WeakMap), Am(this, "mirror"), Am(this, "mutationCb"), Am( … [truncated]
+       get frameGraph() {
+         return this._frameGraph
```

#### 430. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8208-L8209` → after: `L30190-L30192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30190-L30192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30190-L30192) · [Before (L8208-L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8208-L8209)

```diff
-       addIframe(mm) {
-         this.iframes.set(mm, !0), mm.contentWindow && this.crossOriginIframeMap.set(mm.contentWindow, mm)
+       set frameGraph(mm) {
+         if (this._frameGraph) return this._frameGraph = mm, void(mm || (this.customRenderFunction = this._currentCustomRenderFunction));
+         this._frameGraph = mm, mm && (this._currentCustomRenderFunction = this.customRenderFunction, this.customRenderFunction = this._renderWithFrameGraph, this.activeCamera = null)
```

#### 431. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8211-L8212` → after: `L30194-L30195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30194-L30195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30194-L30195) · [Before (L8211-L8212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8211-L8212)

```diff
-       addLoadListener(mm) {
-         this.loadListener = mm
+       set skeletonsEnabled(mm) {
+         this._skeletonsEnabled !== mm && (this._skeletonsEnabled = mm, this.markAllMaterialsAsDirty(8))
```

#### 432. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8214-L8235` → after: `L30197-L30198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30197-L30198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30197-L30198) · [Before (L8214-L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8214-L8235)

```diff
-       attachIframe(mm, Hm) {
-         var Um, dm;
-         this.mutationCb({
-           adds: [{
-             parentId: this.mirror.getId(mm),
-             nextId: null,
-             node: Hm
-           }],
-           removes: [],
-           texts: [],
-           attributes: [],
-           isAttachIframe: !0
-         }), this.recordCrossOriginIframes && (null == (Um = mm.contentWindow) || Um.addEventListener("message", this.handleMessage.bind(this))), null == (dm = this.loadListener) || dm.call(this, mm), mm.contentDocument && mm.contentDocument.adoptedStyleSheets && mm.contentDocumen … [truncated]
-       }
-       handleMessage(mm) {
-         const Hm = mm;
- ... (6 more removed lines; see GitHub link above)
+       get skeletonsEnabled() {
+         return this._skeletonsEnabled
```

#### 433. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8237-L8311` → after: `L30200-L30201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30200-L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30200-L30201) · [Before (L8237-L8311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8237-L8311)

```diff
-       transformCrossOriginEvent(mm, Hm) {
-         var Um;
-         switch (Hm.type) {
-           case ZD.FullSnapshot: {
-             this.crossOriginIframeMirror.reset(mm), this.crossOriginIframeStyleMirror.reset(mm), this.replaceIdOnNode(Hm.data.node, mm);
-             const Um = Hm.data.node.id;
-             return this.crossOriginIframeRootIdMap.set(mm, Um), this.patchRootIdOnNode(Hm.data.node, Um), {
-               timestamp: Hm.timestamp,
-               type: ZD.IncrementalSnapshot,
-               data: {
-                 source: CD.Mutation,
-                 adds: [{
-                   parentId: this.mirror.getId(mm),
-                   nextId: null,
-                   node: Hm.data.node
-                 }],
- ... (59 more removed lines; see GitHub link above)
+       get collisionCoordinator() {
+         return this._collisionCoordinator || (this._collisionCoordinator = nQ.CollisionCoordinatorFactory(), this._collisionCoordinator.init(this)), this._collisionCoordinator
```

#### 434. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8313-L8315` → after: `L30203-L30204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30203-L30204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30203-L30204) · [Before (L8313-L8315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8313-L8315)

```diff
-       replace(mm, Hm, Um, dm) {
-         for (const xm of dm)(Array.isArray(Hm[xm]) || "number" === typeof Hm[xm]) && (Array.isArray(Hm[xm]) ? Hm[xm] = mm.getIds(Um, Hm[xm]) : Hm[xm] = mm.getId(Um, Hm[xm]));
-         return Hm
+       get renderingManager() {
+         return this._renderingManager
```

#### 435. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8317-L8318` → after: `L30206-L30207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30206-L30207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30206-L30207) · [Before (L8317-L8318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8317-L8318)

```diff
-       replaceIds(mm, Hm, Um) {
-         return this.replace(this.crossOriginIframeMirror, mm, Hm, Um)
+       get frustumPlanes() {
+         return this._frustumPlanes
```

#### 436. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8320-L8321` → after: `L30209-L30213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30209-L30213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30209-L30213) · [Before (L8320-L8321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8320-L8321)

```diff
-       replaceStyleIds(mm, Hm, Um) {
-         return this.replace(this.crossOriginIframeStyleMirror, mm, Hm, Um)
+       _registerTransientComponents() {
+         if (this._transientComponents.length > 0) {
+           for (const mm of this._transientComponents) mm.register();
+           this._transientComponents.length = 0
+         }
```

#### 437. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8323-L8326` → after: `L30215-L30218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30215-L30218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30215-L30218) · [Before (L8323-L8326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8323-L8326)

```diff
-       replaceIdOnNode(mm, Hm) {
-         this.replaceIds(mm, Hm, ["id", "rootId"]), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.replaceIdOnNode(mm, Hm)
-         }))
+       _addComponent(mm) {
+         this._components.push(mm), this._transientComponents.push(mm);
+         const xm = mm;
+         xm.addFromContainer && xm.serialize && this._serializableComponents.push(xm)
```

#### 438. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8328-L8331` → after: `L30220-L30223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30220-L30223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30220-L30223) · [Before (L8328-L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8328-L8331)

```diff
-       patchRootIdOnNode(mm, Hm) {
-         mm.type === TD.Document || mm.rootId || (mm.rootId = Hm), "childNodes" in mm && mm.childNodes.forEach((mm => {
-           this.patchRootIdOnNode(mm, Hm)
-         }))
+       _getComponent(mm) {
+         for (const xm of this._components)
+           if (xm.name === mm) return xm;
+         return null
```

#### 439. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8333-L8362` → after: `L30225-L30226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30225-L30226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30225-L30226) · [Before (L8333-L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8333-L8362)

```diff
-     }
-     class PB {
-       constructor(mm) {
-         Am(this, "shadowDoms", new WeakSet), Am(this, "mutationCb"), Am(this, "scrollCb"), Am(this, "bypassOptions"), Am(this, "mirror"), Am(this, "restoreHandlers", []), this.mutationCb = mm.mutationCb, this.scrollCb = mm.scrollCb, this.bypassOptions = mm.bypassOptions, this.mir … [truncated]
-       }
-       init() {
-         this.reset(), this.patchAttachShadow(Element, document)
-       }
-       addShadowRoot(mm, Hm) {
-         if (!Km(mm)) return;
-         if (this.shadowDoms.has(mm)) return;
-         this.shadowDoms.add(mm);
-         const [Um] = fD({
-           ...this.bypassOptions,
-           doc: Hm,
-           mutationCb: this.mutationCb,
- ... (14 more removed lines; see GitHub link above)
+       get uniqueId() {
+         return this._uniqueId
```

#### 440. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8364-L8365` → after: `L30228-L30245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30228-L30245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30228-L30245) · [Before (L8364-L8365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8364-L8365)

```diff
-       observeAttachShadow(mm) {
-         mm.contentWindow && mm.contentDocument && this.patchAttachShadow(mm.contentWindow.Element, mm.contentDocument)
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

#### 441. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8367-L8375` → after: `L30247-L30248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30247-L30248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30247-L30248) · [Before (L8367-L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8367-L8375)

```diff
-       patchAttachShadow(mm, Hm) {
-         const Um = this;
-         this.restoreHandlers.push(iA(mm.prototype, "attachShadow", (function(mm) {
-           return function(dm) {
-             const xm = mm.call(this, dm),
-               Am = mD.shadowRoot(this);
-             return Am && jD(this) && Um.addShadowRoot(Am, Hm), xm
-           }
-         })))
+       getClassName() {
+         return "Scene"
```

#### 442. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8377-L8382` → after: `L30250-L30251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30250-L30251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30250-L30251) · [Before (L8377-L8382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8377-L8382)

```diff
-       reset() {
-         this.restoreHandlers.forEach((mm => {
-           try {
-             mm()
-           } catch (Hm) {}
-         })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
+       _getDefaultMeshCandidates() {
+         return this._defaultMeshCandidates.data = this.meshes, this._defaultMeshCandidates.length = this.meshes.length, this._defaultMeshCandidates
```

#### 443. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8384-L8404` → after: `L30253-L30254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30253-L30254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30253-L30254) · [Before (L8384-L8404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8384-L8404)

```diff
-     }
-     for (var LB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", FB = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), hB = 0; hB < 64; hB++) FB[LB.charCodeAt(hB)] = hB;
-     const bB = new Map;
-     const aB = (mm, Hm, Um) => {
-       if (!mm || !lB(mm, Hm) && "object" !== typeof mm) return;
-       const dm = function(mm, Hm) {
-         let Um = bB.get(mm);
-         return Um || (Um = new Map, bB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
-       }(Um, mm.constructor.name);
-       let xm = dm.indexOf(mm);
-       return -1 === xm && (xm = dm.length, dm.push(mm)), xm
-     };
- 
-     function kB(mm, Hm, Um) {
-       if (mm instanceof Array) return mm.map((mm => kB(mm, Hm, Um)));
-       if (null === mm) return mm;
- ... (5 more removed lines; see GitHub link above)
+       _getDefaultSubMeshCandidates(mm) {
+         return this._defaultSubMeshCandidates.data = mm.uxm, this._defaultSubMeshCandidates.length = mm.uxm.length, this._defaultSubMeshCandidates
```

#### 444. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8406-L8416` → after: `L30256-L30257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30256-L30257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30256-L30257) · [Before (L8406-L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8406-L8416)

```diff
-       if (mm instanceof ArrayBuffer) {
-         return {
-           rr_type: mm.constructor.name,
-           base64: function(mm) {
-             var Hm, Um = new Uint8Array(mm),
-               dm = Um.length,
-               xm = "";
-             for (Hm = 0; Hm < dm; Hm += 3) xm += LB[Um[Hm] >> 2], xm += LB[(3 & Um[Hm]) << 4 | Um[Hm + 1] >> 4], xm += LB[(15 & Um[Hm + 1]) << 2 | Um[Hm + 2] >> 6], xm += LB[63 & Um[Hm + 2]];
-             return dm % 3 === 2 ? xm = xm.substring(0, xm.length - 1) + "=" : dm % 3 === 1 && (xm = xm.substring(0, xm.length - 2) + "=="), xm
-           }(mm)
-         }
+       setDefaultCandidateProviders() {
+         this.getActiveMeshCandidates = () => this._getDefaultMeshCandidates(), this.getActiveSubMeshCandidates = mm => this._getDefaultSubMeshCandidates(mm), this.getIntersectingSubMeshCandidates = (mm, xm) => this._getDefaultSubMeshCandidates(mm), this.getCollidingSubMeshCandida … [truncated]
```

#### 445. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8418-L8422` → after: `L30259-L30260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30259-L30260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30259-L30260) · [Before (L8418-L8422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8418-L8422)

```diff
-       if (mm instanceof DataView) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [kB(mm.buffer, Hm, Um), mm.byteOffset, mm.byteLength]
-         }
+       get meshUnderPointer() {
+         return this._inputManager.meshUnderPointer
```

#### 446. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8424-L8432` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30262-L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30262-L30263) · [Before (L8424-L8432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8424-L8432)

```diff
-       if (mm instanceof HTMLImageElement) {
-         const Hm = mm.constructor.name,
-           {
-             src: Um
-           } = mm;
-         return {
-           rr_type: Hm,
-           src: Um
-         }
+       get pointerX() {
+         return this._inputManager.pointerX
```

#### 447. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8434-L8438` → after: `L30265-L30266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30265-L30266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30265-L30266) · [Before (L8434-L8438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8434-L8438)

```diff
-       if (mm instanceof HTMLCanvasElement) {
-         return {
-           rr_type: "HTMLImageElement",
-           src: mm.toDataURL()
-         }
+       set pointerX(mm) {
+         this._inputManager.pointerX = mm
```

#### 448. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8440-L8444` → after: `L30268-L30269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30268-L30269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30268-L30269) · [Before (L8440-L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8440-L8444)

```diff
-       if (mm instanceof ImageData) {
-         return {
-           rr_type: mm.constructor.name,
-           args: [kB(mm.data, Hm, Um), mm.width, mm.height]
-         }
+       get pointerY() {
+         return this._inputManager.pointerY
```

#### 449. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8446-L8450` → after: `L30271-L30272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30271-L30272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30271-L30272) · [Before (L8446-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8446-L8450)

```diff
-       if (lB(mm, Hm) || "object" === typeof mm) {
-         return {
-           rr_type: mm.constructor.name,
-           index: aB(mm, Hm, Um)
-         }
+       set pointerY(mm) {
+         this._inputManager.pointerY = mm
```

#### 450. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8452-L8483` → after: `L30274-L30275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30274-L30275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30274-L30275) · [Before (L8452-L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8452-L8483)

```diff
-       return mm
-     }
-     const RB = (mm, Hm, Um) => mm.map((mm => kB(mm, Hm, Um))),
-       lB = (mm, Hm) => {
-         const Um = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((mm => "function" ===  … [truncated]
-         return Boolean(Um.find((Um => mm instanceof Hm[Um])))
-       };
- 
-     function IB(mm, Hm, Um, dm) {
-       const xm = [];
-       try {
-         const Am = iA(mm.HTMLCanvasElement.prototype, "getContext", (function(mm) {
-           return function(xm) {
-             for (var Am = arguments.length, Dm = new Array(Am > 1 ? Am - 1 : 0), Bm = 1; Bm < Am; Bm++) Dm[Bm - 1] = arguments[Bm];
-             if (!FD(this, Hm, Um, !0)) {
-               const mm = function(mm) {
- ... (16 more removed lines; see GitHub link above)
+       getCachedMaterial() {
+         return this._cachedMaterial
```

#### 451. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8485-L8486` → after: `L30277-L30278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30277-L30278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30277-L30278) · [Before (L8485-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8485-L8486)

```diff
-       return () => {
-         xm.forEach((mm => mm()))
+       getCachedEffect() {
+         return this._cachedEffect
```

#### 452. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8488-L8548` → after: `L30280-L30281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30280-L30281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30280-L30281) · [Before (L8488-L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8488-L8548)

```diff
-     }
- 
-     function NB(mm, Hm, Um, dm, xm, Am) {
-       const Dm = [],
-         Bm = Object.getOwnPropertyNames(mm);
-       for (const Pm of Bm)
-         if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Pm)) try {
-           if ("function" !== typeof mm[Pm]) continue;
-           const Bm = iA(mm, Pm, (function(mm) {
-             return function() {
-               for (var Dm = arguments.length, Bm = new Array(Dm), Lm = 0; Lm < Dm; Lm++) Bm[Lm] = arguments[Lm];
-               const Fm = mm.apply(this, Bm);
-               if (aB(Fm, Am, this), "tagName" in this.canvas && !FD(this.canvas, dm, xm, !0)) {
-                 const mm = RB(Bm, Am, this),
-                   dm = {
-                     type: Hm,
- ... (45 more removed lines; see GitHub link above)
+       getCachedVisibility() {
+         return this._cachedVisibility
```

#### 453. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8550-L8569` → after: `L30283-L30285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30283-L30285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30283-L30285) · [Before (L8550-L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8550-L8569)

```diff
-     }
-     class KB {
-       constructor(mm) {
-         Am(this, "pendingCanvasMutations", new Map), Am(this, "rafStamps", {
-           latestId: 0,
-           invokeId: null
-         }), Am(this, "mirror"), Am(this, "mutationCb"), Am(this, "resetObservers"), Am(this, "frozen", !1), Am(this, "locked", !1), Am(this, "processMutation", ((mm, Hm) => {
-           !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(mm) || this.pendingCanvasMutations.set(mm, []), this.pendingCanvasMutatio … [truncated]
-         }));
-         const {
-           sampling: Hm = "all",
-           win: Um,
-           blockClass: dm,
-           blockSelector: xm,
-           recordCanvas: Dm,
-           dataURLOptions: Bm
- ... (4 more removed lines; see GitHub link above)
+       isCachedMaterialInvalid(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         return this._cachedEffect !== xm || this._cachedMaterial !== mm || this._cachedVisibility !== Qm
```

#### 454. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8571-L8572` → after: `L30287-L30288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30287-L30288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30287-L30288) · [Before (L8571-L8572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8571-L8572)

```diff
-       reset() {
-         this.pendingCanvasMutations.clear(), this.resetObservers && this.resetObservers()
+       mD() {
+         return this._engine
```

#### 455. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8574-L8575` → after: `L30290-L30291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30290-L30291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30290-L30291) · [Before (L8574-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8574-L8575)

```diff
-       freeze() {
-         this.frozen = !0
+       getTotalVertices() {
+         return this._totalVertices.current
```

#### 456. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8577-L8578` → after: `L30293-L30294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30293-L30294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30293-L30294) · [Before (L8577-L8578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8577-L8578)

```diff
-       unfreeze() {
-         this.frozen = !1
+       get totalVerticesPerfCounter() {
+         return this._totalVertices
```

#### 457. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8580-L8581` → after: `L30296-L30297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30296-L30297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30296-L30297) · [Before (L8580-L8581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8580-L8581)

```diff
-       lock() {
-         this.locked = !0
+       getActiveIndices() {
+         return this._activeIndices.current
```

#### 458. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8583-L8584` → after: `L30299-L30300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30299-L30300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30299-L30300) · [Before (L8583-L8584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8583-L8584)

```diff
-       unlock() {
-         this.locked = !1
+       get totalActiveIndicesPerfCounter() {
+         return this._activeIndices
```

#### 459. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8586-L8652` → after: `L30302-L30303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30302-L30303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30302-L30303) · [Before (L8586-L8652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8586-L8652)

```diff
-       initCanvasFPSObserver(mm, Hm, Um, dm, xm) {
-         const Am = IB(Hm, Um, dm, !0),
-           Dm = new Map,
-           Bm = new MB;
-         Bm.onmessage = mm => {
-           const {
-             id: Hm
-           } = mm.data;
-           if (Dm.set(Hm, !1), !("base64" in mm.data)) return;
-           const {
-             base64: Um,
-             type: dm,
-             width: xm,
-             height: Am
-           } = mm.data;
-           this.mutationCb({
- ... (51 more removed lines; see GitHub link above)
+       getActiveParticles() {
+         return this._activeParticles.current
```

#### 460. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8654-L8701` → after: `L30305-L30306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30305-L30306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30305-L30306) · [Before (L8654-L8701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8654-L8701)

```diff
-       initCanvasMutationObserver(mm, Hm, Um) {
-         this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
-         const dm = IB(mm, Hm, Um, !1),
-           xm = function(mm, Hm, Um, dm) {
-             const xm = [],
-               Am = Object.getOwnPropertyNames(Hm.CanvasRenderingContext2D.prototype);
-             for (const Dm of Am) try {
-               if ("function" !== typeof Hm.CanvasRenderingContext2D.prototype[Dm]) continue;
-               const Am = iA(Hm.CanvasRenderingContext2D.prototype, Dm, (function(xm) {
-                 return function() {
-                   for (var Am = arguments.length, Bm = new Array(Am), Pm = 0; Pm < Am; Pm++) Bm[Pm] = arguments[Pm];
-                   return FD(this.canvas, Um, dm, !0) || setTimeout((() => {
-                     const Um = RB(Bm, Hm, this);
-                     mm(this.canvas, {
-                       type: zD["2D"],
-                       property: Dm,
- ... (32 more removed lines; see GitHub link above)
+       get activeParticlesPerfCounter() {
+         return this._activeParticles
```

#### 461. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8703-L8704` → after: `L30308-L30309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30308-L30309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30308-L30309) · [Before (L8703-L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8703-L8704)

```diff
-       startPendingCanvasMutationFlusher() {
-         requestAnimationFrame((() => this.flushPendingCanvasMutations()))
+       getActiveBones() {
+         return this._activeBones.current
```

#### 462. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8706-L8736` → after: `L30311-L30312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30311-L30312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30311-L30312) · [Before (L8706-L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8706-L8736)

```diff
-       startRAFTimestamping() {
-         const mm = Hm => {
-           this.rafStamps.latestId = Hm, requestAnimationFrame(mm)
-         };
-         requestAnimationFrame(mm)
-       }
-       flushPendingCanvasMutations() {
-         this.pendingCanvasMutations.forEach(((mm, Hm) => {
-           const Um = this.mirror.getId(Hm);
-           this.flushPendingCanvasMutationFor(Hm, Um)
-         })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
-       }
-       flushPendingCanvasMutationFor(mm, Hm) {
-         if (this.frozen || this.locked) return;
-         const Um = this.pendingCanvasMutations.get(mm);
-         if (!Um || -1 === Hm) return;
- ... (15 more removed lines; see GitHub link above)
+       get activeBonesPerfCounter() {
+         return this._activeBones
```

#### 463. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8738-L8752` → after: `L30314-L30315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30314-L30315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30314-L30315) · [Before (L8738-L8752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8738-L8752)

```diff
-     }
-     class QB {
-       constructor(mm) {
-         Am(this, "trackedLinkElements", new WeakSet), Am(this, "mutationCb"), Am(this, "adoptedStyleSheetCb"), Am(this, "styleMirror", new cD), this.mutationCb = mm.mutationCb, this.adoptedStyleSheetCb = mm.adoptedStyleSheetCb
-       }
-       attachLinkElement(mm, Hm) {
-         "_cssText" in Hm.attributes && this.mutationCb({
-           adds: [],
-           removes: [],
-           texts: [],
-           attributes: [{
-             id: Hm.id,
-             attributes: Hm.attributes
-           }]
-         }), this.trackLinkElement(mm)
+       getActiveMeshes() {
+         return this._activeMeshes
```

#### 464. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8754-L8755` → after: `L30317-L30318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30317-L30318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30317-L30318) · [Before (L8754-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8754-L8755)

```diff
-       trackLinkElement(mm) {
-         this.trackedLinkElements.has(mm) || (this.trackedLinkElements.add(mm), this.trackStylesheetInLinkElement(mm))
+       getAnimationRatio() {
+         return void 0 !== this._animationRatio ? this._animationRatio : 1
```

#### 465. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8757-L8774` → after: `L30320-L30321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30320-L30321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30320-L30321) · [Before (L8757-L8774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8757-L8774)

```diff
-       adoptStyleSheets(mm, Hm) {
-         if (0 === mm.length) return;
-         const Um = {
-             id: Hm,
-             styleIds: []
-           },
-           dm = [];
-         for (const xm of mm) {
-           let mm;
-           this.styleMirror.has(xm) ? mm = this.styleMirror.getId(xm) : (mm = this.styleMirror.add(xm), dm.push({
-             styleId: mm,
-             rules: Array.from(xm.rules || CSSRule, ((mm, Hm) => ({
-               rule: qm(mm, xm.href),
-               index: Hm
-             })))
-           })), Um.styleIds.push(mm)
- ... (2 more removed lines; see GitHub link above)
+       getRenderId() {
+         return this._renderId
```

#### 466. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8776-L8777` → after: `L30323-L30324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30323-L30324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30323-L30324) · [Before (L8776-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8776-L8777)

```diff
-       reset() {
-         this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
+       getFrameId() {
+         return this._frameId
```

#### 467. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8779-L8783` → after: `L30326-L30327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30326-L30327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30326-L30327) · [Before (L8779-L8783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8779-L8783)

```diff
-       trackStylesheetInLinkElement(mm) {}
-     }
-     class qB {
-       constructor() {
-         Am(this, "nodeMap", new WeakMap), Am(this, "active", !1)
+       incrementRenderId() {
+         this._renderId++
```

#### 468. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8785-L8787` → after: `L30329-L30330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30329-L30330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30329-L30330) · [Before (L8785-L8787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8785-L8787)

```diff
-       inOtherBuffer(mm, Hm) {
-         const Um = this.nodeMap.get(mm);
-         return Um && Array.from(Um).some((mm => mm !== Hm))
+       _createUbo() {
+         this.setSceneUniformBuffer(this.createSceneUniformBuffer())
```

#### 469. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8789-L8792` → after: `L30332-L30333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30332-L30333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30332-L30333) · [Before (L8789-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8789-L8792)

```diff
-       add(mm, Hm) {
-         this.active || (this.active = !0, requestAnimationFrame((() => {
-           this.nodeMap = new WeakMap, this.active = !1
-         }))), this.nodeMap.set(mm, (this.nodeMap.get(mm) || new Set).add(Hm))
+       simulatePointerMove(mm, xm) {
+         return this._inputManager.simulatePointerMove(mm, xm), this
```

#### 470. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8794-L8800` → after: `L30335-L30336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30335-L30336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30335-L30336) · [Before (L8794-L8800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8794-L8800)

```diff
-       destroy() {}
-     }
-     let cB, vB, XB, tB = !1;
-     try {
-       if (2 !== Array.from([1], (mm => 2 * mm))[0]) {
-         const mm = document.createElement("iframe");
-         document.body.appendChild(mm), Array.from = (null == (dm = mm.contentWindow) ? void 0 : dm.Array.from) || Array.from, document.body.removeChild(mm)
+       simulatePointerDown(mm, xm) {
+         return this._inputManager.simulatePointerDown(mm, xm), this
```

#### 471. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8802-L8916` → after: `L30338-L30366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30338-L30366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30338-L30366) · [Before (L8802-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8802-L8916)

```diff
-     } catch (kP) {
-       console.debug("Unable to override Array.from", kP)
-     }
-     const jB = Xm();
- 
-     function ZB() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         emit: Hm,
-         checkoutEveryNms: Um,
-         checkoutEveryNth: dm,
-         blockClass: xm = "rr-block",
-         blockSelector: Am = null,
-         ignoreClass: Dm = "rr-ignore",
-         ignoreSelector: Bm = null,
-         maskTextClass: Pm = "rr-mask",
- ... (99 more removed lines; see GitHub link above)
+       simulatePointerUp(mm, xm, Qm) {
+         return this._inputManager.simulatePointerUp(mm, xm, Qm), this
+       }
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
+ ... (13 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8918-L8923` → after: `L30368-L30370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30368-L30370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30368-L30370) · [Before (L8918-L8923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8918-L8923)

```diff
-         }),
-         Em = mm => cB({
-           type: ZD.IncrementalSnapshot,
-           data: {
-             source: CD.CanvasMutation,
-             ...mm
+           const Om = am.hasThinInstances || "InstancedMesh" === am.getClassName() || "InstancedLinesMesh" === am.getClassName() || Qm.getCaps().instancedArrays && am.instances.length > 0;
+           for (let mm = 0, xm = this._isReadyForMeshStage; mm < xm.length; mm++) {
+             xm[mm].action(am, Om) || (Xm = !1)
```

#### 473. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L8925-L9222` → after: `L30372-L30383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30372-L30383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30372-L30383) · [Before (L8925-L9222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L8925-L9222)

```diff
-         }),
-         Vm = new QB({
-           mutationCb: gm,
-           adoptedStyleSheetCb: mm => cB({
-             type: ZD.IncrementalSnapshot,
-             data: {
-               source: CD.AdoptedStyleSheet,
-               ...mm
-             }
-           })
-         }),
-         Wm = new BB({
-           mirror: jB,
-           mutationCb: gm,
-           stylesheetManager: Vm,
-           recordCrossOriginIframes: Qm,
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

#### 474. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9224` → after: `L30385-L30420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30385-L30420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30385-L30420) · [Before (L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9224)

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

#### 475. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9226` → after: `L30422-L30424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30422-L30424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30422-L30424) · [Before (L9226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9226)

```diff
-           vB(), mm.push(Hm(document)), tB = !0
+           mm(), setTimeout((() => {
+             this.unregisterBeforeRender(xm)
+           }))
```

#### 476. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9228-L9248` → after: `L30426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30426) · [Before (L9228-L9248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9228-L9248)

```diff
-         return ["interactive", "complete"].includes(document.readyState) ? Um() : (mm.push(HD("DOMContentLoaded", (() => {
-           cB({
-             type: ZD.DomContentLoaded,
-             data: {}
-           }), "DOMContentLoaded" === qm && Um()
-         }))), mm.push(HD("load", (() => {
-           cB({
-             type: ZD.Load,
-             data: {}
-           }), "load" === qm && Um()
-         }), window))), () => {
-           mm.forEach((mm => {
-             try {
-               mm()
-             } catch (Hm) {
-               String(Hm).toLowerCase().includes("cross-origin") || console.warn(Hm)
- ... (5 more removed lines; see GitHub link above)
+         this.registerBeforeRender(xm)
```

#### 477. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9250-L9268` → after: `L30428-L30480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30428-L30480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30428-L30480) · [Before (L9250-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9250-L9268)

```diff
-     }
- 
-     function CB() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
-         Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
-       if ("scrollBehavior" in Hm.documentElement.style && !0 !== mm.__forceSmoothScrollPolyfill__) return;
-       const Um = mm.HTMLElement || mm.Element,
-         dm = {
-           scroll: mm.scroll || mm.scrollTo,
-           scrollBy: mm.scrollBy,
-           elementScroll: Um.prototype.scroll || Bm,
-           scrollIntoView: Um.prototype.scrollIntoView
-         },
-         xm = mm.performance && mm.performance.now ? mm.performance.now.bind(mm.performance) : Date.now;
-       const Am = (Dm = mm.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Dm) ? 1 : 0);
-       var Dm;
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
+ ... (37 more added lines; see GitHub link above)
```

#### 478. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9270-L9274` → after: `L30482-L30483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30482-L30483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30482-L30483) · [Before (L9270-L9274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9270-L9274)

```diff
- 
-       function Pm(mm) {
-         if (null === mm || "object" !== typeof mm || void 0 === mm.behavior || "auto" === mm.behavior || "instant" === mm.behavior) return !0;
-         if ("object" === typeof mm && "smooth" === mm.behavior) return !1;
-         throw new TypeError("behavior member of ScrollOptions " + mm.behavior + " is not a valid value for enumeration ScrollBehavior.")
+       getViewMatrix() {
+         return this._viewMatrix
```

#### 479. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9276-L9278` → after: `L30485-L30486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30485-L30486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30485-L30486) · [Before (L9276-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9276-L9278)

```diff
- 
-       function Lm(mm, Hm) {
-         return "Y" === Hm ? mm.clientHeight + Am < mm.scrollHeight : "X" === Hm ? mm.clientWidth + Am < mm.scrollWidth : void 0
+       getProjectionMatrix() {
+         return this._projectionMatrix
```

#### 480. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9280-L9283` → after: `L30488-L30489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30488-L30489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30488-L30489) · [Before (L9280-L9283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9280-L9283)

```diff
- 
-       function Fm(Hm, Um) {
-         const dm = mm.getComputedStyle(Hm, null)["overflow" + Um];
-         return "auto" === dm || "scroll" === dm
+       getInverseProjectionMatrix() {
+         return this._inverseProjectionMatrix
```

#### 481. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9285-L9289` → after: `L30491-L30492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30491-L30492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30491-L30492) · [Before (L9285-L9289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9285-L9289)

```diff
- 
-       function hm(mm) {
-         const Hm = Lm(mm, "Y") && Fm(mm, "Y"),
-           Um = Lm(mm, "X") && Fm(mm, "X");
-         return Hm || Um
+       getTransformMatrix() {
+         return this._transformMatrix
```

#### 482. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9291-L9295` → after: `L30494-L30495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30494-L30495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30494-L30495) · [Before (L9291-L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9291-L9295)

```diff
- 
-       function bm(Hm) {
-         let Um, dm, Am, Dm = (xm() - Hm.startTime) / 468;
-         var Bm;
-         Dm = Dm > 1 ? 1 : Dm, Bm = Dm, Um = .5 * (1 - Math.cos(Math.PI * Bm)), dm = Hm.startX + (Hm.x - Hm.startX) * Um, Am = Hm.startY + (Hm.y - Hm.startY) * Um, Hm.method.call(Hm.scrollable, dm, Am), dm === Hm.x && Am === Hm.y || mm.requestAnimationFrame(bm.bind(mm, Hm))
+       setTransformMatrix(mm, xm, Qm, am) {
+         this._multiviewSceneUboIsActive = !!(Qm && am && this._multiviewSceneUbo), this._viewUpdateFlag === mm.updateFlag && this._projectionUpdateFlag === xm.updateFlag || (this._viewUpdateFlag = mm.updateFlag, this._projectionUpdateFlag = xm.updateFlag, this._viewMatrix = mm, t … [truncated]
```

#### 483. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9297-L9309` → after: `L30497-L30498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30497-L30498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30497-L30498) · [Before (L9297-L9309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9297-L9309)

```diff
- 
-       function am(Um, Am, Dm) {
-         let Pm, Lm, Fm, hm;
-         const am = xm();
-         Um === Hm.body ? (Pm = mm, Lm = mm.scrollX || mm.pageXOffset, Fm = mm.scrollY || mm.pageYOffset, hm = dm.scroll) : (Pm = Um, Lm = Um.scrollLeft, Fm = Um.scrollTop, hm = Bm), bm({
-           scrollable: Pm,
-           method: hm,
-           startTime: am,
-           startX: Lm,
-           startY: Fm,
-           x: Am,
-           y: Dm
-         })
+       getSceneUniformBuffer() {
+         return this._multiviewSceneUboIsActive && this._multiviewSceneUbo ? this._multiviewSceneUbo : this._sceneUbo
```

#### 484. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9311-L9346` → after: `L30500-L30503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30500-L30503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30500-L30503) · [Before (L9311-L9346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9311-L9346)

```diff
-       mm.scroll = mm.scrollTo = function() {
-         void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? am.call(mm, Hm.body, void 0 !== arguments[0].left ? ~~arguments[0].left : mm.scrollX || mm.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : mm.scrollY || mm.pageYOffset) : dm.scroll.call(mm, void 0 !== a … [truncated]
-       }, mm.scrollBy = function() {
-         void 0 !== arguments[0] && (Pm(arguments[0]) ? dm.scrollBy.call(mm, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : am.ca … [truncated]
-       }, Um.prototype.scroll = Um.prototype.scrollTo = function() {
-         if (void 0 === arguments[0]) return;
-         if (!0 === Pm(arguments[0])) {
-           if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
-           return void dm.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop … [truncated]
-         }
-         const mm = arguments[0].left,
-           Hm = arguments[0].top;
-         am.call(this, this, "undefined" === typeof mm ? this.scrollLeft : ~~mm, "undefined" === typeof Hm ? this.scrollTop : ~~Hm)
-       }, Um.prototype.scrollBy = function() {
-         void 0 !== arguments[0] && (!0 !== Pm(arguments[0]) ? this.scroll({
-           left: ~~arguments[0].left + this.scrollLeft,
- ... (20 more removed lines; see GitHub link above)
+       createSceneUniformBuffer(mm, xm) {
+         const Qm = "boolean" === typeof xm ? xm : xm?.trackUBOsInFrame,
+           am = new em.c(this._engine, void 0, !1, mm ?? "xx", void 0, Qm);
+         return am.addUniform("viewProjection", 16), am.addUniform("view", 16), am.addUniform("projection", 16), am.addUniform("vEyePosition", 4), am.addUniform("inverseProjection", 16), am
```

#### 485. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9348-L9368` → after: `L30505-L30506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30505-L30506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30505-L30506) · [Before (L9348-L9368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9348-L9368)

```diff
-     }
-     ZB.addCustomEvent = (mm, Hm) => {
-       if (!tB) throw new Error("please add custom event after start recording");
-       cB({
-         type: ZD.Custom,
-         data: {
-           tag: mm,
-           payload: Hm
-         }
-       })
-     }, ZB.freezePage = () => {
-       WD.forEach((mm => mm.freeze()))
-     }, ZB.takeFullSnapshot = mm => {
-       if (!tB) throw new Error("please take full snapshot after start recording");
-       vB(mm)
-     }, ZB.mirror = jB;
- ... (5 more removed lines; see GitHub link above)
+       setSceneUniformBuffer(mm) {
+         this._sceneUbo = mm, this._viewUpdateFlag = -1, this._projectionUpdateFlag = -1
```

#### 486. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9370-L9377` → after: `L30508-L30509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30508-L30509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30508-L30509) · [Before (L9370-L9377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9370-L9377)

```diff
-       addAction(mm) {
-         const Hm = !0 === this.raf;
-         if (!this.actions.length || this.actions[this.actions.length - 1].delay <= mm.delay) this.actions.push(mm);
-         else {
-           const Hm = this.findActionIndex(mm);
-           this.actions.splice(Hm, 0, mm)
-         }
-         Hm && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
+       get floatingOriginMode() {
+         return void 0 !== this._floatingOriginScene
```

#### 487. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9379-L9380` → after: `L30511-L30512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30511-L30512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30511-L30512) · [Before (L9379-L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9379-L9380)

```diff
-       start() {
-         this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
+       get floatingOriginOffset() {
+         return this.floatingOriginMode ? this._eyePosition : Km.n.ZeroReadOnly
```

#### 488. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9382-L9383` → after: `L30514-L30515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30514-L30515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30514-L30515) · [Before (L9382-L9383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9382-L9383)

```diff
-       updateLiveTime() {
-         !0 === this.raf && this.rafCheck()
+       getUniqueId() {
+         return zm.UniqueId
```

#### 489. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9385-L9390` → after: `L30517-L30523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30517-L30523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30517-L30523) · [Before (L9385-L9390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9385-L9390)

```diff
-       rafCheck() {
-         const mm = performance.now();
-         for (this.timeOffset += (mm - this.lastTimestamp) * this.speed, this.lastTimestamp = mm; this.actions.length;) {
-           const mm = this.actions[0];
-           if (!(this.timeOffset >= mm.delay)) break;
-           this.actions.shift(), mm.doAction()
+       addMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this._blockEntityCollection && (this.meshes.push(mm), mm._resyncLightSources(), mm.parent || mm._addToSceneRootNodes(), Xm.b.SetImmediate((() => {
+             this.onNewMeshAddedObservable.notifyObservers(mm)
+           })), xm)) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.addMesh(mm)
```

#### 490. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9397-L9398` → after: `L30526-L30533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30526-L30533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30526-L30533) · [Before (L9397-L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9397-L9398)

```diff
-       setSpeed(mm) {
-         this.speed = mm
+       removeMesh(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = this.meshes.indexOf(mm);
+         if (-1 !== Qm && (this.meshes.splice(Qm, 1), mm.parent || mm._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(mm), this.onMeshRemovedObservable.notifyObservers(mm), xm) {
+           const xm = mm.getChildMeshes();
+           for (const mm of xm) this.removeMesh(mm)
+         }
+         return Qm
```

#### 491. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9400-L9401` → after: `L30535-L30536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30535-L30536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30535-L30536) · [Before (L9400-L9401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9400-L9401)

```diff
-       isActive() {
-         return null !== this.raf
+       addTransformNode(mm) {
+         this._blockEntityCollection || mm.Vxm() === this && -1 !== mm._indexInSceneTransformNodesArray || (mm._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(mm), mm.parent || mm._addToSceneRootNodes(), this.onNewTransformNodeAddedObservabl … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9403-L9411` → after: `L30538-L30543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30538-L30543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30538-L30543) · [Before (L9403-L9411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9403-L9411)

```diff
-       findActionIndex(mm) {
-         let Hm = 0,
-           Um = this.actions.length - 1;
-         for (; Hm <= Um;) {
-           const dm = Math.floor((Hm + Um) / 2);
-           if (this.actions[dm].delay < mm.delay) Hm = dm + 1;
-           else {
-             if (!(this.actions[dm].delay > mm.delay)) return dm + 1;
-             Um = dm - 1
+       removeTransformNode(mm) {
+         const xm = mm._indexInSceneTransformNodesArray;
+         if (-1 !== xm) {
+           if (xm !== this.transformNodes.length - 1) {
+             const mm = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[xm] = mm, mm._indexInSceneTransformNodesArray = xm
```

#### 493. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9414` → after: `L30547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30547) · [Before (L9414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9414)

```diff
-         return Hm
+         return this.onTransformNodeRemovedObservable.notifyObservers(mm), xm
```

#### 494. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9416-L9422` → after: `L30549-L30551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30549-L30551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30549-L30551) · [Before (L9416-L9422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9416-L9422)

```diff
-     }
- 
-     function oB(mm, Hm) {
-       if (mm.type === ZD.IncrementalSnapshot && mm.data.source === CD.MouseMove && mm.data.positions && mm.data.positions.length) {
-         const Um = mm.data.positions[0].timeOffset,
-           dm = mm.timestamp + Um;
-         return mm.delay = dm - Hm, dm - Hm
+       removeSkeleton(mm) {
+         const xm = this.skeletons.indexOf(mm);
+         return -1 !== xm && (this.skeletons.splice(xm, 1), this.onSkeletonRemovedObservable.notifyObservers(mm), this._executeActiveContainerCleanup(this._activeSkeletons)), xm
```

#### 495. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9424-L9437` → after: `L30553-L30561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30553-L30561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30553-L30561) · [Before (L9424-L9437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9424-L9437)

```diff
-       return mm.delay = mm.timestamp - Hm, mm.delay
-     }
- 
-     function zB(mm, Hm) {
-       var Um = "function" == typeof Symbol && mm[Symbol.iterator];
-       if (!Um) return mm;
-       var dm, xm, Am = Um.call(mm),
-         Dm = [];
-       try {
-         for (;
-           (void 0 === Hm || Hm-- > 0) && !(dm = Am.next()).done;) Dm.push(dm.value)
-       } catch (Bm) {
-         xm = {
-           error: Bm
+       removeMorphTargetManager(mm) {
+         const xm = this.morphTargetManagers.indexOf(mm);
+         return -1 !== xm && this.morphTargetManagers.splice(xm, 1), xm
+       }
+       removeLight(mm) {
+         const xm = this.lights.indexOf(mm);
+         if (-1 !== xm) {
+           for (const xm of this.meshes) xm._removeLightSource(mm, !1);
+           this.lights.splice(xm, 1), this.sortLightsByPriority(), mm.parent || mm._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(mm)
```

#### 496. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9439-L9443` → after: `L30563-L30568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30563-L30568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30563-L30568) · [Before (L9439-L9443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9439-L9443)

```diff
-       } finally {
-         try {
-           dm && !dm.done && (Um = Am.return) && Um.call(Am)
-         } finally {
-           if (xm) throw xm.error
+         return xm
+       }
+       removeCamera(mm) {
+         const xm = this.cameras.indexOf(mm);
+         if (-1 !== xm && (this.cameras.splice(xm, 1), mm.parent || mm._removeFromSceneRootNodes()), this.activeCameras) {
+           const xm = this.activeCameras.indexOf(mm); - 1 !== xm && this.activeCameras.splice(xm, 1)
```

#### 497. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9446-L9461` → after: `L30572-L30574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30572-L30574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30572-L30574) · [Before (L9446-L9461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9446-L9461)

```diff
-       return Dm
-     }
-     var JB, uB;
-     (uB = JB || (JB = {}))[uB.NotStarted = 0] = "NotStarted", uB[uB.Running = 1] = "Running", uB[uB.Stopped = 2] = "Stopped";
-     var TB = {
-       type: "xstate.init"
-     };
- 
-     function eB(mm) {
-       return void 0 === mm ? [] : [].concat(mm)
-     }
- 
-     function SB(mm) {
-       return {
-         type: "xstate.assign",
-         assignment: mm
+       removeParticleSystem(mm) {
+         const xm = this.particleSystems.indexOf(mm);
+         return -1 !== xm && (this.particleSystems.splice(xm, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(mm), xm
```

#### 498. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9463-L9476` → after: `L30576-L30578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30576-L30578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30576-L30578) · [Before (L9463-L9476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9463-L9476)

```diff
-     }
- 
-     function rB(mm, Hm) {
-       return "string" == typeof(mm = "string" == typeof mm && Hm && Hm[mm] ? Hm[mm] : mm) ? {
-         type: mm
-       } : "function" == typeof mm ? {
-         type: mm.name,
-         exec: mm
-       } : mm
-     }
- 
-     function gB(mm) {
-       return function(Hm) {
-         return mm === Hm
+       removeAnimation(mm) {
+         const xm = this.animations.indexOf(mm);
+         return -1 !== xm && this.animations.splice(xm, 1), xm
```

#### 499. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9478-L9492` → after: `L30580-L30583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30580-L30583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30580-L30583) · [Before (L9478-L9492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9478-L9492)

```diff
-     }
- 
-     function yB(mm) {
-       return "string" == typeof mm ? {
-         type: mm
-       } : mm
-     }
- 
-     function EB(mm, Hm) {
-       return {
-         value: mm,
-         context: Hm,
-         actions: [],
-         changed: !1,
-         matches: gB(mm)
+       stopAnimation(mm, xm, Qm) {}
+       removeAnimationGroup(mm) {
+         const xm = this.animationGroups.indexOf(mm);
+         return -1 !== xm && this.animationGroups.splice(xm, 1), this.onAnimationGroupRemovedObservable.notifyObservers(mm), xm
```

#### 500. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9494-L9719` → after: `L30585-L30594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30585-L30594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30585-L30594) · [Before (L9494-L9719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9494-L9719)

```diff
-     }
- 
-     function VB(mm, Hm, Um) {
-       var dm = Hm,
-         xm = !1;
-       return [mm.filter((function(mm) {
-         if ("xstate.assign" === mm.type) {
-           xm = !0;
-           var Hm = Object.assign({}, dm);
-           return "function" == typeof mm.assignment ? Hm = mm.assignment(dm, Um) : Object.keys(mm.assignment).forEach((function(xm) {
-             Hm[xm] = "function" == typeof mm.assignment[xm] ? mm.assignment[xm](dm, Um) : mm.assignment[xm]
-           })), dm = Hm, !1
-         }
-         return !0
-       })), dm, xm]
-     }
- ... (210 more removed lines; see GitHub link above)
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

#### 501. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9722-L9811` → after: `L30598-L30629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30598-L30629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30598-L30629) · [Before (L9722-L9811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9722-L9811)

```diff
-       }, {
-         actions: {
-           castEvent: SB({
-             lastPlayedEvent: (mm, Hm) => "CAST_EVENT" === Hm.type ? Hm.payload.event : mm.lastPlayedEvent
-           }),
-           recordTimeOffset: SB(((mm, Hm) => {
-             let Um = mm.timeOffset;
-             return "payload" in Hm && "timeOffset" in Hm.payload && (Um = Hm.payload.timeOffset), {
-               ...mm,
-               timeOffset: Um,
-               baselineTime: mm.events[0].timestamp + Um
-             }
-           })),
-           play(mm) {
-             var Hm;
-             const {
- ... (74 more removed lines; see GitHub link above)
+         return this.onMaterialRemovedObservable.notifyObservers(mm), xm
+       }
+       removeActionManager(mm) {
+         const xm = this.actionManagers.indexOf(mm);
+         return -1 !== xm && this.actionManagers.splice(xm, 1), xm
+       }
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
+ ... (16 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9814-L9867` → after: `L30632-L30726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30632-L30726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30632-L30726) · [Before (L9814-L9867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9814-L9867)

```diff
-       }))
-     }
-     const wB = new Map;
- 
-     function YB(mm, Hm) {
-       let Um = wB.get(mm);
-       return Um || (Um = new Map, wB.set(mm, Um)), Um.has(Hm) || Um.set(Hm, []), Um.get(Hm)
-     }
- 
-     function iB(mm, Hm, Um) {
-       return async dm => {
-         if (dm && "object" === typeof dm && "rr_type" in dm) {
-           if (Um && (Um.isUnchanged = !1), "ImageBitmap" === dm.rr_type && "args" in dm) {
-             const xm = await iB(mm, Hm, Um)(dm.args);
-             return await createImageBitmap.apply(null, xm)
-           }
- ... (38 more removed lines; see GitHub link above)
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(Cm.c.CompareLightsPriority)
+       }
+       addCamera(mm) {
+         this._blockEntityCollection || (this.cameras.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(mm)
+         })), mm.parent || mm._addToSceneRootNodes())
+       }
+       addSkeleton(mm) {
+         this._blockEntityCollection || (this.skeletons.push(mm), Xm.b.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(mm)
+         })))
+       }
+       addParticleSystem(mm) {
+         this._blockEntityCollection || (this.particleSystems.push(mm), Xm.b.SetImmediate((() => {
+ ... (79 more added lines; see GitHub link above)
```

#### 503. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9869-L9870` → after: `L30728-L30784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30728-L30784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30728-L30784) · [Before (L9869-L9870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9869-L9870)

```diff
-         } else if (Array.isArray(dm)) {
-           return await Promise.all(dm.map(iB(mm, Hm, Um)))
+         return null
+       }
+       getMaterialByUniqueID(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(mm, xm)
+       }
+       getMaterialByUniqueId(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(xm, (xm => xm.uniqueId === mm))
+       }
+       getMaterialById(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(xm, (xm => xm.id === mm))
+       }
+       getMaterialByName(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (41 more added lines; see GitHub link above)
```

#### 504. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9872` → after: `L30786-L30804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30786-L30804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30786-L30804) · [Before (L9872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9872)

```diff
-         return dm
+         return null
+       }
+       getBoneByName(mm) {
+         for (let xm = 0; xm < this.skeletons.length; xm++) {
+           const Qm = this.skeletons[xm];
+           for (let xm = 0; xm < Qm.bones.length; xm++)
+             if (Qm.bones[xm].name === mm) return Qm.bones[xm]
+         }
+         return null
+       }
+       getLightByName(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].name === mm) return this.lights[xm];
+         return null
+       }
+       getLightById(mm) {
+ ... (3 more added lines; see GitHub link above)
```

#### 505. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L9874-L9906` → after: `L30806-L30809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR30806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L30806-L30809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/340.js#L30806-L30809) · [Before (L9874-L9906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/340.js#L9874-L9906)

```diff
-     }
-     const mP = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
-     async function HP(mm) {
-       let {
-         mutation: Hm,
-         target: Um,
-         type: dm,
-         imageMap: xm,
-         errorHandler: Am
-       } = mm;
-       try {
-         const mm = function(mm, Hm) {
-           try {
-             return Hm === zD.WebGL ? mm.getContext("webgl") || mm.getContext("experimental-webgl") : mm.getContext("webgl2")
-           } catch (Um) {
-             return null
- ... (17 more removed lines; see GitHub link above)
+       getLightByUniqueId(mm) {
+         for (let xm = 0; xm < this.lights.length; xm++)
+           if (this.lights[xm].uniqueId === mm) return this.lights[xm];
+         return null
```
