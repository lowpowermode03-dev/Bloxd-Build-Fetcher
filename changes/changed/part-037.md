# Changed — Bundle Modifications Report (Part 037 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `37 / 199` (**283** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 036](part-036.md) · [Part 038 →](part-038.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (208 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 86. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14676-L14705` → after: `L642-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L642-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L642-L672) · [Before (L14676-L14705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14676-L14705)

```diff
-       next() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this.move(1, II)
-       }
-       prev() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this.move(-1, II)
-       }
-       moveTo(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         for (;
-           (this.from == this.to || (LI < 1 ? this.from >= II : this.from > II) || (LI > -1 ? this.to <= II : this.to < II)) && this.parent(););
-         for (; this.enterChild(1, II, LI););
-         return this
-       }
-       get node() {
- ... (14 more removed lines; see GitHub link above)
+       static of (VV, GV, FV) {
+         let kV = [],
+           iV = [],
+           lV = 0,
+           fV = null;
+ 
+         function KV() {
+           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !kV.length) return;
+           lV < GV && UV(kV, GV - lV, -1);
+           let VV = new CV(kV, iV);
+           fV = fV ? fV.compose(VV.map(fV)) : VV, kV = [], iV = [], lV = 0
+         }
+         return function VV(yV) {
+           if (Array.isArray(yV))
+             for (let GV of yV) VV(GV);
+           else if (yV instanceof CV) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14707-L14708` → after: `L674-L675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L674-L675) · [Before (L14707-L14708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14707-L14708)

```diff
-       get tree() {
-         return this.buffer ? null : this._tree._tree
+       static empty(VV) {
+         return new CV(VV ? [VV, -1] : [], [])
```

#### 88. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14710-L14716` → after: `L677-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L677-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L677-L689) · [Before (L14710-L14716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14710-L14716)

```diff
-       iterate(II, LI) {
-         for (let eI = 0;;) {
-           let AI = !1;
-           if (this.type.isAnonymous || !1 !== II(this)) {
-             if (this.firstChild()) {
-               eI++;
-               continue
+       static fromJSON(VV) {
+         if (!Array.isArray(VV)) throw new RangeError("Invalid JSON representation of ChangeSet");
+         let GV = [],
+           FV = [];
+         for (let kV = 0; kV < VV.length; kV++) {
+           let iV = VV[kV];
+           if ("number" == typeof iV) GV.push(iV, -1);
+           else {
+             if (!Array.isArray(iV) || "number" != typeof iV[0] || iV.some(((VV, GV) => GV && "string" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeSet");
+             if (1 == iV.length) GV.push(iV[0], 0);
+             else {
+               for (; FV.length < kV;) FV.push(RV.empty);
+               FV[kV] = RV.of(iV.slice(1)), GV.push(iV[0], FV[kV].length)
```

#### 89. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14727-L14742` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L695-L696) · [Before (L14727-L14742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14727-L14742)

```diff
-       matchContext(II) {
-         if (!this.buffer) return CI(this.node.parent, II);
-         let {
-           buffer: LI
-         } = this.buffer, {
-           types: eI
-         } = LI.set;
-         for (let AI = II.length - 1, XI = this.stack.length - 1; AI >= 0; XI--) {
-           if (XI < 0) return CI(this._tree, II, AI);
-           let aI = eI[LI.buffer[this.stack[XI]]];
-           if (!aI.isAnonymous) {
-             if (II[AI] && II[AI] != aI.name) return !1;
-             AI--
-           }
-         }
-         return !0
+       static createSet(VV, GV) {
+         return new CV(VV, GV)
```

#### 90. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14746-L14747` → after: `L700-L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L700-L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L700-L730) · [Before (L14746-L14747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14746-L14747)

```diff
-     function FI(II) {
-       return II.children.some((II => II instanceof JI || !II.type.isAnonymous || FI(II)))
+     function UV(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       if (0 == GV && FV <= 0) return;
+       let iV = VV.length - 2;
+       iV >= 0 && FV <= 0 && FV == VV[iV + 1] ? VV[iV] += GV : iV >= 0 && 0 == GV && 0 == VV[iV] ? VV[iV + 1] += FV : kV ? (VV[iV] += GV, VV[iV + 1] += FV) : VV.push(GV, FV)
+     }
+ 
+     function JV(VV, GV, FV) {
+       if (0 == FV.length) return;
+       let kV = GV.length - 2 >> 1;
+       if (kV < VV.length) VV[VV.length - 1] = VV[VV.length - 1].append(FV);
+       else {
+         for (; VV.length < kV;) VV.push(RV.empty);
+         VV.push(FV)
+       }
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14751-L14759` → after: `L733-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L733-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L733-L770) · [Before (L14751-L14759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14751-L14759)

```diff
-     function nI(II, LI) {
-       if (!II.isAnonymous || LI instanceof JI || LI.type != II) return 1;
-       let eI = lI.get(LI);
-       if (null == eI) {
-         eI = 1;
-         for (let AI of LI.children) {
-           if (AI.type != II || !(AI instanceof vI)) {
-             eI = 1;
-             break
+     function uV(VV, GV, FV) {
+       let kV = [],
+         iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
+         lV = new ZV(VV),
+         fV = new ZV(GV),
+         KV = 0;
+       for (let yV = -1;;) {
+         if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
+         if (lV.done && fV.len || fV.done && lV.len) throw new Error("Mismatched change set lengths");
+         if (-1 == lV.ins && -1 == fV.ins) {
+           let VV = Math.min(lV.len, fV.len);
+           UV(kV, VV, -1), lV.forward(VV), fV.forward(VV)
+         } else if (fV.ins >= 0 && (lV.ins < 0 || yV == lV.i || 0 == lV.off && (fV.len < lV.len || fV.len == lV.len && !FV))) {
+           let VV = fV.len;
+           for (UV(kV, fV.ins, -1); VV;) {
+             if (++KV > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
+ ... (22 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14768-L14793` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L776-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L776-L795) · [Before (L14768-L14793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14768-L14793)

```diff
-     function DI(II, LI, eI, AI, XI, aI, KI, SI, fI) {
-       let GI = 0;
-       for (let HI = AI; HI < XI; HI++) GI += nI(II, LI[HI]);
-       let uI = Math.ceil(1.5 * GI / 8),
-         yI = [],
-         TI = [];
-       return function LI(eI, AI, XI, KI, SI) {
-         for (let GI = XI; GI < KI;) {
-           let XI = GI,
-             HI = AI[GI],
-             vI = nI(II, eI[GI]);
-           for (GI++; GI < KI; GI++) {
-             let LI = nI(II, eI[GI]);
-             if (vI + LI >= uI) break;
-             vI += LI
-           }
- ... (10 more removed lines; see GitHub link above)
+     function rV(VV, GV) {
+       let FV = [],
+         kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
+         iV = new ZV(VV),
+         lV = new ZV(GV),
+         fV = 0;
+       for (let KV = !1;;) {
+         if (++fV > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
+         if (iV.done && lV.done) return kV ? CV.createSet(FV, kV) : DV.create(FV);
+         if (0 == iV.ins) UV(FV, iV.len, 0, KV), iV.next();
+         else if (0 != lV.len || lV.done) {
+           if (iV.done || lV.done) throw new Error("Mismatched change set lengths");
+           {
+             let VV = Math.min(iV.len2, lV.len),
+               GV = FV.length;
+             if (-1 == iV.ins) {
+ ... (4 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14795-L14797` → after: `L797-L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L797-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L797-L798) · [Before (L14795-L14797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14795-L14797)

```diff
-           TI.push(HI + SI - aI)
-         }
-       }(LI, eI, AI, XI, 0), (SI || fI)(yI, TI, KI)
+         } else UV(FV, 0, lV.ins, KV), kV && JV(kV, FV, lV.text), lV.next()
+       }
```

#### 94. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14800-L14801` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L801-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L801-L802) · [Before (L14800-L14801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14800-L14801)

```diff
-       constructor() {
-         this.map = new WeakMap
+       constructor(VV) {
+         this.set = VV, this.i = 0, this.next()
```

#### 95. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14803-L14805` → after: `L804-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L804-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L804-L808) · [Before (L14803-L14805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14803-L14805)

```diff
-       setBuffer(II, LI, eI) {
-         let AI = this.map.get(II);
-         AI || this.map.set(II, AI = new Map), AI.set(LI, eI)
+       next() {
+         let {
+           sections: VV
+         } = this.set;
+         this.i < VV.length ? (this.len = VV[this.i++], this.ins = VV[this.i++]) : (this.len = 0, this.ins = -2), this.off = 0
```

#### 96. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14807-L14809` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L810-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L810-L811) · [Before (L14807-L14809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14807-L14809)

```diff
-       getBuffer(II, LI) {
-         let eI = this.map.get(II);
-         return eI && eI.get(LI)
+       get done() {
+         return -2 == this.ins
```

#### 97. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14811-L14812` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L813-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L813-L814) · [Before (L14811-L14812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14811-L14812)

```diff
-       set(II, LI) {
-         II instanceof mI ? this.setBuffer(II.context.buffer, II.index, LI) : II instanceof zI && this.map.set(II.tree, LI)
+       get len2() {
+         return this.ins < 0 ? this.len : this.ins
```

#### 98. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14814-L14815` → after: `L816-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L816-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L816-L826) · [Before (L14814-L14815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14814-L14815)

```diff
-       get(II) {
-         return II instanceof mI ? this.getBuffer(II.context.buffer, II.index) : II instanceof zI ? this.map.get(II.tree) : void 0
+       get text() {
+         let {
+           inserted: VV
+         } = this.set, GV = this.i - 2 >> 1;
+         return GV >= VV.length ? RV.empty : VV[GV]
+       }
+       textBit(VV) {
+         let {
+           inserted: GV
+         } = this.set, FV = this.i - 2 >> 1;
+         return FV >= GV.length && !VV ? RV.empty : GV[FV].slice(this.off, null == VV ? void 0 : this.off + VV)
```

#### 99. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14817-L14818` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L828-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L828-L829) · [Before (L14817-L14818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14817-L14818)

```diff
-       cursorSet(II, LI) {
-         II.buffer ? this.setBuffer(II.buffer.buffer, II.index, LI) : this.map.set(II.tree, LI)
+       forward(VV) {
+         VV == this.len ? this.next() : (this.len -= VV, this.off += VV)
```

#### 100. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14820-L14821` → after: `L831-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L831-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L831-L832) · [Before (L14820-L14821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14820-L14821)

```diff
-       cursorGet(II) {
-         return II.buffer ? this.getBuffer(II.buffer.buffer, II.index) : this.map.get(II.tree)
+       forward2(VV) {
+         -1 == this.ins ? this.forward(VV) : VV == this.ins ? this.next() : (this.ins -= VV, this.off += VV)
```

#### 101. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14825-L14828` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L836-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L836-L837) · [Before (L14825-L14828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14825-L14828)

```diff
-       constructor(II, LI, eI, AI) {
-         let XI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           aI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         this.from = II, this.to = LI, this.tree = eI, this.offset = AI, this.open = (XI ? 1 : 0) | (aI ? 2 : 0)
+       constructor(VV, GV, FV) {
+         this.from = VV, this.to = GV, this.flags = FV
```

#### 102. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14830-L14831` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L839-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L839-L840) · [Before (L14830-L14831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14830-L14831)

```diff
-       get openStart() {
-         return (1 & this.open) > 0
+       get anchor() {
+         return 32 & this.flags ? this.to : this.from
```

#### 103. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14833-L14834` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L842-L843) · [Before (L14833-L14834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14833-L14834)

```diff
-       get openEnd() {
-         return (2 & this.open) > 0
+       get head() {
+         return 32 & this.flags ? this.from : this.to
```

#### 104. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14836-L14841` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L845-L846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L845-L846) · [Before (L14836-L14841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14836-L14841)

```diff
-       static addTree(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
-           eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           AI = [new MI(0, II.length, II, 0, !1, eI)];
-         for (let XI of LI) XI.to > II.length && AI.push(XI);
-         return AI
+       get empty() {
+         return this.from == this.to
```

#### 105. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14843-L14866` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L848-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L848-L849) · [Before (L14843-L14866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14843-L14866)

```diff
-       static applyChanges(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
-         if (!LI.length) return II;
-         let AI = [],
-           XI = 1,
-           aI = II.length ? II[0] : null;
-         for (let KI = 0, SI = 0, fI = 0;; KI++) {
-           let GI = KI < LI.length ? LI[KI] : null,
-             uI = GI ? GI.fromA : 1e9;
-           if (uI - SI >= eI)
-             for (; aI && aI.from < uI;) {
-               let LI = aI;
-               if (SI >= LI.from || uI <= LI.to || fI) {
-                 let II = Math.max(LI.from, SI) - fI,
-                   eI = Math.min(LI.to, uI) - fI;
-                 LI = II >= eI ? null : new MI(II, eI, LI.tree, LI.offset + fI, KI > 0, !!GI)
- ... (8 more removed lines; see GitHub link above)
+       get assoc() {
+         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
```

#### 106. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14868-L14871` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L851-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L851-L853) · [Before (L14868-L14871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14868-L14871)

```diff
-     }
-     class NI {
-       startParse(II, LI, eI) {
-         return "string" == typeof II && (II = new ZI(II)), eI = eI ? eI.length ? eI.map((II => new aI(II.from, II.to))) : [new aI(0, 0)] : [new aI(0, II.length)], this.createParse(II, LI || [], eI)
+       get bidiLevel() {
+         let VV = 7 & this.flags;
+         return 7 == VV ? null : VV
```

#### 107. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14873-L14878` → after: `L855-L857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L855-L857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L855-L857) · [Before (L14873-L14878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14873-L14878)

```diff
-       parse(II, LI, eI) {
-         let AI = this.startParse(II, LI, eI);
-         for (;;) {
-           let II = AI.advance();
-           if (II) return II
-         }
+       get goalColumn() {
+         let VV = this.flags >> 6;
+         return 16777215 == VV ? void 0 : VV
```

#### 108. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14880-L14883` → after: `L859-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L859-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L859-L861) · [Before (L14880-L14883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14880-L14883)

```diff
-     }
-     class ZI {
-       constructor(II) {
-         this.string = II
+       map(VV) {
+         let GV, FV, kV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return this.empty ? GV = FV = VV.mapPos(this.from, kV) : (GV = VV.mapPos(this.from, 1), FV = VV.mapPos(this.to, -1)), GV == this.from && FV == this.to ? this : new WV(GV, FV, this.flags)
```

#### 109. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14885-L14886` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L863-L868) · [Before (L14885-L14886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14885-L14886)

```diff
-       get length() {
-         return this.string.length
+       extend(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (VV <= this.anchor && GV >= this.anchor) return vV.range(VV, GV, void 0, void 0, FV);
+         let kV = Math.abs(VV - this.anchor) > Math.abs(GV - this.anchor) ? VV : GV;
+         return vV.range(this.anchor, kV, void 0, void 0, FV)
```

#### 110. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14888-L14889` → after: `L870-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L870-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L870-L872) · [Before (L14888-L14889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14888-L14889)

```diff
-       chunk(II) {
-         return this.string.slice(II)
+       eq(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.anchor == VV.anchor && this.head == VV.head && this.goalColumn == VV.goalColumn && (!GV || !this.empty || this.assoc == VV.assoc)
```

#### 111. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14891-L14892` → after: `L874-L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L874-L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L874-L882) · [Before (L14891-L14892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14891-L14892)

```diff
-       get lineChunks() {
-         return !1
+       toJSON() {
+         return {
+           anchor: this.anchor,
+           head: this.head
+         }
+       }
+       static fromJSON(VV) {
+         if (!VV || "number" != typeof VV.anchor || "number" != typeof VV.head) throw new RangeError("Invalid JSON representation for SelectionRange");
+         return vV.range(VV.anchor, VV.head)
```

#### 112. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14894-L14895` → after: `L884-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L884-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L884-L885) · [Before (L14894-L14895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14894-L14895)

```diff
-       read(II, LI) {
-         return this.string.slice(II, LI)
+       static create(VV, GV, FV) {
+         return new WV(VV, GV, FV)
```

#### 113. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14912-L14913` → after: `L889-L890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L889-L890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L889-L890) · [Before (L14912-L14913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14912-L14913)

```diff
-       constructor(II, LI, eI, AI) {
-         this.name = II, this.set = LI, this.base = eI, this.modified = AI, this.id = XI++
+       constructor(VV, GV) {
+         this.ranges = VV, this.mainIndex = GV
```

#### 114. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14915-L14920` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L892-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L892-L894) · [Before (L14915-L14920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14915-L14920)

```diff
-       toString() {
-         let {
-           name: II
-         } = this;
-         for (let LI of this.modified) LI.name && (II = `${LI.name}(${II})`);
-         return II
+       map(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
+         return VV.empty ? this : vV.create(this.ranges.map((FV => FV.map(VV, GV))), this.mainIndex)
```

#### 115. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14922-L14928` → after: `L896-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L896-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L896-L901) · [Before (L14922-L14928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14922-L14928)

```diff
-       static define(II, LI) {
-         let eI = "string" == typeof II ? II : "?";
-         if (II instanceof aI && (LI = II), null === LI || void 0 === LI ? void 0 : LI.base) throw new Error("Can not derive from a modified tag");
-         let AI = new aI(eI, [], null, []);
-         if (AI.set.push(AI), LI)
-           for (let XI of LI.set) AI.set.push(XI);
-         return AI
+       eq(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.ranges.length != VV.ranges.length || this.mainIndex != VV.mainIndex) return !1;
+         for (let FV = 0; FV < this.ranges.length; FV++)
+           if (!this.ranges[FV].eq(VV.ranges[FV], GV)) return !1;
+         return !0
```

#### 116. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14930-L14932` → after: `L903-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L903-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L903-L904) · [Before (L14930-L14932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14930-L14932)

```diff
-       static defineModifier(II) {
-         let LI = new SI(II);
-         return II => II.modified.indexOf(LI) > -1 ? II : SI.get(II.base || II, II.modified.concat(LI).sort(((II, LI) => II.id - LI.id)))
+       get main() {
+         return this.ranges[this.mainIndex]
```

#### 117. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14934-L14938` → after: `L906-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L906-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L906-L907) · [Before (L14934-L14938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14934-L14938)

```diff
-     }
-     let KI = 0;
-     class SI {
-       constructor(II) {
-         this.name = II, this.instances = [], this.id = KI++
+       asSingle() {
+         return 1 == this.ranges.length ? this : new vV([this.main], 0)
```

#### 118. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14940-L14961` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L909-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L909-L911) · [Before (L14940-L14961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14940-L14961)

```diff
-       static get(II, LI) {
-         if (!LI.length) return II;
-         let eI = LI[0].instances.find((eI => {
-           return eI.base == II && (AI = LI, XI = eI.modified, AI.length == XI.length && AI.every(((II, LI) => II == XI[LI])));
-           var AI, XI
-         }));
-         if (eI) return eI;
-         let AI = [],
-           XI = new aI(II.name, AI, II, LI);
-         for (let aI of LI) aI.instances.push(XI);
-         let KI = function(II) {
-           let LI = [
-             []
-           ];
-           for (let eI = 0; eI < II.length; eI++)
-             for (let AI = 0, XI = LI.length; AI < XI; AI++) LI.push(LI[AI].concat(II[eI]));
- ... (6 more removed lines; see GitHub link above)
+       addRange(VV) {
+         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return vV.create([VV].concat(this.ranges), GV ? 0 : this.mainIndex + 1)
```

#### 119. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14963-L14996` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L913-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L913-L916) · [Before (L14963-L14996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14963-L14996)

```diff
-     }
- 
-     function fI(II) {
-       let LI = Object.create(null);
-       for (let eI in II) {
-         let AI = II[eI];
-         Array.isArray(AI) || (AI = [AI]);
-         for (let II of eI.split(" "))
-           if (II) {
-             let eI = [],
-               XI = 2,
-               aI = II;
-             for (let LI = 0;;) {
-               if ("..." == aI && LI > 0 && LI + 3 == II.length) {
-                 XI = 1;
-                 break
- ... (18 more removed lines; see GitHub link above)
+       replaceRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
+           FV = this.ranges.slice();
+         return FV[GV] = VV, vV.create(FV, this.mainIndex)
```

#### 120. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14998-L15006` → after: `L918-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L918-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L918-L921) · [Before (L14998-L15006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14998-L15006)

```diff
-       return GI.add(LI)
-     }
-     const GI = new AI.i({
-       combine(II, LI) {
-         let eI, AI, XI;
-         for (; II || LI;) {
-           if (!II || LI && II.depth >= LI.depth ? (XI = LI, LI = LI.next) : (XI = II, II = II.next), eI && eI.mode == XI.mode && !XI.context && !eI.context) continue;
-           let aI = new uI(XI.tags, XI.mode, XI.context);
-           eI ? eI.next = aI : AI = aI, eI = aI
+       toJSON() {
+         return {
+           ranges: this.ranges.map((VV => VV.toJSON())),
+           main: this.mainIndex
```

#### 121. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15010-L15013` → after: `L924-L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L924-L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L924-L926) · [Before (L15010-L15013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15010-L15013)

```diff
-     });
-     class uI {
-       constructor(II, LI, eI, AI) {
-         this.tags = II, this.mode = LI, this.context = eI, this.next = AI
+       static fromJSON(VV) {
+         if (!VV || !Array.isArray(VV.ranges) || "number" != typeof VV.main || VV.main >= VV.ranges.length) throw new RangeError("Invalid JSON representation for EditorSelection");
+         return new vV(VV.ranges.map((VV => WV.fromJSON(VV))), VV.main)
```

#### 122. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15015-L15016` → after: `L928-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L928-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L928-L940) · [Before (L15015-L15016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15015-L15016)

```diff
-       get opaque() {
-         return 0 == this.mode
+       static single(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
+         return new vV([vV.range(VV, GV)], 0)
+       }
+       static create(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (0 == VV.length) throw new RangeError("A selection needs at least one range");
+         for (let FV = 0, kV = 0; kV < VV.length; kV++) {
+           let iV = VV[kV];
+           if (iV.empty ? iV.from <= FV : iV.from < FV) return vV.normalized(VV.slice(), GV);
+           FV = iV.to
+         }
+         return new vV(VV, GV)
```

#### 123. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15018-L15019` → after: `L942-L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L942-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L942-L946) · [Before (L15018-L15019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15018-L15019)

```diff
-       get inherit() {
-         return 1 == this.mode
+       static cursor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FV = arguments.length > 2 ? arguments[2] : void 0,
+           kV = arguments.length > 3 ? arguments[3] : void 0;
+         return WV.create(VV, VV, (0 == GV ? 0 : GV < 0 ? 8 : 16) | (null == FV ? 7 : Math.min(6, FV)) | (null !== kV && void 0 !== kV ? kV : 16777215) << 6)
```

#### 124. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15021-L15022` → after: `L948-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L948-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L948-L950) · [Before (L15021-L15022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15021-L15022)

```diff
-       sort(II) {
-         return !II || II.depth < this.depth ? (this.next = II, this) : (II.next = this.sort(II.next), II)
+       static range(VV, GV, FV, kV, iV) {
+         let lV = (null !== FV && void 0 !== FV ? FV : 16777215) << 6 | (null == kV ? 7 : Math.min(6, kV));
+         return iV || VV == GV || (iV = GV < VV ? 1 : -1), GV < VV ? WV.create(GV, VV, 48 | lV) : WV.create(VV, GV, (iV ? iV < 0 ? 8 : 16 : 0) | lV)
```

#### 125. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15024-L15025` → after: `L952-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L952-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L952-L965) · [Before (L15024-L15025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15024-L15025)

```diff
-       get depth() {
-         return this.context ? this.context.length : 0
+       static normalized(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           FV = VV[GV];
+         VV.sort(((VV, GV) => VV.from - GV.from)), GV = VV.indexOf(FV);
+         for (let kV = 1; kV < VV.length; kV++) {
+           let FV = VV[kV],
+             iV = VV[kV - 1];
+           if (FV.empty ? FV.from <= iV.to : FV.from < iV.to) {
+             let lV = iV.from,
+               fV = Math.max(FV.to, iV.to);
+             kV <= GV && GV--, VV.splice(--kV, 2, FV.anchor > FV.head ? vV.range(fV, lV) : vV.range(lV, fV))
+           }
+         }
+         return new vV(VV, GV)
```

#### 126. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15030-L15052` → after: `L970-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L970-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L970-L997) · [Before (L15030-L15052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15030-L15052)

```diff
-       let eI = Object.create(null);
-       for (let aI of II)
-         if (Array.isArray(aI.tag))
-           for (let II of aI.tag) eI[II.id] = aI.class;
-         else eI[aI.tag.id] = aI.class;
-       let {
-         scope: AI,
-         all: XI = null
-       } = LI || {};
-       return {
-         style: II => {
-           let LI = XI;
-           for (let AI of II)
-             for (let II of AI.set) {
-               let AI = eI[II.id];
-               if (AI) {
- ... (7 more removed lines; see GitHub link above)
+       for (let FV of VV.ranges)
+         if (FV.to > GV) throw new RangeError("Selection points outside of document")
+     }
+     let PV = 0;
+     class HV {
+       constructor(VV, GV, FV, kV, iV) {
+         this.combine = VV, this.compareInput = GV, this.compare = FV, this.isStatic = kV, this.id = PV++, this.default = VV([]), this.extensions = "function" == typeof iV ? iV(this) : iV
+       }
+       get reader() {
+         return this
+       }
+       static define() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         return new HV(VV.combine || (VV => VV), VV.compareInput || ((VV, GV) => VV === GV), VV.compare || (VV.combine ? (VV, GV) => VV === GV : nV), !!VV.static, VV.enables)
+       }
+       of(VV) {
+ ... (12 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15056-L15060` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1001-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1001-L1002) · [Before (L15056-L15060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15056-L15060)

```diff
-     function TI(II, LI, eI) {
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.length,
-         aI = new HI(AI, Array.isArray(LI) ? LI : [LI], eI);
-       aI.highlightRange(II.cursor(), AI, XI, "", aI.highlighters), aI.flush(XI)
+     function nV(VV, GV) {
+       return VV == GV || VV.length == GV.length && VV.every(((VV, FV) => VV === GV[FV]))
```

#### 128. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15064-L15071` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1005-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1005-L1006) · [Before (L15064-L15071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15064-L15071)

```diff
-       constructor(II, LI, eI) {
-         this.at = II, this.highlighters = LI, this.span = eI, this.class = ""
-       }
-       startSpan(II, LI) {
-         LI != this.class && (this.flush(II), II > this.at && (this.at = II), this.class = LI)
-       }
-       flush(II) {
-         II > this.at && this.class && this.span(this.at, II, this.class)
+       constructor(VV, GV, FV, kV) {
+         this.dependencies = VV, this.facet = GV, this.type = FV, this.value = kV, this.id = PV++
```

#### 129. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15073-L15091` → after: `L1008-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1008-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1008-L1024) · [Before (L15073-L15091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15073-L15091)

```diff
-       highlightRange(II, LI, eI, XI, aI) {
-         let {
-           type: KI,
-           from: SI,
-           to: fI
-         } = II;
-         if (SI >= eI || fI <= LI) return;
-         KI.isTop && (aI = this.highlighters.filter((II => !II.scope || II.scope(KI))));
-         let yI = XI,
-           TI = function(II) {
-             let LI = II.type.prop(GI);
-             for (; LI && LI.context && !II.matchContext(LI.context);) LI = LI.next;
-             return LI || null
-           }(II) || uI.empty,
-           HI = function(II, LI) {
-             let eI = null;
- ... (3 more removed lines; see GitHub link above)
+       dynamicSlot(VV) {
+         var GV;
+         let FV = this.value,
+           kV = this.facet.compareInput,
+           iV = this.id,
+           lV = VV[iV] >> 1,
+           fV = 2 == this.type,
+           KV = !1,
+           yV = !1,
+           IV = [];
+         for (let dV of this.dependencies) "doc" == dV ? KV = !0 : "selection" == dV ? yV = !0 : 0 == (1 & (null !== (GV = VV[dV.id]) && void 0 !== GV ? GV : 1)) && IV.push(VV[dV.id]);
+         return {
+           create: VV => (VV.values[lV] = FV(VV), 1),
+           update(VV, GV) {
+             if (KV && GV.docChanged || yV && (GV.docChanged || GV.selection) || NV(VV, IV)) {
+               let GV = FV(VV);
+ ... (1 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15093-L15109` → after: `L1026-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1026-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1026-L1034) · [Before (L15093-L15109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15093-L15109)

```diff
-             return eI
-           }(aI, TI.tags);
-         if (HI && (yI && (yI += " "), yI += HI, 1 == TI.mode && (XI += (XI ? " " : "") + HI)), this.startSpan(Math.max(LI, SI), yI), TI.opaque) return;
-         let vI = II.tree && II.tree.prop(AI.i.mounted);
-         if (vI && vI.overlay) {
-           let AI = II.node.enter(vI.overlay[0].from + SI, 1),
-             KI = this.highlighters.filter((II => !II.scope || II.scope(vI.tree.type))),
-             GI = II.firstChild();
-           for (let uI = 0, TI = SI;; uI++) {
-             let HI = uI < vI.overlay.length ? vI.overlay[uI] : null,
-               cI = HI ? HI.from + SI : fI,
-               JI = Math.max(LI, TI),
-               BI = Math.min(eI, cI);
-             if (JI < BI && GI)
-               for (; II.from < BI && (this.highlightRange(II, JI, BI, XI, aI), this.startSpan(Math.min(BI, II.to), yI), !(II.to >= cI) && II.nextSibling()););
-             if (!HI || cI > eI) break;
- ... (1 more removed lines; see GitHub link above)
+             return 0
+           },
+           reconfigure: (VV, GV) => {
+             let KV, yV = GV.config.address[iV];
+             if (null != yV) {
+               let iV = dG(GV, yV);
+               if (this.dependencies.every((FV => FV instanceof HV ? GV.facet(FV) === VV.facet(FV) : !(FV instanceof hV) || GV.field(FV, !1) == VV.field(FV, !1))) || (fV ? sV(KV = FV(VV), iV, kV) : kV(KV = FV(VV), iV))) return VV.values[lV] = iV, 0
+             } else KV = FV(VV);
+             return VV.values[lV] = KV, 1
```

#### 131. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15340-L15349` → after: `L1040-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1040-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1040-L1044) · [Before (L15340-L15349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15340-L15349)

```diff
-     function uI(II, LI) {
-       return eI => {
-         let {
-           state: AI,
-           dispatch: XI
-         } = eI;
-         if (AI.readOnly) return !1;
-         let aI = II(LI, AI);
-         return !!aI && (XI(AI.update(aI)), !0)
-       }
+     function sV(VV, GV, FV) {
+       if (VV.length != GV.length) return !1;
+       for (let kV = 0; kV < VV.length; kV++)
+         if (!FV(VV[kV], GV[kV])) return !1;
+       return !0
```

#### 132. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15369-L15370` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1048-L1050) · [Before (L15369-L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15369-L15370)

```diff
-       let eI = II.languageDataAt("commentTokens", LI, 1);
-       return eI.length ? eI[0] : {}
+       let FV = !1;
+       for (let kV of GV) 1 & IG(VV, kV) && (FV = !0);
+       return FV
```

#### 133. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15374-L15422` → after: `L1053-L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1053-L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1053-L1059) · [Before (L15374-L15422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15374-L15422)

```diff
-     function JI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.selection.cT,
-         AI = eI.map((II => vI(LI, II.from).block));
-       if (!AI.every((II => II))) return null;
-       let XI = eI.map(((II, eI) => function(II, LI, eI, AI) {
-         let XI, aI, {
-             open: KI,
-             close: SI
-           } = LI,
-           fI = II.sliceDoc(eI - cI, eI),
-           GI = II.sliceDoc(AI, AI + cI),
-           uI = /\s*$/.exec(fI)[0].length,
-           yI = /^\s*/.exec(GI)[0].length,
-           TI = fI.length - uI;
-         if (fI.slice(TI - KI.length, TI) == KI && GI.slice(yI, yI + SI.length) == SI) return {
-           open: {
- ... (33 more removed lines; see GitHub link above)
+     function zV(VV, GV, FV) {
+       let kV = FV.map((GV => VV[GV.id])),
+         iV = FV.map((VV => VV.type)),
+         lV = kV.filter((VV => !(1 & VV))),
+         fV = VV[GV.id] >> 1;
+ 
+       function KV(VV) {
```

#### 134. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15424-L15439` → after: `L1061-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1061-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1061-L1065) · [Before (L15424-L15439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15424-L15439)

```diff
-         for (let LI, eI = 0; eI < XI.length; eI++)
-           if (LI = XI[eI]) {
-             let XI = AI[eI],
-               {
-                 open: aI,
-                 close: KI
-               } = LI;
-             II.push({
-               from: aI.pos - XI.open.length,
-               to: aI.pos + aI.margin
-             }, {
-               from: KI.pos - KI.margin,
-               to: KI.pos + XI.close.length
-             })
-           } return {
-           changes: II
+         for (let GV = 0; GV < kV.length; GV++) {
+           let lV = dG(VV, kV[GV]);
+           if (2 == iV[GV])
+             for (let VV of lV) FV.push(VV);
+           else FV.push(lV)
```

#### 135. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15442-L15473` → after: `L1069-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1069-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1069-L1085) · [Before (L15442-L15473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15442-L15473)

```diff
-       return null
-     }
- 
-     function BI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.selection.cT,
-         AI = [],
-         XI = -1;
-       II: for (let {
-           from: aI,
-           to: KI
-         }
-         of eI) {
-         let II, eI = AI.length,
-           SI = 1e9;
-         for (let fI = aI; fI <= KI;) {
-           let eI = LI.doc.lineAt(fI);
- ... (16 more removed lines; see GitHub link above)
+       return {
+         create(VV) {
+           for (let GV of kV) IG(VV, GV);
+           return VV.values[fV] = KV(VV), 1
+         },
+         update(VV, FV) {
+           if (!NV(VV, lV)) return 0;
+           let kV = KV(VV);
+           return GV.compare(kV, VV.values[fV]) ? 0 : (VV.values[fV] = kV, 1)
+         },
+         reconfigure(VV, iV) {
+           let lV = NV(VV, kV),
+             yV = iV.config.facets[GV.id],
+             IV = iV.facet(GV);
+           if (yV && !lV && nV(FV, yV)) return VV.values[fV] = IV, 0;
+           let dV = KV(VV);
+ ... (1 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15479-L15496` → after: `L1088-L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1088-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1088-L1094) · [Before (L15479-L15496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15479-L15496)

```diff
-       if (2 != II && AI.some((II => II.comment < 0 && (!II.empty || II.single)))) {
-         let II = [];
-         for (let {
-             line: LI,
-             token: XI,
-             indent: aI,
-             empty: KI,
-             single: SI
-           }
-           of AI) !SI && KI || II.push({
-           from: LI.from + aI,
-           insert: XI + " "
-         });
-         let eI = LI.changes(II);
-         return {
-           changes: eI,
- ... (2 more removed lines; see GitHub link above)
+     }
+     const bV = HV.define({
+       static: !0
+     });
+     class hV {
+       constructor(VV, GV, FV, kV, iV) {
+         this.id = VV, this.createF = GV, this.updateF = FV, this.compareF = kV, this.spec = iV, this.provides = void 0
```

#### 137. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15498-L15503` → after: `L1096-L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1096-L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1096-L1116) · [Before (L15498-L15503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15498-L15503)

```diff
-       if (1 != II && AI.some((II => II.comment >= 0))) {
-         let II = [];
-         for (let {
-             line: LI,
-             comment: eI,
-             token: XI
+       static define(VV) {
+         let GV = new hV(PV++, VV.create, VV.update, VV.compare || ((VV, GV) => VV === GV), VV);
+         return VV.provide && (GV.provides = VV.provide(GV)), GV
+       }
+       create(VV) {
+         let GV = VV.facet(bV).find((VV => VV.field == this));
+         return ((null === GV || void 0 === GV ? void 0 : GV.create) || this.createF)(VV)
+       }
+       slot(VV) {
+         let GV = VV[this.id] >> 1;
+         return {
+           create: VV => (VV.values[GV] = this.create(VV), 1),
+           update: (VV, FV) => {
+             let kV = VV.values[GV],
+               iV = this.updateF(kV, FV);
+             return this.compareF(kV, iV) ? 0 : (VV.values[GV] = iV, 1)
+ ... (5 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15517` → after: `L1120-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1120-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1120-L1128) · [Before (L15517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15517)

```diff
-       return null
+       init(VV) {
+         return [this, bV.of({
+           field: this,
+           create: VV
+         })]
+       }
+       get extension() {
+         return this
+       }
```

#### 139. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15519-L15556` → after: `L1130-L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1130-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1130-L1133) · [Before (L15519-L15556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15519-L15556)

```diff
-     const hI = KI.c.define(),
-       pI = KI.c.define(),
-       zI = KI.t.define(),
-       dI = KI.t.define({
-         combine: II => (0, KI.V)(II, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (II, LI) => LI
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (II, LI) => (eI, AI) => II(eI, AI) || LI(eI, AI)
-         })
-       }),
-       CI = KI.J.define({
-         create: () => iI.empty,
- ... (22 more removed lines; see GitHub link above)
+     const QV = 4,
+       VG = 3,
+       GG = 2,
+       FG = 1;
```

#### 140. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15558-L15568` → after: `L1135-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1135-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1135-L1147) · [Before (L15558-L15568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15558-L15568)

```diff
-     function wI(II, LI) {
-       return function(eI) {
-         let {
-           state: AI,
-           dispatch: XI
-         } = eI;
-         if (!LI && AI.readOnly) return !1;
-         let aI = AI.field(CI, !1);
-         if (!aI) return !1;
-         let KI = aI.pop(II, AI, LI);
-         return !!KI && (XI(KI), !0)
+     function kG(VV) {
+       return GV => new lG(GV, VV)
+     }
+     const iG = {
+       highest: kG(0),
+       high: kG(FG),
+       default: kG(GG),
+       low: kG(VG),
+       lowest: kG(QV)
+     };
+     class lG {
+       constructor(VV, GV) {
+         this.inner = VV, this.prec = GV
```

#### 141. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15576-L15577` → after: `L1151-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1151-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1151-L1152) · [Before (L15576-L15577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15576-L15577)

```diff
-       constructor(II, LI, eI, AI, XI) {
-         this.changes = II, this.effects = LI, this.mapped = eI, this.startSelection = AI, this.selectionsAfter = XI
+       of(VV) {
+         return new KG(this, VV)
```

#### 142. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15579-L15580` → after: `L1154-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1154-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1154-L1158) · [Before (L15579-L15580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15579-L15580)

```diff
-       setSelAfter(II) {
-         return new FI(this.changes, this.effects, this.mapped, this.startSelection, II)
+       reconfigure(VV) {
+         return fG.reconfigure.of({
+           compartment: this,
+           extension: VV
+         })
```

#### 143. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15582-L15589` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1160-L1161) · [Before (L15582-L15589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15582-L15589)

```diff
-       toJSON() {
-         var II, LI, eI;
-         return {
-           changes: null === (II = this.changes) || void 0 === II ? void 0 : II.toJSON(),
-           mapped: null === (LI = this.mapped) || void 0 === LI ? void 0 : LI.toJSON(),
-           startSelection: null === (eI = this.startSelection) || void 0 === eI ? void 0 : eI.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((II => II.toJSON()))
-         }
+       get(VV) {
+         return VV.config.compartments.get(this)
```

#### 144. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15591-L15592` → after: `L1163-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1163-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1163-L1166) · [Before (L15591-L15592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15591-L15592)

```diff
-       static fromJSON(II) {
-         return new FI(II.changes && KI.ChangeSet.fromJSON(II.changes), [], II.mapped && KI.g.fromJSON(II.mapped), II.startSelection && KI.m.fromJSON(II.startSelection), II.selectionsAfter.map(KI.m.fromJSON))
+     }
+     class KG {
+       constructor(VV, GV) {
+         this.compartment = VV, this.inner = GV
```

#### 145. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15594-L15598` → after: `L1168-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1168-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1168-L1233) · [Before (L15594-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15594-L15598)

```diff
-       static fromTransaction(II, LI) {
-         let eI = DI;
-         for (let AI of II.startState.facet(zI)) {
-           let LI = AI(II);
-           LI.length && (eI = eI.concat(LI))
+     }
+     class yG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         for (this.base = VV, this.compartments = GV, this.dynamicSlots = FV, this.address = kV, this.staticValues = iV, this.facets = lV, this.statusTemplate = []; this.statusTemplate.length < FV.length;) this.statusTemplate.push(0)
+       }
+       staticFacet(VV) {
+         let GV = this.address[VV.id];
+         return null == GV ? VV.default : this.staticValues[GV >> 1]
+       }
+       static resolve(VV, GV, FV) {
+         let kV = [],
+           iV = Object.create(null),
+           lV = new Map;
+         for (let XV of function(VV, GV, FV) {
+             let kV = [
+                 [],
+ ... (50 more added lines; see GitHub link above)
```

#### 146. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15600` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1235-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1235-L1236) · [Before (L15600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15600)

```diff
-         return !eI.length && II.changes.empty ? null : new FI(II.changes.invert(II.startState.doc), eI, void 0, LI || II.startState.selection, DI)
+         let dV = yV.map((VV => VV(fV)));
+         return new yG(VV, lV, dV, fV, KV, iV)
```

#### 147. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15614` → after: `L1241-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1241-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1241-L1248) · [Before (L15614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15614)

```diff
-       return II.length ? LI.length ? II.concat(LI) : II : LI
+       if (1 & GV) return 2;
+       let FV = GV >> 1,
+         kV = VV.status[FV];
+       if (4 == kV) throw new Error("Cyclic dependency between fields and/or facets");
+       if (2 & kV) return kV;
+       VV.status[FV] = 4;
+       let iV = VV.computeSlot(VV, VV.config.dynamicSlots[FV]);
+       return VV.status[FV] = 2 | iV
```

#### 148. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15620-L15625` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1252) · [Before (L15620-L15625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15620-L15625)

```diff
-       if (II.length) {
-         let eI = II[II.length - 1],
-           AI = eI.selectionsAfter.slice(Math.max(0, eI.selectionsAfter.length - OI));
-         return AI.length && AI[AI.length - 1].eq(LI) ? II : (AI.push(LI), lI(II, II.length - 1, 1e9, eI.setSelAfter(AI)))
-       }
-       return [FI.selection([LI])]
+       return 1 & GV ? VV.config.staticValues[GV >> 1] : VV.values[GV >> 1]
```

#### 149. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15627-L15631` → after: `L1254-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1254-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1254-L1275) · [Before (L15627-L15631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15627-L15631)

```diff
- 
-     function NI(II) {
-       let LI = II[II.length - 1],
-         eI = II.slice();
-       return eI[II.length - 1] = LI.setSelAfter(LI.selectionsAfter.slice(0, LI.selectionsAfter.length - 1)), eI
+     const XG = HV.define(),
+       MG = HV.define({
+         combine: VV => VV.some((VV => VV)),
+         static: !0
+       }),
+       LG = HV.define({
+         combine: VV => VV.length ? VV[0] : void 0,
+         static: !0
+       }),
+       jG = HV.define(),
+       RG = HV.define(),
+       eG = HV.define(),
+       gG = HV.define({
+         combine: VV => !!VV.length && VV[0]
+       });
+     class YG {
+ ... (6 more added lines; see GitHub link above)
```

#### 150. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15633-L15644` → after: `L1277-L1279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1277-L1279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1277-L1279) · [Before (L15633-L15644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15633-L15644)

```diff
- 
-     function ZI(II, LI) {
-       if (!II.length) return II;
-       let eI = II.length,
-         AI = DI;
-       for (; eI;) {
-         let XI = jI(II[eI - 1], LI, AI);
-         if (XI.changes && !XI.changes.empty || XI.effects.length) {
-           let LI = II.slice(0, eI);
-           return LI[eI - 1] = XI, LI
-         }
-         LI = XI.mapped, eI--, AI = XI.selectionsAfter
+     class wG {
+       of(VV) {
+         return new YG(this, VV)
```

#### 151. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15648-L15655` → after: `L1282-L1288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1282-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1282-L1288) · [Before (L15648-L15655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15648-L15655)

```diff
- 
-     function jI(II, LI, eI) {
-       let AI = nI(II.selectionsAfter.length ? II.selectionsAfter.map((II => II.map(LI))) : DI, eI);
-       if (!II.changes) return FI.selection(AI);
-       let XI = II.changes.map(LI),
-         aI = LI.mapDesc(II.changes, !0),
-         SI = II.mapped ? II.mapped.composeDesc(aI) : aI;
-       return new FI(XI, KI.F.mapEffects(II.effects, LI), SI, II.startSelection.map(aI), AI)
+     class oG {
+       constructor(VV) {
+         this.map = VV
+       }
+       of(VV) {
+         return new OG(this, VV)
+       }
```

#### 152. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15660-L15665` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1292) · [Before (L15660-L15665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15660-L15665)

```diff
-         let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
-         this.done = II, this.undone = LI, this.prevTime = eI, this.prevUserEvent = AI
-       }
-       isolate() {
-         return this.prevTime ? new iI(this.done, this.undone) : this
+         this.type = VV, this.value = GV
```

#### 153. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15667-L15680` → after: `L1294-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1294-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1294-L1296) · [Before (L15667-L15680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15667-L15680)

```diff
-       addChanges(II, LI, eI, AI, XI) {
-         let aI = this.done,
-           SI = aI[aI.length - 1];
-         return aI = SI && SI.changes && !SI.changes.empty && II.changes && (!eI || QI.test(eI)) && (!SI.selectionsAfter.length && LI - this.prevTime < AI.newGroupDelay && AI.joinToEvent(XI, function(II, LI) {
-           let eI = [],
-             AI = !1;
-           return II.iterChangedRanges(((II, LI) => eI.push(II, LI))), LI.iterChangedRanges(((II, LI, XI, aI) => {
-             for (let KI = 0; KI < eI.length;) {
-               let II = eI[KI++],
-                 LI = eI[KI++];
-               aI >= II && XI <= LI && (AI = !0)
-             }
-           })), AI
-         }(SI.changes, II.changes)) || "input.type.compose" == eI) ? lI(aI, aI.length - 1, AI.minDepth, new FI(II.changes.compose(SI.changes), nI(KI.F.mapEffects(II.effects, SI.changes), SI.effects), SI.mapped, SI.startSelection, DI)) : lI(aI, aI.length, AI.minDepth, II), new iI(a … [truncated]
+       map(VV) {
+         let GV = this.type.map(this.value, VV);
+         return void 0 === GV ? void 0 : GV == this.value ? this : new OG(this.type, GV)
```

#### 154. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15682-L15685` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1298-L1299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1298-L1299) · [Before (L15682-L15685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15682-L15685)

```diff
-       addSelection(II, LI, eI, AI) {
-         let XI = this.done.length ? this.done[this.done.length - 1].selectionsAfter : DI;
-         return XI.length > 0 && LI - this.prevTime < AI && eI == this.prevUserEvent && eI && /^select($|\.)/.test(eI) && (aI = XI[XI.length - 1], KI = II, aI.cT.length == KI.cT.length && 0 === aI.cT.filter(((II, LI) => II.empty != KI.cT[LI].empty)).length) ? this : new iI(MI(this … [truncated]
-         var aI, KI
+       is(VV) {
+         return this.type == VV
```

#### 155. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15687-L15688` → after: `L1301-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1301-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1301-L1302) · [Before (L15687-L15688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15687-L15688)

```diff
-       addMapping(II) {
-         return new iI(ZI(this.done, II), ZI(this.undone, II), this.prevTime, this.prevUserEvent)
+       static define() {
+         return new oG((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (VV => VV))
```

#### 156. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15690-L15719` → after: `L1304-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1304-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1304-L1309) · [Before (L15690-L15719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15690-L15719)

```diff
-       pop(II, LI, eI) {
-         let AI = 0 == II ? this.done : this.undone;
-         if (0 == AI.length) return null;
-         let XI = AI[AI.length - 1],
-           aI = XI.selectionsAfter[0] || (XI.startSelection ? XI.startSelection.map(XI.changes.invertedDesc, 1) : LI.selection);
-         if (eI && XI.selectionsAfter.length) return LI.update({
-           selection: XI.selectionsAfter[XI.selectionsAfter.length - 1],
-           annotations: hI.of({
-             side: II,
-             rest: NI(AI),
-             selection: aI
-           }),
-           userEvent: 0 == II ? "select.undo" : "select.redo",
-           scrollIntoView: !0
-         });
-         if (XI.changes) {
- ... (14 more removed lines; see GitHub link above)
+       static mapEffects(VV, GV) {
+         if (!VV.length) return VV;
+         let FV = [];
+         for (let kV of VV) {
+           let VV = kV.map(GV);
+           VV && FV.push(VV)
```

#### 157. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15721` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1311) · [Before (L15721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15721)

```diff
-         return null
+         return FV
```

#### 158. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15724-L15800` → after: `L1314-L1343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1314-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1314-L1343) · [Before (L15724-L15800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15724-L15800)

```diff
-     iI.empty = new iI(DI, DI);
-     const VI = [{
-       key: "Mod-z",
-       run: mI,
-       preventDefault: !0
-     }, {
-       key: "Mod-y",
-       mac: "Mod-Shift-z",
-       run: UI,
-       preventDefault: !0
-     }, {
-       linux: "Ctrl-Shift-z",
-       run: UI,
-       preventDefault: !0
-     }, {
-       key: "Mod-u",
- ... (61 more removed lines; see GitHub link above)
+     OG.reconfigure = OG.define(), OG.appendConfig = OG.define();
+     class tG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.startState = VV, this.changes = GV, this.selection = FV, this.effects = kV, this.annotations = iV, this.scrollIntoView = lV, this._doc = null, this._state = null, FV && SV(FV, GV.newLength), iV.some((VV => VV.type == tG.time)) || (this.annotations = iV.concat(tG.time … [truncated]
+       }
+       static create(VV, GV, FV, kV, iV, lV) {
+         return new tG(VV, GV, FV, kV, iV, lV)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (14 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15806-L15830` → after: `L1348-L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1348-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1348-L1355) · [Before (L15806-L15830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15806-L15830)

```diff
-       return YI(II, (eI => {
-         if (!eI.empty) return rI(eI, LI);
-         let AI = II.moveVertically(eI, LI);
-         return AI.head != eI.head ? AI : II.moveToLineBoundary(eI, LI)
-       }))
-     }
-     const IL = II => oI(II, !1),
-       LL = II => oI(II, !0);
- 
-     function eL(II) {
-       let LI, eI = II.scrollDOM.clientHeight < II.scrollDOM.scrollHeight - 2,
-         AI = 0,
-         XI = 0;
-       if (eI) {
-         for (let LI of II.state.facet(SI.i.scrollMargins)) {
-           let eI = LI(II);
- ... (9 more removed lines; see GitHub link above)
+       let FV = [];
+       for (let kV = 0, iV = 0;;) {
+         let lV, fV;
+         if (kV < VV.length && (iV == GV.length || GV[iV] >= VV[kV])) lV = VV[kV++], fV = VV[kV++];
+         else {
+           if (!(iV < GV.length)) return FV;
+           lV = GV[iV++], fV = GV[iV++]
+         }!FV.length || FV[FV.length - 1] < lV ? FV.push(lV, fV) : FV[FV.length - 1] < fV && (FV[FV.length - 1] = fV)
```

#### 160. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15834-L15849` → after: `L1359-L1367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1359-L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1359-L1367) · [Before (L15834-L15849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15834-L15849)

```diff
-     function AL(II, LI) {
-       let eI, AI = eL(II),
-         {
-           state: XI
-         } = II,
-         aI = EI(XI.selection, (eI => eI.empty ? II.moveVertically(eI, LI, AI.height) : rI(eI, LI)));
-       if (aI.eq(XI.selection)) return !1;
-       if (AI.selfScroll) {
-         let LI = II.coordsAtPos(XI.selection.main.head),
-           KI = II.scrollDOM.getBoundingClientRect(),
-           fI = KI.top + AI.marginTop,
-           GI = KI.bottom - AI.marginBottom;
-         LI && LI.top > fI && LI.bottom < GI && (eI = SI.i.scrollIntoView(aI.main.head, {
-           y: "start",
-           yMargin: LI.top - fI
-         }))
+     function AG(VV, GV, FV) {
+       var kV;
+       let iV, lV, fV;
+       return FV ? (iV = GV.changes, lV = CV.empty(GV.changes.length), fV = VV.changes.compose(GV.changes)) : (iV = GV.changes.map(VV.changes), lV = VV.changes.mapDesc(GV.changes, !0), fV = VV.changes.compose(iV)), {
+         changes: fV,
+         selection: GV.selection ? GV.selection.map(lV) : null === (kV = VV.selection) || void 0 === kV ? void 0 : kV.map(iV),
+         effects: OG.mapEffects(VV.effects, iV).concat(OG.mapEffects(GV.effects, lV)),
+         annotations: VV.annotations.length ? VV.annotations.concat(GV.annotations) : GV.annotations,
+         scrollIntoView: VV.scrollIntoView || GV.scrollIntoView
```

#### 161. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15859-L15863` → after: `L1372-L1379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1372-L1379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1372-L1379) · [Before (L15859-L15863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15859-L15863)

```diff
-       let AI = II.lineBlockAt(LI.head),
-         XI = II.moveToLineBoundary(LI, eI);
-       if (XI.head == LI.head && XI.head != (eI ? AI.to : AI.from) && (XI = II.moveToLineBoundary(LI, eI, !1)), !eI && XI.head == AI.from && AI.length) {
-         let eI = /^\s*/.exec(II.state.sliceDoc(AI.from, Math.min(AI.from + 100, AI.to)))[0].length;
-         eI && LI.head != AI.from + eI && (XI = KI.m.cursor(AI.from + eI))
+       let kV = GV.selection,
+         iV = aG(GV.annotations);
+       return GV.userEvent && (iV = iV.concat(tG.userEvent.of(GV.userEvent))), {
+         changes: GV.changes instanceof CV ? GV.changes : CV.of(GV.changes || [], FV, VV.facet(LG)),
+         selection: kV && (kV instanceof vV ? kV : vV.single(kV.anchor, kV.head)),
+         effects: aG(GV.effects),
+         annotations: iV,
+         scrollIntoView: !!GV.scrollIntoView
```

#### 162. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15869-L15872` → after: `L1384-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1384-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1384-L1402) · [Before (L15869-L15872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15869-L15872)

```diff
-       let AI = !1,
-         XI = EI(II.selection, (LI => {
-           let XI = (0, fI.rb)(II, LI.head, -1) || (0, fI.rb)(II, LI.head, 1) || LI.head > 0 && (0, fI.rb)(II, LI.head - 1, 1) || LI.head < II.doc.length && (0, fI.rb)(II, LI.head + 1, -1);
-           if (!XI || !XI.end) return LI;
+       let kV = TG(VV, GV.length ? GV[0] : {}, VV.doc.length);
+       GV.length && !1 === GV[0].filter && (FV = !1);
+       for (let lV = 1; lV < GV.length; lV++) {
+         !1 === GV[lV].filter && (FV = !1);
+         let iV = !!GV[lV].sequential;
+         kV = AG(kV, TG(VV, GV[lV], iV ? kV.changes.newLength : VV.doc.length), iV)
+       }
+       let iV = tG.create(VV, kV.changes, kV.selection, kV.effects, kV.annotations, kV.scrollIntoView);
+       return function(VV) {
+         let GV = VV.startState,
+           FV = GV.facet(eG),
+           kV = VV;
+         for (let iV = FV.length - 1; iV >= 0; iV--) {
+           let lV = FV[iV](VV);
+           lV && Object.keys(lV).length && (kV = AG(kV, TG(GV, lV, VV.changes.newLength), !0))
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15874-L15899` → after: `L1404-L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1404-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1404-L1427) · [Before (L15874-L15899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15874-L15899)

```diff
-           let aI = XI.start.from == LI.head ? XI.end.to : XI.end.from;
-           return eI ? KI.m.range(LI.anchor, aI) : KI.m.cursor(aI)
-         }));
-       return !!AI && (LI(xI(II, XI)), !0)
-     }
- 
-     function fL(II, LI) {
-       let eI = EI(II.state.selection, (II => {
-         let eI = LI(II);
-         return KI.m.range(II.anchor, eI.head, eI.goalColumn, eI.bidiLevel || void 0, eI.assoc)
-       }));
-       return !eI.eq(II.state.selection) && (II.dispatch(xI(II.state, eI)), !0)
-     }
- 
-     function GL(II, LI) {
-       return fL(II, (eI => II.moveByChar(eI, LI)))
- ... (10 more removed lines; see GitHub link above)
+         for (let iV of GV.facet(jG)) {
+           let GV = iV(VV);
+           if (!1 === GV) {
+             FV = !1;
+             break
+           }
+           Array.isArray(GV) && (FV = !0 === FV ? GV : qG(FV, GV))
+         }
+         if (!0 !== FV) {
+           let kV, iV;
+           if (!1 === FV) iV = VV.changes.invertedDesc, kV = CV.empty(GV.doc.length);
+           else {
+             let GV = VV.changes.filter(FV);
+             kV = GV.changes, iV = GV.filtered.mapDesc(GV.changes).invertedDesc
+           }
+           VV = tG.create(GV, kV, VV.selection && VV.selection.map(iV), OG.mapEffects(VV.effects, iV), VV.annotations, VV.scrollIntoView)
+ ... (8 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15901-L15902` → after: `L1429-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1429-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1429-L1430) · [Before (L15901-L15902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15901-L15902)

```diff
-     const vL = II => HL(II, !1),
-       cL = II => HL(II, !0);
+     tG.time = YG.define(), tG.userEvent = YG.define(), tG.addToHistory = YG.define(), tG.remote = YG.define();
+     const pG = [];
```

#### 165. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15904-L15905` → after: `L1432-L1433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1432-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1432-L1433) · [Before (L15904-L15905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15904-L15905)

```diff
-     function JL(II, LI) {
-       return fL(II, (eI => II.moveVertically(eI, LI, eL(II).height)))
+     function aG(VV) {
+       return null == VV ? pG : Array.isArray(VV) ? VV : [VV]
```

#### 166. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15907-L15946` → after: `L1435-L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1435-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1435-L1442) · [Before (L15907-L15946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15907-L15946)

```diff
-     const BL = II => JL(II, !1),
-       hL = II => JL(II, !0),
-       pL = II => {
-         let {
-           state: LI,
-           dispatch: eI
-         } = II;
-         return eI(xI(LI, {
-           anchor: 0
-         })), !0
-       },
-       zL = II => {
-         let {
-           state: LI,
-           dispatch: eI
-         } = II;
- ... (24 more removed lines; see GitHub link above)
+     var BG = function(VV) {
+       return VV[VV.Word = 0] = "Word", VV[VV.Space = 1] = "Space", VV[VV.Other = 2] = "Other", VV
+     }(BG || (BG = {}));
+     const mG = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
+     let DG;
+     try {
+       DG = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
+     } catch (FF) {}
```

#### 167. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15948-L15959` → after: `L1444-L1451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1444-L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1444-L1451) · [Before (L15948-L15959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15948-L15959)

```diff
-     function wL(II, LI) {
-       let {
-         state: eI
-       } = II, AI = eI.selection, XI = eI.selection.cT.slice();
-       for (let aI of eI.selection.cT) {
-         let AI = eI.doc.lineAt(aI.head);
-         if (LI ? AI.to < II.state.doc.length : AI.from > 0)
-           for (let eI = aI;;) {
-             let aI = II.moveVertically(eI, LI);
-             if (aI.head < AI.from || aI.head > AI.to) {
-               XI.some((II => II.head == aI.head)) || XI.push(aI);
-               break
+     function CG(VV) {
+       return GV => {
+         if (!/\S/.test(GV)) return BG.Space;
+         if (function(VV) {
+             if (DG) return DG.test(VV);
+             for (let GV = 0; GV < VV.length; GV++) {
+               let FV = VV[GV];
+               if (/\w/.test(FV) || FV > "\x80" && (FV.toUpperCase() != FV.toLowerCase() || mG.test(FV))) return !0
```

#### 168. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15961-L15963` → after: `L1453-L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1453-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1453-L1457) · [Before (L15961-L15963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15961-L15963)

```diff
-             if (aI.head == eI.head) break;
-             eI = aI
-           }
+             return !1
+           }(GV)) return BG.Word;
+         for (let FV = 0; FV < VV.length; FV++)
+           if (GV.indexOf(VV[FV]) > -1) return BG.Word;
+         return BG.Other
```

#### 169. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15967-L15977` → after: `L1460-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1460-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1460-L1480) · [Before (L15967-L15977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15967-L15977)

```diff
- 
-     function mL(II, LI) {
-       if (II.state.readOnly) return !1;
-       let eI = "delete.selection",
-         {
-           state: AI
-         } = II,
-         XI = AI.changeByRange((AI => {
-           let {
-             from: XI,
-             to: aI
+     class UG {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.config = VV, this.doc = GV, this.selection = FV, this.values = kV, this.status = VV.statusTemplate.slice(), this.computeSlot = iV, lV && (lV._state = this);
+         for (let fV = 0; fV < this.config.dynamicSlots.length; fV++) IG(this, fV << 1);
+         this.computeSlot = null
+       }
+       field(VV) {
+         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FV = this.config.address[VV.id];
+         if (null != FV) return IG(this, FV), dG(this, FV);
+         if (GV) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var VV = arguments.length, GV = new Array(VV), FV = 0; FV < VV; FV++) GV[FV] = arguments[FV];
+         return cG(this, GV, !0)
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L15979-L15990` → after: `L1482-L1544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1482-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1482-L1544) · [Before (L15979-L15990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L15979-L15990)

```diff
-           if (XI == aI) {
-             let KI = LI(AI);
-             KI < XI ? (eI = "delete.backward", KI = UL(II, KI, !1)) : KI > XI && (eI = "delete.forward", KI = UL(II, KI, !0)), XI = Math.min(XI, KI), aI = Math.max(aI, KI)
-           } else XI = UL(II, XI, !1), aI = UL(II, aI, !0);
-           return XI == aI ? {
-             range: AI
-           } : {
-             changes: {
-               from: XI,
-               to: aI
-             },
-             range: KI.m.cursor(XI, XI < AI.head ? -1 : 1)
+         for (let fV of VV.effects) fV.is(fG.reconfigure) ? (FV && (iV = new Map, FV.compartments.forEach(((VV, GV) => iV.set(GV, VV))), FV = null), iV.set(fV.value.compartment, fV.value.extension)) : fV.is(OG.reconfigure) ? (FV = null, kV = fV.value) : fV.is(OG.appendConfig) && ( … [truncated]
+         if (FV) GV = VV.startState.values.slice();
+         else {
+           FV = yG.resolve(kV, iV, this), GV = new UG(FV, this.doc, this.selection, FV.dynamicSlots.map((() => null)), ((VV, GV) => GV.reconfigure(VV, this)), null).values
+         }
+         let lV = VV.startState.facet(MG) ? VV.newSelection : VV.newSelection.asSingle();
+         new UG(FV, VV.newDoc, lV, GV, ((GV, FV) => FV.update(GV, VV)), VV)
+       }
+       replaceSelection(VV) {
+         return "string" == typeof VV && (VV = this.toText(VV)), this.changeByRange((GV => ({
+           changes: {
+             from: GV.from,
+             to: GV.to,
+             insert: VV
+           },
+           range: vV.cursor(GV.from + VV.length)
+ ... (47 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16020-L16032` → after: `L1547-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1547-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1547-L1585) · [Before (L16020-L16032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16020-L16032)

```diff
-       })),
-       WL = II => sL(II, !1, !0),
-       FL = II => sL(II, !0, !1),
-       lL = (II, LI) => mL(II, (eI => {
-         let AI = eI.head,
-           {
-             state: XI
-           } = II,
-           aI = XI.doc.lineAt(AI),
-           SI = XI.charCategorizer(AI);
-         for (let II = null;;) {
-           if (AI == (LI ? aI.to : aI.from)) {
-             AI == eI.head && aI.number != (LI ? XI.doc.lines : 1) && (AI += LI ? 1 : -1);
+       }
+       static fromJSON(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           FV = arguments.length > 2 ? arguments[2] : void 0;
+         if (!VV || "string" != typeof VV.doc) throw new RangeError("Invalid JSON representation for EditorState");
+         let kV = [];
+         if (FV)
+           for (let iV in FV)
+             if (Object.prototype.hasOwnProperty.call(VV, iV)) {
+               let GV = FV[iV],
+                 lV = VV[iV];
+               kV.push(GV.init((VV => GV.spec.fromJSON(lV, VV))))
+             } return UG.create({
+           doc: VV.doc,
+           selection: vV.fromJSON(VV.selection),
+           extensions: GV.extensions ? kV.concat([GV.extensions]) : kV
+ ... (23 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16034-L16040` → after: `L1587-L1597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1587-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1587-L1597) · [Before (L16034-L16040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16034-L16040)

```diff
-           }
-           let fI = (0, KI.X)(aI.text, AI - aI.from, LI) + aI.from,
-             GI = aI.text.slice(Math.min(AI, fI) - aI.from, Math.max(AI, fI) - aI.from),
-             uI = SI(GI);
-           if (null != II && uI != II) break;
-           " " == GI && AI == eI.head || (II = uI), AI = fI
-         }
+           } return FV.length && (VV = VV.replace(/\$(\$|\d*)/g, ((VV, GV) => {
+           if ("$" == GV) return "$";
+           let kV = +(GV || 1);
+           return !kV || kV > FV.length ? VV : FV[kV - 1]
+         }))), VV
+       }
+       languageDataAt(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           kV = [];
+         for (let iV of this.facet(XG))
+           for (let lV of iV(this, GV, FV)) Object.prototype.hasOwnProperty.call(lV, VV) && kV.push(lV[VV]);
```

#### 173. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16061-L16089` → after: `L1600-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1600-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1600-L1618) · [Before (L16061-L16089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16061-L16089)

```diff
-       return LI
-     }
- 
-     function OL(II, LI, eI) {
-       if (II.readOnly) return !1;
-       let AI = [],
-         XI = [];
-       for (let aI of DL(II)) {
-         if (eI ? aI.to == II.doc.length : 0 == aI.from) continue;
-         let LI = II.doc.lineAt(eI ? aI.to + 1 : aI.from - 1),
-           SI = LI.length + 1;
-         if (eI) {
-           AI.push({
-             from: aI.to,
-             to: LI.to
-           }, {
- ... (13 more removed lines; see GitHub link above)
+       charCategorizer(VV) {
+         let GV = this.languageDataAt("wordChars", VV);
+         return CG(GV.length ? GV[0] : "")
+       }
+       wordAt(VV) {
+         let {
+           text: GV,
+           from: FV,
+           length: kV
+         } = this.doc.lineAt(VV), iV = this.charCategorizer(VV), lV = VV - FV, fV = VV - FV;
+         for (; lV > 0;) {
+           let VV = TV(GV, lV, !1);
+           if (iV(GV.slice(VV, lV)) != BG.Word) break;
+           lV = VV
+         }
+         for (; fV < kV;) {
+ ... (3 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16120-L16162` → after: `L1624-L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1624-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1624-L1635) · [Before (L16120-L16162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16120-L16162)

```diff
-     function ZL(II) {
-       return LI => {
-         let {
-           state: eI,
-           dispatch: AI
-         } = LI;
-         if (eI.readOnly) return !1;
-         let XI = eI.changeByRange((LI => {
-           let {
-             from: AI,
-             to: XI
-           } = LI, aI = eI.doc.lineAt(AI), SI = !II && AI == XI && function(II, LI) {
-             if (/\(\)|\[\]|\{\}/.test(II.sliceDoc(LI - 1, LI + 1))) return {
-               from: LI,
-               to: LI
-             };
- ... (27 more removed lines; see GitHub link above)
+     function JG(VV, GV) {
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         kV = {};
+       for (let iV of VV)
+         for (let VV of Object.keys(iV)) {
+           let GV = iV[VV],
+             lV = kV[VV];
+           if (void 0 === lV) kV[VV] = GV;
+           else if (lV === GV || void 0 === GV);
+           else {
+             if (!Object.hasOwnProperty.call(FV, VV)) throw new Error("Config merge conflict for field " + VV);
+             kV[VV] = FV[VV](lV, GV)
```

#### 175. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16164-L16168` → after: `L1637-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1637-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1637-L1656) · [Before (L16164-L16168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16164-L16168)

```diff
-         }));
-         return AI(eI.update(XI, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+         }
+       for (let iV in GV) void 0 === kV[iV] && (kV[iV] = GV[iV]);
+       return kV
+     }
+     UG.allowMultipleSelections = MG, UG.tabSize = HV.define({
+       combine: VV => VV.length ? VV[0] : 4
+     }), UG.lineSeparator = LG, UG.readOnly = gG, UG.phrases = HV.define({
+       compare(VV, GV) {
+         let FV = Object.keys(VV),
+           kV = Object.keys(GV);
+         return FV.length == kV.length && FV.every((FV => VV[FV] == GV[FV]))
+       }
+     }), UG.languageData = XG, UG.changeFilter = jG, UG.transactionFilter = RG, UG.transactionExtender = eG, fG.reconfigure = OG.define();
+     class EG {
+       eq(VV) {
+         return this == VV
+ ... (4 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16173-L16178` → after: `L1661-L1713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1661-L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1661-L1713) · [Before (L16173-L16178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16173-L16178)

```diff
-       let eI = -1;
-       return II.changeByRange((AI => {
-         let XI = [];
-         for (let KI = AI.from; KI <= AI.to;) {
-           let aI = II.doc.lineAt(KI);
-           aI.number > eI && (AI.empty || AI.to > aI.from) && (LI(aI, XI, AI), eI = aI.number), KI = aI.to + 1
+       return VV == GV || VV.constructor == GV.constructor && VV.eq(GV)
+     }
+     EG.prototype.startSide = EG.prototype.endSide = 0, EG.prototype.point = !1, EG.prototype.mapMode = mV.TrackDel;
+     class rG {
+       constructor(VV, GV, FV) {
+         this.from = VV, this.to = GV, this.value = FV
+       }
+       static create(VV, GV, FV) {
+         return new rG(VV, GV, FV)
+       }
+     }
+ 
+     function ZG(VV, GV) {
+       return VV.from - GV.from || VV.value.startSide - GV.value.startSide
+     }
+     class WG {
+ ... (37 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16182-L16183` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1716-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1716-L1717) · [Before (L16182-L16183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16182-L16183)

```diff
-           changes: XI,
-           range: KI.m.range(aI.mapPos(AI.anchor, 1), aI.mapPos(AI.head, 1))
+           mapped: FV.length ? new WG(kV, iV, FV, fV) : null,
+           pos: lV
```

#### 178. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16185` → after: `L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1719) · [Before (L16185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16185)

```diff
-       }))
+       }
```

#### 179. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16187-L16201` → after: `L1721-L1741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1721-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1721-L1741) · [Before (L16187-L16201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16187-L16201)

```diff
-     const QL = II => {
-         let {
-           state: LI,
-           dispatch: eI
-         } = II;
-         return !LI.readOnly && (eI(LI.update(jL(LI, ((II, eI) => {
-           eI.push({
-             from: II.from,
-             insert: LI.facet(fI.nb)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       iL = II => {
+     class vG {
+       constructor(VV, GV, FV, kV) {
+         this.chunkPos = VV, this.chunk = GV, this.nextLayer = FV, this.maxPoint = kV
+       }
+       static create(VV, GV, FV, kV) {
+         return new vG(VV, GV, FV, kV)
+       }
+       get length() {
+         let VV = this.chunk.length - 1;
+         return VV < 0 ? 0 : Math.max(this.chunkEnd(VV), this.nextLayer.length)
+       }
+       get size() {
+         if (this.isEmpty) return 0;
+         let VV = this.nextLayer.size;
+         for (let GV of this.chunk) VV += GV.value.length;
+         return VV
+ ... (5 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16203-L16592` → after: `L1743-L1763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1743-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1743-L1763) · [Before (L16203-L16592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16203-L16592)

```diff
-           state: LI,
-           dispatch: eI
-         } = II;
-         return !LI.readOnly && (eI(LI.update(jL(LI, ((II, eI) => {
-           let AI = /^\s*/.exec(II.text)[0];
-           if (!AI) return;
-           let XI = (0, KI.W)(AI, LI.tabSize),
-             aI = 0,
-             SI = (0, fI.jb)(LI, Math.max(0, XI - (0, fI.Z)(LI)));
-           for (; aI < AI.length && aI < SI.length && AI.charCodeAt(aI) == SI.charCodeAt(aI);) aI++;
-           eI.push({
-             from: II.from + aI,
-             to: II.from + AI.length,
-             insert: SI.slice(aI)
-           })
-         })), {
- ... (374 more removed lines; see GitHub link above)
+           add: GV = [],
+           sort: FV = !1,
+           filterFrom: kV = 0,
+           filterTo: iV = this.length
+         } = VV, lV = VV.filter;
+         if (0 == GV.length && !lV) return this;
+         if (FV && (GV = GV.slice().sort(ZG)), this.isEmpty) return GV.length ? vG.of(GV) : this;
+         let fV = new HG(this, null, -1).goto(0),
+           KV = 0,
+           yV = [],
+           IV = new SG;
+         for (; fV.value || KV < GV.length;)
+           if (KV < GV.length && (fV.from - GV[KV].from || fV.startSide - GV[KV].value.startSide) >= 0) {
+             let VV = GV[KV++];
+             IV.addInner(VV.from, VV.to, VV.value) || yV.push(VV)
+           } else 1 == fV.rangeIndex && fV.chunkIndex < this.chunk.length && (KV == GV.length || this.chunkEnd(fV.chunkIndex) < GV[KV].from) && (!lV || kV > this.chunkEnd(fV.chunkIndex) || iV < this.chunkPos[fV.chunkIndex]) && IV.addChunk(this.chunkPos[fV.chunkIndex], this.chunk[f … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16594-L16646` → after: `L1765-L1782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1765-L1782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1765-L1782) · [Before (L16594-L16646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16594-L16646)

```diff
-       }, {
-         key: "Ctrl-Alt-h",
-         run: nL
-       }, {
-         key: "Ctrl-o",
-         run: II => {
-           let {
-             state: LI,
-             dispatch: eI
-           } = II;
-           if (LI.readOnly) return !1;
-           let AI = LI.changeByRange((II => ({
-             changes: {
-               from: II.from,
-               to: II.to,
-               insert: KI.K.of(["", ""])
- ... (37 more removed lines; see GitHub link above)
+       }
+       map(VV) {
+         if (VV.empty || this.isEmpty) return this;
+         let GV = [],
+           FV = [],
+           kV = -1;
+         for (let lV = 0; lV < this.chunk.length; lV++) {
+           let iV = this.chunkPos[lV],
+             fV = this.chunk[lV],
+             KV = VV.touchesRange(iV, iV + fV.length);
+           if (!1 === KV) kV = Math.max(kV, fV.maxPoint), GV.push(fV), FV.push(VV.mapPos(iV));
+           else if (!0 === KV) {
+             let {
+               mapped: lV,
+               pos: KV
+             } = fV.map(iV, VV);
+ ... (2 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16648-L16768` → after: `L1784-L1792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1784-L1792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1784-L1792) · [Before (L16648-L16768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16648-L16768)

```diff
-       }, {
-         key: "Ctrl-v",
-         run: aL
-       }].map((II => ({
-         mac: II.key,
-         run: II.run,
-         shift: II.shift
-       }))))),
-       EL = {
-         key: "Tab",
-         run: QL,
-         shift: iL
-       };
-     var xL = eI(54723),
-       YL = eI(54676),
-       rL = eI(54728),
- ... (105 more removed lines; see GitHub link above)
+         let iV = this.nextLayer.map(VV);
+         return 0 == GV.length ? iV : new vG(FV, GV, iV || vG.empty, kV)
+       }
+       between(VV, GV, FV) {
+         if (!this.isEmpty) {
+           for (let kV = 0; kV < this.chunk.length; kV++) {
+             let iV = this.chunkPos[kV],
+               lV = this.chunk[kV];
+             if (GV >= iV && VV <= iV + lV.length && !1 === lV.between(iV, VV - iV, GV - iV, FV)) return
```

#### 183. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16830-L16835` → after: `L1797-L1799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1797-L1799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1797-L1799) · [Before (L16830-L16835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16830-L16835)

```diff
-     }, {
-       dark: !1
-     });
-     class ve {
-       constructor(II, LI) {
-         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = LI, this.timeoutMS = LI, this.callbacks.push(II)
+       iter() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return nG.from([this]).goto(VV)
```

#### 184. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16837-L16847` → after: `L1801-L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1801-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1801-L1831) · [Before (L16837-L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16837-L16847)

```diff
-       gy() {
-         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
-           this.isTimeExhausted = !0;
-           var II = this.callbacks.slice();
-           this.callbacks.length = 0, II.forEach((II => {
-             try {
-               II()
-             } catch (LI) {
-               console.error("TimeoutLatch callback error:", LI)
-             }
-           }))
+       get isEmpty() {
+         return this.nextLayer == this
+       }
+       static iter(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return nG.from(VV).goto(GV)
+       }
+       static compare(VV, GV, FV, kV) {
+         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
+           lV = VV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
+           fV = GV.filter((VV => VV.maxPoint > 0 || !VV.isEmpty && VV.maxPoint >= iV)),
+           KV = PG(lV, fV, FV),
+           yV = new sG(lV, KV, iV),
+           IV = new sG(fV, KV, iV);
+         FV.iterGaps(((VV, GV, FV) => NG(yV, VV, IV, GV, FV, kV))), FV.empty && 0 == FV.length && NG(yV, 0, IV, 0, 0, kV)
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16850-L16851` → after: `L1834-L1847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1834-L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1834-L1847) · [Before (L16850-L16851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16850-L16851)

```diff
-       cancel() {
-         this.isCancelled = !0, this.callbacks.length = 0
+       static spans(VV, GV, FV, kV) {
+         let iV = new sG(VV, null, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1).goto(GV),
+           lV = GV,
+           fV = iV.openStart;
+         for (;;) {
+           let VV = Math.min(iV.to, FV);
+           if (iV.point) {
+             let FV = iV.activeForPoint(iV.to),
+               KV = iV.pointFrom < GV ? FV.length + 1 : iV.point.startSide < 0 ? FV.length : Math.min(FV.length, fV);
+             kV.point(lV, VV, iV.point, FV, KV, iV.pointRank), fV = Math.min(iV.openEnd(VV), FV.length)
+           } else VV > lV && (kV.span(lV, VV, iV.active, fV), fV = iV.openEnd(VV));
+           if (iV.to > FV) return fV + (iV.point && iV.to > FV ? 1 : 0);
+           lV = iV.to, iV.next()
+         }
```

#### 186. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16853-L16854` → after: `L1849-L1861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1849-L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1849-L1861) · [Before (L16853-L16854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16853-L16854)

```diff
-       reset() {
-         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
+       static of (VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           FV = new SG;
+         for (let kV of VV instanceof rG ? [VV] : GV ? function(VV) {
+             if (VV.length > 1)
+               for (let GV = VV[0], FV = 1; FV < VV.length; FV++) {
+                 let kV = VV[FV];
+                 if (ZG(GV, kV) > 0) return VV.slice().sort(ZG);
+                 GV = kV
+               }
+             return VV
+           }(VV) : VV) FV.add(kV.from, kV.to, kV.value);
+         return FV.finish()
```

#### 187. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16856-L16857` → after: `L1863-L1868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1863-L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1863-L1868) · [Before (L16856-L16857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16856-L16857)

```diff
-       get isDone() {
-         return this.isCancelled || this.isTimeExhausted
+       static join(VV) {
+         if (!VV.length) return vG.empty;
+         let GV = VV[VV.length - 1];
+         for (let FV = VV.length - 2; FV >= 0; FV--)
+           for (let kV = VV[FV]; kV != vG.empty; kV = kV.nextLayer) GV = new vG(kV.chunkPos, kV.chunk, GV, Math.max(kV.maxPoint, GV.maxPoint));
+         return GV
```

#### 188. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16862` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1877) · [Before (L16862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16862)

```diff
-         this.interval = null, this.latches = new Set
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.maxPoint = -1, this.setMaxPoint = -1, this.nextLayer = null
```

#### 189. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16864-L16865` → after: `L1879-L1880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1879-L1880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1879-L1880) · [Before (L16864-L16865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16864-L16865)

```diff
-       add(II) {
-         this.latches.add(II), this.start()
+       add(VV, GV, FV) {
+         this.addInner(VV, GV, FV) || (this.nextLayer || (this.nextLayer = new SG)).add(VV, GV, FV)
```

#### 190. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16867-L16868` → after: `L1882-L1885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1882-L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1882-L1885) · [Before (L16867-L16868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16867-L16868)

```diff
-       remove(II) {
-         this.latches.delete(II), 0 === this.latches.size && this.stop()
+       addInner(VV, GV, FV) {
+         let kV = VV - this.lastTo || FV.startSide - this.last.endSide;
+         if (kV <= 0 && (VV - this.lastFrom || FV.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(kV < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = VV), this.from.push(VV - this.chunkStart), this.to.push(GV - this.chunkStart), this.last = FV, this.lastFrom = VV, this.lastTo = GV, this.value.push(FV), FV.poi … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16870-L16875` → after: `L1887-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1887-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1887-L1894) · [Before (L16870-L16875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16870-L16875)

```diff
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((II => {
-             II.gy(), II.isDone && this.remove(II)
-           }))
-         }), 1))
+       addChunk(VV, GV) {
+         if ((VV - this.lastTo || GV.value[0].startSide - this.last.endSide) < 0) return !1;
+         this.from.length && this.finishChunk(!0), this.setMaxPoint = Math.max(this.setMaxPoint, GV.maxPoint), this.chunks.push(GV), this.chunkPos.push(VV);
+         let FV = GV.value.length - 1;
+         return this.last = GV.value[FV], this.lastFrom = GV.from[FV] + VV, this.lastTo = GV.to[FV] + VV, !0
+       }
+       finish() {
+         return this.finishInner(vG.empty)
```

#### 192. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16877-L16878` → after: `L1896-L1899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1896-L1899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1896-L1899) · [Before (L16877-L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       finishInner(VV) {
+         if (this.from.length && this.finishChunk(!1), 0 == this.chunks.length) return VV;
+         let GV = vG.create(this.chunkPos, this.chunks, this.nextLayer ? this.nextLayer.finishInner(VV) : VV, this.setMaxPoint);
+         return this.from = null, GV
```

#### 193. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16885-L16971` → after: `L1903-L1911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1903-L1911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1903-L1911) · [Before (L16885-L16971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16885-L16971)

```diff
-     function pe(II) {
-       var {
-         value: LI,
-         selection: eI,
-         onChange: AI,
-         onStatistics: XI,
-         onCreateEditor: fI,
-         onUpdate: GI,
-         extensions: uI = he,
-         autoFocus: yI,
-         theme: TI = "light",
-         height: HI = null,
-         minHeight: vI = null,
-         maxHeight: cI = null,
-         width: JI = null,
-         minWidth: BI = null,
- ... (71 more removed lines; see GitHub link above)
+     function PG(VV, GV, FV) {
+       let kV = new Map;
+       for (let lV of VV)
+         for (let VV = 0; VV < lV.chunk.length; VV++) lV.chunk[VV].maxPoint <= 0 && kV.set(lV.chunk[VV], lV.chunkPos[VV]);
+       let iV = new Set;
+       for (let lV of GV)
+         for (let VV = 0; VV < lV.chunk.length; VV++) {
+           let GV = kV.get(lV.chunk[VV]);
+           null == GV || (FV ? FV.mapPos(GV) : GV) != lV.chunkPos[VV] || (null === FV || void 0 === FV ? void 0 : FV.touchesRange(GV, GV + lV.chunk[VV].length)) || iV.add(lV.chunk[VV])
```

#### 194. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16973-L16997` → after: `L1913-L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1913-L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1913-L1934) · [Before (L16973-L16997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16973-L16997)

```diff
-         return !1 === eI && GI.push(SI.i.editable.of(!1)), AI && GI.push(KI.p.readOnly.of(!0)), [...GI]
-       }({
-         theme: TI,
-         editable: zI,
-         readOnly: dI,
-         placeholder: pI,
-         indentWithTab: CI,
-         basicSetup: wI
-       }), QI = [ZI, NI, ...jI];
-       return GI && "function" === typeof GI && QI.push(SI.i.updateListener.of(GI)), QI = QI.concat(uI), (0, aI.useLayoutEffect)((() => {
-         if (sI && !nI) {
-           var II = {
-               doc: LI,
-               selection: eI,
-               extensions: QI
-             },
- ... (9 more removed lines; see GitHub link above)
+       return iV
+     }
+     class HG {
+       constructor(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = VV, this.skip = GV, this.minPoint = FV, this.rank = kV
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(VV, GV, !1), this
+ ... (6 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L16999-L17000` → after: `L1936-L1938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1936-L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1936-L1938) · [Before (L16999-L17000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L16999-L17000)

```diff
-         return () => {
-           FI && (DI(void 0), lI(void 0))
+         if (this.chunkIndex < this.layer.chunk.length) {
+           let kV = this.layer.chunk[this.chunkIndex].findIndex(VV - this.layer.chunkPos[this.chunkIndex], GV, !0);
+           (!FV || this.rangeIndex < kV) && this.setRangeIndex(kV)
```

#### 196. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17002-L17026` → after: `L1940-L1954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1940-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1940-L1954) · [Before (L17002-L17026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17002-L17026)

```diff
-       }), [sI, nI]), (0, aI.useEffect)((() => {
-         II.container && WI(II.container)
-       }), [II.container]), (0, aI.useEffect)((() => () => {
-         FI && (FI.destroy(), lI(void 0)), OI.current && (OI.current.cancel(), OI.current = null)
-       }), [FI]), (0, aI.useEffect)((() => {
-         yI && FI && FI.focus()
-       }), [yI, FI]), (0, aI.useEffect)((() => {
-         FI && FI.dispatch({
-           effects: KI.F.reconfigure.of(QI)
-         })
-       }), [TI, uI, HI, vI, cI, JI, BI, hI, pI, zI, dI, CI, wI, AI, GI]), (0, aI.useEffect)((() => {
-         if (void 0 !== LI) {
-           var II = FI ? FI.state.doc.toString() : "";
-           if (FI && LI !== II) {
-             var eI = () => {
-               FI && LI !== FI.state.doc.toString() && FI.dispatch({
- ... (9 more removed lines; see GitHub link above)
+         this.next()
+       }
+       forward(VV, GV) {
+         (this.to - VV || this.endSide - GV) < 0 && this.gotoInner(VV, GV, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
+             break
+           } {
+             let VV = this.layer.chunkPos[this.chunkIndex],
+               GV = this.layer.chunk[this.chunkIndex],
+               FV = VV + GV.from[this.rangeIndex];
+             if (this.from = FV, this.to = VV + GV.to[this.rangeIndex], this.value = GV.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
```

#### 197. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17029-L17035` → after: `L1957-L1969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1957-L1969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1957-L1969) · [Before (L17029-L17035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17029-L17035)

```diff
-       }), [LI, FI]), {
-         state: nI,
-         setState: DI,
-         view: FI,
-         setView: lI,
-         container: sI,
-         setContainer: WI
+       }
+       setRangeIndex(VV) {
+         if (VV == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = VV
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(VV) {
+         return this.from - VV.from || this.startSide - VV.startSide || this.rank - VV.rank || this.to - VV.to || this.endSide - VV.endSide
```

#### 198. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17038-L17123` → after: `L1972-L2003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L1972-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L1972-L2003) · [Before (L17038-L17123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17038-L17123)

```diff
-     var ze = eI(1336),
-       de = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
-       Ce = (0, aI.forwardRef)(((II, LI) => {
-         var {
-           className: eI,
-           value: KI = "",
-           selection: SI,
-           extensions: fI = [],
-           onChange: GI,
-           onStatistics: uI,
-           onCreateEditor: yI,
-           onUpdate: TI,
-           autoFocus: HI,
-           theme: vI = "light",
-           height: cI,
-           minHeight: JI,
- ... (70 more removed lines; see GitHub link above)
+     class nG {
+       constructor(VV) {
+         this.heap = VV
+       }
+       static from(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           kV = [];
+         for (let iV = 0; iV < VV.length; iV++)
+           for (let lV = VV[iV]; !lV.isEmpty; lV = lV.nextLayer) lV.maxPoint >= FV && kV.push(new HG(lV, GV, FV, iV));
+         return 1 == kV.length ? kV[0] : new nG(kV)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(VV) {
+ ... (16 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17130-L17135` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2008-L2013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2008-L2013) · [Before (L17130-L17135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17130-L17135)

```diff
-       if ("string" == typeof LI) II.appendChild(document.createTextNode(LI));
-       else if (null == LI);
-       else if (null != LI.nodeType) II.appendChild(LI);
-       else {
-         if (!Array.isArray(LI)) throw new RangeError("Unsupported child node: " + LI);
-         for (var eI = 0; eI < LI.length; eI++) XI(II, LI[eI])
+       for (let FV = VV[GV];;) {
+         let kV = 1 + (GV << 1);
+         if (kV >= VV.length) break;
+         let iV = VV[kV];
+         if (kV + 1 < VV.length && iV.compare(VV[kV + 1]) >= 0 && (iV = VV[kV + 1], kV++), FV.compare(iV) < 0) break;
+         VV[kV] = FV, VV[GV] = iV, GV = kV
```

#### 200. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17150-L17174` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2017-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2017-L2018) · [Before (L17150-L17174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17150-L17174)

```diff
-       constructor(II, LI) {
-         this.rules = [];
-         let {
-           finish: eI
-         } = LI || {};
- 
-         function AI(II) {
-           return /^@/.test(II) ? [II] : II.split(/,\s*/)
-         }
- 
-         function XI(II, LI, aI, KI) {
-           let SI = [],
-             fI = /^@(\w+)\b/.exec(II[0]),
-             GI = fI && "keyframes" == fI[1];
-           if (fI && null == LI) return aI.push(II[0] + ";");
-           for (let eI in LI) {
- ... (9 more removed lines; see GitHub link above)
+       constructor(VV, GV, FV) {
+         this.minPoint = FV, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = nG.from(VV, GV, FV)
```

#### 201. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17176-L17177` → after: `L2020-L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2020-L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2020-L2022) · [Before (L17176-L17177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17176-L17177)

```diff
-       getRules() {
-         return this.rules.join("\n")
+       goto(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(VV, GV), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = VV, this.endSide = GV, this.openStart = -1, this.next(), this
```

#### 202. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17179-L17181` → after: `L2024-L2026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2024-L2026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2024-L2026) · [Before (L17179-L17181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17179-L17181)

```diff
-       static newName() {
-         let II = aI[AI] || 1;
-         return aI[AI] = II + 1, "\u037c" + II.toString(36)
+       forward(VV, GV) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - VV || this.active[this.minActive].endSide - GV) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(VV, GV)
```

#### 203. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17183-L17186` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2028-L2029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2028-L2029) · [Before (L17183-L17186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17183-L17186)

```diff
-       static mount(II, LI, eI) {
-         let AI = II[XI],
-           aI = eI && eI.nonce;
-         AI ? aI && AI.setNonce(aI) : AI = new fI(II, aI), AI.mount(Array.isArray(LI) ? LI : [LI], II)
+       removeActive(VV) {
+         bG(this.active, VV), bG(this.activeTo, VV), bG(this.activeRank, VV), this.minActive = QG(this.active, this.activeTo)
```

#### 204. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17188-L17199` → after: `L2031-L2039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2031-L2039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2031-L2039) · [Before (L17188-L17199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17188-L17199)

```diff
-     }
-     let SI = new Map;
-     class fI {
-       constructor(II, LI) {
-         let eI = II.ownerDocument || II,
-           AI = eI.defaultView;
-         if (!II.head && II.adoptedStyleSheets && AI.CSSStyleSheet) {
-           let LI = SI.get(eI);
-           if (LI) return II[XI] = LI;
-           this.sheet = new AI.CSSStyleSheet, SI.set(eI, this)
-         } else this.styleTag = eI.createElement("style"), LI && this.styleTag.setAttribute("nonce", LI);
-         this.modules = [], II[XI] = this
+       addActive(VV) {
+         let GV = 0,
+           {
+             value: FV,
+             to: kV,
+             rank: iV
+           } = this.cursor;
+         for (; GV < this.activeRank.length && (iV - this.activeRank[GV] || kV - this.activeTo[GV]) > 0;) GV++;
+         hG(this.active, GV, FV), hG(this.activeTo, GV, kV), hG(this.activeRank, GV, iV), VV && hG(VV, GV, this.cursor.from), this.minActive = QG(this.active, this.activeTo)
```

#### 205. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17201-L17210` → after: `L2041-L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2041-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2041-L2053) · [Before (L17201-L17210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17201-L17210)

```diff
-       mount(II, LI) {
-         let eI = this.sheet,
-           AI = 0,
-           XI = 0;
-         for (let aI = 0; aI < II.length; aI++) {
-           let LI = II[aI],
-             KI = this.modules.indexOf(LI);
-           if (KI < XI && KI > -1 && (this.modules.splice(KI, 1), XI--, KI = -1), -1 == KI) {
-             if (this.modules.splice(XI++, 0, LI), eI)
-               for (let II = 0; II < LI.rules.length; II++) eI.insertRule(LI.rules[II], AI++)
+       next() {
+         let VV = this.to,
+           GV = this.point;
+         this.point = null;
+         let FV = this.openStart < 0 ? [] : null;
+         for (;;) {
+           let kV = this.minActive;
+           if (kV > -1 && (this.activeTo[kV] - this.cursor.from || this.active[kV].endSide - this.cursor.startSide) < 0) {
+             if (this.activeTo[kV] > VV) {
+               this.to = this.activeTo[kV], this.endSide = this.active[kV].endSide;
+               break
+             }
+             this.removeActive(kV), FV && bG(FV, kV)
```

#### 206. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17212-L17213` → after: `L2055-L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2055-L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2055-L2071) · [Before (L17212-L17213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17212-L17213)

```diff
-             for (; XI < KI;) AI += this.modules[XI++].rules.length;
-             AI += LI.rules.length, XI++
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
+             }
+             if (this.cursor.from > VV) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let VV = this.cursor.value;
+               if (VV.point) {
+                 if (!(GV && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = VV, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = VV.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(FV), this.cursor.next()
+ ... (1 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17216-L17222` → after: `L2074-L2076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2074-L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2074-L2076) · [Before (L17216-L17222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17216-L17222)

```diff
-         if (eI) LI.adoptedStyleSheets.indexOf(this.sheet) < 0 && (LI.adoptedStyleSheets = [this.sheet, ...LI.adoptedStyleSheets]);
-         else {
-           let II = "";
-           for (let LI = 0; LI < this.modules.length; LI++) II += this.modules[LI].getRules() + "\n";
-           this.styleTag.textContent = II;
-           let eI = LI.head || LI;
-           this.styleTag.parentNode != eI && eI.insertBefore(this.styleTag, eI.firstChild)
+         if (FV) {
+           this.openStart = 0;
+           for (let GV = FV.length - 1; GV >= 0 && FV[GV] < VV; GV--) this.openStart++
```

#### 208. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L17225-L17226` → after: `L2079-L2143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L2079-L2143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L2079-L2143) · [Before (L17225-L17226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L17225-L17226)

```diff
-       setNonce(II) {
-         this.styleTag && this.styleTag.getAttribute("nonce") != II && this.styleTag.setAttribute("nonce", II)
+       activeForPoint(VV) {
+         if (!this.active.length) return this.active;
+         let GV = [];
+         for (let FV = this.active.length - 1; FV >= 0 && !(this.activeRank[FV] < this.pointRank); FV--)(this.activeTo[FV] > VV || this.activeTo[FV] == VV && this.active[FV].endSide >= this.point.endSide) && GV.push(this.active[FV]);
+         return GV.reverse()
+       }
+       openEnd(VV) {
+         let GV = 0;
+         for (let FV = this.activeTo.length - 1; FV >= 0 && this.activeTo[FV] > VV; FV--) GV++;
+         return GV
+       }
+     }
+ 
+     function NG(VV, GV, FV, kV, iV, lV) {
+       VV.goto(GV), FV.goto(kV);
+       let fV = kV + iV,
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/359.js#L4)

```diff
-   54678: (II, LI, eI) => {
+   54524: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L28` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/359.js#L6) · [Before (L6-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/359.js#L6-L28)

```diff
-       c: () => hL,
-       g: () => DI,
-       ChangeSet: () => OI,
-       i: () => lL,
-       m: () => EI,
-       p: () => ML,
-       t: () => rI,
-       v: () => nI,
-       w: () => XL,
-       B: () => EL,
-       y: () => xL,
-       D: () => ZL,
-       F: () => dL,
-       J: () => kI,
-       K: () => cI,
-       L: () => CL,
- ... (7 more removed lines; see GitHub link above)
+       c: () => kV
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L30-L1090` → after: `L8-L6414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L8-L6414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/359.js#L8-L6414) · [Before (L30-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/359.js#L30-L1090)

```diff
-     let AI = [],
-       XI = [];
- 
-     function aI(II) {
-       if (II < 768) return !1;
-       for (let LI = 0, eI = AI.length;;) {
-         let aI = LI + eI >> 1;
-         if (II < AI[aI]) eI = aI;
-         else {
-           if (!(II >= XI[aI])) return !0;
-           LI = aI + 1
-         }
-         if (LI == eI) return !1
-       }
-     }
- 
- ... (1045 more removed lines; see GitHub link above)
+     const kV = String.raw`interface Map<K, V> {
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
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (6391 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L1092-L2146` → after: `L6416-L7448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR6416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L6416-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/359.js#L6416-L7448) · [Before (L1092-L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/359.js#L1092-L2146)

```diff
-     class kI {
-       constructor(II, LI, eI, AI, XI) {
-         this.id = II, this.createF = LI, this.updateF = eI, this.compareF = AI, this.spec = XI, this.provides = void 0
-       }
-       static define(II) {
-         let LI = new kI(YI++, II.create, II.update, II.compare || ((II, LI) => II === LI), II);
-         return II.provide && (LI.provides = II.provide(LI)), LI
-       }
-       create(II) {
-         let LI = II.facet(bI).find((II => II.field == this));
-         return ((null === LI || void 0 === LI ? void 0 : LI.create) || this.createF)(II)
-       }
-       slot(II) {
-         let LI = II[this.id] >> 1;
-         return {
-           create: II => (II.values[LI] = this.create(II), 1),
- ... (1039 more removed lines; see GitHub link above)
+     const kV = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (1017 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/360.js#L4-L13) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   54748: (II, LI, eI) => {
+   54531: (VV, GV, FV) => {
+     function kV() {
+       return kV = Object.assign ? Object.assign.bind() : function(VV) {
+         for (var GV = 1; GV < arguments.length; GV++) {
+           var FV = arguments[GV];
+           for (var kV in FV)({}).hasOwnProperty.call(FV, kV) && (VV[kV] = FV[kV])
+         }
+         return VV
+       }, kV.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/360.js#L15-L16) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/360.js#L6)

```diff
-       e: () => AI
+       d: () => MV,
+       g: () => KV
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L7448` → after: `L18-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L18-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/360.js#L18-L230) · [Before (L8-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/360.js#L8-L7448)

```diff
-     const AI = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7425 more removed lines; see GitHub link above)
+     var iV = !1;
+     try {
+       iV = "undefined" !== typeof localStorage
+     } catch (jV) {}
+     var lV = "undefined" !== typeof process,
+       fV = iV && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || lV && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(VV) {
+         return ""
+       };
+ ... (197 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L31` → after: `L4-L112530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4-L112530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L4-L112530) · [Before (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L4-L31)

```diff
-   54757: (II, LI, eI) => {
-     function AI() {
-       return AI = Object.assign ? Object.assign.bind() : function(II) {
-         for (var LI = 1; LI < arguments.length; LI++) {
-           var eI = arguments[LI];
-           for (var AI in eI)({}).hasOwnProperty.call(eI, AI) && (II[AI] = eI[AI])
-         }
-         return II
-       }, AI.apply(null, arguments)
-     }
-     eI.d(LI, {
-       b: () => TI,
-       f: () => SI
-     });
-     var XI = !1;
-     try {
- ... (12 more removed lines; see GitHub link above)
+   54545: (VV, GV, FV) => {
+     var kV = "/index.js",
+       iV = {};
+     (VV => {
+       var GV = Object.defineProperty,
+         iV = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (VV, FV) => {
+           for (var kV in FV) GV(VV, kV, {
+             get: FV[kV],
+             enumerable: !0
+           })
+         }),
+         lV = {};
+       iV(lV, {
+         ANONYMOUS: () => x9,
+         AccessFlags: () => Il,
+         AssertionLevel: () => wF,
+ ... (112511 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L35-L48` → after: `L122260-L122654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R122260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L122260-L122654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L122260-L122654) · [Before (L35-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L35-L48)

```diff
-     function SI(II, LI, eI, XI, aI) {
-       void 0 === XI && (XI = {});
-       var KI = AI({}, uI(eI), XI),
-         SI = function(II, LI, eI, XI, aI) {
-           var KI = [].concat(LI),
-             SI = HI(II, eI, XI),
-             fI = SI.compilerHost,
-             GI = SI.updateFile,
-             uI = SI.deleteFile,
-             yI = new Map,
-             TI = 0,
-             vI = AI({}, fI, {
-               getProjectVersion: function() {
-                 return TI.toString()
+       function otV(VV) {
+         return void 0 !== VV.kind
+       }
+ 
+       function OtV(VV) {
+         VV.print(!1, !1, !1)
+       }
+ 
+       function ttV(VV) {
+         let GV, FV, kV;
+         const iV = {
+           get(VV, GV, iV, lV) {
+             if (FV && kV === fV(VV, iV, lV)) return FV.get(GV)
+           },
+           set(FV, kV, iV, fV, yV, IV, dV) {
+             if (lV(FV, iV, fV).set(kV, KV(yV, IV, dV, void 0, !1)), dV)
+ ... (379 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L50-L51` → after: `L122656-L122668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R122656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L122656-L122668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L122656-L122668) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L50-L51)

```diff
-               getCompilationSettings: function() {
-                 return eI
+               openExternalProject: VV => (this.projectService.openExternalProject(VV.arguments, !0), this.requiredResponse(!0)),
+               openExternalProjects: VV => (this.projectService.openExternalProjects(VV.arguments.projects), this.requiredResponse(!0)),
+               closeExternalProject: VV => (this.projectService.closeExternalProject(VV.arguments.projectFileName, !0), this.requiredResponse(!0)),
+               synchronizeProjectList: VV => {
+                 const GV = this.projectService.synchronizeProjectList(VV.arguments.knownProjects, VV.arguments.includeProjectReferenceRedirectInfo);
+                 if (!GV.some((VV => VV.projectErrors && 0 !== VV.projectErrors.length))) return this.requiredResponse(GV);
+                 const FV = mV(GV, (VV => VV.projectErrors && 0 !== VV.projectErrors.length ? {
+                   info: VV.info,
+                   changes: VV.changes,
+                   files: VV.files,
+                   projectErrors: this.convertToDiagnosticsWithLinePosition(VV.projectErrors, void 0)
+                 } : VV));
+                 return this.requiredResponse(FV)
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L53-L54` → after: `L122670-L123056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R122670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L122670-L123056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L122670-L123056) · [Before (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L53-L54)

```diff
-               getCustomTransformers: function() {
-                 return aI
+               updateOpen: VV => (this.changeSeq++, this.projectService.applyChangesInOpenFiles(VV.arguments.openFiles && DV(VV.arguments.openFiles, (VV => ({
+                 fileName: VV.file,
+                 content: VV.fileContent,
+                 scriptKind: VV.scriptKindName,
+                 projectRootPath: VV.projectRootPath
+               }))), VV.arguments.changedFiles && DV(VV.arguments.changedFiles, (VV => ({
+                 fileName: VV.fileName,
+                 changes: vV(jG(VV.textChanges), (GV => {
+                   const FV = gk.checkDefined(this.projectService.getScriptInfo(VV.fileName)),
+                     kV = FV.lineOffsetToPosition(GV.start.line, GV.start.offset),
+                     iV = FV.lineOffsetToPosition(GV.end.line, GV.end.offset);
+                   return kV >= 0 ? {
+                     span: {
+                       start: kV,
+                       length: iV - kV
+                     },
+ ... (371 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L56-L57` → after: `L123058-L123061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R123058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L123058-L123061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L123058-L123061) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L56-L57)

```diff
-               getScriptFileNames: function() {
-                 return KI.slice()
+               yV = (GV, FV) => {
+                 if (this.semanticCheck(GV, FV), this.changeSeq === iV) return this.getPreferences(GV).disableSuggestions ? KV() : void VV.immediate("suggestionCheck", (() => {
+                   this.suggestionCheck(GV, FV), KV()
+                 }))
```

#### 6. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L59-L61` → after: `L123063-L123371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R123063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L123063-L123371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L123063-L123371) · [Before (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L59-L61)

```diff
-               getScriptSnapshot: function(LI) {
-                 var eI = II.readFile(LI);
-                 if (eI && "string" === typeof eI) return XI.ScriptSnapshot.fromString(eI)
+               IV = () => {
+                 if (this.changeSeq !== iV) return;
+                 let FV, lV = GV[fV];
+                 if (iF(lV) ? lV = this.toPendingErrorCheck(lV) : "ranges" in lV && (FV = lV.ranges, lV = this.toPendingErrorCheck(lV.file)), !lV) return KV();
+                 const {
+                   fileName: IV,
+                   project: dV
+                 } = lV;
+                 return ytV(dV), dV.containsFile(IV, kV) && (this.syntacticCheck(IV, dV), this.changeSeq === iV) ? 0 !== dV.projectService.serverMode ? KV() : FV ? VV.immediate("regionSemanticCheck", (() => {
+                   const GV = this.projectService.getScriptInfoForNormalizedPath(IV);
+                   GV && this.regionSemanticCheck(IV, dV, FV.map((VV => this.getRange({
+                     file: IV,
+                     ...VV
+                   }, GV)))), this.changeSeq === iV && VV.immediate("semanticCheck", (() => yV(IV, dV)))
+                 })) : void VV.immediate("semanticCheck", (() => yV(IV, dV))) : void 0
+               };
+ ... (293 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L63-L64` → after: `L123373-L123775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R123373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L123373-L123775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L123373-L123775) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L63-L64)

```diff
-               getScriptVersion: function(II) {
-                 return yI.get(II) || "0"
+               end: {
+                 line: lV.line + 1,
+                 offset: lV.character + 1
+               }
+             }
+           }
+           toFileSpanWithContext(VV, GV, FV, kV) {
+             const iV = this.toFileSpan(VV, GV, kV),
+               lV = FV && this.toFileSpan(VV, FV, kV);
+             return lV ? {
+               ...iV,
+               contextStart: lV.start,
+               contextEnd: lV.end
+             } : iV
+           }
+           getTypeDefinition(VV) {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L66-L71` → after: `L123777-L124121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R123777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L123777-L124121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L123777-L124121) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L66-L71)

```diff
-               writeFile: II.writeFile
-             }),
-             cI = {
-               languageServiceHost: vI,
-               updateFile: function(II) {
-                 TI++, yI.set(II.fileName, TI.toString()), KI.includes(II.fileName) || KI.push(II.fileName), GI(II)
+               fV = rtV(FV, this.getDefaultProject(VV), lV, lV, ZtV, (VV => (this.logger.info(`Finding references to file ${kV} in project ${VV.getProjectName()}`), VV.getLanguageService().getFileReferences(kV))));
+             let KV;
+             if (FF(fV)) KV = fV;
+             else {
+               KV = [];
+               const VV = JtV(this.host.useCaseSensitiveFileNames);
+               fV.forEach((GV => {
+                 for (const FV of GV) VV.has(FV) || (KV.push(FV), VV.add(FV))
+               }))
+             }
+             if (!GV) return KV;
+             return {
+               refs: KV.map((VV => FqV(this.projectService, VV, iV))),
+               symbolName: `"${VV.file}"`
+             }
+           }
+ ... (329 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L73-L114` → after: `L124123-L124817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124123-L124817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124123-L124817) · [Before (L73-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L73-L114)

```diff
-               deleteFile: function(II) {
-                 TI++, yI.set(II.fileName, TI.toString());
-                 var LI = KI.indexOf(II.fileName); - 1 !== LI && KI.splice(LI, 1), uI(II)
-               }
-             };
-           return cI
-         }(II, LI, KI, eI, aI),
-         fI = SI.languageServiceHost,
-         GI = SI.updateFile,
-         yI = SI.deleteFile,
-         TI = eI.createLanguageService(fI),
-         vI = TI.getCompilerOptionsDiagnostics();
-       if (vI.length) {
-         var cI = HI(II, XI, eI);
-         throw new Error(eI.formatDiagnostics(vI, cI.compilerHost))
-       }
- ... (26 more removed lines; see GitHub link above)
+               jf: VV.insertString
+             })))
+           }
+           reload(VV) {
+             const GV = OoV(VV.file),
+               FV = void 0 === VV.tmpfile ? void 0 : OoV(VV.tmpfile),
+               kV = this.projectService.getScriptInfoForNormalizedPath(GV);
+             kV && (this.changeSeq++, kV.reloadFromFile(FV))
+           }
+           saveToTmp(VV, GV) {
+             const FV = this.projectService.getScriptInfo(VV);
+             FV && FV.saveTo(GV)
+           }
+           closeClientFile(VV) {
+             if (!VV) return;
+             const GV = fK(VV);
+ ... (679 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L119-L121` → after: `L124821-L124826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124821-L124826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124821-L124826) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L119-L121)

```diff
-     function fI(II) {
-       throw new Error("Method '" + II + "' is not implemented.")
-     }
+       function htV(VV, GV) {
+         return {
+           start: GV.positionToLineOffset(VV.start),
+           end: GV.positionToLineOffset(Qy(VV))
+         }
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L123-L148` → after: `L124828-L124836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124828-L124836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124828-L124836) · [Before (L123-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L123-L148)

```diff
-     function GI(II, LI) {
-       return function() {
-         for (var eI = arguments.length, AI = new Array(eI), XI = 0; XI < eI; XI++) AI[XI] = arguments[XI];
-         var aI = LI.apply(void 0, AI),
-           SI = "string" === typeof aI ? aI.slice(0, 80) + "..." : aI;
-         return KI.apply(void 0, ["> " + II].concat(AI)), KI("< " + SI), aI
-       }
-     }
-     var uI = function(II) {
-         return AI({}, II.getDefaultCompilerOptions(), {
-           jsx: II.JsxEmit.React,
-           strict: !0,
-           esModuleInterop: !0,
-           module: II.ModuleKind.ESNext,
-           suppressOutputPathCheck: !0,
-           skipLibCheck: !0,
- ... (10 more removed lines; see GitHub link above)
+       function QtV(VV, GV, FV) {
+         const kV = htV(VV, FV),
+           iV = GV && htV(GV, FV);
+         return iV ? {
+           ...kV,
+           contextStart: iV.start,
+           contextEnd: iV.end
+         } : kV
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L150-L168` → after: `L124838-L124977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124838-L124977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124838-L124977) · [Before (L150-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L150-L168)

```diff
-     function TI(II) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return fI("createDirectory")
-         },
-         directoryExists: GI("directoryExists", (function(LI) {
-           return Array.from(II.keys()).some((function(II) {
-             return II.startsWith(LI)
-           }))
-         })),
-         exit: function() {
-           return fI("exit")
-         },
-         fileExists: GI("fileExists", (function(LI) {
-           return II.has(LI) || II.has(yI(LI))
- ... (3 more removed lines; see GitHub link above)
+       function VqV(VV, GV) {
+         return otV(VV) ? {
+           line: (FV = VV.getLineAndCharacterOfPosition(GV)).line + 1,
+           offset: FV.character + 1
+         } : VV.positionToLineOffset(GV);
+         var FV
+       }
+ 
+       function GqV(VV, GV, FV, kV) {
+         const iV = function(VV, GV, FV) {
+             for (const {
+                 fileName: kV,
+                 textChanges: iV
+               }
+               of FV)
+               if (kV === GV)
+ ... (124 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L170-L171` → after: `L124979-L124985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124979-L124985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124979-L124985) · [Before (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L170-L171)

```diff
-         getDirectories: function() {
-           return []
+         fqV = class {
+           constructor(VV, GV, FV) {
+             this.pos = VV, this.deleteLen = GV, this.insertedText = FV
+           }
+           getTextChangeRange() {
+             return wI(RI(this.pos, this.deleteLen), this.insertedText ? this.insertedText.length : 0)
+           }
```

#### 14. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L173-L174` → after: `L124987-L125069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R124987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L124987-L125069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L124987-L125069) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L173-L174)

```diff
-         getExecutingFilePath: function() {
-           return fI("getExecutingFilePath")
+         KqV = class VV {
+           constructor() {
+             this.changes = [], this.versions = new Array(VV.maxVersions), this.minVersion = 0, this.currentVersion = 0
+           }
+           versionToIndex(GV) {
+             if (!(GV < this.minVersion || GV > this.currentVersion)) return GV % VV.maxVersions
+           }
+           currentVersionToIndex() {
+             return this.currentVersion % VV.maxVersions
+           }
+           edit(GV, FV, kV) {
+             this.changes.push(new fqV(GV, FV, kV)), (this.changes.length > VV.changeNumberThreshold || FV > VV.changeLengthThreshold || kV && kV.length > VV.changeLengthThreshold) && this.getSnapshot()
+           }
+           getSnapshot() {
+             return this._getSnapshot()
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L176-L184` → after: `L125071-L125197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125071-L125197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125071-L125197) · [Before (L176-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L176-L184)

```diff
-         readDirectory: GI("readDirectory", (function(LI) {
-           return "/" === LI ? Array.from(II.keys()) : []
-         })),
-         readFile: GI("readFile", (function(LI) {
-           var eI;
-           return null != (eI = II.get(LI)) ? eI : II.get(yI(LI))
-         })),
-         resolvePath: function(II) {
-           return II
+         dqV = class VV {
+           constructor() {
+             this.checkEdits = !1
+           }
+           absolutePositionOfStartOfLine(VV) {
+             return this.lineNumberToInfo(VV).absolutePosition
+           }
+           positionToLineOffset(VV) {
+             const {
+               oneBasedLine: GV,
+               zeroBasedColumn: FV
+             } = this.root.charOffsetToLineInfo(1, VV);
+             return {
+               line: GV,
+               offset: FV + 1
+             }
+ ... (111 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L186-L189` → after: `L125199-L125334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125199-L125334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125199-L125334) · [Before (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return fI("write")
+         XqV = class VV {
+           constructor() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+             this.children = VV, this.totalChars = 0, this.totalLines = 0, VV.length && this.updateCounts()
+           }
+           isLeaf() {
+             return !1
+           }
+           updateCounts() {
+             this.totalChars = 0, this.totalLines = 0;
+             for (const VV of this.children) this.totalChars += VV.charCount(), this.totalLines += VV.lineCount()
+           }
+           execWalk(VV, GV, FV, kV, iV) {
+             return FV.pre && FV.pre(VV, GV, this.children[kV], this, iV), FV.goSubtree ? (this.children[kV].walk(VV, GV, FV), FV.post && FV.post(VV, GV, this.children[kV], this, iV)) : FV.goSubtree = !0, FV.done
+           }
+           skipChild(VV, GV, FV, kV, iV) {
+ ... (120 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L191-L192` → after: `L125336-L125351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125336-L125351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125336-L125351) · [Before (L191-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L191-L192)

```diff
-         writeFile: function(LI, eI) {
-           II.set(LI, eI)
+         MqV = class {
+           constructor(VV) {
+             this.text = VV
+           }
+           isLeaf() {
+             return !0
+           }
+           walk(VV, GV, FV) {
+             FV.leaf(VV, GV, this)
+           }
+           charCount() {
+             return this.text.length
+           }
+           lineCount() {
+             return 1
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L194-L213` → after: `L125353-L125391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125353-L125391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125353-L125391) · [Before (L194-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L194-L213)

```diff
-         deleteFile: function(LI) {
-           II.delete(LI)
-         }
-       }
-     }
- 
-     function HI(II, LI, eI) {
-       var XI = new Map;
-       return {
-         compilerHost: AI({}, II, {
-           getCanonicalFileName: function(II) {
-             return II
-           },
-           getDefaultLibFileName: function() {
-             return "/" + eI.getDefaultLibFileName(LI)
-           },
- ... (4 more removed lines; see GitHub link above)
+         LqV = class VV {
+           constructor(VV, GV, FV, kV, iV, lV) {
+             this.telemetryEnabled = VV, this.logger = GV, this.host = FV, this.globalTypingsCacheLocation = kV, this.event = iV, this.maxActiveRequestCount = lV, this.activeRequestCount = 0, this.requestQueue = VF(), this.requestMap = new Map, this.requestedRegistry = !1, this.pa … [truncated]
+           }
+           isKnownTypesPackageName(VV) {
+             var GV;
+             return L1.validatePackageName(VV) === L1.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (GV = this.typesRegistryCache) ? void 0 : GV.has(VV)))
+           }
+           installPackage(VV) {
+             this.packageInstallId++;
+             const GV = {
+                 kind: "installPackage",
+                 ...VV,
+                 id: this.packageInstallId
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L215-L218` → after: `L125393-L125575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125393-L125575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125393-L125575) · [Before (L215-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L215-L218)

```diff
-             return XI.get(AI) || (SI = eI.createSourceFile(AI, II.readFile(AI), null != (KI = null != aI ? aI : LI.target) ? KI : uI(eI).target, !1), XI.set(SI.fileName, SI), SI)
-           },
-           useCaseSensitiveFileNames: function() {
-             return II.useCaseSensitiveFileNames
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${B1(VV)}`), VV.kind) {
+               case w1:
+                 this.typesRegistryCache = new Map(Object.entries(VV.typesRegistry));
+                 break;
+               case Y1: {
+                 const kV = null == (GV = this.packageInstalledPromise) ? void 0 : GV.get(VV.id);
+                 gk.assertIsDefined(kV, "Should find the promise for package install"), null == (FV = this.packageInstalledPromise) || FV.delete(VV.id), VV.success ? kV.resolve({
+                   successMessage: VV.message
+                 }) : kV.reject(VV.message), this.projectService.updateTypingsForProject(VV), this.event(VV, "setTypings");
+                 break
+               }
+               case t1: {
+                 const GV = {
+                     message: VV.message
+                   },
+                   FV = "typesInstallerInitializationFailed";
+ ... (167 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L230` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R125586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L125586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/361.js#L125586) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/361.js#L230)

```diff
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L122084` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/362.js#L4-L31) · [Before (L4-L122084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/362.js#L4-L122084)

```diff
-   54767: (II, LI, eI) => {
-     var AI = "/index.js",
-       XI = {};
-     (II => {
-       var LI = Object.defineProperty,
-         XI = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (II, eI) => {
-           for (var AI in eI) LI(II, AI, {
-             get: eI[AI],
-             enumerable: !0
-           })
-         }),
-         aI = {};
-       XI(aI, {
-         ANONYMOUS: () => t0,
-         AccessFlags: () => Ka,
-         AssertionLevel: () => pe,
- ... (122065 more removed lines; see GitHub link above)
+   54812: (VV, GV, FV) => {
+     FV.d(GV, {
+       collectImportedWorldCodePluginNames: () => IV
+     });
+     var kV = FV(4299),
+       iV = FV(42531),
+       lV = FV(54545),
+       fV = FV.n(lV);
+ 
+     function KV(VV) {
+       return fV().isImportDeclaration(VV) && fV().isStringLiteral(VV.moduleSpecifier) && function(VV) {
+         const GV = VV.importClause;
+         if (!GV) return !0;
+         if (GV.isTypeOnly) return !1;
+         const FV = GV.namedBindings;
+         return !(FV && !fV().isNamespaceImport(FV)) || !!GV.name || FV.elements.some((VV => !VV.isTypeOnly))
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L124559-L125458` → after: `L34-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L34-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/362.js#L34-L57) · [Before (L124559-L125458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/362.js#L124559-L125458)

```diff
-             const KI = [],
-               SI = [],
-               fI = [],
-               GI = [],
-               uI = dzI(eI),
-               yI = this.projectService.ensureDefaultProjectForFile(uI);
-             for (const HI of aI)
-               if (this.getCanonicalFileName(HI) === this.getCanonicalFileName(eI)) KI.push(HI);
-               else {
-                 this.projectService.getScriptInfo(HI).isScriptOpen() ? SI.push(HI) : qj(HI) ? GI.push(HI) : fI.push(HI)
-               } const TI = [...KI, ...SI, ...fI, ...GI].map((II => ({
-               fileName: II,
-               project: yI
-             })));
-             this.updateErrorCheck(II, TI, LI, !1)
-           }
- ... (884 more removed lines; see GitHub link above)
+             lV.pop()
+           } const fV = lV.join("/");
+       for (const KV of [fV, `${fV}.ts`, `${fV}.js`])
+         if (KV in FV && !(0, kV.p)(KV)) return KV
+     }
+ 
+     function IV(VV) {
+       const GV = new Set,
+         FV = (0, iV.d)(VV);
+       if (!FV) return [];
+       const kV = [FV],
+         lV = new Set;
+       for (; kV.length > 0;) {
+         const FV = kV.pop();
+         if (!FV || lV.has(FV)) continue;
+         lV.add(FV);
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L125460-L125584` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/362.js#L59-L61) · [Before (L125460-L125584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/362.js#L125460-L125584)

```diff
-           }
-           scheduleRequest(LI) {
-             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${LI.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
-               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${n8(LI)}`), this.installer.send(LI)
-             }), II.requestDelayMillis, `${LI.projectName}::${LI.kind}`)
-           }
-         };
-       HwI.requestDelayMillis = 100;
-       var vwI = HwI,
-         cwI = {};
-       XI(cwI, {
-         ActionInvalidate: () => h8,
-         ActionPackageInstalled: () => p8,
-         ActionSet: () => B8,
-         ActionWatchTypingLocations: () => m8,
-         Arguments: () => c8,
- ... (109 more removed lines; see GitHub link above)
+             fV().forEachChild(IV, dV)
+           };
+         dV(IV)
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L125586-L125587` → after: `L63-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L63-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/362.js#L63-L79) · [Before (L125586-L125587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/362.js#L125586-L125587)

```diff
-     })
-   }
+       return [...GV].sort()
+     }
+   },
+   54588: VV => {
+     function GV(VV) {
+       var GV = new Error("Cannot find module '" + VV + "'");
+       throw GV.code = "MODULE_NOT_FOUND", GV
+     }
+     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+   },
+   54578: () => {},
+   54554: () => {},
+   54596: () => {},
+   54569: () => {},
+   54561: () => {},
+   54551: () => {},
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L4-L6)

```diff
-   55062: (II, LI, eI) => {
-     eI.d(LI, {
-       collectImportedWorldCodePluginNames: () => GI
+   54603: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => AV
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8-L11` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L8-L19) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L8-L11)

```diff
-     var AI = eI(4122),
-       XI = eI(42546),
-       aI = eI(54767),
-       KI = eI.n(aI);
+     var kV = FV(76),
+       iV = FV(7779),
+       lV = FV(2351),
+       fV = FV(1414),
+       KV = FV.n(fV),
+       yV = FV(1979),
+       IV = FV(1565),
+       dV = FV(7763),
+       XV = FV(7809),
+       MV = FV(7769),
+       LV = FV(7775),
+       jV = FV(1444);
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L37` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L22) · [Before (L14-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L14-L37)

```diff
-       return KI().isImportDeclaration(II) && KI().isStringLiteral(II.moduleSpecifier) && function(II) {
-         const LI = II.importClause;
-         if (!LI) return !0;
-         if (LI.isTypeOnly) return !1;
-         const eI = LI.namedBindings;
-         return !(eI && !KI().isNamespaceImport(eI)) || !!LI.name || eI.elements.some((II => !II.isTypeOnly))
-       }(II) || KI().isExportDeclaration(II) && II.moduleSpecifier && KI().isStringLiteral(II.moduleSpecifier) && function(II) {
-         return !II.isTypeOnly && (!II.exportClause || !KI().isNamedExports(II.exportClause) || 0 === II.exportClause.elements.length || II.exportClause.elements.some((II => !II.isTypeOnly)))
-       }(II) ? II.moduleSpecifier.text : KI().isImportEqualsDeclaration(II) && !II.isTypeOnly && KI().isExternalModuleReference(II.moduleReference) && II.moduleReference.expression && KI().isStringLiteral(II.moduleReference.expression) ? II.moduleReference.expression.text : KI().i … [truncated]
-     }
- 
-     function fI(II, LI, eI) {
-       if (!LI.startsWith("./") && !LI.startsWith("../")) return;
-       const XI = ((II.includes("/") ? II.slice(0, II.lastIndexOf("/") + 1) : "") + LI).split("/"),
-         aI = [];
-       for (const AI of XI)
- ... (8 more removed lines; see GitHub link above)
+       return VV.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L41-L57` → after: `L26-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L26-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L26-L129) · [Before (L41-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L41-L57)

```diff
-       const LI = new Set,
-         eI = (0, XI.d)(II);
-       if (!eI) return [];
-       const AI = [eI],
-         aI = new Set;
-       for (; AI.length > 0;) {
-         const eI = AI.pop();
-         if (!eI || aI.has(eI)) continue;
-         aI.add(eI);
-         const GI = KI().createSourceFile(eI, II[eI], KI().ScriptTarget.Latest, !1),
-           uI = GI => {
-             const yI = SI(GI),
-               TI = yI ? (0, XI.n)(yI) : null;
-             if (TI) LI.add(TI);
-             else if (yI) {
-               const LI = fI(eI, yI, II);
- ... (1 more removed lines; see GitHub link above)
+       const GV = [];
+       for (const lV of VV.split("\n")) {
+         const VV = lV.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         VV && GV.push({
+           indent: VV[1].replace(/\t/g, "  ").length,
+           marker: VV[2],
+           content: VV[3]
+         })
+       }
+       let FV = "";
+       const kV = [],
+         iV = "-" !== GV[0].marker ? "ol" : "ul";
+       for (const {
+           indent: lV,
+           content: fV
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L59` → after: `L131-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L131-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L131-L189) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L59)

```diff
-             KI().forEachChild(GI, uI)
+             return FV.sort(((VV, GV) => GV.matchCount - VV.matchCount)), FV
+           }(UV)), [UV]),
+           QV = bV ? null !== (GV = null !== (FV = null === (fV = hV.find((VV => VV.doc.id === BV))) || void 0 === fV ? void 0 : fV.doc) && void 0 !== FV ? FV : null === (MV = hV[0]) || void 0 === MV ? void 0 : MV.doc) && void 0 !== GV ? GV : null : null !== (LV = iV.b.find((VV => … [truncated]
+           {
+             t: VG
+           } = (0, IV.D)(),
+           GG = VG("codeEditor:copySnippet"),
+           FG = (0, kV.useMemo)((() => QV ? function(VV, GV, FV, kV) {
+             let iV = GV;
+             iV = iV.replace(/\r\n/g, "\n");
+             const lV = [];
+             iV = iV.replace(/```(\w*)\n([\s\S]*?)```/g, ((VV, GV, kV) => {
+               const iV = lV.length;
+               let fV = RV(kV);
+               try {
+                 fV = dV.c.highlight(kV.trimEnd(), {
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L61-L79` → after: `L191-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L191-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/363.js#L191-L427) · [Before (L61-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/363.js#L61-L79)

```diff
-         uI(GI)
-       }
-       return [...LI].sort()
-     }
-   },
-   54809: II => {
-     function LI(II) {
-       var LI = new Error("Cannot find module '" + II + "'");
-       throw LI.code = "MODULE_NOT_FOUND", LI
-     }
-     LI.keys = () => [], LI.resolve = LI, LI.id = 54809, II.exports = LI
-   },
-   54796: () => {},
-   54779: () => {},
-   54818: () => {},
-   54792: () => {},
- ... (3 more removed lines; see GitHub link above)
+           return VV.addEventListener("click", GV, !0), () => {
+             VV.removeEventListener("click", GV, !0)
+           }
+         }), []);
+         const [kG, iG] = (0, kV.useState)(0);
+         (0, kV.useEffect)((() => {
+           if (!bV || !CV.current) return void iG(0);
+           const VV = CV.current.querySelectorAll(".DocsHighlight").length;
+           iG(VV)
+         }), [bV, FG]), (0, kV.useEffect)((() => {
+           if (null === rV || !CV.current) return;
+           ZV(null);
+           const VV = CV.current.querySelectorAll(".DocsHighlight");
+           if (0 === VV.length) return;
+           const GV = Math.min(rV, VV.length - 1);
+           uV(GV), VV.forEach((VV => {
+ ... (221 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L4)

```diff
-   54837: (II, LI, eI) => {
+   54799: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L6)

```diff
-       default: () => mI
+       handleLobbyPromoMessage: () => eV
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L19` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L8-L22) · [Before (L8-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L8-L19)

```diff
-     var AI = eI(73),
-       XI = eI(7608),
-       aI = eI(2203),
-       KI = eI(1309),
-       SI = eI.n(KI),
-       fI = eI(1853),
-       GI = eI(1438),
-       uI = eI(7589),
-       yI = eI(7639),
-       TI = eI(7596),
-       HI = eI(7601),
-       vI = eI(1336);
+     var kV = FV(1828),
+       iV = FV(42499),
+       lV = FV(2727),
+       fV = FV(2645),
+       KV = FV(1795),
+       yV = FV(1841),
+       IV = FV(3340),
+       dV = FV(838);
+     let XV = null;
+ 
+     function MV() {
+       var VV;
+       null === (VV = XV) || void 0 === VV || VV(), XV = null
+     }
+     const LV = 6e5;
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L22` → after: `L25-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L25-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L25-L60) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L22)

```diff
-       return II.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+       if (null === (0, iV.q)(VV)) return;
+       const GV = function() {
+         MV();
+         let VV = !1,
+           GV = null;
+         const {
+           websocketUrl: FV,
+           lobbyName: kV
+         } = fV.gameBridge.latest("connectedGame"), iV = fV.gameBridge.subscribe("connectedGame", (VV => {
+           VV.websocketUrl === FV && VV.lobbyName === kV || lV()
+         }));
+ 
+         function lV() {
+           var FV;
+           VV = !0, null === (FV = GV) || void 0 === FV || FV(), iV()
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L24-L49` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L62) · [Before (L24-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L24-L49)

```diff
- 
-     function JI(II) {
-       const LI = [];
-       for (const aI of II.split("\n")) {
-         const II = aI.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
-         II && LI.push({
-           indent: II[1].replace(/\t/g, "  ").length,
-           marker: II[2],
-           content: II[3]
-         })
-       }
-       let eI = "";
-       const AI = [],
-         XI = "-" !== LI[0].marker ? "ol" : "ul";
-       for (const {
-           indent: aI,
- ... (10 more removed lines; see GitHub link above)
+     let RV = !1;
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L52-L53` → after: `L65-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L65-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/364.js#L65-L82) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/364.js#L52-L53)

```diff
-       const eI = cI(II).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${LI}" title="${eI}" aria-label="${eI}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       VV === iV.h ? jV(GV) : VV === iV.l ? function(VV) {
+         const GV = (0, iV.q)(VV);
+         null !== GV && (RV = !0, FV.e(263).then((() => FV(65983))).then((VV => {
+           let {
+             openLobbyPromoPopup: FV
+           } = VV;
+           FV(GV.pack)
+         })).catch((VV => {
+           console.error("Lobby promo popup failed to load", VV)
+         })))
+       }(GV) : VV === iV.e && (MV(), RV && FV.e(263).then((() => FV(65983))).then((VV => {
+         let {
+           closeLobbyPromoPopup: GV
+         } = VV;
+         GV()
+       })).catch((VV => {
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/365.js#L4)

```diff
-   55046: (II, LI, eI) => {
+   54802: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/365.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/365.js#L6)

```diff
-       handleLobbyPromoMessage: () => uI
+       openSeasonPassRewardsCreditedPopup: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L12` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/365.js#L8-L10) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/365.js#L8-L12)

```diff
-     var AI = eI(1698),
-       XI = eI(42521),
-       aI = eI(2532),
-       KI = eI(1665);
-     const SI = 6e5;
+     var kV = FV(1863),
+       iV = FV(1870),
+       lV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L15-L41` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/365.js#L13-L36) · [Before (L15-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/365.js#L15-L41)

```diff
-       null !== (0, XI.o)(II) && (0, KI.u)(AI.G, {
-         maxAgeMs: SI
-       }).catch((() => null)).then((II => {
-         null !== II && aI.gameBridge.send("setLobbyPromoShown", II)
-       }))
-     }
-     let GI = !1;
- 
-     function uI(II, LI) {
-       II === XI.g ? fI(LI) : II === XI.j ? function(II) {
-         const LI = (0, XI.o)(II);
-         null !== LI && (GI = !0, eI.e(262).then((() => eI(66189))).then((II => {
-           let {
-             openLobbyPromoPopup: eI
-           } = II;
-           eI(LI.pack)
- ... (11 more removed lines; see GitHub link above)
+       kV.NotificationProvider.showCustomPopup({
+         body: GV => (0, lV.jsx)(iV.k, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: GV
+           },
+           children: (0, lV.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: VV.map((VV => {
+               let {
+                 name: GV,
+                 amount: FV
+               } = VV;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55049: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       openSeasonPassRewardsCreditedPopup: () => KI
+   54817: (VV, GV, FV) => {
+     FV.d(GV, {
+       ensureLocalBloxdTypes: () => gV
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L10` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/366.js#L8-L17) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/366.js#L8-L10)

```diff
-     var AI = eI(1736),
-       XI = eI(1743),
-       aI = eI(1336);
+     var kV = FV(7818),
+       iV = FV(54524),
+       lV = FV(54522),
+       fV = FV(42520),
+       KV = FV(42531),
+       yV = FV(42542);
+     const IV = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L13-L36` → after: `L20-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L20-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/366.js#L20-L107) · [Before (L13-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/366.js#L13-L36)

```diff
-       AI.NotificationProvider.showCustomPopup({
-         body: LI => (0, aI.jsx)(XI.m, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: LI
-           },
-           children: (0, aI.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: II.map((II => {
-               let {
-                 name: LI,
-                 amount: eI
-               } = II;
- ... (8 more removed lines; see GitHub link above)
+       return VV.replace(/^\//, "")
+     }
+ 
+     function XV(VV) {
+       return dV((0, KV.v)(VV.name, "")).replace(/\/$/, "")
+     }
+ 
+     function MV(VV) {
+       return VV.typesVfsPath.slice(VV.typesVfsPath.lastIndexOf("/") + 1)
+     }
+ 
+     function LV(VV) {
+       return JSON.stringify({
+         name: VV.specifier,
+         types: MV(VV)
+       }, null, "\t") + "\n"
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L4)

```diff
-   55068: (II, LI, eI) => {
+   54840: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L6)

```diff
-       ensureLocalBloxdTypes: () => BI
+       b: () => IV
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L8-L17` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L8-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L8-L156) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L8-L17)

```diff
-     var AI = eI(7643),
-       XI = eI(54748),
-       aI = eI(54741),
-       KI = eI(42534),
-       SI = eI(42546),
-       fI = eI(42551);
-     const GI = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var kV = FV(43467),
+       iV = FV(43487),
+       lV = FV(43460),
+       fV = FV(43473),
+       KV = FV(43550);
+     class yV {
+       constructor(VV, GV, FV, kV) {
+         this.name = VV, this.worldAxisForNormal = GV, this.worldAxisForFileX = FV, this.worldAxisForFileY = kV
+       }
+     }
+     class IV {
+       static _NearestPow2Floor(VV) {
+         return VV <= 1 ? 1 : 1 << Math.floor(Math.log2(VV))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(VV) {
+         if (!VV.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L20` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L159) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L20)

```diff
-       return II.replace(/^\//, "")
+       return VV.charCodeAt(0) + (VV.charCodeAt(1) << 8) + (VV.charCodeAt(2) << 16) + (VV.charCodeAt(3) << 24)
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22-L24` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L161-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L161-L427) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L22-L24)

```diff
- 
-     function yI(II) {
-       return uI((0, SI.r)(II.name, "")).replace(/\/$/, "")
+     const dV = IV("DXT1"),
+       XV = IV("DXT3"),
+       MV = IV("DXT5"),
+       LV = IV("DX10");
+     class jV {
+       static GetDDSInfo(VV) {
+         const GV = new Int32Array(VV.buffer, VV.byteOffset, 31),
+           FV = new Int32Array(VV.buffer, VV.byteOffset, 35);
+         let kV = 1;
+         GV[2] & KV && (kV = Math.max(1, GV[7]));
+         const iV = GV[21],
+           lV = iV === LV ? FV[32] : 0;
+         let fV = 0;
+         switch (iV) {
+           case 113:
+             fV = 2;
+ ... (251 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L26-L108` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/367.js#L429) · [Before (L26-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/367.js#L26-L108)

```diff
- 
-     function TI(II) {
-       return II.typesVfsPath.slice(II.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function HI(II) {
-       return JSON.stringify({
-         name: II.specifier,
-         types: TI(II)
-       }, null, "\t") + "\n"
-     }
-     async function vI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const eI = [];
-       for await (const [AI, XI] of II.entries()) {
-         const II = LI ? `${LI}/${AI}` : AI;
- ... (67 more removed lines; see GitHub link above)
+     jV.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L2)

```diff
- export const ids = [368];
+ export const ids = [367, 368];
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L4-L43) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L4)

```diff
-   55100: (II, LI, eI) => {
+   54850: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       _DDSTextureLoader: () => lV
+     });
+     var kV = FV(43460),
+       iV = FV(54834);
+     class lV {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(VV, GV, FV, lV) {
+         const fV = GV.JR();
+         let KV, yV = !1,
+           IV = 1e3;
+         if (Array.isArray(VV))
+           for (let kV = 0; kV < VV.length; kV++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L45) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L6)

```diff
-       d: () => GI
+       b: () => IV
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L12` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L47-L51) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L8-L12)

```diff
-     var AI = eI(43439),
-       XI = eI(43450),
-       aI = eI(43433),
-       KI = eI(43445),
-       SI = eI(43498);
+     var kV = FV(43467),
+       iV = FV(43487),
+       lV = FV(43460),
+       fV = FV(43473),
+       KV = FV(43550);
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L24` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L63) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L24)

```diff
-         II.LeI()?.RJ().flushFramebuffer();
+         VV.IFV()?.JR().flushFramebuffer();
```

#### 6. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L67` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L106) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L67)

```diff
-         const XI = II instanceof Float32Array ? II : Float32Array.from(II),
+         const iV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
```

#### 7. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L106` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L145) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L106)

```diff
-         const AI = new aI.c;
+         const kV = new lV.e;
```

#### 8. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L126` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L165) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L126)

```diff
-               isNaN(BI) && (BI = 0), isNaN(hI) && (hI = 0), isNaN(pI) && (pI = 0), 0 === II.type && (BI /= 255, hI /= 255, pI /= 255), II.gammaSpace && (BI = Math.pow((0, XI.e)(BI), KI.h), hI = Math.pow((0, XI.e)(hI), KI.h), pI = Math.pow((0, XI.e)(pI), KI.h));
+               isNaN(gV) && (gV = 0), isNaN(YV) && (YV = 0), isNaN(wV) && (wV = 0), 0 === VV.type && (gV /= 255, YV /= 255, wV /= 255), VV.gammaSpace && (gV = Math.pow((0, iV.d)(gV), fV.g), YV = Math.pow((0, iV.d)(YV), fV.g), wV = Math.pow((0, iV.d)(wV), fV.g));
```

#### 9. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L134-L135` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L173-L174) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L134-L135)

```diff
-               } else BI = (0, XI.e)(BI, 0, zI), hI = (0, XI.e)(hI, 0, zI), pI = (0, XI.e)(pI, 0, zI);
-               const dI = new SI.b(BI, hI, pI);
+               } else gV = (0, iV.d)(gV, 0, oV), YV = (0, iV.d)(YV, 0, oV), wV = (0, iV.d)(wV, 0, oV);
+               const OV = new KV.c(gV, YV, wV);
```

#### 10. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L142` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L181) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L142)

```diff
-         return AI.scaleInPlace(HI), AI.convertIncidentRadianceToIrradiance(), AI.convertIrradianceToLambertianRadiance(), aI.e.FromHarmonics(AI)
+         return kV.scaleInPlace(LV), kV.convertIncidentRadianceToIrradiance(), kV.convertIrradianceToLambertianRadiance(), lV.h.FromHarmonics(kV)
```

#### 11. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L145` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L184) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L145)

```diff
-     GI._FileFaces = [new fI("right", new AI.l(1, 0, 0), new AI.l(0, 0, -1), new AI.l(0, -1, 0)), new fI("left", new AI.l(-1, 0, 0), new AI.l(0, 0, 1), new AI.l(0, -1, 0)), new fI("up", new AI.l(0, 1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, 1)), new fI("down", new AI.l(0, -1, 0), ne … [truncated]
+     IV._FileFaces = [new yV("right", new kV.q(1, 0, 0), new kV.q(0, 0, -1), new kV.q(0, -1, 0)), new yV("left", new kV.q(-1, 0, 0), new kV.q(0, 0, 1), new kV.q(0, -1, 0)), new yV("up", new kV.q(0, 1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, 1)), new yV("down", new kV.q(0, -1, 0), ne … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L147` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L186) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L147)

```diff
-   55092: (II, LI, eI) => {
+   54834: (VV, GV, FV) => {
```

#### 13. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L151-L154` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L190-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L190-L193) · [Before (L151-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L151-L154)

```diff
-     var AI = eI(43450),
-       XI = eI(43305),
-       aI = eI(55100),
-       KI = eI(43527);
+     var kV = FV(43487),
+       iV = FV(43335),
+       lV = FV(54840),
+       fV = FV(43581);
```

#### 14. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L181` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L220) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L181)

```diff
-           case HI:
+           case LV:
```

#### 15. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L211` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L250) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L211)

```diff
-             SI[GI] = (0, KI.b)(fI[eI]), SI[GI + 1] = (0, KI.b)(fI[eI + 1]), SI[GI + 2] = (0, KI.b)(fI[eI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = aI : SI[GI + 3] = (0, KI.b)(fI[eI + 3]), GI += 4
+             KV[IV] = (0, fV.d)(yV[FV]), KV[IV + 1] = (0, fV.d)(yV[FV + 1]), KV[IV + 2] = (0, fV.d)(yV[FV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = lV : KV[IV + 3] = (0, fV.d)(yV[FV + 3]), IV += 4
```

#### 16. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L223` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L262) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L223)

```diff
-               SI[GI] = fI[AI], SI[GI + 1] = fI[AI + 1], SI[GI + 2] = fI[AI + 2], SI[GI + 3] = (0, KI.h)(aI), GI += 4
+               KV[IV] = yV[kV], KV[IV + 1] = yV[kV + 1], KV[IV + 2] = yV[kV + 2], KV[IV + 3] = (0, fV.j)(lV), IV += 4
```

#### 17. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L248` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L287) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L248)

```diff
-           for (let LI = 0; LI < II; LI++) SI[GI] = (0, KI.h)(fI[GI]), SI[GI + 1] = (0, KI.h)(fI[GI + 1]), SI[GI + 2] = (0, KI.h)(fI[GI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = (0, KI.h)(aI) : SI[GI + 3] = (0, KI.h)(fI[GI + 3]), GI += 4;
+           for (let GV = 0; GV < VV; GV++) KV[IV] = (0, fV.j)(yV[IV]), KV[IV + 1] = (0, fV.j)(yV[IV + 1]), KV[IV + 2] = (0, fV.j)(yV[IV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = (0, fV.j)(lV) : KV[IV + 3] = (0, fV.j)(yV[IV + 3]), IV += 4;
```

#### 18. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L258` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L297) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L258)

```diff
-             SI[GI] = 255 * (0, AI.e)(fI[eI]), SI[GI + 1] = 255 * (0, AI.e)(fI[eI + 1]), SI[GI + 2] = 255 * (0, AI.e)(fI[eI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = KI : SI[GI + 3] = 255 * (0, AI.e)(fI[eI + 3]), GI += 4
+             KV[IV] = 255 * (0, kV.d)(yV[FV]), KV[IV + 1] = 255 * (0, kV.d)(yV[FV + 1]), KV[IV + 2] = 255 * (0, kV.d)(yV[FV + 2]), jV.StoreLODInAlphaChannel ? KV[IV + 3] = fV : KV[IV + 3] = 255 * (0, kV.d)(yV[FV + 3]), IV += 4
```

#### 19. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L269` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L308) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L269)

```diff
-             fI[uI] = 255 * (0, AI.e)((0, KI.b)(GI[eI])), fI[uI + 1] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 1])), fI[uI + 2] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 2])), vI.StoreLODInAlphaChannel ? fI[uI + 3] = SI : fI[uI + 3] = 255 * (0, AI.e)((0, KI.b)(GI[eI + 3])), uI += 4
+             yV[dV] = 255 * (0, kV.d)((0, fV.d)(IV[FV])), yV[dV + 1] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 1])), yV[dV + 2] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 2])), jV.StoreLODInAlphaChannel ? yV[dV + 3] = KV : yV[dV + 3] = 255 * (0, kV.d)((0, fV.d)(IV[FV + 3])), dV += 4
```

#### 20. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L321-L323` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L360-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L360-L362) · [Before (L321-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L321-L323)

```diff
-         if (542327876 !== pI[0]) return void XI.b.Error("Invalid magic number in DDS header");
-         if (!AI.isFourCC && !AI.isRGB && !AI.isLuminance) return void XI.b.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
-         if (AI.isCompressed && !hI) return void XI.b.Error("Compressed textures are not supported on this platform.");
+         if (542327876 !== wV[0]) return void iV.e.Error("Invalid magic number in DDS header");
+         if (!kV.isFourCC && !kV.isRGB && !kV.isLuminance) return void iV.e.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
+         if (kV.isCompressed && !YV) return void iV.e.Error("Compressed textures are not supported on this platform.");
```

#### 21. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L328` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L367) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L328)

```diff
-           case uI:
+           case dV:
```

#### 22. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L331` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L370) · [Before (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L331)

```diff
-           case yI:
+           case XV:
```

#### 23. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L334` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L373) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L334)

```diff
-           case TI:
+           case MV:
```

#### 24. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L343` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L382) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L343)

```diff
-           case HI: {
+           case LV: {
```

#### 25. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L359` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L398) · [Before (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L359)

```diff
-             return void XI.b.Error(["Unsupported FourCC code:", (OI = zI, String.fromCharCode(255 & OI, OI >> 8 & 255, OI >> 16 & 255, OI >> 24 & 255))])
+             return void iV.e.Error(["Unsupported FourCC code:", (CV = oV, String.fromCharCode(255 & CV, CV >> 8 & 255, CV >> 16 & 255, CV >> 24 & 255))])
```

#### 26. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L372` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L411) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L372)

```diff
-               const aI = -1 === GI ? sI : 0;
+               const lV = -1 === IV ? cV : 0;
```

#### 27. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L415` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/368.js#L454) · [Before (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/368.js#L415)

```diff
-         BI && BI.length > 0 ? AI.sphericalPolynomial = aI.d.ConvertCubeMapToSphericalPolynomial({
+         gV && gV.length > 0 ? kV.sphericalPolynomial = lV.b.ConvertCubeMapToSphericalPolynomial({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L2)

```diff
- export const ids = [368, 369];
+ export const ids = [369];
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L4)

```diff
-   55117: (II, LI, eI) => {
+   54868: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L6)

```diff
-       _DDSTextureLoader: () => aI
+       _ENVTextureLoader: () => QV
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L9` → after: `L8-L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L8-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L8-L574) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L8-L9)

```diff
-     var AI = eI(43433),
-       XI = eI(55092);
+     var kV = FV(43422),
+       iV = FV(43467),
+       lV = FV(43487),
+       fV = FV(43460),
+       KV = FV(43315),
+       yV = FV(43505),
+       IV = (FV(43593), FV(43514)),
+       dV = FV(43614),
+       XV = FV(43319),
+       MV = FV(43331),
+       LV = FV(43523),
+       jV = FV(43541),
+       RV = FV(43500),
+       eV = FV(43388),
+       gV = FV(54876);
+     let YV = (() => {
+ ... (551 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L11-L12` → after: `L576-L656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L576-L656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L576-L656) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L11-L12)

```diff
-       constructor() {
-         this.supportCascades = !0
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(VV) {
+         this._renderList !== VV && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), VV && (this._unObserveRenderList = (0, cV.l)(VV, this._renderListHasChanged)), this._renderList = VV)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(VV) {
+         VV !== this._disableImageProcessing && (this._disableImageProcessing = VV, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(VV) {
+ ... (65 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L14-L18` → after: `L658-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L658-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L658-L710) · [Before (L14-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L14-L18)

```diff
-       loadCubeData(II, LI, eI, aI) {
-         const KI = LI.RJ();
-         let SI, fI = !1,
-           GI = 1e3;
-         if (Array.isArray(II))
+       _createRenderPassId() {
+         this._releaseRenderPassId();
+         for (let VV = 0; VV < this.options.numPasses; ++VV) this._renderPassIds[VV] = this._engine.createRenderPassId(`${this.name}#${VV}`)
+       }
+       _createSceneUBO(VV, GV) {
+         const FV = this._scene.JR(),
+           kV = new AV.b(FV, void 0, GV, VV, void 0, !1);
+         return kV.addUniform("viewProjection", 16), GV && kV.addUniform("viewProjectionR", 16), kV.addUniform("view", 16), kV.addUniform("projection", 16), kV.addUniform("vEyePosition", 4), kV.addUniform("inverseProjection", 16), kV
+       }
+       _getSceneUBO() {
+         this._currentFrameId !== this._engine.frameId && (this._currentSceneUBOIndex = 0, this._currentFrameId = this._engine.frameId), this._sceneUBOs || (this._sceneUBOs = [], this._sceneUBOIsMultiview = []);
+         const VV = this._engine._currentRenderTarget,
+           GV = !(!VV || !VV.texture?.isMultiview) || !!this._scene._multiviewSceneUboIsActive;
+         if (this._currentSceneUBOIndex >= this._sceneUBOs.length) {
+           const VV = this._sceneUBOs.length;
+           this._sceneUBOs.push(this._createSceneUBO(`Scene ubo #${VV} for ${this.name}`, GV)), this._sceneUBOIsMultiview.push(GV)
+ ... (37 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L21-L31` → after: `L713-L1411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L713-L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L713-L1411) · [Before (L21-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L21-L31)

```diff
-             SI = XI.DDSTools.GetDDSInfo(eI), LI.width = SI.width, LI.height = SI.height, fI = (SI.isRGB || SI.isLuminance || SI.mipmapCount > 1) && LI.generateMipMaps, KI._unpackFlipY(SI.isCompressed), XI.DDSTools.UploadDDSLevels(KI, LI, eI, SI, fI, 6, -1, AI), SI.isFourCC || 1 ! … [truncated]
-           } else {
-             const aI = II;
-             SI = XI.DDSTools.GetDDSInfo(aI), LI.width = SI.width, LI.height = SI.height, eI && (SI.sphericalPolynomial = new AI.e), fI = (SI.isRGB || SI.isLuminance || SI.mipmapCount > 1) && LI.generateMipMaps, KI._unpackFlipY(SI.isCompressed), XI.DDSTools.UploadDDSLevels(KI, LI, … [truncated]
-           }
-         KI._setCubeMapTextureParams(LI, fI, GI), LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), aI && aI({
-           isDDS: !0,
-           width: LI.width,
-           info: SI,
-           data: II,
-           texture: LI
+             this.renderListPredicate(FV) && this.renderList.push(FV)
+           }
+         }
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(VV, GV) {
+         const FV = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const VV = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (VV.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), VV._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
+       }
+       render() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (683 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L34-L38` → after: `L1440-L1694`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1440-L1694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1440-L1694) · [Before (L34-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L34-L38)

```diff
-       loadData(II, LI, eI) {
-         const AI = XI.DDSTools.GetDDSInfo(II),
-           aI = (AI.isRGB || AI.isLuminance || AI.mipmapCount > 1) && LI.generateMipMaps && Math.max(AI.width, AI.height) >> AI.mipmapCount - 1 === 1;
-         eI(AI.width, AI.height, aI, AI.isFourCC, (() => {
-           XI.DDSTools.UploadDDSLevels(LI.RJ(), LI, II, AI, aI, 1)
+     }
+ 
+     function SV(VV, GV) {
+       const FV = (GV = vV(GV)).specular;
+       let kV = Math.log2(GV.width);
+       if (kV = Math.round(kV) + 1, FV.mipmaps.length !== 6 * kV) throw new Error(`Unsupported specular mipmaps number "${FV.mipmaps.length}"`);
+       const iV = new Array(kV);
+       for (let lV = 0; lV < kV; lV++) {
+         iV[lV] = new Array(6);
+         for (let kV = 0; kV < 6; kV++) {
+           const fV = FV.mipmaps[6 * lV + kV];
+           iV[lV][kV] = new Uint8Array(VV.buffer, VV.byteOffset + GV.binaryDataPosition + fV.position, fV.length)
+         }
+       }
+       return iV
+     }
+ ... (239 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L43` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1857) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L43)

```diff
-   55100: (II, LI, eI) => {
+   54840: (VV, GV, FV) => {
```

#### 10. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L45` → after: `L1859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1859) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L45)

```diff
-       d: () => GI
+       b: () => IV
```

#### 11. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L47-L51` → after: `L1861-L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1861-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1861-L1865) · [Before (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L47-L51)

```diff
-     var AI = eI(43439),
-       XI = eI(43450),
-       aI = eI(43433),
-       KI = eI(43445),
-       SI = eI(43498);
+     var kV = FV(43467),
+       iV = FV(43487),
+       lV = FV(43460),
+       fV = FV(43473),
+       KV = FV(43550);
```

#### 12. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L63` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1877) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L63)

```diff
-         II.LeI()?.RJ().flushFramebuffer();
+         VV.IFV()?.JR().flushFramebuffer();
```

#### 13. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L106` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1920) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L106)

```diff
-         const XI = II instanceof Float32Array ? II : Float32Array.from(II),
+         const iV = VV instanceof Float32Array ? VV : Float32Array.from(VV),
```

#### 14. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L145` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1959) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L145)

```diff
-         const AI = new aI.c;
+         const kV = new lV.e;
```

#### 15. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L165` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1979) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L165)

```diff
-               isNaN(BI) && (BI = 0), isNaN(hI) && (hI = 0), isNaN(pI) && (pI = 0), 0 === II.type && (BI /= 255, hI /= 255, pI /= 255), II.gammaSpace && (BI = Math.pow((0, XI.e)(BI), KI.h), hI = Math.pow((0, XI.e)(hI), KI.h), pI = Math.pow((0, XI.e)(pI), KI.h));
+               isNaN(gV) && (gV = 0), isNaN(YV) && (YV = 0), isNaN(wV) && (wV = 0), 0 === VV.type && (gV /= 255, YV /= 255, wV /= 255), VV.gammaSpace && (gV = Math.pow((0, iV.d)(gV), fV.g), YV = Math.pow((0, iV.d)(YV), fV.g), wV = Math.pow((0, iV.d)(wV), fV.g));
```

#### 16. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L173-L174` → after: `L1987-L1988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1987-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1987-L1988) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L173-L174)

```diff
-               } else BI = (0, XI.e)(BI, 0, zI), hI = (0, XI.e)(hI, 0, zI), pI = (0, XI.e)(pI, 0, zI);
-               const dI = new SI.b(BI, hI, pI);
+               } else gV = (0, iV.d)(gV, 0, oV), YV = (0, iV.d)(YV, 0, oV), wV = (0, iV.d)(wV, 0, oV);
+               const OV = new KV.c(gV, YV, wV);
```

#### 17. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L181` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1995) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L181)

```diff
-         return AI.scaleInPlace(HI), AI.convertIncidentRadianceToIrradiance(), AI.convertIrradianceToLambertianRadiance(), aI.e.FromHarmonics(AI)
+         return kV.scaleInPlace(LV), kV.convertIncidentRadianceToIrradiance(), kV.convertIrradianceToLambertianRadiance(), lV.h.FromHarmonics(kV)
```

#### 18. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L184` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L1998) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L184)

```diff
-     GI._FileFaces = [new fI("right", new AI.l(1, 0, 0), new AI.l(0, 0, -1), new AI.l(0, -1, 0)), new fI("left", new AI.l(-1, 0, 0), new AI.l(0, 0, 1), new AI.l(0, -1, 0)), new fI("up", new AI.l(0, 1, 0), new AI.l(1, 0, 0), new AI.l(0, 0, 1)), new fI("down", new AI.l(0, -1, 0), ne … [truncated]
+     IV._FileFaces = [new yV("right", new kV.q(1, 0, 0), new kV.q(0, 0, -1), new kV.q(0, -1, 0)), new yV("left", new kV.q(-1, 0, 0), new kV.q(0, 0, 1), new kV.q(0, -1, 0)), new yV("up", new kV.q(0, 1, 0), new kV.q(1, 0, 0), new kV.q(0, 0, 1)), new yV("down", new kV.q(0, -1, 0), ne … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L186-L188` → after: `L2000-L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2000-L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2000-L2008) · [Before (L186-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L186-L188)

```diff
-   55092: (II, LI, eI) => {
-     eI.d(LI, {
-       DDSTools: () => vI
+   54883: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       Dispose: () => YV,
+       DumpData: () => gV,
+       DumpDataAsync: () => eV,
+       DumpFramebuffer: () => RV,
+       DumpTools: () => wV,
+       EncodeImageAsync: () => jV,
+       RegisterDumpTools: () => OV
```

#### 20. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L190-L229` → after: `L2010-L2048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2010-L2048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2010-L2048) · [Before (L190-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L190-L229)

```diff
-     var AI = eI(43450),
-       XI = eI(43305),
-       aI = eI(55100),
-       KI = eI(43527);
-     const SI = 131072,
-       fI = 131072;
- 
-     function GI(II) {
-       return II.charCodeAt(0) + (II.charCodeAt(1) << 8) + (II.charCodeAt(2) << 16) + (II.charCodeAt(3) << 24)
-     }
-     const uI = GI("DXT1"),
-       yI = GI("DXT3"),
-       TI = GI("DXT5"),
-       HI = GI("DX10");
-     class vI {
-       static GetDDSInfo(II) {
- ... (24 more removed lines; see GitHub link above)
+     var kV = FV(43514),
+       iV = FV(54876),
+       lV = FV(43599),
+       fV = FV(43487),
+       KV = FV(43321),
+       yV = FV(43335),
+       IV = FV(43568),
+       dV = FV(43523);
+     let XV = null;
+     async function MV() {
+       return XV || (XV = async function() {
+         const VV = KV.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         VV instanceof OffscreenCanvas && yV.e.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: GV
+         } = await Promise.resolve().then((() => FV(43328)));
+ ... (23 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L231-L250` → after: `L2050-L2054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2050-L2054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2050-L2054) · [Before (L231-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L231-L250)

```diff
-           width: LI[4],
-           height: LI[3],
-           mipmapCount: AI,
-           isFourCC: 4 === (4 & LI[20]),
-           isRGB: 64 === (64 & LI[20]),
-           isLuminance: (LI[20] & fI) === fI,
-           isCube: 512 === (512 & LI[28]),
-           isCompressed: XI === uI || XI === yI || XI === TI,
-           dxgiFormat: aI,
-           textureType: KI
-         }
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
-         const SI = new Float32Array(AI),
-           fI = new Uint16Array(XI, eI);
-         let GI = 0;
- ... (4 more removed lines; see GitHub link above)
+           canvas: VV,
+           dumpEngine: {
+             engine: kV,
+             renderer: lV,
+             wrapper: IV
```

#### 22. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L266-L278` → after: `L2057-L2072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2057-L2072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2057-L2072) · [Before (L266-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L266-L278)

```diff
-         return new Uint16Array(XI, eI, AI)
-       }
-       static _GetFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
-         if (vI.StoreLODInAlphaChannel) {
-           const KI = new Float32Array(AI),
-             SI = new Float32Array(XI, eI);
-           let fI = 0;
-           for (let eI = 0; eI < LI; eI++)
-             for (let LI = 0; LI < II; LI++) {
-               const AI = 4 * (LI + eI * II);
-               KI[fI] = SI[AI], KI[fI + 1] = SI[AI + 1], KI[fI + 2] = SI[AI + 2], KI[fI + 3] = aI, fI += 4
-             }
-           return KI
+       }()), await XV
+     }
+     let LV = (() => {
+       var VV;
+       let GV, FV = [];
+       return VV = class {
+         static async EncodeImageAsync(VV, GV, FV, kV, iV, fV) {
+           const KV = await MV(),
+             yV = KV.dumpEngine;
+           yV.engine.setSize(GV, FV, !0);
+           const IV = yV.engine.createRawTexture(VV, GV, FV, 5, !1, !iV, 1);
+           return yV.renderer.setViewport(), yV.renderer.applyEffectWrapper(yV.wrapper), yV.wrapper.effect._bindTexture("textureSampler", IV), yV.renderer.draw(), IV.dispose(), await new Promise(((VV, GV) => {
+             lV.f.ToBlob(KV.canvas, (FV => {
+               FV ? VV(FV) : GV(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), kV, fV)
+           }))
```

#### 23. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L280-L398` → after: `L2074-L2113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2074-L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2074-L2113) · [Before (L280-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L280-L398)

```diff
-         return new Float32Array(XI, eI, AI)
-       }
-       static _GetFloatAsHalfFloatRGBAArrayBuffer(II, LI, eI, AI, XI, aI) {
-         const SI = new Uint16Array(AI),
-           fI = new Float32Array(XI, eI);
-         let GI = 0;
-         for (let uI = 0; uI < LI; uI++)
-           for (let LI = 0; LI < II; LI++) SI[GI] = (0, KI.h)(fI[GI]), SI[GI + 1] = (0, KI.h)(fI[GI + 1]), SI[GI + 2] = (0, KI.h)(fI[GI + 2]), vI.StoreLODInAlphaChannel ? SI[GI + 3] = (0, KI.h)(aI) : SI[GI + 3] = (0, KI.h)(fI[GI + 3]), GI += 4;
-         return SI
-       }
-       static _GetFloatAsUIntRGBAArrayBuffer(II, LI, eI, XI, aI, KI) {
-         const SI = new Uint8Array(XI),
-           fI = new Float32Array(aI, eI);
-         let GI = 0;
-         for (let uI = 0; uI < LI; uI++)
-           for (let LI = 0; LI < II; LI++) {
- ... (103 more removed lines; see GitHub link above)
+       }, (() => {
+         const iV = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         GV = [dV.f], (0, kV.k)(VV, null, GV, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: VV => "EncodeImageAsync" in VV,
+             get: VV => VV.EncodeImageAsync
+           },
+           metadata: iV
+         }, null, FV), iV && Object.defineProperty(VV, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+ ... (24 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L400-L465` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/369.js#L2115) · [Before (L400-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/369.js#L400-L465)

```diff
-         var OI;
-         const MI = vI._ExtractLongWordOrder(pI[23]),
-           NI = vI._ExtractLongWordOrder(pI[24]),
-           ZI = vI._ExtractLongWordOrder(pI[25]),
-           jI = vI._ExtractLongWordOrder(pI[26]);
-         DI && (FI = II._getRGBABufferInternalSizedFormat(AI.textureType)), UI = 1, pI[2] & SI && !1 !== KI && (UI = Math.max(1, pI[7]));
-         const QI = cI || 0,
-           iI = II.getCaps();
-         for (let XI = QI; XI < fI; XI++) {
-           for (dI = pI[4], CI = pI[3], sI = 0; sI < UI; ++sI) {
-             if (-1 === GI || GI === sI) {
-               const aI = -1 === GI ? sI : 0;
-               if (!AI.isCompressed && AI.isFourCC) {
-                 LI.format = 5, WI = dI * CI * 4;
-                 let AI = null;
-                 if (II._badOS || II._badDesktopOS || !iI.textureHalfFloat && !iI.textureFloat) 128 === nI ? (AI = vI._GetFloatAsUIntRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, eI.buffer, aI), BI && 0 == aI && BI.push(vI._GetFloatRGBAArrayBuffer(dI, CI, eI.byteOffset + wI, WI, … [truncated]
- ... (50 more removed lines; see GitHub link above)
+         FV = VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L4)

```diff
-   55137: (II, LI, eI) => {
+   54845: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L6)

```diff
-       _ENVTextureLoader: () => oI
+       _IESTextureLoader: () => KV
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L1420` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L8) · [Before (L8-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L8-L1420)

```diff
-     var AI = eI(43394),
-       XI = eI(43439),
-       aI = eI(43450),
-       KI = eI(43433),
-       SI = eI(43275),
-       fI = eI(43461),
-       GI = (eI(43538), eI(43470)),
-       uI = eI(43554),
-       yI = eI(43281),
-       TI = eI(43301),
-       HI = eI(43475),
-       vI = eI(43489),
-       cI = eI(43455),
-       JI = eI(43351),
-       BI = eI(55141);
-     let hI = (() => {
- ... (1397 more removed lines; see GitHub link above)
+     var kV = FV(43487);
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1423-L1468` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L11) · [Before (L1423-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1423-L1468)

```diff
-       const LI = new DataView(II.buffer, II.byteOffset, II.byteLength);
-       let eI = 0;
-       for (let KI = 0; KI < iI.length; KI++)
-         if (LI.getUint8(eI++) !== iI[KI]) return dI.b.Error("Not a babylon environment map"), null;
-       let AI, XI = "";
-       for (; AI = LI.getUint8(eI++);) XI += String.fromCharCode(AI);
-       let aI = JSON.parse(XI);
-       return aI = EI(aI), aI.binaryDataPosition = eI, aI.specular && (aI.specular.lodGenerationScale = aI.specular.lodGenerationScale || .8), aI
-     }
- 
-     function EI(II) {
-       if (II.version > 2) throw new Error(`Unsupported babylon environment map version "${II.version}". Latest supported version is "2".`);
-       return 2 === II.version ? II : II = {
-         ...II,
-         version: 2,
-         imageType: QI
- ... (30 more removed lines; see GitHub link above)
+       return VV.split(" ").filter((VV => "" !== VV)).map((VV => parseFloat(VV)))
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1472-L1482` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L15-L17) · [Before (L1472-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1472-L1482)

```diff
-       const AI = (eI = EI(eI)).specular;
-       if (!AI) return Promise.resolve([]);
-       II._lodGenerationScale = AI.lodGenerationScale;
-       const aI = [],
-         KI = xI(LI, eI);
-       aI.push(qI(II, KI, eI.imageType));
-       const SI = eI.irradiance?.irradianceTexture;
-       if (SI) {
-         const AI = YI(LI, eI);
-         let KI = null;
-         eI.irradiance?.irradianceTexture?.dominantDirection && (KI = XI.l.FromArray(eI.irradiance.irradianceTexture.dominantDirection)), aI.push(tI(II, AI, SI.size, eI.imageType, KI))
+       for (; FV.length !== GV;) {
+         const GV = iV(VV.lines[VV.index++]);
+         FV.push(...GV)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1618-L1622` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L21-L44) · [Before (L1618-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1618-L1622)

```diff
-     function PI(II, LI) {
-       const eI = (LI = EI(LI)).irradiance;
-       if (!eI) return;
-       const AI = new KI.e;
-       XI.l.FromArrayToRef(eI.x, 0, AI.x), XI.l.FromArrayToRef(eI.y, 0, AI.y), XI.l.FromArrayToRef(eI.z, 0, AI.z), XI.l.FromArrayToRef(eI.xx, 0, AI.xx), XI.l.FromArrayToRef(eI.yy, 0, AI.yy), XI.l.FromArrayToRef(eI.zz, 0, AI.zz), XI.l.FromArrayToRef(eI.yz, 0, AI.yz), XI.l.FromArray … [truncated]
+     function fV(VV, GV, FV) {
+       let iV = 0,
+         lV = 0,
+         fV = 0,
+         KV = 0,
+         yV = 0,
+         IV = 0;
+       for (let kV = 0; kV < VV.numberOfHorizontalAngles - 1; kV++)
+         if (FV < VV.horizontalAngles[kV + 1] || kV === VV.numberOfHorizontalAngles - 2) {
+           lV = kV, fV = VV.horizontalAngles[kV], KV = VV.horizontalAngles[kV + 1];
+           break
+         } for (let kV = 0; kV < VV.numberOfVerticalAngles - 1; kV++)
+         if (GV < VV.verticalAngles[kV + 1] || kV === VV.numberOfVerticalAngles - 2) {
+           iV = kV, yV = VV.verticalAngles[kV], IV = VV.verticalAngles[kV + 1];
+           break
+         } const dV = KV - fV,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1630-L1741` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L50-L51) · [Before (L1630-L1741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1630-L1741)

```diff
-       loadCubeData(II, LI, eI, AI, XI) {
-         if (Array.isArray(II)) return;
-         const aI = VI(II);
-         if (aI) {
-           LI.width = aI.width, LI.height = aI.width;
-           try {
-             kI || (kI = !0, fI.b.prototype._sphericalPolynomialTargetSize = 0, fI.b.prototype.forceSphericalPolynomialsRecompute = function() {
-               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-             }, Object.defineProperty(fI.b.prototype, "sphericalPolynomial", {
-               get: function() {
-                 if (this._texture) {
-                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = bI.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
-                     this._texture._sphericalPolynomial = II, this._texture._sphericalPolynomialComputed = !0
-                   }))), null
-                 }
- ... (96 more removed lines; see GitHub link above)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1743-L1910` → after: `L53-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L53-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L53-L65) · [Before (L1743-L1910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1743-L1910)

```diff
-       set name(II) {
-         this.options.name = II
-       }
-       isReady() {
-         return this._drawWrapper.effect?.isReady() ?? !1
-       }
-       get drawWrapper() {
-         return this._drawWrapper
-       }
-       get effect() {
-         return this._drawWrapper.effect
-       }
-       set effect(II) {
-         this._drawWrapper.effect = II
-       }
-       constructor(II) {
- ... (152 more removed lines; see GitHub link above)
+       loadData(VV, GV, FV) {
+         const kV = function(VV) {
+           const GV = {
+               lines: new TextDecoder("utf-8").decode(VV).split("\n"),
+               index: 0
+             },
+             FV = {
+               version: GV.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L1912-L1913` → after: `L67-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L67-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/370.js#L67-L98) · [Before (L1912-L1913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/370.js#L1912-L1913)

```diff
-             II(this.ConvertCubeMapToSphericalPolynomial(TI))
-           }))
+           for (GV.index = 1; GV.lines.length > 0 && !GV.lines[GV.index].includes("TILT=");) GV.index++;
+           GV.lines[GV.index].includes("INCLUDE"), GV.index++;
+           const kV = iV(GV.lines[GV.index++]);
+           FV.numberOfLights = kV[0], FV.lumensPerLamp = kV[1], FV.numberOfVerticalAngles = kV[3], FV.numberOfHorizontalAngles = kV[4], FV.photometricType = kV[5], FV.unitsType = kV[6], FV.width = kV[7], FV.length = kV[8], FV.height = kV[9], GV.index++;
+           for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++) FV.candelaValues[iV] = [];
+           lV(GV, FV.numberOfVerticalAngles, FV.verticalAngles), lV(GV, FV.numberOfHorizontalAngles, FV.horizontalAngles);
+           for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++) lV(GV, FV.numberOfVerticalAngles, FV.candelaValues[iV]);
+           let KV = -1;
+           for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++)
+             for (let VV = 0; VV < FV.numberOfVerticalAngles; VV++) KV = Math.max(KV, FV.candelaValues[iV][VV]);
+           if (KV > 0)
+             for (let iV = 0; iV < FV.numberOfHorizontalAngles; iV++)
+               for (let VV = 0; VV < FV.numberOfVerticalAngles; VV++) FV.candelaValues[iV][VV] /= KV;
+           const yV = 180,
+             IV = 360,
+             dV = new Float32Array(64800),
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L4)

```diff
-   55108: (II, LI, eI) => {
+   54858: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L6)

```diff
-       _IESTextureLoader: () => SI
+       _BasisTextureLoader: () => YV
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L8)

```diff
-     var AI = eI(43450);
+     var kV, iV = FV(43599),
+       lV = FV(43335),
+       fV = FV(54860),
+       KV = FV(43315);
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L10-L12` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L13-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L13-L23) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L10-L12)

```diff
-     function XI(II) {
-       return II.split(" ").filter((II => "" !== II)).map((II => parseFloat(II)))
-     }
+     function yV() {
+       const VV = 0,
+         GV = 1,
+         FV = 2,
+         kV = 3,
+         iV = 6,
+         lV = 8,
+         fV = 9,
+         KV = 10,
+         yV = 14;
+       let IV = null;
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L14-L45` → after: `L25-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L25-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L25-L238) · [Before (L14-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L14-L45)

```diff
-     function aI(II, LI, eI) {
-       for (; eI.length !== LI;) {
-         const LI = XI(II.lines[II.index++]);
-         eI.push(...LI)
-       }
-     }
- 
-     function KI(II, LI, eI) {
-       let XI = 0,
-         aI = 0,
-         KI = 0,
-         SI = 0,
-         fI = 0,
-         GI = 0;
-       for (let AI = 0; AI < II.numberOfHorizontalAngles - 1; AI++)
-         if (eI < II.horizontalAngles[AI + 1] || AI === II.numberOfHorizontalAngles - 2) {
- ... (16 more removed lines; see GitHub link above)
+       function dV(VV, GV, FV, kV, iV) {
+         const lV = VV.getImageTranscodedSizeInBytes(GV, FV, kV);
+         let fV = new Uint8Array(lV);
+         if (!VV.transcodeImage(fV, GV, FV, kV, 1, 0)) return null;
+         if (iV) {
+           fV = function(VV, GV, FV, kV) {
+             const iV = new Uint16Array(4),
+               lV = new Uint16Array(FV * kV),
+               fV = FV / 4,
+               KV = kV / 4;
+             for (let yV = 0; yV < KV; yV++)
+               for (let kV = 0; kV < fV; kV++) {
+                 const KV = GV + 8 * (yV * fV + kV);
+                 iV[0] = VV[KV] | VV[KV + 1] << 8, iV[1] = VV[KV + 2] | VV[KV + 3] << 8, iV[2] = (2 * (31 & iV[0]) + 1 * (31 & iV[1])) / 3 | (2 * (2016 & iV[0]) + 1 * (2016 & iV[1])) / 3 & 2016 | (2 * (63488 & iV[0]) + 1 * (63488 & iV[1])) / 3 & 63488, iV[3] = (2 * (31 & iV[1]) +  … [truncated]
+                 for (let GV = 0; GV < 4; GV++) {
+                   const fV = VV[KV + 4 + GV];
+ ... (198 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L50-L51` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L243-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L243-L261) · [Before (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L50-L51)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
+       loadCubeData(VV, GV, FV, kV, lV) {
+         if (Array.isArray(VV)) return;
+         const fV = GV.JR().getCaps(),
+           KV = {
+             supportedCompressionFormats: {
+               etc1: !!fV.etc1,
+               s3tc: !!fV.s3tc,
+               pvrtc: !!fV.pvrtc,
+               etc2: !!fV.etc2,
+               astc: !!fV.astc,
+               bc7: !!fV.bptc
+             }
+           };
+         jV(VV, KV).then((VV => {
+           const FV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
+           eV(GV, VV), GV.JR()._setCubeMapTextureParams(GV, FV), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), kV && kV()
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L54-L98` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L264-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/371.js#L264-L282) · [Before (L54-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/371.js#L54-L98)

```diff
-         const AI = function(II) {
-           const LI = {
-               lines: new TextDecoder("utf-8").decode(II).split("\n"),
-               index: 0
-             },
-             eI = {
-               version: LI.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
-             };
-           for (LI.index = 1; LI.lines.length > 0 && !LI.lines[LI.index].includes("TILT=");) LI.index++;
-           LI.lines[LI.index].includes("INCLUDE"), LI.index++;
-           const AI = XI(LI.lines[LI.index++]);
- ... (29 more removed lines; see GitHub link above)
+         const kV = GV.JR().getCaps(),
+           lV = {
+             supportedCompressionFormats: {
+               etc1: !!kV.etc1,
+               s3tc: !!kV.s3tc,
+               pvrtc: !!kV.pvrtc,
+               etc2: !!kV.etc2,
+               astc: !!kV.astc,
+               bc7: !!kV.bptc
+             }
+           };
+         jV(VV, lV).then((VV => {
+           const kV = VV.fileInfo.images[0].levels[0],
+             iV = VV.fileInfo.images[0].levels.length > 1 && GV.generateMipMaps;
+           FV(kV.width, kV.height, iV, -1 !== VV.format, (() => {
+             eV(GV, VV)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   55123: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       _BasisTextureLoader: () => hI
+   54860: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => wV
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L11` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L8-L18) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L8-L11)

```diff
-     var AI, XI = eI(43543),
-       aI = eI(43305),
-       KI = eI(55129),
-       SI = eI(43275);
+     var kV = FV(43514),
+       iV = FV(43523),
+       lV = FV(43319),
+       fV = FV(43467),
+       KV = FV(43505),
+       yV = FV(43500),
+       IV = FV(43380),
+       dV = FV(43386),
+       XV = FV(43605),
+       MV = FV(43674),
+       LV = FV(43568);
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L13-L23` → after: `L20-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L20-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L20-L45) · [Before (L13-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L13-L23)

```diff
-     function fI() {
-       const II = 0,
-         LI = 1,
-         eI = 2,
-         AI = 3,
-         XI = 6,
-         aI = 8,
-         KI = 9,
-         SI = 10,
-         fI = 14;
-       let GI = null;
+     function jV(VV, GV) {
+       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const kV = GV.width,
+         iV = GV.height;
+       if (VV instanceof Float32Array) {
+         let GV = VV.byteLength / VV.BYTES_PER_ELEMENT;
+         const FV = new Uint8Array(GV);
+         for (; --GV >= 0;) {
+           let kV = VV[GV];
+           kV < 0 ? kV = 0 : kV > 1 && (kV = 1), FV[GV] = 255 * kV
+         }
+         VV = FV
+       }
+       const lV = document.createElement("canvas");
+       lV.width = kV, lV.height = iV;
+       const fV = lV.getContext("2d");
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L25-L43` → after: `L47-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L47-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L47-L264) · [Before (L25-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L25-L43)

```diff
-       function uI(II, LI, eI, AI, XI) {
-         const aI = II.getImageTranscodedSizeInBytes(LI, eI, AI);
-         let KI = new Uint8Array(aI);
-         if (!II.transcodeImage(KI, LI, eI, AI, 1, 0)) return null;
-         if (XI) {
-           KI = function(II, LI, eI, AI) {
-             const XI = new Uint16Array(4),
-               aI = new Uint16Array(eI * AI),
-               KI = eI / 4,
-               SI = AI / 4;
-             for (let fI = 0; fI < SI; fI++)
-               for (let AI = 0; AI < KI; AI++) {
-                 const SI = LI + 8 * (fI * KI + AI);
-                 XI[0] = II[SI] | II[SI + 1] << 8, XI[1] = II[SI + 2] | II[SI + 3] << 8, XI[2] = (2 * (31 & XI[0]) + 1 * (31 & XI[1])) / 3 | (2 * (2016 & XI[0]) + 1 * (2016 & XI[1])) / 3 & 2016 | (2 * (63488 & XI[0]) + 1 * (63488 & XI[1])) / 3 & 63488, XI[3] = (2 * (31 & XI[1]) +  … [truncated]
-                 for (let LI = 0; LI < 4; LI++) {
-                   const KI = II[SI + 4 + LI];
- ... (3 more removed lines; see GitHub link above)
+     function RV(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kV = VV.getInternalTexture();
+       if (!kV) return null;
+       const iV = VV._readPixelsSync(GV, FV);
+       return iV ? jV(iV, VV.getSize(), kV.invertY) : null
+     }
+     async function eV(VV) {
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kV = VV.getInternalTexture();
+       if (!kV) return null;
+       const iV = await VV.readPixels(GV, FV);
+       return iV ? jV(iV, VV.getSize(), kV.invertY) : null
+     }
+ ... (202 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L60-L75` → after: `L267-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L267-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L267-L302) · [Before (L60-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L60-L75)

```diff
-           GI || (GI = BASIS({
-             wasmBinary: yI.data.wasmBinary
-           })), null !== GI && GI.then((II => {
-             BASIS = II, II.initializeBasis(), postMessage({
-               action: "init"
-             })
-           }))
-         } else if ("transcode" === yI.data.action) {
-           const GI = yI.data.config,
-             TI = yI.data.imageData,
-             HI = new BASIS.BasisFile(TI),
-             vI = function(II) {
-               const LI = II.getHasAlpha(),
-                 eI = II.getNumImages(),
-                 AI = [];
-               for (let XI = 0; XI < eI; XI++) {
+           const fV = VV => {
+             if (VV && VV._texture && (VV._texture._cachedWrapU = null, VV._texture._cachedWrapV = null, VV._texture._cachedWrapR = null), GV.samplingMode) {
+               const FV = GV.samplingMode;
+               VV && VV.samplingMode !== FV && VV.updateSamplingMode(FV)
+             }
+             if (VV && GV.animations)
+               for (let FV = 0; FV < GV.animations.length; FV++) {
+                 const kV = GV.animations[FV],
+                   iV = (0, yV.c)("BABYLON.Animation");
+                 iV && VV.animations.push(iV.Parse(kV))
+               }
+             VV && VV._texture && (iV && !lV && VV._texture._setUniqueId(GV.internalTextureUniqueId), VV._texture.label = GV.internalTextureLabel)
+           };
+           return YV.b.Parse((() => {
+             let iV = !0;
+             if (GV.noMipmap && (iV = !1), GV.mirrorPlane) {
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L77` → after: `L304-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L304-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L304-L312) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L77)

```diff
-                     levels: []
+                     buffer: GV.base64String,
+                     noMipmap: !iV,
+                     invertY: GV.invertY,
+                     samplingMode: GV.samplingMode,
+                     useSRGBBuffer: GV._useSRGBBuffer ?? !1,
+                     creationFlags: GV._creationFlags ?? 0,
+                     onLoad: () => {
+                       fV(KV)
+                     }
```

#### 7. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L79-L87` → after: `L314-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L314-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L314-L331) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L79-L87)

```diff
-                   eI = II.getNumLevels(XI);
-                 for (let AI = 0; AI < eI; AI++) {
-                   const eI = {
-                     width: II.getImageWidth(XI, AI),
-                     height: II.getImageHeight(XI, AI)
-                   };
-                   LI.levels.push(eI)
-                 }
-                 AI.push(LI)
+                   lV = GV.base64String,
+                   yV = lV.startsWith("data:") ? lV.substring(5) : lV;
+                 KV = VV.CreateFromBase64String("", yV, FV, kV), KV.name = GV.name
+               } else {
+                 let yV;
+                 yV = GV.name && (GV.name.indexOf("://") > 0 || GV.name.startsWith("data:")) ? GV.name : kV + GV.name, GV.url && (GV.url.startsWith("data:") || VV.UseSerializedUrlIfAny) && (yV = GV.url);
+                 const IV = {
+                   noMipmap: !iV,
+                   invertY: GV.invertY,
+                   samplingMode: GV.samplingMode,
+                   useSRGBBuffer: GV._useSRGBBuffer ?? !1,
+                   creationFlags: GV._creationFlags ?? 0,
+                   onLoad: () => {
+                     fV(KV)
+                   },
+                   internalTexture: lV
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L98-L285` → after: `L334-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L334-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/372.js#L334-L534) · [Before (L98-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/372.js#L98-L285)

```diff
-             }(yI.data.config, vI),
-             JI = !1;
-           null === cI && (JI = !0, cI = vI.hasAlpha ? AI : eI);
-           let BI = !0;
-           HI.startTranscoding() || (BI = !1);
-           const hI = [];
-           for (let II = 0; II < vI.images.length && BI; II++) {
-             const LI = vI.images[II];
-             if (void 0 === GI.loadSingleImage || GI.loadSingleImage === II) {
-               let eI = LI.levels.length;
-               !1 === GI.loadMipmapLevels && (eI = 1);
-               for (let AI = 0; AI < eI; AI++) {
-                 const eI = LI.levels[AI],
-                   XI = uI(HI, II, AI, cI, JI);
-                 if (!XI) {
-                   BI = !1;
- ... (172 more removed lines; see GitHub link above)
+             }
+           }), GV, FV)
+         }
+         static CreateFromBase64String(GV, FV, kV, iV, lV) {
+           let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.TRILINEAR_SAMPLINGMODE;
+           return new VV("data:" + FV, kV, iV, lV, fV, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, GV, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(GV, FV, kV) {
+           let iV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             lV = arguments.length > 4 ? arguments[4] : void 0,
+             fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             KV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : VV.TRILINEAR_SAMPLINGMODE,
+             yV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             IV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             dV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+             XV = arguments.length > 10 ? arguments[10] : void 0,
+ ... (185 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L4-L6)

```diff
-   55129: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => pI
+   54886: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       _HDRTextureLoader: () => dV
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L18` → after: `L8-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L8-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L8-L81) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L8-L18)

```diff
-     var AI = eI(43470),
-       XI = eI(43475),
-       aI = eI(43281),
-       KI = eI(43439),
-       SI = eI(43461),
-       fI = eI(43455),
-       GI = eI(43336),
-       uI = eI(43346),
-       yI = eI(43549),
-       TI = eI(43625),
-       HI = eI(43515);
+     var kV = FV(43467);
+     class iV {
+       static ConvertPanoramaToCubemap(VV, GV, FV, kV) {
+         let iV, lV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           fV = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!VV) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (VV.length != GV * FV * 3) {
+           if (VV.length != GV * FV * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           iV = 4
+         } else iV = 3;
+         return {
+           front: this.CreateCubemapTexture(kV, this.FACE_FRONT, VV, GV, FV, lV, fV, iV),
+           back: this.CreateCubemapTexture(kV, this.FACE_BACK, VV, GV, FV, lV, fV, iV),
+           left: this.CreateCubemapTexture(kV, this.FACE_LEFT, VV, GV, FV, lV, fV, iV),
+           right: this.CreateCubemapTexture(kV, this.FACE_RIGHT, VV, GV, FV, lV, fV, iV),
+           up: this.CreateCubemapTexture(kV, this.FACE_UP, VV, GV, FV, lV, fV, iV),
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L21-L44` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L84-L86) · [Before (L21-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L21-L44)

```diff
-       let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const AI = LI.width,
-         XI = LI.height;
-       if (II instanceof Float32Array) {
-         let LI = II.byteLength / II.BYTES_PER_ELEMENT;
-         const eI = new Uint8Array(LI);
-         for (; --LI >= 0;) {
-           let AI = II[LI];
-           AI < 0 ? AI = 0 : AI > 1 && (AI = 1), eI[LI] = 255 * AI
-         }
-         II = eI
-       }
-       const aI = document.createElement("canvas");
-       aI.width = AI, aI.height = XI;
-       const KI = aI.getContext("2d");
-       if (!KI) return null;
- ... (8 more removed lines; see GitHub link above)
+       let FV, kV = "";
+       for (let iV = GV; iV < VV.length - GV && (FV = String.fromCharCode(VV[iV]), "\n" != FV); iV++) kV += FV;
+       return kV
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L48-L53` → after: `L90-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L90-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L90-L109) · [Before (L48-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L48-L53)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const AI = II.getInternalTexture();
-       if (!AI) return null;
-       const XI = II._readPixelsSync(LI, eI);
-       return XI ? vI(XI, II.getSize(), AI.invertY) : null
+       let GV = fV(VV, 0);
+       if ("#" != GV[0] || "?" != GV[1]) throw "Bad HDR Format.";
+       let FV = !1,
+         kV = !1,
+         iV = 0;
+       do {
+         iV += GV.length + 1, GV = fV(VV, iV), "FORMAT=32-bit_rle_rgbe" == GV ? kV = !0 : 0 == GV.length && (FV = !0)
+       } while (!FV);
+       if (!kV) throw "HDR Bad header format, unsupported FORMAT";
+       iV += GV.length + 1, GV = fV(VV, iV);
+       const lV = /^-Y (.*) \+X (.*)$/g.exec(GV);
+       if (!lV || lV.length < 3) throw "HDR Bad header format, no size";
+       const KV = parseInt(lV[2]),
+         yV = parseInt(lV[1]);
+       if (KV < 8 || KV > 32767) throw "HDR Bad header format, unsupported size";
+       return iV += GV.length + 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L55-L61` → after: `L111-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L111-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L111-L137) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L55-L61)

```diff
-     async function JI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const AI = II.getInternalTexture();
-       if (!AI) return null;
-       const XI = await II.readPixels(LI, eI);
-       return XI ? vI(XI, II.getSize(), AI.invertY) : null
+ 
+     function yV(VV, GV) {
+       return function(VV, GV) {
+         let FV = GV.height;
+         const kV = GV.width;
+         let iV, fV, KV, yV, dV, XV, MV, LV, jV = GV.dataPosition;
+         const RV = new ArrayBuffer(4 * kV),
+           eV = new Uint8Array(RV),
+           gV = new ArrayBuffer(GV.width * GV.height * 4 * 3),
+           YV = new Float32Array(gV);
+         for (; FV > 0;) {
+           if (iV = VV[jV++], fV = VV[jV++], KV = VV[jV++], yV = VV[jV++], 2 != iV || 2 != fV || 128 & KV || GV.width < 8 || GV.width > 32767) return IV(VV, GV);
+           if ((KV << 8 | yV) != kV) throw "HDR Bad header format, wrong scan line width";
+           for (XV = 0, LV = 0; LV < 4; LV++)
+             for (MV = (LV + 1) * kV; XV < MV;)
+               if (iV = VV[jV++], fV = VV[jV++], iV > 128) {
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L63-L534` → after: `L139-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L139-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/373.js#L139-L172) · [Before (L63-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/373.js#L63-L534)

```diff
-     var BI = eI(43762),
-       hI = eI(43489);
-     let pI = (() => {
-       var II;
-       let LI, eI, vI, pI, zI, dI, CI, wI, mI, UI, sI, WI, FI, lI = SI.b,
-         nI = [],
-         DI = [],
-         OI = [],
-         MI = [],
-         NI = [],
-         ZI = [],
-         jI = [],
-         QI = [],
-         iI = [],
-         VI = [],
-         EI = [],
- ... (456 more removed lines; see GitHub link above)
+ 
+     function IV(VV, GV) {
+       let FV = GV.height;
+       const kV = GV.width;
+       let iV, fV, KV, yV, IV, dV = GV.dataPosition;
+       const XV = new ArrayBuffer(GV.width * GV.height * 4 * 3),
+         MV = new Float32Array(XV);
+       for (; FV > 0;) {
+         for (IV = 0; IV < GV.width; IV++) iV = VV[dV++], fV = VV[dV++], KV = VV[dV++], yV = VV[dV++], lV(MV, iV, fV, KV, yV, (GV.height - FV) * kV * 3 + 3 * IV);
+         FV--
+       }
+       return MV
+     }
+     iV.FACE_LEFT = [new kV.q(-1, -1, -1), new kV.q(1, -1, -1), new kV.q(-1, 1, -1), new kV.q(1, 1, -1)], iV.FACE_RIGHT = [new kV.q(1, -1, 1), new kV.q(-1, -1, 1), new kV.q(1, 1, 1), new kV.q(-1, 1, 1)], iV.FACE_FRONT = [new kV.q(1, -1, -1), new kV.q(1, -1, 1), new kV.q(1, 1, -1), … [truncated]
+     class dV {
+       constructor() {
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L4)

```diff
-   55153: (II, LI, eI) => {
+   54895: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L6)

```diff
-       _HDRTextureLoader: () => uI
+       _KTXTextureLoader: () => RV
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L8)

```diff
-     var AI = eI(43439);
+     var kV = FV(43335);
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L10-L52` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L10-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L10-L36) · [Before (L10-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L10-L52)

```diff
-       static ConvertPanoramaToCubemap(II, LI, eI, AI) {
-         let XI, aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           KI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!II) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (II.length != LI * eI * 3) {
-           if (II.length != LI * eI * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           XI = 4
-         } else XI = 3;
-         return {
-           front: this.CreateCubemapTexture(AI, this.FACE_FRONT, II, LI, eI, aI, KI, XI),
-           back: this.CreateCubemapTexture(AI, this.FACE_BACK, II, LI, eI, aI, KI, XI),
-           left: this.CreateCubemapTexture(AI, this.FACE_LEFT, II, LI, eI, aI, KI, XI),
-           right: this.CreateCubemapTexture(AI, this.FACE_RIGHT, II, LI, eI, aI, KI, XI),
-           up: this.CreateCubemapTexture(AI, this.FACE_UP, II, LI, eI, aI, KI, XI),
-           down: this.CreateCubemapTexture(AI, this.FACE_DOWN, II, LI, eI, aI, KI, XI),
-           size: AI,
- ... (27 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         if (this.data = VV, this.isInvalid = !1, !iV.IsValid(VV)) return this.isInvalid = !0, void kV.e.Error("texture missing KTX identifier");
+         const FV = Uint32Array.BYTES_PER_ELEMENT,
+           lV = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FV),
+           fV = 67305985 === lV.getUint32(0, !0);
+         return this.glType = lV.getUint32(1 * FV, fV), this.glTypeSize = lV.getUint32(2 * FV, fV), this.glFormat = lV.getUint32(3 * FV, fV), this.glInternalFormat = lV.getUint32(4 * FV, fV), this.glBaseInternalFormat = lV.getUint32(5 * FV, fV), this.pixelWidth = lV.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(VV, GV) {
+         switch (this.loadType) {
+           case iV.COMPRESSED_2D:
+             this._upload2DCompressedLevels(VV, GV);
+           case iV.TEX_2D:
+           case iV.COMPRESSED_3D:
+           case iV.TEX_3D:
+         }
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L54-L81` → after: `L38-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L38-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L38-L111) · [Before (L54-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L54-L81)

```diff
-         return GI
-       }
-       static CalcProjectionSpherical(II, LI, eI, AI, XI, aI) {
-         let KI = Math.atan2(II.z, II.x);
-         const SI = Math.acos(II.y);
-         for (; KI < -Math.PI;) KI += 2 * Math.PI;
-         for (; KI > Math.PI;) KI -= 2 * Math.PI;
-         let fI = KI / Math.PI;
-         const GI = SI / Math.PI;
-         fI = .5 * fI + .5;
-         let uI = Math.round(fI * eI);
-         uI < 0 ? uI = 0 : uI >= eI && (uI = eI - 1);
-         let yI = Math.round(GI * AI);
-         yI < 0 ? yI = 0 : yI >= AI && (yI = AI - 1);
-         const TI = aI ? AI - yI - 1 : yI;
-         return {
- ... (12 more removed lines; see GitHub link above)
+           kV = Math.max(1, .5 * kV), lV = Math.max(1, .5 * lV)
+         }
+       }
+       static IsValid(VV) {
+         if (VV.byteLength >= 12) {
+           const GV = new Uint8Array(VV.buffer, VV.byteOffset, 12);
+           if (171 === GV[0] && 75 === GV[1] && 84 === GV[2] && 88 === GV[3] && 32 === GV[4] && 49 === GV[5] && 49 === GV[6] && 187 === GV[7] && 13 === GV[8] && 10 === GV[9] && 26 === GV[10] && 10 === GV[11]) return !0
+         }
+         return !1
+       }
+     }
+     iV.HEADER_LEN = 64, iV.COMPRESSED_2D = 0, iV.COMPRESSED_3D = 1, iV.TEX_2D = 2, iV.TEX_3D = 3;
+     class lV {
+       constructor(VV) {
+         this._pendingActions = new Array, this._workerInfos = VV.map((VV => ({
+           workerPromise: Promise.resolve(VV),
+ ... (58 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L84-L86` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L114-L115) · [Before (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L84-L86)

```diff
-       let eI, AI = "";
-       for (let XI = LI; XI < II.length - LI && (eI = String.fromCharCode(II[XI]), "\n" != eI); XI++) AI += eI;
-       return AI
+       const FV = GV?.jsDecoderModule || KTX2DECODER;
+       VV && (VV.wasmBaseUrl && (FV.Transcoder.WasmBaseUrl = VV.wasmBaseUrl), VV.wasmUASTCToASTC && (FV.LiteTranscoder_UASTC_ASTC.WasmModuleURL = VV.wasmUASTCToASTC), VV.wasmUASTCToBC7 && (FV.LiteTranscoder_UASTC_BC7.WasmModuleURL = VV.wasmUASTCToBC7), VV.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L90-L108` → after: `L119-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L119-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L119-L301) · [Before (L90-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L90-L108)

```diff
-       let LI = KI(II, 0);
-       if ("#" != LI[0] || "?" != LI[1]) throw "Bad HDR Format.";
-       let eI = !1,
-         AI = !1,
-         XI = 0;
-       do {
-         XI += LI.length + 1, LI = KI(II, XI), "FORMAT=32-bit_rle_rgbe" == LI ? AI = !0 : 0 == LI.length && (eI = !0)
-       } while (!eI);
-       if (!AI) throw "HDR Bad header format, unsupported FORMAT";
-       XI += LI.length + 1, LI = KI(II, XI);
-       const aI = /^-Y (.*) \+X (.*)$/g.exec(LI);
-       if (!aI || aI.length < 3) throw "HDR Bad header format, no size";
-       const SI = parseInt(aI[2]),
-         fI = parseInt(aI[1]);
-       if (SI < 8 || SI > 32767) throw "HDR Bad header format, unsupported size";
-       return XI += LI.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       let GV;
+       "undefined" === typeof VV && "undefined" !== typeof KTX2DECODER && (VV = KTX2DECODER), onmessage = FV => {
+         if (FV.data) switch (FV.data.action) {
+           case "init": {
+             const kV = FV.data.urls;
+             kV && (kV.jsDecoderModule && "undefined" === typeof VV && (importScripts(kV.jsDecoderModule), VV = KTX2DECODER), XV(kV)), FV.data.wasmBinaries && XV(void 0, {
+               ...FV.data.wasmBinaries,
+               jsDecoderModule: VV
+             }), GV = new VV.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+             VV.KTX2Decoder.DefaultDecoderOptions = FV.data.options;
+             break;
+ ... (167 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L112-L152` → after: `L305-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L305-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L305-L421) · [Before (L112-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L112-L152)

```diff
-     function fI(II, LI) {
-       return function(II, LI) {
-         let eI = LI.height;
-         const AI = LI.width;
-         let XI, KI, SI, fI, uI, yI, TI, HI, vI = LI.dataPosition;
-         const cI = new ArrayBuffer(4 * AI),
-           JI = new Uint8Array(cI),
-           BI = new ArrayBuffer(LI.width * LI.height * 4 * 3),
-           hI = new Float32Array(BI);
-         for (; eI > 0;) {
-           if (XI = II[vI++], KI = II[vI++], SI = II[vI++], fI = II[vI++], 2 != XI || 2 != KI || 128 & SI || LI.width < 8 || LI.width > 32767) return GI(II, LI);
-           if ((SI << 8 | fI) != AI) throw "HDR Bad header format, wrong scan line width";
-           for (yI = 0, HI = 0; HI < 4; HI++)
-             for (TI = (HI + 1) * AI; yI < TI;)
-               if (XI = II[vI++], KI = II[vI++], XI > 128) {
-                 if (uI = XI - 128, 0 == uI || uI > TI - yI) throw "HDR Bad Format, bad scanline data (run)";
- ... (25 more removed lines; see GitHub link above)
+     function jV(VV) {
+       switch (VV) {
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
+ ... (101 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L157-L170` → after: `L426-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L426-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/374.js#L426-L450) · [Before (L157-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/374.js#L157-L170)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(II, LI, eI) {
-         const AI = new Uint8Array(II.buffer, II.byteOffset, II.byteLength),
-           XI = SI(AI),
-           aI = fI(AI, XI),
-           KI = XI.width * XI.height,
-           GI = new Float32Array(4 * KI);
-         for (let SI = 0; SI < KI; SI += 1) GI[4 * SI] = aI[3 * SI], GI[4 * SI + 1] = aI[3 * SI + 1], GI[4 * SI + 2] = aI[3 * SI + 2], GI[4 * SI + 3] = 1;
-         eI(XI.width, XI.height, LI.generateMipMaps, !1, (() => {
-           const II = LI.RJ();
-           LI.type = 1, LI.format = 5, LI._gammaSpace = !1, II._uploadDataToTextureDirectly(LI, GI)
-         }))
+       loadCubeData(VV, GV, FV, kV) {
+         if (Array.isArray(VV)) return;
+         GV._invertVScale = !GV.invertY;
+         const lV = GV.JR(),
+           fV = new iV(VV, 6),
+           KV = jV(fV.glInternalFormat);
+         null !== KV ? (GV.format = KV, GV._useSRGBBuffer = lV._getUseSRGBBuffer(!0, !GV.generateMipMaps), GV._gammaSpace = !0) : GV.format = fV.glInternalFormat;
+         const yV = fV.numberOfMipmapLevels > 1 && GV.generateMipMaps;
+         lV._unpackFlipY(!0), fV.uploadLevels(GV, GV.generateMipMaps), GV.width = fV.pixelWidth, GV.height = fV.pixelHeight, lV._setCubeMapTextureParams(GV, yV, fV.numberOfMipmapLevels - 1), GV.isReady = !0, GV.onLoadedObservable.notifyObservers(GV), GV.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(VV, GV, FV, lV) {
+         if (iV.IsValid(VV)) {
+           GV._invertVScale = !GV.invertY;
+           const kV = new iV(VV, 1),
+             lV = jV(kV.glInternalFormat);
+           null !== lV ? (GV.format = lV, GV._useSRGBBuffer = GV.JR()._getUseSRGBBuffer(!0, !GV.generateMipMaps), GV._gammaSpace = !0) : GV.format = kV.glInternalFormat, FV(kV.pixelWidth, kV.pixelHeight, GV.generateMipMaps, !0, (() => {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L4)

```diff
-   55158: (II, LI, eI) => {
+   54904: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L6)

```diff
-       _KTXTextureLoader: () => cI
+       _TGATextureLoader: () => KV
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L116` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L8) · [Before (L8-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L8-L116)

```diff
-     var AI = eI(43305);
-     class XI {
-       constructor(II, LI) {
-         if (this.data = II, this.isInvalid = !1, !XI.IsValid(II)) return this.isInvalid = !0, void AI.b.Error("texture missing KTX identifier");
-         const eI = Uint32Array.BYTES_PER_ELEMENT,
-           aI = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * eI),
-           KI = 67305985 === aI.getUint32(0, !0);
-         return this.glType = aI.getUint32(1 * eI, KI), this.glTypeSize = aI.getUint32(2 * eI, KI), this.glFormat = aI.getUint32(3 * eI, KI), this.glInternalFormat = aI.getUint32(4 * eI, KI), this.glBaseInternalFormat = aI.getUint32(5 * eI, KI), this.pixelWidth = aI.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(II, LI) {
-         switch (this.loadType) {
-           case XI.COMPRESSED_2D:
-             this._upload2DCompressedLevels(II, LI);
-           case XI.TEX_2D:
-           case XI.COMPRESSED_3D:
-           case XI.TEX_3D:
- ... (93 more removed lines; see GitHub link above)
+     var kV = FV(43335);
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L119-L301` → after: `L11-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L11-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L11-L23) · [Before (L119-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L119-L301)

```diff
-       let LI;
-       "undefined" === typeof II && "undefined" !== typeof KTX2DECODER && (II = KTX2DECODER), onmessage = eI => {
-         if (eI.data) switch (eI.data.action) {
-           case "init": {
-             const AI = eI.data.urls;
-             AI && (AI.jsDecoderModule && "undefined" === typeof II && (importScripts(AI.jsDecoderModule), II = KTX2DECODER), yI(AI)), eI.data.wasmBinaries && yI(void 0, {
-               ...eI.data.wasmBinaries,
-               jsDecoderModule: II
-             }), LI = new II.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             II.KTX2Decoder.DefaultDecoderOptions = eI.data.options;
-             break;
- ... (167 more removed lines; see GitHub link above)
+       let GV = 0;
+       return {
+         id_length: VV[GV++],
+         colormap_type: VV[GV++],
+         image_type: VV[GV++],
+         colormap_index: VV[GV++] | VV[GV++] << 8,
+         colormap_length: VV[GV++] | VV[GV++] << 8,
+         colormap_size: VV[GV++],
+         origin: [VV[GV++] | VV[GV++] << 8, VV[GV++] | VV[GV++] << 8],
+         width: VV[GV++] | VV[GV++] << 8,
+         height: VV[GV++] | VV[GV++] << 8,
+         pixel_size: VV[GV++],
+         flags: VV[17]
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L305-L348` → after: `L27-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L27-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L27-L49) · [Before (L305-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L305-L348)

```diff
-     function vI(II) {
-       switch (II) {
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
- ... (28 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       if (GV.length < 19) return void kV.e.Error("Unable to load TGA file - Not enough data to contain header");
+       let FV = 18;
+       const lV = iV(GV);
+       if (lV.id_length + FV > GV.length) return void kV.e.Error("Unable to load TGA file - Not enough data");
+       FV += lV.id_length;
+       let KV, yV = !1,
+         IV = !1,
+         dV = !1;
+       switch (lV.image_type) {
+         case 9:
+           yV = !0;
+         case 1:
+           IV = !0;
+           break;
+         case 10:
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L350` → after: `L51-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L51-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L51-L85) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L350)

```diff
-       return null
+       const XV = lV.pixel_size >> 3,
+         MV = lV.width * lV.height * XV;
+       let LV, jV, RV, eV, gV, YV, wV;
+       if (IV && (LV = GV.subarray(FV, FV += lV.colormap_length * (lV.colormap_size >> 3))), yV) {
+         let VV, kV, iV;
+         KV = new Uint8Array(MV);
+         let lV = 0;
+         const fV = new Uint8Array(XV);
+         for (; FV < MV && lV < MV;)
+           if (VV = GV[FV++], kV = 1 + (127 & VV), 128 & VV) {
+             for (iV = 0; iV < XV; ++iV) fV[iV] = GV[FV++];
+             for (iV = 0; iV < kV; ++iV) KV.set(fV, lV + iV * XV);
+             lV += XV * kV
+           } else {
+             for (kV *= XV, iV = 0; iV < kV; ++iV) KV[lV + iV] = GV[FV++];
+             lV += kV
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L352-L417` → after: `L87-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L87-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L87-L113) · [Before (L352-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L352-L417)

```diff
-     HI.URLConfig = {
-       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
-       wasmUASTCToASTC: null,
-       wasmUASTCToBC7: null,
-       wasmUASTCToRGBA_UNORM: null,
-       wasmUASTCToRGBA_SRGB: null,
-       wasmUASTCToR8_UNORM: null,
-       wasmUASTCToRG8_UNORM: null,
-       jsMSCTranscoder: null,
-       wasmMSCTranscoder: null,
-       wasmZSTDDecoder: null
-     }, HI.DefaultNumWorkers = HI.GetDefaultNumWorkers(), HI.DefaultDecoderOptions = new class {
-       constructor() {
-         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
-       }
-       get isDirty() {
- ... (50 more removed lines; see GitHub link above)
+     const fV = {
+       GetTGAHeader: iV,
+       UploadContent: lV,
+       _getImageData8bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
+         const IV = FV,
+           dV = GV,
+           XV = VV.width,
+           MV = VV.height;
+         let LV, jV, RV, eV = 0;
+         const gV = new Uint8Array(XV * MV * 4);
+         for (RV = kV; RV !== lV; RV += iV)
+           for (jV = fV; jV !== yV; jV += KV, eV++) LV = IV[eV], gV[4 * (jV + XV * RV) + 3] = 255, gV[4 * (jV + XV * RV) + 2] = dV[3 * LV + 0], gV[4 * (jV + XV * RV) + 1] = dV[3 * LV + 1], gV[4 * (jV + XV * RV) + 0] = dV[3 * LV + 2];
+         return gV
+       },
+       _getImageData16bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
+         const IV = FV,
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L419` → after: `L115-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L115-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L115-L155) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L419)

```diff
-         }), this._ktx2DecoderOptions = II, II
+         return eV
+       },
+       _getImageData24bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
+         const IV = FV,
+           dV = VV.width,
+           XV = VV.height;
+         let MV, LV, jV = 0;
+         const RV = new Uint8Array(dV * XV * 4);
+         for (LV = kV; LV !== lV; LV += iV)
+           for (MV = fV; MV !== yV; MV += KV, jV += 3) RV[4 * (MV + dV * LV) + 3] = 255, RV[4 * (MV + dV * LV) + 2] = IV[jV + 0], RV[4 * (MV + dV * LV) + 1] = IV[jV + 1], RV[4 * (MV + dV * LV) + 0] = IV[jV + 2];
+         return RV
+       },
+       _getImageData32bits: function(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
+         const IV = FV,
+           dV = VV.width,
+           XV = VV.height;
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L426-L434` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L162-L163) · [Before (L426-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L426-L434)

```diff
-       loadCubeData(II, LI, eI, AI) {
-         if (Array.isArray(II)) return;
-         LI._invertVScale = !LI.invertY;
-         const aI = LI.RJ(),
-           KI = new XI(II, 6),
-           SI = vI(KI.glInternalFormat);
-         null !== SI ? (LI.format = SI, LI._useSRGBBuffer = aI._getUseSRGBBuffer(!0, !LI.generateMipMaps), LI._gammaSpace = !0) : LI.format = KI.glInternalFormat;
-         const fI = KI.numberOfMipmapLevels > 1 && LI.generateMipMaps;
-         aI._unpackFlipY(!0), KI.uploadLevels(LI, LI.generateMipMaps), LI.width = KI.pixelWidth, LI.height = KI.pixelHeight, aI._setCubeMapTextureParams(LI, fI, KI.numberOfMipmapLevels - 1), LI.isReady = !0, LI.onLoadedObservable.notifyObservers(LI), LI.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 10. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L436-L450` → after: `L165-L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/375.js#L165-L170) · [Before (L436-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/375.js#L436-L450)

```diff
-       loadData(II, LI, eI, aI) {
-         if (XI.IsValid(II)) {
-           LI._invertVScale = !LI.invertY;
-           const AI = new XI(II, 1),
-             aI = vI(AI.glInternalFormat);
-           null !== aI ? (LI.format = aI, LI._useSRGBBuffer = LI.RJ()._getUseSRGBBuffer(!0, !LI.generateMipMaps), LI._gammaSpace = !0) : LI.format = AI.glInternalFormat, eI(AI.pixelWidth, AI.pixelHeight, LI.generateMipMaps, !0, (() => {
-             AI.uploadLevels(LI, LI.generateMipMaps)
-           }), AI.isInvalid)
-         } else if (HI.IsValid(II)) {
-           new HI(LI.RJ())._uploadAsync(II, LI, aI).then((() => {
-             eI(LI.width, LI.height, LI.generateMipMaps, !0, (() => {}), !1)
-           }), (II => {
-             AI.b.Warn(`Failed to load KTX2 texture data: ${II.message}`), eI(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else AI.b.Error("texture missing KTX identifier"), eI(0, 0, !1, !1, (() => {}), !0)
+       loadData(VV, GV, FV) {
+         const kV = new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength),
+           fV = iV(kV);
+         FV(fV.width, fV.height, GV.generateMipMaps, !1, (() => {
+           lV(GV, kV)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   55164: (II, LI, eI) => {
+   54913: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/376.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       _TGATextureLoader: () => SI
+       ReadExrDataAsync: () => XG,
+       _ExrTextureLoader: () => dG
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L10` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L9-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/376.js#L9-L29) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/376.js#L8-L10)

```diff
-     var AI = eI(43305);
- 
-     function XI(II) {
+     var kV = FV(43335),
+       iV = FV(43487),
+       lV = FV(43581);
+     const fV = 4,
+       KV = 4,
+       yV = 1,
+       IV = 2,
+       dV = 8,
+       XV = 65536,
+       MV = XV >> 3,
+       LV = 14,
+       jV = 65537,
+       RV = 1 << LV,
+       eV = RV - 1,
+       gV = 59,
+       YV = 63,
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L13-L29` → after: `L211-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L211-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/376.js#L211-L386) · [Before (L13-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/376.js#L13-L29)

```diff
-         id_length: II[LI++],
-         colormap_type: II[LI++],
-         image_type: II[LI++],
-         colormap_index: II[LI++] | II[LI++] << 8,
-         colormap_length: II[LI++] | II[LI++] << 8,
-         colormap_size: II[LI++],
-         origin: [II[LI++] | II[LI++] << 8, II[LI++] | II[LI++] << 8],
-         width: II[LI++] | II[LI++] << 8,
-         height: II[LI++] | II[LI++] << 8,
-         pixel_size: II[LI++],
-         flags: II[17]
-       }
-     }
- 
-     function aI(II, LI) {
-       if (LI.length < 19) return void AI.b.Error("Unable to load TGA file - Not enough data to contain header");
- ... (1 more removed lines; see GitHub link above)
+         version: FV,
+         spec: lV,
+         ...fV
+       }
+     }
+     const rV = 32768,
+       ZV = 65535;
+ 
+     function WV(VV, GV, FV, kV, iV) {
+       for (; FV < VV;) GV = GV << 8 | pV(kV, iV), FV += 8;
+       return {
+         l: GV >> (FV -= VV) & (1 << VV) - 1,
+         c: GV,
+         lc: FV
+       }
+     }
+ ... (160 more added lines; see GitHub link above)
```
