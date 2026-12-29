# Changed — Bundle Modifications Report (Part 027 / 097)

- **Updated at**: `2026-12-30T02:01 JST`
- **Part**: `27 / 97` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 211. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4340-L4343` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR5983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L5983-L5989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L5983-L5989) · [Before (L4340-L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4340-L4343)

```diff
-       function Is(ZZ) {
-         if (ps) {
-           const fZ = Ns.get(ZZ) ?? 0;
-           Ns.set(ZZ, fZ + 1), rs.set(ZZ, Ba()), null == ja || ja.mark(ZZ), "function" === typeof onProfilerEvent && onProfilerEvent(ZZ)
+         function Bh(hh, bh, Bh) {
+           return (0, kh.b)("button", {
+             class: "cm-button",
+             name: hh,
+             onclick: bh,
+             type: "button"
+           }, Bh)
```

#### 212. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4347-L4352` → after: `L6071-L6252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6071-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6071-L6252) · [Before (L4347-L4352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4347-L4352)

```diff
-       function Cs(ZZ, fZ, QZ) {
-         if (ps) {
-           const aZ = (void 0 !== QZ ? rs.get(QZ) : void 0) ?? Ba(),
-             sZ = (void 0 !== fZ ? rs.get(fZ) : void 0) ?? ys,
-             GZ = gs.get(ZZ) || 0;
-           gs.set(ZZ, GZ + (aZ - sZ)), null == ja || ja.measure(ZZ, fZ, QZ)
+     function bb(hh, bh) {
+       return hh.state.phrase(bh)
+     }
+     const Bb = 30,
+       xb = /[\s\.,:;?!]/;
+ 
+     function Vb(hh, bh) {
+       let {
+         from: Bh,
+         to: Vh
+       } = bh, kh = hh.state.doc.lineAt(Bh), Oh = hh.state.doc.lineAt(Vh).to, vh = Math.max(kh.from, Bh - Bb), Zh = Math.min(Oh, Vh + Bb), Rh = hh.state.sliceDoc(vh, Zh);
+       if (vh != kh.from)
+         for (let xh = 0; xh < Bb; xh++)
+           if (!xb.test(Rh[xh + 1]) && xb.test(Rh[xh])) {
+             Rh = Rh.slice(xh);
+             break
+ ... (166 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4355-L4357` → after: `L6321-L6322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6321-L6322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6321-L6322) · [Before (L4355-L4357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4355-L4357)

```diff
- 
-       function Ks(ZZ) {
-         return Ns.get(ZZ) || 0
+       updateDOM(hh, bh, Bh) {
+         return !1
```

#### 214. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4359-L4361` → after: `L6324-L6334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6324-L6334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6324-L6334) · [Before (L4359-L4361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4359-L4361)

```diff
- 
-       function vs(ZZ) {
-         return gs.get(ZZ) || 0
+       compare(hh) {
+         return this == hh || this.constructor == hh.constructor && this.eq(hh)
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       get lineBreaks() {
+         return 0
+       }
+       ignoreEvent(hh) {
+         return !0
```

#### 215. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4364-L4365` → after: `L6447-L6455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6447-L6455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6447-L6455) · [Before (L4364-L4365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4364-L4365)

```diff
-       function us(ZZ) {
-         gs.forEach(((fZ, QZ) => ZZ(QZ, fZ)))
+     function Fh(hh) {
+       let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: Bh,
+           inclusiveEnd: xh
+         } = hh;
+       return null == Bh && (Bh = hh.inclusive), null == xh && (xh = hh.inclusive), {
+         start: null !== Bh && void 0 !== Bh ? Bh : bh,
+         end: null !== xh && void 0 !== xh ? xh : bh
```

#### 216. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4368-L4369` → after: `L6459-L6470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6459-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6459-L6470) · [Before (L4368-L4369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4368-L4369)

```diff
-       function qs(ZZ) {
-         rs.forEach(((fZ, QZ) => ZZ(QZ)))
+     function sh(hh, bh, Bh) {
+       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         Vh = Bh.length - 1;
+       Vh >= 0 && Bh[Vh] + xh >= hh ? Bh[Vh] = Math.max(Bh[Vh], bh) : Bh.push(hh, bh)
+     }
+     gh.prototype.point = !0;
+     class qh extends xh.v {
+       constructor(hh, bh) {
+         super(), this.tagName = hh, this.attributes = bh
+       }
+       eq(hh) {
+         return hh == this || hh instanceof qh && this.tagName == hh.tagName && Lh(this.attributes, hh.attributes)
```

#### 217. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4372-L4373` → after: `L6481-L6598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6481-L6598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6481-L6598) · [Before (L4372-L4373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4372-L4373)

```diff
-       function zs(ZZ) {
-         void 0 !== ZZ ? gs.delete(ZZ) : gs.clear(), null == ja || ja.clearMeasures(ZZ)
+     function zh(hh) {
+       let bh;
+       return bh = 11 == hh.nodeType ? hh.getSelection ? hh : hh.ownerDocument : hh, bh.getSelection()
+     }
+ 
+     function ch(hh, bh) {
+       return !!bh && (hh == bh || hh.contains(1 != bh.nodeType ? bh.parentNode : bh))
+     }
+ 
+     function Dh(hh, bh) {
+       if (!bh.anchorNode) return !1;
+       try {
+         return ch(hh, bh.anchorNode)
+       } catch (Bh) {
+         return !1
+       }
+ ... (102 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4376-L4377` → after: `L6606-L6670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6606-L6670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6606-L6670) · [Before (L4376-L4377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4376-L4377)

```diff
-       function hs(ZZ) {
-         void 0 !== ZZ ? (Ns.delete(ZZ), rs.delete(ZZ)) : (Ns.clear(), rs.clear()), null == ja || ja.clearMarks(ZZ)
+     function Bb(hh) {
+       if (hh.setActive) return hh.setActive();
+       if (bb) return hh.focus(bb);
+       let bh = [];
+       for (let Bh = hh; Bh && (bh.push(Bh, Bh.scrollTop, Bh.scrollLeft), Bh != Bh.ownerDocument); Bh = Bh.parentNode);
+       if (hh.focus(null == bb ? {
+           get preventScroll() {
+             return bb = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !bb) {
+         bb = !1;
+         for (let hh = 0; hh < bh.length;) {
+           let Bh = bh[hh++],
+             xh = bh[hh++],
+ ... (49 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4380` → after: `L6674-L6749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6674-L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6674-L6749) · [Before (L4380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4380)

```diff
-       function os() {
+     function vb(hh, bh) {
+       for (let Bh = hh, xh = bh;;) {
+         if (3 == Bh.nodeType && xh < Bh.nodeValue.length) return {
+           node: Bh,
+           offset: xh
+         };
+         if (1 == Bh.nodeType && xh < Bh.childNodes.length) {
+           if ("false" == Bh.contentEditable) return null;
+           Bh = Bh.childNodes[xh], xh = 0
+         } else {
+           if (!Bh.parentNode || yh(Bh)) return null;
+           xh = Gh(Bh) + 1, Bh = Bh.parentNode
+         }
+       }
+     }
+     ih.safari && ih.safari_version >= 26 && (bb = !1);
+ ... (60 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4384-L4387` → after: `L6754-L6759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6754-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6754-L6759) · [Before (L4384-L4387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4384-L4387)

```diff
-       function ns() {
-         let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lp;
-         var fZ;
-         return ps || (ps = !0, wa || (wa = xa()), (null == wa ? void 0 : wa.performance) && (ys = wa.performance.timeOrigin, (wa.shouldWriteNativeEvents || (null == (fZ = null == ZZ ? void 0 : ZZ.cpuProfilingEnabled) ? void 0 : fZ.call(ZZ)) || (null == ZZ ? void 0 : ZZ.debugMode) … [truncated]
+     function wb(hh, bh) {
+       if (hh.length != bh.length) return !1;
+       for (let Bh = 0; Bh < hh.length; Bh++) {
+         let xh = hh[Bh],
+           Vh = bh[Bh];
+         if (xh.from != Vh.from || xh.to != Vh.to || xh.direction != Vh.direction || !wb(xh.inner, Vh.inner)) return !1
```

#### 221. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4390-L4404` → after: `L6765-L6773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6765-L6773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6765-L6773) · [Before (L4390-L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4390-L4404)

```diff
-       function cs() {
-         ps && (rs.clear(), Ns.clear(), gs.clear(), ja = void 0, ps = !1)
-       }(ZZ => {
-         let fZ, aZ, sZ = 0,
-           GZ = 0;
-         const pZ = [];
-         let yZ;
-         const rZ = [];
-         let NZ;
-         var gZ;
-         ZZ.startTracing = function(NZ, gZ, IZ) {
-           if (oa.assert(!as, "Tracing already started"), void 0 === fZ) try {
-             fZ = QZ(55216)
-           } catch (qZ) {
-             throw new Error(`tracing requires having fs\n(original error: ${qZ.message||qZ})`)
+     function Cb(hh, bh, Bh, xh, Vh, kh, Oh) {
+       let vh = xh % 2 ? 2 : 1;
+       if (xh % 2 == Vh % 2)
+         for (let Zh = bh, Rh = 0; Zh < Bh;) {
+           let bh = !0,
+             nh = !1;
+           if (Rh == kh.length || Zh < kh[Rh].from) {
+             let hh = lb[Zh];
+             hh != vh && (bh = !1, nh = 16 == hh)
```

#### 222. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4406-L4492` → after: `L6775-L6789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6775-L6789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6775-L6789) · [Before (L4406-L4492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4406-L4492)

```diff
-           aZ = NZ, pZ.length = 0, void 0 === yZ && (yZ = ay(gZ, "legend.json")), fZ.existsSync(gZ) || fZ.mkdirSync(gZ, {
-             recursive: !0
-           });
-           const CZ = "build" === aZ ? `.${process.pid}-${++sZ}` : "server" === aZ ? `.${process.pid}` : "",
-             KZ = ay(gZ, `trace${CZ}.json`),
-             vZ = ay(gZ, `types${CZ}.json`);
-           rZ.push({
-             configFilePath: IZ,
-             tracePath: KZ,
-             typesPath: vZ
-           }), GZ = fZ.openSync(KZ, "w"), as = ZZ;
-           const uZ = {
-             cat: "__metadata",
-             ph: "M",
-             ts: 1e3 * Ba(),
-             pid: 1,
- ... (71 more removed lines; see GitHub link above)
+           let oh = bh || 1 != vh ? null : [],
+             Wh = bh ? xh : xh + 1,
+             Th = Zh;
+           hh: for (;;)
+             if (Rh < kh.length && Th == kh[Rh].from) {
+               if (nh) break hh;
+               let Hh = kh[Rh];
+               if (!bh)
+                 for (let hh = Hh.to, bh = Rh + 1;;) {
+                   if (hh == Bh) break hh;
+                   if (!(bh < kh.length && kh[bh].from == hh)) {
+                     if (lb[hh] == vh) break hh;
+                     break
+                   }
+                   hh = kh[bh++].to
```

#### 223. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4495-L4501` → after: `L6795-L6826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6795-L6826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6795-L6826) · [Before (L4495-L4501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4495-L4501)

```diff
-               let iZ = {};
-               if (1024 & LZ) {
-                 const ZZ = bZ;
-                 iZ = {
-                   reverseMappedSourceType: null == (vZ = ZZ.source) ? void 0 : vZ.id,
-                   reverseMappedMappedType: null == (qZ = ZZ.mappedType) ? void 0 : qZ.id,
-                   reverseMappedConstraintType: null == (zZ = ZZ.constraintType) ? void 0 : zZ.id
+               Th = Hh.to
+             } else {
+               if (Th == Bh || (bh ? lb[Th] != vh : lb[Th] == vh)) break;
+               Th++
+             } oh ? Cb(hh, Zh, Th, xh + 1, Vh, oh, Oh) : Zh < Th && Oh.push(new mb(Zh, Th, Wh)), Zh = Th
+         } else
+           for (let Zh = Bh, Rh = kh.length; Zh > bh;) {
+             let Bh = !0,
+               nh = !1;
+             if (!Rh || Zh > kh[Rh - 1].to) {
+               let hh = lb[Zh - 1];
+               hh != vh && (Bh = !1, nh = 16 == hh)
+             }
+             let oh = Bh || 1 != vh ? null : [],
+               Wh = Bh ? xh : xh + 1,
+               Th = Zh;
+ ... (16 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4504-L4510` → after: `L6880-L6889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6880-L6889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6880-L6889) · [Before (L4504-L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4504-L4510)

```diff
-               let HZ, PZ = {};
-               if (256 & LZ) {
-                 const ZZ = bZ;
-                 PZ = {
-                   evolvingArrayElementType: ZZ.elementType.id,
-                   evolvingArrayFinalType: null == (hZ = ZZ.finalArrayType) ? void 0 : hZ.id
-                 }
+           else if (2 == (xh = lb[Oh]) || 1 == xh) {
+             let hh = xh == Vh;
+             Zh = hh ? 0 : 1;
+             for (let bh = vh - 3; bh >= 0; bh -= 3) {
+               let Bh = fb[bh + 2];
+               if (2 & Bh) break;
+               if (hh) fb[bh + 2] |= 2;
+               else {
+                 if (4 & Bh) break;
+                 fb[bh + 2] |= 4
```

#### 225. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4597-L4795` → after: `L6894-L7013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR6894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L6894-L7013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L6894-L7013) · [Before (L4597-L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4597-L4795)

```diff
-         ZZ.dumpLegend = function() {
-           yZ && fZ.writeFileSync(yZ, JSON.stringify(rZ))
-         }
-       })(ss || (ss = {}));
-       var bs = ss.startTracing,
-         As = ss.dumpLegend,
-         Ws = (ZZ => (ZZ[ZZ.Unknown = 0] = "Unknown", ZZ[ZZ.EndOfFileToken = 1] = "EndOfFileToken", ZZ[ZZ.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", ZZ[ZZ.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", ZZ[ZZ.NewLineTrivia = 4] = "NewLineTrivia", ZZ[ZZ.White … [truncated]
-         Ss = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Let = 1] = "Let", ZZ[ZZ.Const = 2] = "Const", ZZ[ZZ.Using = 4] = "Using", ZZ[ZZ.AwaitUsing = 6] = "AwaitUsing", ZZ[ZZ.NestedNamespace = 8] = "NestedNamespace", ZZ[ZZ.Synthesized = 16] = "Synthesized", ZZ[ZZ.Namespace = 32] = "N … [truncated]
-         Ls = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Public = 1] = "Public", ZZ[ZZ.Private = 2] = "Private", ZZ[ZZ.Protected = 4] = "Protected", ZZ[ZZ.Readonly = 8] = "Readonly", ZZ[ZZ.Override = 16] = "Override", ZZ[ZZ.Export = 32] = "Export", ZZ[ZZ.Abstract = 64] = "Abstract",  … [truncated]
-         es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", ZZ[ZZ.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", ZZ[ZZ.IntrinsicElement = 3] = "IntrinsicElement", ZZ))(es || {}),
-         Ms = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Succeeded = 1] = "Succeeded", ZZ[ZZ.Failed = 2] = "Failed", ZZ[ZZ.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", ZZ[ZZ.ReportsUnreliable = 16] = "ReportsUnreliable", ZZ[ZZ.ReportsMask = 24] = "ReportsMask", ZZ[ZZ.ComplexityO … [truncated]
-         Xs = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Always = 1] = "Always", ZZ[ZZ.Never = 2] = "Never", ZZ[ZZ.Sometimes = 3] = "Sometimes", ZZ))(Xs || {}),
-         ds = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Auto = 1] = "Auto", ZZ[ZZ.Loop = 2] = "Loop", ZZ[ZZ.Unique = 3] = "Unique", ZZ[ZZ.Node = 4] = "Node", ZZ[ZZ.KindMask = 7] = "KindMask", ZZ[ZZ.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", ZZ[ZZ.Optimistic = 16] = "Opt … [truncated]
-         Es = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.HasIndices = 1] = "HasIndices", ZZ[ZZ.Global = 2] = "Global", ZZ[ZZ.IgnoreCase = 4] = "IgnoreCase", ZZ[ZZ.Multiline = 8] = "Multiline", ZZ[ZZ.DotAll = 16] = "DotAll", ZZ[ZZ.Unicode = 32] = "Unicode", ZZ[ZZ.UnicodeSets = 64] = " … [truncated]
-         ts = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.PrecedingLineBreak = 1] = "PrecedingLineBreak", ZZ[ZZ.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", ZZ[ZZ.Unterminated = 4] = "Unterminated", ZZ[ZZ.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", ZZ[ZZ.Scientific  … [truncated]
-         Hs = (ZZ => (ZZ[ZZ.Unreachable = 1] = "Unreachable", ZZ[ZZ.Start = 2] = "Start", ZZ[ZZ.BranchLabel = 4] = "BranchLabel", ZZ[ZZ.LoopLabel = 8] = "LoopLabel", ZZ[ZZ.Assignment = 16] = "Assignment", ZZ[ZZ.TrueCondition = 32] = "TrueCondition", ZZ[ZZ.FalseCondition = 64] = "F … [truncated]
- ... (183 more removed lines; see GitHub link above)
+       }(hh, Vh, kh, xh, vh),
+       function(hh, bh, Bh, xh) {
+         for (let Vh = 0, kh = xh; Vh <= Bh.length; Vh++) {
+           let Oh = Vh ? Bh[Vh - 1].to : hh,
+             vh = Vh < Bh.length ? Bh[Vh].from : bh;
+           for (let Zh = Oh; Zh < vh;) {
+             let Oh = lb[Zh];
+             if (256 == Oh) {
+               let Oh = Zh + 1;
+               for (;;)
+                 if (Oh == vh) {
+                   if (Vh == Bh.length) break;
+                   Oh = Bh[Vh++].to, vh = Vh < Bh.length ? Bh[Vh].from : bh
+                 } else {
+                   if (256 != lb[Oh]) break;
+                   Oh++
+ ... (104 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4797-L4799` → after: `L7015-L7019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7015-L7019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7015-L7019) · [Before (L4797-L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4797-L4799)

```diff
- 
-       function fp() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       of(hh) {
+         return this.baseExtensions.concat(Ub.of({
+           plugin: this,
+           arg: hh
+         }))
```

#### 227. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4801-L4806` → after: `L7021-L7034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7021-L7034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7021-L7034) · [Before (L4801-L4806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4801-L4806)

```diff
-       var Qp = (ZZ => (ZZ[ZZ.Created = 0] = "Created", ZZ[ZZ.Changed = 1] = "Changed", ZZ[ZZ.Deleted = 2] = "Deleted", ZZ))(Qp || {}),
-         ap = (ZZ => (ZZ[ZZ.High = 2e3] = "High", ZZ[ZZ.Medium = 500] = "Medium", ZZ[ZZ.Low = 250] = "Low", ZZ))(ap || {}),
-         sp = new Date(0);
- 
-       function Gp(ZZ, fZ) {
-         return ZZ.getModifiedTime(fZ) || sp
+       static define(hh, bh) {
+         const {
+           eventHandlers: Bh,
+           eventObservers: xh,
+           provide: Vh,
+           Cb: kh
+         } = bh || {};
+         return new Ab(rb++, hh, Bh, xh, (hh => {
+           let bh = [];
+           return kh && bh.push(hB.of((bh => {
+             let Bh = bh.plugin(hh);
+             return Bh ? kh(Bh) : Sh.none
+           }))), Vh && bh.push(Vh(hh)), bh
+         }))
```

#### 228. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4808-L4814` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7036-L7037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7036-L7037) · [Before (L4808-L4814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4808-L4814)

```diff
- 
-       function pp(ZZ) {
-         return {
-           250: ZZ.Low,
-           500: ZZ.Medium,
-           2e3: ZZ.High
-         }
+       static fromClass(hh, bh) {
+         return Ab.define(((bh, Bh) => new hh(bh, Bh)), bh)
```

#### 229. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4816-L4831` → after: `L7039-L7058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7039-L7058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7039-L7058) · [Before (L4816-L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4816-L4831)

```diff
-       var yp = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         rp = pp(yp),
-         Np = pp(yp);
- 
-       function gp(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ = QZ;
-         for (let yZ = fZ.length; aZ && yZ; pZ(), yZ--) {
-           const pZ = fZ[QZ];
-           if (!pZ) continue;
-           if (pZ.isClosed) {
-             fZ[QZ] = void 0;
-             continue
+     }
+     class Mb {
+       constructor(hh) {
+         this.spec = hh, this.mustUpdate = null, this.value = null
+       }
+       get plugin() {
+         return this.spec && this.spec.plugin
+       }
+       update(hh) {
+         if (this.value) {
+           if (this.mustUpdate) {
+             let hh = this.mustUpdate;
+             if (this.mustUpdate = null, this.value.update) try {
+               this.value.update(hh)
+             } catch (bh) {
+               if (yb(hh.state, bh, "CodeMirror plugin crashed"), this.value.destroy) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4833-L4835` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7060-L7063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7060-L7063) · [Before (L4833-L4835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4833-L4835)

```diff
-           aZ--;
-           const yZ = vp(pZ, Gp(ZZ, pZ.fileName));
-           pZ.isClosed ? fZ[QZ] = void 0 : (null == sZ || sZ(pZ, QZ, yZ), fZ[QZ] && (GZ < QZ && (fZ[GZ] = pZ, fZ[QZ] = void 0), GZ++))
+         } else if (this.spec) try {
+           this.value = this.spec.plugin.create(hh, this.spec.arg)
+         } catch (bh) {
+           yb(hh.state, bh, "CodeMirror plugin crashed"), this.deactivate()
```

#### 231. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4837-L4840` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7065-L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7065-L7072) · [Before (L4837-L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4837-L4840)

```diff
-         return QZ;
- 
-         function pZ() {
-           ++QZ === fZ.length && (GZ < QZ && (fZ.length = GZ), QZ = 0, GZ = 0)
+         return this
+       }
+       destroy(hh) {
+         var bh;
+         if (null === (bh = this.value) || void 0 === bh ? void 0 : bh.destroy) try {
+           this.value.destroy()
+         } catch (Bh) {
+           yb(hh.state, Bh, "CodeMirror plugin crashed")
```

#### 232. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4844-L4859` → after: `L7087-L7108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7087-L7108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7087-L7108) · [Before (L4844-L4859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4844-L4859)

```diff
-       function Ip(ZZ) {
-         const fZ = [],
-           QZ = [],
-           aZ = pZ(250),
-           sZ = pZ(500),
-           GZ = pZ(2e3);
-         return function(QZ, aZ, sZ) {
-           const GZ = {
-             fileName: QZ,
-             callback: aZ,
-             unchangedPolls: 0,
-             mtime: Gp(ZZ, QZ)
-           };
-           return fZ.push(GZ), IZ(GZ, sZ), {
-             close: () => {
-               GZ.isClosed = !0, BQ(fZ, GZ)
+     function kB(hh, bh) {
+       let Bh = hh.state.facet(VB);
+       if (!Bh.length) return Bh;
+       let Vh = Bh.map((bh => bh instanceof Function ? bh(hh) : bh)),
+         kh = [];
+       return xh.t.spans(Vh, bh.from, bh.to, {
+         point() {},
+         span(hh, Bh, xh, Vh) {
+           let Oh = hh - bh.from,
+             vh = Bh - bh.from,
+             Zh = kh;
+           for (let kh = xh.length - 1; kh >= 0; kh--, Vh--) {
+             let hh, Bh = xh[kh].spec.bidiIsolate;
+             if (null == Bh && (Bh = db(bh.text, Oh, vh)), Vh > 0 && Zh.length && (hh = Zh[Zh.length - 1]).to == Oh && hh.direction == Bh) hh.to = vh, Zh = hh.inner;
+             else {
+               let hh = {
+ ... (6 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4877-L4891` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7116-L7147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7116-L7147) · [Before (L4877-L4891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4877-L4891)

```diff
-         function NZ(fZ, aZ, sZ, GZ) {
-           return gp(ZZ, fZ, sZ, GZ, (function(ZZ, sZ, GZ) {
-             GZ ? (ZZ.unchangedPolls = 0, fZ !== QZ && (fZ[sZ] = void 0, pZ = ZZ, QZ.push(pZ), CZ(250))) : ZZ.unchangedPolls !== Np[aZ] ? ZZ.unchangedPolls++ : fZ === QZ ? (ZZ.unchangedPolls = 1, fZ[sZ] = void 0, IZ(ZZ, 250)) : 2e3 !== aZ && (ZZ.unchangedPolls++, fZ[sZ] = void 0,  … [truncated]
-             var pZ
-           }))
-         }
- 
-         function gZ(ZZ) {
-           switch (ZZ) {
-             case 250:
-               return aZ;
-             case 500:
-               return sZ;
-             case 2e3:
-               return GZ
+     function vB(hh) {
+       let bh = 0,
+         Bh = 0,
+         xh = 0,
+         Vh = 0;
+       for (let kh of hh.state.facet(OB)) {
+         let Oh = kh(hh);
+         Oh && (null != Oh.left && (bh = Math.max(bh, Oh.left)), null != Oh.right && (Bh = Math.max(Bh, Oh.right)), null != Oh.top && (xh = Math.max(xh, Oh.top)), null != Oh.bottom && (Vh = Math.max(Vh, Oh.bottom)))
+       }
+       return {
+         left: bh,
+         right: Bh,
+         top: xh,
+         bottom: Vh
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4894-L4904` → after: `L7150-L7175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7150-L7175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7150-L7175) · [Before (L4894-L4904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4894-L4904)

```diff
- 
-         function IZ(ZZ, fZ) {
-           gZ(fZ).push(ZZ), CZ(fZ)
-         }
- 
-         function CZ(ZZ) {
-           gZ(ZZ).pollScheduled || KZ(ZZ)
-         }
- 
-         function KZ(fZ) {
-           gZ(fZ).pollScheduled = ZZ.setTimeout(250 === fZ ? rZ : yZ, fZ, 250 === fZ ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", gZ(fZ))
+         return hh.splice(bh, 0, Bh), hh
+       }
+       static extendWithRanges(hh, bh) {
+         if (0 == bh.length) return hh;
+         let Bh = [];
+         for (let xh = 0, Vh = 0, kh = 0;;) {
+           let Oh = xh < hh.length ? hh[xh].fromB : 1e9,
+             vh = Vh < bh.length ? bh[Vh] : 1e9,
+             Zh = Math.min(Oh, vh);
+           if (1e9 == Zh) break;
+           let Rh = Zh + kh,
+             nh = Zh,
+             oh = Rh;
+           for (;;)
+             if (Vh < bh.length && bh[Vh] <= nh) {
+               let Bh = bh[Vh + 1];
+ ... (10 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4907-L4937` → after: `L7179-L7255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7179-L7255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7179-L7255) · [Before (L4907-L4937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4907-L4937)

```diff
- 
-       function Cp(ZZ, fZ, QZ, aZ) {
-         const sZ = Bf(),
-           GZ = aZ ? new Map : void 0,
-           pZ = new Map,
-           yZ = Za(fZ);
-         return function(fZ, aZ, rZ, NZ) {
-           const gZ = yZ(fZ);
-           1 === sZ.add(gZ, aZ).length && GZ && GZ.set(gZ, QZ(fZ) || sp);
-           const IZ = lp(gZ) || ".",
-             CZ = pZ.get(IZ) || function(fZ, aZ, rZ) {
-               const NZ = ZZ(fZ, 1, ((ZZ, aZ) => {
-                 if (!pQ(aZ)) return;
-                 const pZ = py(aZ, fZ),
-                   rZ = yZ(pZ),
-                   NZ = pZ && sZ.get(rZ);
- ... (15 more removed lines; see GitHub link above)
+     }
+     class nB {
+       constructor(hh, bh, Bh) {
+         this.view = hh, this.state = bh, this.transactions = Bh, this.flags = 0, this.startState = hh.state, this.changes = xh.ChangeSet.empty(this.startState.doc.length);
+         for (let xh of Bh) this.changes = this.changes.compose(xh.changes);
+         let Vh = [];
+         this.changes.iterChangedRanges(((hh, bh, Bh, xh) => Vh.push(new RB(hh, bh, Bh, xh)))), this.changedRanges = Vh
+       }
+       static create(hh, bh, Bh) {
+         return new nB(hh, bh, Bh)
+       }
+       get viewportChanged() {
+         return (4 & this.flags) > 0
+       }
+       get viewportMoved() {
+         return (8 & this.flags) > 0
+ ... (61 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4939` → after: `L7257-L7261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7257-L7261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7257-L7261) · [Before (L4939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4939)

```diff
-           }
+             for (let Bh in bh) {
+               let xh = bh[Bh];
+               "style" == Bh ? hh.style.cssText = xh : hh.getAttribute(Bh) != xh && hh.setAttribute(Bh, xh)
+             }
+           }(this.dom, hh)
```

#### 237. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4942-L4956` → after: `L7264-L7283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7264-L7283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7264-L7283) · [Before (L4942-L4956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4942-L4956)

```diff
- 
-       function Kp(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = Za(fZ)(QZ),
-           pZ = ZZ.get(GZ);
-         return pZ ? pZ.callbacks.push(aZ) : ZZ.set(GZ, {
-           watcher: sZ(((fZ, QZ, aZ) => {
-             var sZ;
-             return null == (sZ = ZZ.get(GZ)) ? void 0 : sZ.callbacks.slice().forEach((ZZ => ZZ(fZ, QZ, aZ)))
-           })),
-           callbacks: [aZ]
-         }), {
-           close: () => {
-             const fZ = ZZ.get(GZ);
-             fZ && xQ(fZ.callbacks, aZ) && !fZ.callbacks.length && (ZZ.delete(GZ), Rm(fZ))
-           }
+       toString() {
+         return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
+       }
+       destroy() {
+         this.parent = null
+       }
+       setDOM(hh) {
+         this.dom = hh, hh.cmTile = this
+       }
+       get posAtStart() {
+         return this.parent ? this.parent.posBefore(this) : 0
+       }
+       get posAtEnd() {
+         return this.posAtStart + this.length
+       }
+       posBefore(hh) {
+ ... (4 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4959-L4963` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7287-L7288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7287-L7288) · [Before (L4959-L4963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4959-L4963)

```diff
- 
-       function vp(ZZ, fZ) {
-         const QZ = ZZ.mtime.getTime(),
-           aZ = fZ.getTime();
-         return QZ !== aZ && (ZZ.mtime = fZ, ZZ.callback(ZZ.fileName, qp(QZ, aZ), fZ), !0)
+       posAfter(hh) {
+         return this.posBefore(hh) + hh.length
```

#### 239. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4965-L4967` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7290-L7291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7290-L7291) · [Before (L4965-L4967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4965-L4967)

```diff
- 
-       function qp(ZZ, fZ) {
-         return 0 === ZZ ? 0 : 0 === fZ ? 2 : 1
+       covers(hh) {
+         return !0
```

#### 240. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4969-L4973` → after: `L7293-L7294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7293-L7294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7293-L7294) · [Before (L4969-L4973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4969-L4973)

```diff
-       var zp = ["/node_modules/.", "/.git", "/.#"],
-         hp = gQ;
- 
-       function op(ZZ) {
-         return hp(ZZ)
+       coordsIn(hh, bh) {
+         return null
```

#### 241. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4975-L4977` → after: `L7296-L7299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7296-L7299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7296-L7299) · [Before (L4975-L4977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4975-L4977)

```diff
- 
-       function np(ZZ) {
-         hp = ZZ
+       domPosFor(hh, bh) {
+         let Bh = Gh(this.dom),
+           xh = this.length ? hh > 0 : bh > 0;
+         return new Zb(this.parent.dom, Bh + (xh ? 1 : 0), 0 == hh || hh == this.length)
```

#### 242. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4979-L5000` → after: `L7301-L7368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7301-L7368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7301-L7368) · [Before (L4979-L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L4979-L5000)

```diff
- 
-       function Jp(ZZ) {
-         let {
-           watchDirectory: fZ,
-           useCaseSensitiveFileNames: QZ,
-           getCurrentDirectory: aZ,
-           getAccessibleSortedChildDirectories: sZ,
-           fileSystemEntryExists: GZ,
-           realpath: pZ,
-           setTimeout: yZ,
-           clearTimeout: rZ
-         } = ZZ;
-         const gZ = new Map,
-           IZ = Bf(),
-           CZ = new Map;
-         let KZ;
- ... (6 more removed lines; see GitHub link above)
+       markDirty(hh) {
+         this.flags &= -3, hh && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
+       }
+       get overrideDOMText() {
+         return null
+       }
+       get root() {
+         for (let hh = this; hh; hh = hh.parent)
+           if (hh instanceof tB) return hh;
+         return null
+       }
+       static get(hh) {
+         return hh.cmTile
+       }
+     }
+     class TB extends WB {
+ ... (52 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5002-L5035` → after: `L7370-L7386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7370-L7386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7370-L7386) · [Before (L5002-L5035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5002-L5035)

```diff
-           vZ ? vZ.refCount++ : (vZ = {
-             watcher: fZ(ZZ, (fZ => {
-               var aZ;
-               cZ(fZ, QZ) || ((null == QZ ? void 0 : QZ.synchronousWatchDirectory) ? ((null == (aZ = gZ.get(pZ)) ? void 0 : aZ.targetWatcher) || zZ(ZZ, pZ, fZ), JZ(ZZ, pZ, QZ)) : function(ZZ, fZ, QZ, aZ) {
-                 const sZ = gZ.get(fZ);
-                 if (sZ && GZ(ZZ, 1)) return void
-                 function(ZZ, fZ, QZ, aZ) {
-                   const sZ = CZ.get(fZ);
-                   sZ ? sZ.fileNames.push(QZ) : CZ.set(fZ, {
-                     dirName: ZZ,
-                     options: aZ,
-                     fileNames: [QZ]
-                   });
-                   KZ && (rZ(KZ), KZ = void 0);
-                   KZ = yZ(hZ, 1e3, "timerToUpdateChildWatches")
-                 }(ZZ, fZ, QZ, aZ);
- ... (18 more removed lines; see GitHub link above)
+           if (bh && this.owns(bh)) return bh;
+           hh = hh.parentNode
+         }
+       }
+       blockTiles(hh) {
+         for (let bh = [], Bh = this, xh = 0, Vh = 0;;)
+           if (xh == Bh.children.length) {
+             if (!bh.length) return;
+             Bh = Bh.parent, Bh.breakAfter && Vh++, xh = bh.pop()
+           } else {
+             let kh = Bh.children[xh++];
+             if (kh instanceof fB) bh.push(xh), Bh = kh, xh = 0;
+             else {
+               let bh = Vh + kh.length,
+                 Bh = hh(kh, Vh);
+               if (void 0 !== Bh) return Bh;
+ ... (1 more added lines; see GitHub link above)
```

#### 244. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5039-L5059` → after: `L7409-L7483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7409-L7483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7409-L7483) · [Before (L5039-L5059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5039-L5059)

```diff
- 
-         function zZ(ZZ, fZ, QZ, aZ) {
-           var sZ, GZ;
-           let pZ, yZ;
-           pQ(QZ) ? pZ = QZ : yZ = QZ, IZ.forEach(((ZZ, QZ) => {
-             if ((!yZ || !0 !== yZ.get(QZ)) && (QZ === fZ || sa(fZ, QZ) && fZ[QZ.length] === Mp))
-               if (yZ)
-                 if (aZ) {
-                   const ZZ = yZ.get(QZ);
-                   ZZ ? ZZ.push(...aZ) : yZ.set(QZ, aZ.slice())
-                 } else yZ.set(QZ, !0);
-             else ZZ.forEach((ZZ => {
-               let {
-                 callback: fZ
-               } = ZZ;
-               return fZ(pZ)
- ... (5 more removed lines; see GitHub link above)
+       }
+     }
+     class fB extends TB {
+       constructor(hh, bh) {
+         super(hh), this.wrapper = bh
+       }
+       isBlock() {
+         return !0
+       }
+       covers(hh) {
+         return !!this.children.length && (hh < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
+       }
+       get domAttrs() {
+         return this.wrapper.attributes
+       }
+       static of (hh, bh) {
+ ... (59 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5062-L5102` → after: `L7489-L7562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7489-L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7489-L7562) · [Before (L5062-L5102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5062-L5102)

```diff
-         function hZ() {
-           var ZZ;
-           KZ = void 0, op(`sysLog:: onTimerToUpdateChildWatches:: ${CZ.size}`);
-           const fZ = Ba(),
-             QZ = new Map;
-           for (; !KZ && CZ.size;) {
-             const fZ = CZ.entries().next();
-             oa.assert(!fZ.done);
-             const {
-               value: [aZ, {
-                 dirName: sZ,
-                 options: GZ,
-                 fileNames: pZ
-               }]
-             } = fZ;
-             CZ.delete(aZ);
- ... (25 more removed lines; see GitHub link above)
+     function KB(hh, bh) {
+       let Bh = hh.coordsIn(0, 1),
+         xh = bh.coordsIn(0, 1);
+       return Bh && xh && xh.top < Bh.bottom
+     }
+     class mB extends TB {
+       constructor(hh, bh) {
+         super(hh), this.mark = bh
+       }
+       get domAttrs() {
+         return this.mark.attrs
+       }
+       static of (hh, bh) {
+         let Bh = new mB(bh || document.createElement(hh.tagName), hh);
+         return bh || (Bh.flags |= 4), Bh
+       }
+ ... (58 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5104-L5118` → after: `L7564-L7633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7564-L7633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7564-L7633) · [Before (L5104-L5118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5104-L5118)

```diff
- 
-         function JZ(ZZ, fZ, QZ) {
-           const aZ = gZ.get(fZ);
-           if (!aZ) return !1;
-           const yZ = yy(pZ(ZZ));
-           let rZ, IZ;
-           return 0 === vZ(yZ, ZZ) ? rZ = Ka(GZ(ZZ, 1) ? VZ(sZ(ZZ), (fZ => {
-             const aZ = py(fZ, ZZ);
-             return cZ(aZ, QZ) || 0 !== vZ(aZ, yy(pZ(aZ))) ? void 0 : aZ
-           })) : NZ, aZ.childWatches, ((ZZ, fZ) => vZ(ZZ, fZ.dirName)), (function(ZZ) {
-             CZ(qZ(ZZ, QZ))
-           }), pb, CZ) : aZ.targetWatcher && 0 === vZ(yZ, aZ.targetWatcher.dirName) ? (rZ = !1, oa.assert(aZ.childWatches === NZ)) : (nZ(aZ), aZ.targetWatcher = qZ(yZ, QZ, void 0, ZZ), aZ.childWatches.forEach(pb), rZ = !0), aZ.childWatches = IZ || NZ, rZ;
- 
-           function CZ(ZZ) {
-             (IZ || (IZ = [])).push(ZZ)
+       }
+       get overrideDOMText() {
+         if (!this.length) return xh.C.empty;
+         let {
+           root: hh
+         } = this;
+         if (!hh) return xh.C.empty;
+         let bh = this.posAtStart;
+         return hh.view.state.doc.slice(bh, bh + this.length)
+       }
+       destroy() {
+         super.destroy(), this.widget.destroy(this.dom)
+       }
+       static of (hh, bh, Bh, xh, Vh) {
+         return Vh || (Vh = hh.toDOM(bh), hh.editable || (Vh.contentEditable = "false")), new lB(Vh, Bh, hh, xh)
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 247. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5121-L5126` → after: `L7636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7636) · [Before (L5121-L5126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5121-L5126)

```diff
- 
-         function cZ(ZZ, fZ) {
-           return mZ(zp, (fZ => function(ZZ, fZ) {
-             return !!ZZ.includes(fZ) || !QZ && uZ(ZZ).includes(fZ)
-           }(ZZ, fZ))) || bp(ZZ, fZ, QZ, aZ)
-         }
+         return this.tile = xh, this.index = Vh, this.beforeBreak = kh, this
```

#### 248. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5128-L5131` → after: `L7638-L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7638-L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7638-L7639) · [Before (L5128-L5131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5128-L5131)

```diff
-       var cp = (ZZ => (ZZ[ZZ.File = 0] = "File", ZZ[ZZ.Directory = 1] = "Directory", ZZ))(cp || {});
- 
-       function bp(ZZ, fZ, QZ, aZ) {
-         return ((null == fZ ? void 0 : fZ.excludeDirectories) || (null == fZ ? void 0 : fZ.excludeFiles)) && (XV(ZZ, null == fZ ? void 0 : fZ.excludeFiles, QZ, aZ()) || XV(ZZ, null == fZ ? void 0 : fZ.excludeDirectories, QZ, aZ()))
+       get root() {
+         return this.parents.length ? this.parents[0].tile : this.tile
```

#### 249. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5133-L5138` → after: `L7641-L7675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7641-L7675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7641-L7675) · [Before (L5133-L5138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5133-L5138)

```diff
- 
-       function Ap(ZZ, fZ, QZ, aZ, sZ) {
-         return (GZ, pZ) => {
-           if ("rename" === GZ) {
-             const GZ = pZ ? yy(ay(ZZ, pZ)) : ZZ;
-             pZ && bp(GZ, QZ, aZ, sZ) || fZ(GZ)
+     }
+     class YB {
+       constructor(hh, bh, Bh, xh) {
+         this.from = hh, this.to = bh, this.wrapper = Bh, this.rank = xh
+       }
+     }
+     class QB {
+       constructor(hh, bh, Bh) {
+         this.cache = hh, this.root = bh, this.blockWrappers = Bh, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
+       }
+       addText(hh, bh, Bh, xh) {
+         var Vh;
+         this.flushBuffer();
+         let kh = this.ensureMarks(bh, Bh),
+           Oh = kh.lastChild;
+         if (Oh && Oh.isText() && !(8 & Oh.flags) && Oh.length + hh.length < 512) {
+ ... (19 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5142-L5181` → after: `L7684-L7725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7684-L7725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7684-L7725) · [Before (L5142-L5181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5142-L5181)

```diff
- 
-       function Wp(ZZ) {
-         let {
-           pollingWatchFileWorker: fZ,
-           getModifiedTime: QZ,
-           setTimeout: aZ,
-           clearTimeout: sZ,
-           fsWatchWorker: GZ,
-           fileSystemEntryExists: pZ,
-           useCaseSensitiveFileNames: yZ,
-           getCurrentDirectory: rZ,
-           fsSupportsRecursiveFsWatch: NZ,
-           getAccessibleSortedChildDirectories: gZ,
-           realpath: IZ,
-           tscWatchFile: CZ,
-           useNonPollingWatchers: KZ,
- ... (24 more removed lines; see GitHub link above)
+       addInlineWidget(hh, bh, Bh) {
+         let xh = this.afterWidget && 48 & hh.flags && (48 & this.afterWidget.flags) == (48 & hh.flags);
+         xh || this.flushBuffer();
+         let Vh = this.ensureMarks(bh, Bh);
+         xh || 16 & hh.flags || Vh.append(this.getBuffer(1)), Vh.append(hh), this.pos += hh.length, this.afterWidget = hh
+       }
+       addMark(hh, bh, Bh) {
+         this.flushBuffer(), this.ensureMarks(bh, Bh).append(hh), this.pos += hh.length, this.afterWidget = null
+       }
+       addBlockWidget(hh) {
+         this.getBlockPos().append(hh), this.pos += hh.length, this.lastBlock = hh, this.endLine()
+       }
+       continueWidget(hh) {
+         (this.afterWidget || this.lastBlock).length += hh, this.pos += hh
+       }
+       addLineStart(hh, bh) {
+ ... (26 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5183-L5228` → after: `L7727-L7757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7727-L7757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7727-L7757) · [Before (L5183-L5228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5183-L5228)

```diff
-         };
- 
-         function SZ(ZZ, fZ, aZ, sZ) {
-           sZ = function(ZZ, fZ) {
-             if (ZZ && void 0 !== ZZ.watchFile) return ZZ;
-             switch (CZ) {
-               case "PriorityPollingInterval":
-                 return {
-                   watchFile: 1
-                 };
-               case "DynamicPriorityPolling":
-                 return {
-                   watchFile: 2
-                 };
-               case "UseFsEvents":
-                 return MZ(4, 1, ZZ);
- ... (30 more removed lines; see GitHub link above)
+         }
+         return xh
+       }
+       endLine() {
+         if (this.curLine) {
+           this.flushBuffer();
+           let hh = this.curLine.lastChild;
+           hh && JB(this.curLine, !1) && ("BR" == hh.dom.nodeName || !hh.isWidget() || ih.ios && JB(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(gB, 0, 32) || new lB(gB.toDOM(), 0, gB, 32)), this.curLine = this.afterWidget = null
+         }
+       }
+       updateBlockWrappers() {
+         this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
+         for (let hh = this.wrappers.length - 1; hh >= 0; hh--) this.wrappers[hh].to < this.pos && this.wrappers.splice(hh, 1);
+         for (let hh = this.blockWrappers; hh.value && hh.from <= this.pos; hh.next())
+           if (hh.to >= this.pos) {
+             let bh = new YB(hh.from, hh.to, hh.value, hh.rank),
+ ... (15 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5231-L5236` → after: `L7760-L7818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7760-L7818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7760-L7818) · [Before (L5231-L5236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5231-L5236)

```diff
- 
-         function LZ() {
-           return JZ || (JZ = Ip({
-             getModifiedTime: QZ,
-             setTimeout: aZ
-           }))
+         return bh
+       }
+       blockPosCovered() {
+         let hh = this.lastBlock;
+         return null != hh && !hh.breakAfter && (!hh.isWidget() || (160 & hh.flags) > 0)
+       }
+       getBuffer(hh) {
+         let bh = 2 | (hh < 0 ? 16 : 32),
+           Bh = this.cache.find(CB, void 0, 1);
+         return Bh && (Bh.flags = bh), Bh || new CB(bh)
+       }
+       flushBuffer() {
+         !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
+       }
+     }
+     class LB {
+ ... (43 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5238-L5261` → after: `L7820-L7828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7820-L7828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7820-L7828) · [Before (L5238-L5261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5238-L5261)

```diff
- 
-         function eZ() {
-           return cZ || (cZ = function(ZZ) {
-             const fZ = [];
-             let QZ, aZ = 0;
-             return function(QZ, aZ) {
-               const sZ = {
-                 fileName: QZ,
-                 callback: aZ,
-                 mtime: Gp(ZZ, QZ)
-               };
-               return fZ.push(sZ), GZ(), {
-                 close: () => {
-                   sZ.isClosed = !0, BQ(fZ, sZ)
-                 }
-               }
- ... (8 more removed lines; see GitHub link above)
+         return null
+       }
+       findWidget(hh, bh, Bh) {
+         let xh = this.buckets[0];
+         if (xh.length)
+           for (let Vh = 0, kh = 0;; Vh++) {
+             if (Vh == xh.length) {
+               if (kh) return null;
+               kh = 1, Vh = 0
```

#### 254. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5263-L5273` → after: `L7830-L7831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7830-L7831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7830-L7831) · [Before (L5263-L5273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5263-L5273)

```diff
-           }({
-             getModifiedTime: QZ,
-             setTimeout: aZ
-           }))
-         }
- 
-         function MZ(ZZ, fZ, QZ) {
-           const aZ = null == QZ ? void 0 : QZ.fallbackPolling;
-           return {
-             watchFile: ZZ,
-             fallbackPolling: void 0 === aZ ? fZ : aZ
+             let Oh = xh[Vh];
+             if (!this.reused.has(Oh) && (0 == kh ? Oh.widget.compare(hh) : Oh.widget.constructor == hh.constructor && hh.updateDOM(Oh.dom, this.view, Oh.widget))) return xh.splice(Vh, 1), Vh < this.index[0] && this.index[0]--, Oh.widget == hh && Oh.length == bh && (497 & Oh.flags … [truncated]
```

#### 255. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5276-L5308` → after: `L7855-L7863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7855-L7863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7855-L7863) · [Before (L5276-L5308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5276-L5308)

```diff
- 
-         function XZ(ZZ, fZ, QZ, aZ) {
-           oa.assert(!QZ);
-           const sZ = function(ZZ) {
-               if (ZZ && void 0 !== ZZ.watchDirectory) return ZZ;
-               switch (vZ) {
-                 case "RecursiveDirectoryUsingFsWatchFile":
-                   return {
-                     watchDirectory: 1
-                   };
-                 case "RecursiveDirectoryUsingDynamicPriorityPolling":
-                   return {
-                     watchDirectory: 2
-                   };
-                 default:
-                   const fZ = null == ZZ ? void 0 : ZZ.fallbackPolling;
- ... (17 more removed lines; see GitHub link above)
+       }
+       run(hh, bh) {
+         let Bh = bh && this.getCompositionContext(bh.text);
+         for (let xh = 0, Vh = 0, kh = 0;;) {
+           let Oh = kh < hh.length ? hh[kh++] : null,
+             vh = Oh ? Oh.fromA : this.old.root.length;
+           if (vh > xh) {
+             let hh = vh - xh;
+             this.preserve(hh, !kh, !Oh), xh = vh, Vh += hh
```

#### 256. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5311-L5340` → after: `L7868-L7875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7868-L7875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7868-L7875) · [Before (L5311-L5340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5311-L5340)

```diff
- 
-         function dZ(ZZ, QZ, aZ, sZ) {
-           return Kp(hZ, yZ, ZZ, QZ, (QZ => fZ(ZZ, QZ, aZ, sZ)))
-         }
- 
-         function EZ(ZZ, fZ, aZ, sZ, rZ, NZ) {
-           return Kp(sZ ? nZ : oZ, yZ, ZZ, aZ, (aZ => function(ZZ, fZ, aZ, sZ, yZ, rZ) {
-             let NZ, gZ;
-             uZ && (NZ = ZZ.substring(ZZ.lastIndexOf(Mp)), gZ = NZ.slice(Mp.length));
-             let IZ = pZ(ZZ, fZ) ? KZ() : oZ();
-             return {
-               close: () => {
-                 IZ && (IZ.close(), IZ = void 0)
-               }
-             };
- 
- ... (14 more removed lines; see GitHub link above)
+         return this.builder.curLine && this.builder.endLine(), this.builder.root
+       }
+       preserve(hh, bh, Bh) {
+         let xh = function(hh) {
+             let bh = [];
+             for (let Bh = hh.parents.length; Bh > 1; Bh--) {
+               let xh = Bh == hh.parents.length ? hh.tile : hh.parents[Bh].tile;
+               xh instanceof mB && bh.push(xh.mark)
```

#### 257. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5342-L5345` → after: `L7877-L7883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7877-L7883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7877-L7883) · [Before (L5342-L5345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5342-L5345)

```diff
- 
-             function vZ(fZ, sZ) {
-               let GZ;
-               if (sZ && TQ(sZ, "~") && (GZ = sZ, sZ = sZ.slice(0, sZ.length - 1)), "rename" !== fZ || sZ && sZ !== gZ && !TQ(sZ, NZ)) GZ && aZ(fZ, GZ), aZ(fZ, sZ);
+             return bh
+           }(this.old),
+           Vh = this.openMarks;
+         this.old.advance(hh, Bh ? 1 : -1, {
+           skip: (hh, bh, Bh) => {
+             if (hh.isWidget())
+               if (this.openWidget) this.builder.continueWidget(Bh - bh);
```

#### 258. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5347-L5348` → after: `L7885-L7886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7885-L7886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7885-L7886) · [Before (L5347-L5348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5347-L5348)

```diff
-                 const pZ = QZ(ZZ) || sp;
-                 GZ && aZ(fZ, GZ, pZ), aZ(fZ, sZ, pZ), uZ ? CZ(pZ === sp ? oZ : KZ) : pZ === sp && CZ(oZ)
+                 let kh = Bh > 0 || bh < hh.length ? lB.of(hh.widget, this.view, Bh - bh, 496 & hh.flags, this.cache.maybeReuse(hh)) : this.cache.reuse(hh);
+                 256 & kh.flags ? (kh.flags &= -2, this.builder.addBlockWidget(kh)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(kh, xh, Vh), Vh = xh.length)
```

#### 259. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5351-L5361` → after: `L7895-L7948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7895-L7948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7895-L7948) · [Before (L5351-L5361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5351-L5361)

```diff
- 
-             function hZ() {
-               return SZ(ZZ, function(ZZ) {
-                 return (fZ, QZ, aZ) => ZZ(1 === QZ ? "change" : "rename", "", aZ)
-               }(aZ), yZ, rZ)
-             }
- 
-             function oZ() {
-               return SZ(ZZ, ((fZ, sZ, GZ) => {
-                 0 === sZ && (GZ || (GZ = QZ(ZZ) || sp), GZ !== sp && (aZ("rename", "", GZ), CZ(KZ)))
-               }), yZ, rZ)
+             this.openWidget = !1
+           },
+           enter: hh => {
+             hh.isLine() ? this.builder.addLineStart(hh.attrs, this.cache.maybeReuse(hh)) : (this.cache.add(hh), hh instanceof mB && xh.unshift(hh.mark)), this.openWidget = !1
+           },
+           leave: hh => {
+             hh.isLine() ? xh.length && (xh.length = Vh = 0) : hh instanceof mB && (xh.shift(), Vh = Math.min(Vh, xh.length))
+           },
+           break: () => {
+             this.builder.addBreak(), this.openWidget = !1
+           }
+         }), this.text.skip(hh)
+       }
+       emit(hh, bh) {
+         let Bh = null,
+           Vh = this.builder,
+ ... (38 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5363` → after: `L7950-L7966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7950-L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7950-L7966) · [Before (L5363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5363)

```diff
-           }(ZZ, fZ, aZ, sZ, rZ, NZ)))
+           });
+         Vh.addLineStartIfNotCovered(Bh), this.openWidget = Oh > kh, this.openMarks = Oh
+       }
+       forward(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         bh - hh <= 10 ? this.old.advance(bh - hh, Bh, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(bh - hh - 10, -1), this.old.advance(5, Bh, this.reuseWalker))
+       }
+       getCompositionContext(hh) {
+         let bh = [],
+           Bh = null;
+         for (let xh = hh.parentNode;; xh = xh.parentNode) {
+           let hh = WB.get(xh);
+           if (xh == this.view.contentDOM) break;
+           hh instanceof mB ? bh.push(hh) : (null === hh || void 0 === hh ? void 0 : hh.isLine()) ? Bh = hh : hh instanceof fB || ("DIV" != xh.nodeName || Bh || xh == this.view.contentDOM ? Bh || bh.push(mB.of(new ah({
+             tagName: xh.nodeName.toLowerCase(),
+             attributes: dh(xh)
+ ... (1 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5365-L5370` → after: `L7968-L7970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7968-L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7968-L7970) · [Before (L5365-L5370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5365-L5370)

```diff
- 
-         function tZ(ZZ, fZ, aZ) {
-           let sZ = QZ(ZZ) || sp;
-           return GZ(ZZ, fZ, ((fZ, GZ, pZ) => {
-             "change" === fZ && (pZ || (pZ = QZ(ZZ) || sp), pZ.getTime() === sZ.getTime()) || (sZ = pZ || QZ(ZZ) || sp, aZ(fZ, GZ, sZ))
-           }))
+         return {
+           line: Bh,
+           marks: bh
```

#### 262. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5374-L5376` → after: `L7975-L8005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR7975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L7975-L8005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L7975-L8005) · [Before (L5374-L5376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5374-L5376)

```diff
-       function Sp(ZZ) {
-         const fZ = ZZ.writeFile;
-         ZZ.writeFile = (QZ, aZ, sZ) => ZJ(QZ, aZ, !!sZ, ((QZ, aZ, sZ) => fZ.call(ZZ, QZ, aZ, sZ)), (fZ => ZZ.createDirectory(fZ)), (fZ => ZZ.directoryExists(fZ)))
+     function JB(hh, bh) {
+       let Bh = hh => {
+         for (let xh of hh.children)
+           if ((bh ? xh.isText() : xh.length) || Bh(xh)) return !0;
+         return !1
+       };
+       return Bh(hh)
+     }
+     const SB = {
+       class: "cm-line"
+     };
+ 
+     function aB(hh) {
+       let bh = WB.get(hh);
+       return bh && bh.setDOM(hh.cloneNode()), hh
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5378-L5389` → after: `L8007-L8055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8007-L8055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8007-L8055) · [Before (L5378-L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5378-L5389)

```diff
-       var Lp = (() => {
-         let ZZ;
-         return ha() && (ZZ = function() {
-           const ZZ = /^native |^\([^)]+\)$|^(?:internal[\\/]|[\w\s]+(?:\.js)?$)/,
-             fZ = QZ(55216),
-             sZ = QZ(55220),
-             GZ = QZ(55222);
-           let pZ, yZ;
-           try {
-             pZ = QZ(55230)
-           } catch {
-             pZ = void 0
+     }
+     NB.inline = new NB("span"), NB.block = new NB("div");
+     const gB = new class extends Ih {
+       toDOM() {
+         return document.createElement("br")
+       }
+       get isHidden() {
+         return !0
+       }
+       get editable() {
+         return !0
+       }
+     };
+     class FB {
+       constructor(hh) {
+         this.view = hh, this.Cb = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Sh.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidth … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5391-L5640` → after: `L8057-L8142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8057-L8142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8057-L8142) · [Before (L5391-L5640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5391-L5640)

```diff
-           let rZ = "./profile.cpuprofile";
-           const NZ = "darwin" === process.platform,
-             gZ = "linux" === process.platform || NZ,
-             IZ = {
-               throwIfNoEntry: !1
-             },
-             CZ = GZ.platform(),
-             KZ = function() {
-               return "win32" !== CZ && "win64" !== CZ && !SZ((ZZ = aZ, ZZ.replace(/\w/g, (ZZ => {
-                 const fZ = ZZ.toUpperCase();
-                 return ZZ === fZ ? ZZ.toLowerCase() : fZ
-               }))));
-               var ZZ
-             }(),
-             vZ = fZ.realpathSync.native ? "win32" === process.platform ? function(ZZ) {
-               return ZZ.length < 260 ? fZ.realpathSync.native(ZZ) : fZ.realpathSync(ZZ)
- ... (234 more removed lines; see GitHub link above)
+         }(this.view, hh.changes, Vh) : null;
+         if (this.domChanged = null, this.hasComposition) {
+           let {
+             from: bh,
+             to: xh
+           } = this.hasComposition;
+           Bh = new RB(bh, xh, hh.changes.mapPos(bh, -1), hh.changes.mapPos(xh, 1)).addToSet(Bh.slice())
+         }
+         this.hasComposition = kh ? {
+           from: kh.range.fromB,
+           to: kh.range.toB
+         } : null, (ih.ie || ih.chrome) && !kh && hh && hh.state.doc.lines != hh.startState.doc.lines && (this.forceSelection = !0);
+         let Oh = this.Cb,
+           vh = this.blockWrappers;
+         this.updateDeco();
+         let Zh = function(hh, bh, Bh) {
+ ... (70 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5643-L5646` → after: `L8145-L8147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8145-L8147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8145-L8147) · [Before (L5643-L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5643-L5646)

```diff
-             };
-           return nZ;
- 
-           function JZ(ZZ) {
+               hh.collapse(Oh.node, Oh.offset), null != Zh.bidiLevel && void 0 !== hh.caretBidiLevel && (hh.caretBidiLevel = Zh.bidiLevel)
+             } else if (hh.extend) {
+             hh.collapse(Oh.node, Oh.offset);
```

#### 266. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5648-L5650` → after: `L8149-L8196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8149-L8196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8149-L8196) · [Before (L5648-L5650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5648-L5650)

```diff
-               return fZ.statSync(ZZ, IZ)
-             } catch {
-               return
+               hh.extend(vh.node, vh.offset)
+             } catch (Rh) {}
+           } else {
+             let bh = document.createRange();
+             Zh.anchor > Zh.head && ([Oh, vh] = [vh, Oh]), bh.setEnd(vh.node, vh.offset), bh.setStart(Oh.node, Oh.offset), hh.removeAllRanges(), hh.addRange(bh)
+           } else;
+           var xh, kh;
+           Vh && this.view.root.activeElement == bh && (bh.blur(), Bh && Bh.focus())
+         })), this.view.observer.setSelectionRange(Oh, vh)), this.impreciseAnchor = Oh.precise ? null : new Zb(nh.anchorNode, nh.anchorOffset), this.impreciseHead = vh.precise ? null : new Zb(nh.focusNode, nh.focusOffset)
+       }
+       suppressWidgetCursorChange(hh, bh) {
+         return this.hasComposition && bh.empty && eh(hh.focusNode, hh.focusOffset, hh.anchorNode, hh.anchorOffset) && this.posFromDOM(hh.focusNode, hh.focusOffset) == bh.head
+       }
+       enforceCursorAssoc() {
+         if (this.hasComposition) return;
+         let {
+ ... (32 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5653-L5684` → after: `L8200-L8206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8200-L8206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8200-L8206) · [Before (L5653-L5684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5653-L5684)

```diff
- 
-           function cZ(QZ) {
-             if (yZ && "stopping" !== yZ) {
-               const aZ = yZ;
-               return yZ.post("Profiler.stop", ((GZ, pZ) => {
-                 let {
-                   profile: NZ
-                 } = pZ;
-                 var gZ;
-                 if (!GZ) {
-                   (null == (gZ = JZ(rZ)) ? void 0 : gZ.isDirectory()) && (rZ = sZ.join(rZ, `${(new Date).toISOString().replace(/:/g,"-")}+P${process.pid}.cpuprofile`));
-                   try {
-                     fZ.mkdirSync(sZ.dirname(rZ), {
-                       recursive: !0
-                     })
-                   } catch {}
- ... (16 more removed lines; see GitHub link above)
+           if (Vh == Bh.dom.firstChild) return xh;
+           for (; Vh && !WB.get(Vh);) Vh = Vh.nextSibling;
+           if (!Vh) return xh + Bh.length;
+           for (let hh = 0, bh = xh;; hh++) {
+             let xh = Bh.children[hh];
+             if (xh.dom == Vh) return bh;
+             bh += xh.length + xh.breakAfter
```

#### 268. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5686-L5701` → after: `L8208-L8256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8208-L8256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8208-L8256) · [Before (L5686-L5701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5686-L5701)

```diff
- 
-           function bZ(ZZ) {
-             try {
-               const QZ = fZ.readdirSync(ZZ || ".", {
-                   withFileTypes: !0
-                 }),
-                 aZ = [],
-                 sZ = [];
-               for (const fZ of QZ) {
-                 const QZ = "string" === typeof fZ ? fZ : fZ.name;
-                 if ("." === QZ || ".." === QZ) continue;
-                 let GZ;
-                 if ("string" === typeof fZ || fZ.isSymbolicLink()) {
-                   if (GZ = JZ(ay(ZZ, QZ)), !GZ) continue
-                 } else GZ = fZ;
-                 GZ.isFile() ? aZ.push(QZ) : GZ.isDirectory() && sZ.push(QZ)
+         }
+       }
+       domAtPos(hh, bh) {
+         let {
+           tile: Bh,
+           offset: xh
+         } = this.tile.resolveBlock(hh, bh);
+         return Bh.isWidget() ? Bh.domPosFor(hh, bh) : Bh.domIn(xh, bh)
+       }
+       inlineDOMNearPos(hh, bh) {
+         let Bh, xh, Vh = -1,
+           kh = !1,
+           Oh = -1,
+           vh = !1;
+         return this.tile.blockTiles(((bh, Zh) => {
+           if (bh.isWidget()) {
+ ... (33 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5703-L5705` → after: `L8258-L8265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8258-L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8258-L8265) · [Before (L5703-L5705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5703-L5705)

```diff
-               return aZ.sort(), sZ.sort(), {
-                 files: aZ,
-                 directories: sZ
+               if ((Bh -= xh.length) < 0) break
+             } else if (bh.isText() && Bh < bh.length) {
+               let hh = (0, xh.T)(bh.text, Bh);
+               if (hh == Bh) return null;
+               let Vh = xb(bh.dom, Bh, hh).getClientRects();
+               for (let bh = 0; bh < Vh.length; bh++) {
+                 let hh = Vh[bh];
+                 if (bh == Vh.length - 1 || hh.top < hh.bottom && hh.left < hh.right) return hh
```

#### 270. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5707-L5708` → after: `L8267-L8299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8267-L8299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8267-L8299) · [Before (L5707-L5708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5707-L5708)

```diff
-             } catch {
-               return KS
+             } return null
+         }(bh, Bh)
+       }
+       measureVisibleLineHeights(hh) {
+         let bh = [],
+           {
+             from: Bh,
+             to: xh
+           } = hh,
+           Vh = this.view.contentDOM.clientWidth,
+           kh = Vh > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
+           Oh = -1,
+           vh = this.view.textDirection == Rb.LTR,
+           Zh = 0,
+           Rh = (hh, nh, oh) => {
+             for (let Wh = 0; Wh < hh.children.length && !(nh > xh); Wh++) {
+ ... (17 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5710-L5721` → after: `L8301-L8318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8301-L8318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8301-L8318) · [Before (L5710-L5721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5710-L5721)

```diff
-           }
- 
-           function WZ(ZZ, fZ) {
-             const QZ = JZ(ZZ);
-             if (!QZ) return !1;
-             switch (fZ) {
-               case 0:
-                 return QZ.isFile();
-               case 1:
-                 return QZ.isDirectory();
-               default:
-                 return !1
+           };
+         return Rh(this.tile, 0, null), bh
+       }
+       textDirectionAt(hh) {
+         let {
+           tile: bh
+         } = this.tile.resolveBlock(hh, 1);
+         return "rtl" == getComputedStyle(bh.dom).direction ? Rb.RTL : Rb.LTR
+       }
+       measureTextSize() {
+         let hh = this.tile.blockTiles((hh => {
+           if (hh.isLine() && hh.children.length && hh.length <= 20) {
+             let bh, Bh = 0;
+             for (let xh of hh.children) {
+               if (!xh.isText() || /[^ -~]/.test(xh.text)) return;
+               let hh = jh(xh.dom);
+ ... (2 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5723-L5733` → after: `L8320-L8323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8320-L8323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8320-L8323) · [Before (L5723-L5733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5723-L5733)

```diff
-           }
- 
-           function SZ(ZZ) {
-             return WZ(ZZ, 0)
-           }
- 
-           function LZ(ZZ) {
-             try {
-               return vZ(ZZ)
-             } catch {
-               return ZZ
+             if (Bh) return {
+               lineHeight: hh.dom.getBoundingClientRect().height,
+               charWidth: Bh / hh.length,
+               textHeight: bh
```

#### 273. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5736-L5750` → after: `L8326-L8337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8326-L8337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8326-L8337) · [Before (L5736-L5750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5736-L5750)

```diff
- 
-           function eZ(ZZ) {
-             var fZ;
-             return null == (fZ = JZ(ZZ)) ? void 0 : fZ.mtime
-           }
- 
-           function MZ(ZZ) {
-             const fZ = pZ.createHash("sha256");
-             return fZ.update(ZZ), fZ.digest("hex")
-           }
-         }()), ZZ && Sp(ZZ), ZZ
-       })();
- 
-       function ep(ZZ) {
-         Lp = ZZ
+         }));
+         if (hh) return hh;
+         let bh, Bh, xh, Vh = document.createElement("div");
+         return Vh.className = "cm-line", Vh.style.width = "99999px", Vh.style.position = "absolute", Vh.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
+           this.tile.dom.appendChild(Vh);
+           let hh = jh(Vh.firstChild)[0];
+           bh = Vh.getBoundingClientRect().height, Bh = hh && hh.width ? hh.width / 27 : 7, xh = hh && hh.height ? hh.height : bh, Vh.remove()
+         })), {
+           lineHeight: bh,
+           charWidth: Bh,
+           textHeight: xh
+         }
```

#### 274. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5752-L5771` → after: `L8339-L8352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8339-L8352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8339-L8352) · [Before (L5752-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5752-L5771)

```diff
-       Lp && Lp.getEnvironmentVariable && (! function(ZZ) {
-         if (!ZZ.getEnvironmentVariable) return;
-         const fZ = function(ZZ, fZ) {
-           const aZ = QZ("TSC_WATCH_POLLINGINTERVAL");
-           return !!aZ && (sZ("Low"), sZ("Medium"), sZ("High"), !0);
- 
-           function sZ(ZZ) {
-             fZ[ZZ] = aZ[ZZ] || fZ[ZZ]
-           }
-         }(0, ap);
- 
-         function QZ(fZ) {
-           let QZ;
-           return aZ("Low"), aZ("Medium"), aZ("High"), QZ;
- 
-           function aZ(aZ) {
- ... (4 more removed lines; see GitHub link above)
+       computeBlockGapDeco() {
+         let hh = [],
+           bh = this.view.viewState;
+         for (let Bh = 0, xh = 0;; xh++) {
+           let Vh = xh == bh.viewports.length ? null : bh.viewports[xh],
+             kh = Vh ? Vh.from - 1 : this.view.state.doc.length;
+           if (kh > Bh) {
+             let xh = (bh.lineBlockAt(kh).bottom - bh.lineBlockAt(Bh).top) / this.view.scaleY;
+             hh.push(Sh.replace({
+               widget: new DB(xh),
+               block: !0,
+               inclusive: !0,
+               isBlockGap: !0
+             }).range(Bh, kh))
```

#### 275. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5774-L5790` → after: `L8357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8357) · [Before (L5774-L5790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5774-L5790)

```diff
- 
-         function aZ(ZZ, aZ) {
-           const sZ = QZ(ZZ);
-           return (fZ || sZ) && pp(sZ ? {
-             ...aZ,
-             ...sZ
-           } : aZ)
-         }
-         rp = aZ("TSC_WATCH_POLLINGCHUNKSIZE", yp) || rp, Np = aZ("TSC_WATCH_UNCHANGEDPOLLTHRESHOLDS", yp) || Np
-       }(Lp), oa.setAssertionLevel(/^development$/i.test(Lp.getEnvironmentVariable("NODE_ENV")) ? 1 : 0)), Lp && Lp.debugMode && (oa.isDebugging = !0);
-       var Mp = "/",
-         Xp = "\\",
-         dp = "://",
-         Ep = /\\/g;
- 
-       function tp(ZZ) {
- ... (1 more removed lines; see GitHub link above)
+         return Sh.set(hh)
```

#### 276. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5792-L5794` → after: `L8359-L8368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8359-L8368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8359-L8368) · [Before (L5792-L5794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5792-L5794)

```diff
- 
-       function ip(ZZ) {
-         return Rp(ZZ) < 0
+       updateDeco() {
+         let hh = 1,
+           bh = this.view.state.facet(hB).map((bh => (this.dynamicDecorationMap[hh++] = "function" == typeof bh) ? bh(this.view) : bh)),
+           Bh = !1,
+           Vh = this.view.state.facet(BB).map(((hh, bh) => {
+             let xh = "function" == typeof hh;
+             return xh && (Bh = !0), xh ? hh(this.view) : hh
+           }));
+         for (Vh.length && (this.dynamicDecorationMap[hh++] = Bh, bh.push(xh.t.join(Vh))), this.Cb = [this.editContextFormatting, ...bh, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; hh < this.Cb.length;) this.dynamicDecorationMap[hh++] = !1;
+         this.blockWrappers = this.view.state.facet(bB).map((hh => "function" == typeof hh ? hh(this.view) : hh))
```

#### 277. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5796-L5798` → after: `L8370-L8471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8370-L8471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8370-L8471) · [Before (L5796-L5798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5796-L5798)

```diff
- 
-       function Hp(ZZ) {
-         return Rp(ZZ) > 0
+       scrollIntoView(hh) {
+         var bh;
+         if (hh.isSnapshot) {
+           let bh = this.view.viewState.lineBlockAt(hh.range.head);
+           return this.view.scrollDOM.scrollTop = bh.top - hh.yMargin, void(this.view.scrollDOM.scrollLeft = hh.xMargin)
+         }
+         for (let nh of this.view.state.facet(Db)) try {
+           if (nh(this.view, hh.range, hh)) return !0
+         } catch (Rh) {
+           yb(this.view.state, Rh, "scroll handler")
+         }
+         let Bh, {
+             range: xh
+           } = hh,
+           Vh = this.coordsAt(xh.head, null !== (bh = xh.assoc) && void 0 !== bh ? bh : xh.empty ? 0 : xh.head > xh.anchor ? -1 : 1);
+         if (!Vh) return;
+ ... (86 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5800-L5803` → after: `L8473-L8475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8473-L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8473-L8475) · [Before (L5800-L5803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5800-L5803)

```diff
- 
-       function Pp(ZZ) {
-         const fZ = Rp(ZZ);
-         return fZ > 0 && fZ === ZZ.length
+       lineHasWidget(hh) {
+         let bh = hh => hh.isWidget() || hh.children.some(bh);
+         return bh(this.tile.resolveBlock(hh, 1).tile)
```

#### 279. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5805-L5807` → after: `L8477-L8478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8477-L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8477-L8478) · [Before (L5805-L5807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5805-L5807)

```diff
- 
-       function Up(ZZ) {
-         return 0 !== Rp(ZZ)
+       destroy() {
+         sB(this.tile)
```

#### 280. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5810-L5811` → after: `L8482-L8486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8482-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8482-L8486) · [Before (L5810-L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5810-L5811)

```diff
-       function kp(ZZ) {
-         return /^\.\.?(?:$|[\\/])/.test(ZZ)
+     function sB(hh, bh) {
+       let Bh = null === bh || void 0 === bh ? void 0 : bh.get(hh);
+       if (1 != Bh) {
+         null == Bh && hh.destroy();
+         for (let Bh of hh.children) sB(Bh, bh)
```

#### 281. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5814-L5815` → after: `L8490-L8502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8490-L8502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8490-L8502) · [Before (L5814-L5815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5814-L5815)

```diff
-       function Vp(ZZ) {
-         return !Up(ZZ) && !kp(ZZ)
+     function qB(hh, bh) {
+       let Bh = hh.observer.selectionRange;
+       if (!Bh.focusNode) return null;
+       let xh = Ob(Bh.focusNode, Bh.focusOffset),
+         Vh = vb(Bh.focusNode, Bh.focusOffset),
+         kh = xh || Vh;
+       if (Vh && xh && Vh.node != xh.node) {
+         let bh = WB.get(Vh.node);
+         if (!bh || bh.isText() && bh.text != Vh.node.nodeValue) kh = Vh;
+         else if (hh.docView.lastCompositionAfterCursor) {
+           let hh = WB.get(xh.node);
+           !hh || hh.isText() && hh.text != xh.node.nodeValue || (kh = Vh)
+         }
```

#### 282. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5817-L5819` → after: `L8504-L8509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8504-L8509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8504-L8509) · [Before (L5817-L5819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5817-L5819)

```diff
- 
-       function Dp(ZZ) {
-         return xp(ZZ).includes(".")
+       if (hh.docView.lastCompositionAfterCursor = kh != xh, !kh) return null;
+       let Oh = bh - kh.offset;
+       return {
+         from: Oh,
+         to: Oh + kh.node.nodeValue.length,
+         node: kh.node
```

#### 283. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5821-L5823` → after: `L8511-L8514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8511-L8514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8511-L8514) · [Before (L5821-L5823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5821-L5823)

```diff
- 
-       function Yp(ZZ, fZ) {
-         return ZZ.length > fZ.length && TQ(ZZ, fZ)
+     }
+     let zB = class {
+       constructor() {
+         this.changes = []
```

#### 284. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5825-L5829` → after: `L8516-L8517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8516-L8517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8516-L8517) · [Before (L5825-L5829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5825-L5829)

```diff
- 
-       function Op(ZZ, fZ) {
-         for (const QZ of fZ)
-           if (Yp(ZZ, QZ)) return !0;
-         return !1
+       compareRange(hh, bh) {
+         sh(hh, bh, this.changes)
```

#### 285. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5831-L5833` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8519-L8520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8519-L8520) · [Before (L5831-L5833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5831-L5833)

```diff
- 
-       function Fp(ZZ) {
-         return ZZ.length > 0 && tp(ZZ.charCodeAt(ZZ.length - 1))
+       comparePoint(hh, bh) {
+         sh(hh, bh, this.changes)
```

#### 286. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5835-L5837` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8522-L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8522-L8523) · [Before (L5835-L5837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5835-L5837)

```diff
- 
-       function Tp(ZZ) {
-         return ZZ >= 97 && ZZ <= 122 || ZZ >= 65 && ZZ <= 90
+       boundChange(hh) {
+         sh(hh, hh, this.changes)
```

#### 287. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5839-L5879` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8525-L8528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8525-L8528) · [Before (L5839-L5879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5839-L5879)

```diff
- 
-       function Rp(ZZ) {
-         if (!ZZ) return 0;
-         const fZ = ZZ.charCodeAt(0);
-         if (47 === fZ || 92 === fZ) {
-           if (ZZ.charCodeAt(1) !== fZ) return 1;
-           const QZ = ZZ.indexOf(47 === fZ ? Mp : Xp, 2);
-           return QZ < 0 ? ZZ.length : QZ + 1
-         }
-         if (Tp(fZ) && 58 === ZZ.charCodeAt(1)) {
-           const fZ = ZZ.charCodeAt(2);
-           if (47 === fZ || 92 === fZ) return 3;
-           if (2 === ZZ.length) return 2
-         }
-         const QZ = ZZ.indexOf(dp);
-         if (-1 !== QZ) {
- ... (25 more removed lines; see GitHub link above)
+     };
+     class cB {
+       constructor() {
+         this.changes = []
```

#### 288. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5881-L5884` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8530-L8531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8530-L8531) · [Before (L5881-L5884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5881-L5884)

```diff
- 
-       function mp(ZZ) {
-         const fZ = Rp(ZZ);
-         return fZ < 0 ? ~fZ : fZ
+       compareRange(hh, bh) {
+         sh(hh, bh, this.changes)
```

#### 289. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5886-L5889` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8533-L8535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8533-L8535) · [Before (L5886-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5886-L5889)

```diff
- 
-       function lp(ZZ) {
-         const fZ = mp(ZZ = fy(ZZ));
-         return fZ === ZZ.length ? ZZ : (ZZ = Iy(ZZ)).slice(0, Math.max(fZ, ZZ.lastIndexOf(Mp)))
+       comparePoint() {}
+       boundChange(hh) {
+         sh(hh, hh, this.changes)
```

#### 290. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5891-L5896` → after: `L8537-L8540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8537-L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8537-L8540) · [Before (L5891-L5896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5891-L5896)

```diff
- 
-       function xp(ZZ, fZ, QZ) {
-         if (mp(ZZ = fy(ZZ)) === ZZ.length) return "";
-         const aZ = (ZZ = Iy(ZZ)).slice(Math.max(mp(ZZ), ZZ.lastIndexOf(Mp) + 1)),
-           sZ = void 0 !== fZ && void 0 !== QZ ? jp(aZ, fZ, QZ) : void 0;
-         return sZ ? aZ.slice(0, aZ.length - sZ.length) : aZ
+     }
+     class DB extends Ih {
+       constructor(hh) {
+         super(), this.height = hh
```

#### 291. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5898-L5903` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8542-L8544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8542-L8544) · [Before (L5898-L5903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5898-L5903)

```diff
- 
-       function wp(ZZ, fZ, QZ) {
-         if (sa(fZ, ".") || (fZ = "." + fZ), ZZ.length >= fZ.length && 46 === ZZ.charCodeAt(ZZ.length - fZ.length)) {
-           const aZ = ZZ.slice(ZZ.length - fZ.length);
-           if (QZ(aZ, fZ)) return aZ
-         }
+       toDOM() {
+         let hh = document.createElement("div");
+         return hh.className = "cm-gap", this.updateDOM(hh), hh
```

#### 292. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5905-L5917` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8546-L8547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8546-L8547) · [Before (L5905-L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5905-L5917)

```diff
- 
-       function jp(ZZ, fZ, QZ) {
-         if (fZ) return function(ZZ, fZ, QZ) {
-           if ("string" === typeof fZ) return wp(ZZ, fZ, QZ) || "";
-           for (const aZ of fZ) {
-             const fZ = wp(ZZ, aZ, QZ);
-             if (fZ) return fZ
-           }
-           return ""
-         }(Iy(ZZ), fZ, QZ ? bQ : AQ);
-         const aZ = xp(ZZ),
-           sZ = aZ.lastIndexOf(".");
-         return sZ >= 0 ? aZ.substring(sZ) : ""
+       eq(hh) {
+         return hh.height == this.height
```

#### 293. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5919-L5925` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8549-L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8549-L8550) · [Before (L5919-L5925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5919-L5925)

```diff
- 
-       function Bp(ZZ) {
-         return function(ZZ, fZ) {
-           const QZ = ZZ.substring(0, fZ),
-             aZ = ZZ.substring(fZ).split(Mp);
-           return aZ.length && !Jf(aZ) && aZ.pop(), [QZ, ...aZ]
-         }(ZZ = ay(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", ZZ), mp(ZZ))
+       updateDOM(hh) {
+         return hh.style.height = this.height + "px", !0
```

#### 294. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5927-L5930` → after: `L8552-L8553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8552-L8553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8552-L8553) · [Before (L5927-L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5927-L5930)

```diff
- 
-       function Zy(ZZ, fZ) {
-         if (0 === ZZ.length) return "";
-         return (ZZ[0] && Cy(ZZ[0])) + ZZ.slice(1, fZ).join(Mp)
+       get editable() {
+         return !0
```

#### 295. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5932-L5934` → after: `L8555-L8559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8555-L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8555-L8559) · [Before (L5932-L5934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5932-L5934)

```diff
- 
-       function fy(ZZ) {
-         return ZZ.includes("\\") ? ZZ.replace(Ep, Mp) : ZZ
+       get estimatedHeight() {
+         return this.height
+       }
+       ignoreEvent() {
+         return !1
```

#### 296. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5937-L5950` → after: `L8563-L8571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8563-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8563-L8571) · [Before (L5937-L5950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5937-L5950)

```diff
-       function Qy(ZZ) {
-         if (!mZ(ZZ)) return [];
-         const fZ = [ZZ[0]];
-         for (let QZ = 1; QZ < ZZ.length; QZ++) {
-           const aZ = ZZ[QZ];
-           if (aZ && "." !== aZ) {
-             if (".." === aZ)
-               if (fZ.length > 1) {
-                 if (".." !== fZ[fZ.length - 1]) {
-                   fZ.pop();
-                   continue
-                 }
-               } else if (fZ[0]) continue;
-             fZ.push(aZ)
+     function jB(hh, bh, Bh) {
+       let xh = hh.lineBlockAt(bh);
+       if (Array.isArray(xh.type)) {
+         let hh;
+         for (let Vh of xh.type) {
+           if (Vh.from > bh) break;
+           if (!(Vh.to < bh)) {
+             if (Vh.from < bh && Vh.to > bh) return Vh;
+             hh && (Vh.type != Jh.Text || hh.type == Vh.type && !(Bh < 0 ? Vh.from < bh : Vh.to > bh)) || (hh = Vh)
```

#### 297. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5953` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8574) · [Before (L5953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5953)

```diff
-         return fZ
+         return hh || xh
```

#### 298. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5956-L5960` → after: `L8579-L8596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8579-L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8579-L8596) · [Before (L5956-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5956-L5960)

```diff
-       function ay(ZZ) {
-         ZZ && (ZZ = fy(ZZ));
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         for (let sZ of QZ) sZ && (sZ = fy(sZ), ZZ = ZZ && 0 === mp(sZ) ? Cy(ZZ) + sZ : sZ);
-         return ZZ
+     function eB(hh, bh, Bh, xh) {
+       let Vh = hh.state.doc.lineAt(bh.head),
+         kh = hh.bidiSpans(Vh),
+         Oh = hh.textDirectionAt(Vh.from);
+       for (let vh = bh, Zh = null;;) {
+         let bh = pb(Vh, kh, Oh, vh, Bh),
+           Rh = Lb;
+         if (!bh) {
+           if (Vh.number == (Bh ? hh.state.doc.lines : 1)) return vh;
+           Rh = "\n", Vh = hh.state.doc.line(Vh.number + (Bh ? 1 : -1)), kh = hh.bidiSpans(Vh), bh = hh.visualLineSide(Vh, !Bh)
+         }
+         if (Zh) {
+           if (!Zh(Rh)) return vh
+         } else {
+           if (!xh) return bh;
+           Zh = xh(Rh)
+ ... (2 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5963-L5965` → after: `L8600-L8626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8600-L8626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8600-L8626) · [Before (L5963-L5965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5963-L5965)

```diff
-       function sy(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         return yy(mZ(QZ) ? ay(ZZ, ...QZ) : fy(ZZ))
+     function GB(hh, bh, Bh) {
+       for (;;) {
+         let xh = 0;
+         for (let Vh of hh) Vh.between(bh - 1, bh + 1, ((hh, Vh, kh) => {
+           if (bh > hh && bh < Vh) {
+             let kh = xh || Bh || (bh - hh < Vh - bh ? -1 : 1);
+             bh = kh < 0 ? hh : Vh, xh = kh
+           }
+         }));
+         if (!xh) return bh
+       }
+     }
+ 
+     function yB(hh, bh) {
+       let Bh = null;
+       for (let Vh = 0; Vh < bh.eW.length; Vh++) {
+ ... (11 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5968-L5969` → after: `L8631-L8637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8631-L8637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8631-L8637) · [Before (L5968-L5969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5968-L5969)

```diff
-       function Gy(ZZ, fZ) {
-         return Qy(Bp(ZZ, fZ))
+     function PB(hh, bh, Bh) {
+       let Vh = GB(hh.state.facet(xB).map((bh => bh(hh))), Bh.from, bh.head > Bh.from ? -1 : 1);
+       return Vh == Bh.from ? Bh : xh.j.cursor(Vh, Vh < Bh.from ? 1 : -1)
+     }
+     class rB {
+       constructor(hh, bh) {
+         this.pos = hh, this.assoc = bh
```

#### 301. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L5972-L6000` → after: `L8641-L8673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8641-L8673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8641-L8673) · [Before (L5972-L6000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L5972-L6000)

```diff
-       function py(ZZ, fZ) {
-         let QZ = mp(ZZ);
-         0 === QZ && fZ ? QZ = mp(ZZ = ay(fZ, ZZ)) : ZZ = fy(ZZ);
-         const aZ = ry(ZZ);
-         if (void 0 !== aZ) return aZ.length > QZ ? Iy(aZ) : aZ;
-         const sZ = ZZ.length,
-           GZ = ZZ.substring(0, QZ);
-         let pZ, yZ = QZ,
-           rZ = yZ,
-           NZ = yZ,
-           gZ = 0 !== QZ;
-         for (; yZ < sZ;) {
-           rZ = yZ;
-           let fZ = ZZ.charCodeAt(yZ);
-           for (; 47 === fZ && yZ + 1 < sZ;) yZ++, fZ = ZZ.charCodeAt(yZ);
-           yZ > rZ && (pZ ?? (pZ = ZZ.substring(0, rZ - 1)), rZ = yZ);
- ... (13 more removed lines; see GitHub link above)
+     function UB(hh, bh, Bh, Vh) {
+       let kh, Oh = hh.contentDOM.getBoundingClientRect(),
+         vh = Oh.top + hh.viewState.paddingTop,
+         {
+           x: Zh,
+           y: Rh
+         } = bh,
+         nh = Rh - vh;
+       for (;;) {
+         if (nh < 0) return new rB(0, 1);
+         if (nh > hh.viewState.docHeight) return new rB(hh.state.doc.length, -1);
+         if (kh = hh.elementAtHeight(nh), null == Vh) break;
+         if (kh.type == Jh.Text) {
+           if (Vh < 0 ? kh.to < hh.viewport.from : kh.from > hh.viewport.to) break;
+           let bh = hh.docView.coordsAt(Vh < 0 ? kh.from : kh.to, Vh > 0 ? -1 : 1);
+           if (bh && (Vh < 0 ? bh.top <= nh + vh : bh.bottom >= nh + vh)) break
+ ... (17 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6004-L6007` → after: `L8676-L8682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8676-L8682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8676-L8682) · [Before (L6004-L6007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6004-L6007)

```diff
- 
-       function yy(ZZ) {
-         let fZ = ry(ZZ = fy(ZZ));
-         return void 0 !== fZ ? fZ : (fZ = py(ZZ, ""), fZ && Fp(ZZ) ? Cy(fZ) : fZ)
+       if (kh.type != Jh.Text) return nh < (kh.top + kh.bottom) / 2 ? new rB(kh.from, 1) : new rB(kh.to, -1);
+       let oh = hh.docView.lineAt(kh.from, 2);
+       return oh && oh.length == kh.length || (oh = hh.docView.lineAt(kh.from, -2)), new AB(hh, Zh, Rh, hh.textDirectionAt(kh.from)).scanTile(oh, kh.from)
+     }
+     class AB {
+       constructor(hh, bh, Bh, xh) {
+         this.view = hh, this.x = bh, this.y = Bh, this.baseDir = xh, this.line = null, this.spans = null
```

#### 303. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6009-L6013` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8684-L8685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8684-L8685) · [Before (L6009-L6013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6009-L6013)

```diff
- 
-       function ry(ZZ) {
-         if (!qy.test(ZZ)) return ZZ;
-         let fZ = ZZ.replace(/\/\.\//g, "/");
-         return fZ.startsWith("./") && (fZ = fZ.slice(2)), fZ === ZZ || (ZZ = fZ, qy.test(ZZ)) ? void 0 : ZZ
+       bidiSpansAt(hh) {
+         return (!this.line || this.line.from > hh || this.line.to < hh) && (this.line = this.view.state.doc.lineAt(hh), this.spans = this.view.bidiSpans(this.line)), this
```

#### 304. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6015-L6018` → after: `L8687-L8692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8687-L8692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8687-L8692) · [Before (L6015-L6018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6015-L6018)

```diff
- 
-       function Ny(ZZ, fZ) {
-         return 0 === (QZ = Gy(ZZ, fZ)).length ? "" : QZ.slice(1).join(Mp);
-         var QZ
+       baseDirAt(hh, bh) {
+         let {
+           line: Bh,
+           spans: xh
+         } = this.bidiSpansAt(hh);
+         return xh[mb.find(xh, hh - Bh.from, -1, bh)].level == this.baseDir
```

#### 305. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6020-L6022` → after: `L8694-L8699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8694-L8699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8694-L8699) · [Before (L6020-L6022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6020-L6022)

```diff
- 
-       function gy(ZZ, fZ, QZ) {
-         return QZ(Hp(ZZ) ? yy(ZZ) : py(ZZ, fZ))
+       dirAt(hh, bh) {
+         let {
+           line: Bh,
+           spans: xh
+         } = this.bidiSpansAt(hh);
+         return xh[mb.find(xh, hh - Bh.from, -1, bh)].dir
```

#### 306. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6024-L6026` → after: `L8701-L8706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8701-L8706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8701-L8706) · [Before (L6024-L6026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6024-L6026)

```diff
- 
-       function Iy(ZZ) {
-         return Fp(ZZ) ? ZZ.substr(0, ZZ.length - 1) : ZZ
+       bidiIn(hh, bh) {
+         let {
+           spans: Bh,
+           line: xh
+         } = this.bidiSpansAt(hh);
+         return Bh.length > 1 || Bh.length && (Bh[0].level != this.baseDir || Bh[0].to + xh.from < bh)
```

#### 307. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6028-L6030` → after: `L8708-L8757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8708-L8757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8708-L8757) · [Before (L6028-L6030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6028-L6030)

```diff
- 
-       function Cy(ZZ) {
-         return Fp(ZZ) ? ZZ : ZZ + Mp
+       scan(hh, bh) {
+         let Bh, xh, Vh, kh = 0,
+           Oh = hh.length - 1,
+           vh = new Set,
+           Zh = this.bidiIn(hh[0], hh[Oh]),
+           Rh = -1,
+           nh = 1e9;
+         hh: for (; kh < Oh;) {
+           let oh = Oh - kh,
+             Wh = kh + Oh >> 1;
+           bh: if (vh.has(Wh)) {
+             let hh = kh + Math.floor(Math.random() * oh);
+             for (let bh = 0; bh < oh; bh++) {
+               if (!vh.has(hh)) {
+                 Wh = hh;
+                 break bh
+ ... (34 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6032-L6034` → after: `L8759-L8815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8759-L8815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8759-L8815) · [Before (L6032-L6034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6032-L6034)

```diff
- 
-       function Ky(ZZ) {
-         return Up(ZZ) || kp(ZZ) ? ZZ : "./" + ZZ
+       scanText(hh, bh) {
+         let Bh = [];
+         for (let kh = 0; kh < hh.length; kh = (0, xh.T)(hh.text, kh)) Bh.push(bh + kh);
+         Bh.push(bh + hh.length);
+         let Vh = this.scan(Bh, (xh => {
+           let Vh = Bh[xh] - bh,
+             kh = Bh[xh + 1] - bh;
+           return xb(hh.dom, Vh, kh).getClientRects()
+         }));
+         return Vh.after ? new rB(Bh[Vh.i + 1], -1) : new rB(Bh[Vh.i], 1)
+       }
+       scanTile(hh, bh) {
+         if (!hh.length) return new rB(bh, 1);
+         if (1 == hh.children.length) {
+           let Bh = hh.children[0];
+           if (Bh.isText()) return this.scanText(Bh, bh);
+ ... (41 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6036-L6039` → after: `L8817-L8827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8817-L8827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8817-L8827) · [Before (L6036-L6039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6036-L6039)

```diff
- 
-       function vy(ZZ, fZ, QZ, aZ) {
-         const sZ = void 0 !== QZ && void 0 !== aZ ? jp(ZZ, QZ, aZ) : jp(ZZ);
-         return sZ ? ZZ.slice(0, ZZ.length - sZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : ZZ
+       readTextNode(hh) {
+         let bh = hh.nodeValue;
+         for (let Bh of this.points) Bh.node == hh && (Bh.pos = this.text.length + Math.min(Bh.offset, bh.length));
+         for (let Bh = 0, xh = this.lineSeparator ? null : /\r\n?|\n/g;;) {
+           let Vh, kh = -1,
+             Oh = 1;
+           if (this.lineSeparator ? (kh = bh.indexOf(this.lineSeparator, Bh), Oh = this.lineSeparator.length) : (Vh = xh.exec(bh)) && (kh = Vh.index, Oh = Vh[0].length), this.append(bh.slice(Bh, kh < 0 ? bh.length : kh)), kh < 0) break;
+           if (this.lineBreak(), Oh > 1)
+             for (let bh of this.points) bh.node == hh && bh.pos > this.text.length && (bh.pos -= Oh - 1);
+           Bh = kh + Oh
+         }
```

#### 310. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6041-L6044` → after: `L8829-L8835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8829-L8835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8829-L8835) · [Before (L6041-L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6041-L6044)

```diff
- 
-       function uy(ZZ, fZ) {
-         const QZ = jP(ZZ);
-         return QZ ? ZZ.slice(0, ZZ.length - QZ.length) + (sa(fZ, ".") ? fZ : "." + fZ) : vy(ZZ, fZ)
+       readNode(hh) {
+         let bh = WB.get(hh),
+           Bh = bh && bh.overrideDOMText;
+         if (null != Bh) {
+           this.findPointInside(hh, Bh.length);
+           for (let hh = Bh.iter(); !hh.next().done;) hh.lineBreak ? this.lineBreak() : this.append(hh.value)
+         } else 3 == hh.nodeType ? this.readTextNode(hh) : "BR" == hh.nodeName ? hh.nextSibling && this.lineBreak() : 1 == hh.nodeType && this.readRange(hh.firstChild, null)
```

#### 311. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6046-L6066` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8837-L8838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8837-L8838) · [Before (L6046-L6066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6046-L6066)

```diff
-       var qy = /\/\/|(?:^|\/)\.\.?(?:$|\/)/;
- 
-       function zy(ZZ, fZ, QZ) {
-         if (ZZ === fZ) return 0;
-         if (void 0 === ZZ) return -1;
-         if (void 0 === fZ) return 1;
-         const aZ = ZZ.substring(0, mp(ZZ)),
-           sZ = fZ.substring(0, mp(fZ)),
-           GZ = XQ(aZ, sZ);
-         if (0 !== GZ) return GZ;
-         const pZ = ZZ.substring(aZ.length),
-           yZ = fZ.substring(sZ.length);
-         if (!qy.test(pZ) && !qy.test(yZ)) return QZ(pZ, yZ);
-         const rZ = Qy(Bp(ZZ)),
-           NZ = Qy(Bp(fZ)),
-           gZ = Math.min(rZ.length, NZ.length);
- ... (5 more removed lines; see GitHub link above)
+       findPointBefore(hh, bh) {
+         for (let Bh of this.points) Bh.node == hh && hh.childNodes[Bh.offset] == bh && (Bh.pos = this.text.length)
```

#### 312. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6068-L6070` → after: `L8840-L8841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8840-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8840-L8841) · [Before (L6068-L6070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6068-L6070)

```diff
- 
-       function hy(ZZ, fZ) {
-         return zy(ZZ, fZ, EQ)
+       findPointInside(hh, bh) {
+         for (let Bh of this.points)(3 == hh.nodeType ? Bh.node == hh : hh.contains(Bh.node)) && (Bh.pos = this.text.length + (uB(hh, Bh.node, Bh.offset) ? bh : 0))
```

#### 313. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6073-L6074` → after: `L8845-L8849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8845-L8849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8845-L8849) · [Before (L6073-L6074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6073-L6074)

```diff
-       function oy(ZZ, fZ) {
-         return zy(ZZ, fZ, XQ)
+     function uB(hh, bh, Bh) {
+       for (;;) {
+         if (!bh || Bh < rh(bh)) return !1;
+         if (bh == hh) return !0;
+         Bh = Gh(bh) + 1, bh = bh.parentNode
```

#### 314. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6077-L6078` → after: `L8853-L8858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8853-L8858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8853-L8858) · [Before (L6077-L6078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6077-L6078)

```diff
-       function ny(ZZ, fZ, QZ, aZ) {
-         return "string" === typeof QZ ? (ZZ = ay(QZ, ZZ), fZ = ay(QZ, fZ)) : "boolean" === typeof QZ && (aZ = QZ), zy(ZZ, fZ, tQ(aZ))
+     function hx(hh, bh) {
+       let Bh;
+       for (; hh != bh && hh; hh = hh.nextSibling) {
+         let bh = WB.get(hh);
+         if (!(null === bh || void 0 === bh ? void 0 : bh.isWidget())) return !1;
+         bh && (Bh || (Bh = [])).push(bh)
```

#### 315. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6080-L6089` → after: `L8860-L8917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8860-L8917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8860-L8917) · [Before (L6080-L6089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6080-L6089)

```diff
- 
-       function Jy(ZZ, fZ, QZ, aZ) {
-         if ("string" === typeof QZ ? (ZZ = ay(QZ, ZZ), fZ = ay(QZ, fZ)) : "boolean" === typeof QZ && (aZ = QZ), void 0 === ZZ || void 0 === fZ) return !1;
-         if (ZZ === fZ) return !0;
-         const sZ = Qy(Bp(ZZ)),
-           GZ = Qy(Bp(fZ));
-         if (GZ.length < sZ.length) return !1;
-         const pZ = aZ ? bQ : AQ;
-         for (let yZ = 0; yZ < sZ.length; yZ++) {
-           if (!(0 === yZ ? bQ : pZ)(sZ[yZ], GZ[yZ])) return !1
+       if (Bh)
+         for (let xh of Bh) {
+           let hh = xh.overrideDOMText;
+           if (null === hh || void 0 === hh ? void 0 : hh.length) return !1
+         }
+       return !0
+     }
+     class bx {
+       constructor(hh, bh) {
+         this.node = hh, this.offset = bh, this.pos = -1
+       }
+     }
+     class Bx {
+       constructor(hh, bh, Bh, Vh) {
+         this.typeOver = Vh, this.bounds = null, this.text = "", this.domChanged = bh > -1;
+         let {
+ ... (42 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6100-L6105` → after: `L8922-L8936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8922-L8936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8922-L8936) · [Before (L6100-L6105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6100-L6105)

```diff
-       function by(ZZ, fZ, QZ, aZ) {
-         const sZ = Qy(Bp(ZZ)),
-           GZ = Qy(Bp(fZ));
-         let pZ;
-         for (pZ = 0; pZ < sZ.length && pZ < GZ.length; pZ++) {
-           if (!(0 === pZ ? bQ : QZ)(aZ(sZ[pZ]), aZ(GZ[pZ]))) break
+     function xx(hh, bh, Bh, xh) {
+       if (hh.isComposite()) {
+         let Vh = -1,
+           kh = -1,
+           Oh = -1,
+           vh = -1;
+         for (let Zh = 0, Rh = xh, nh = xh; Zh < hh.children.length; Zh++) {
+           let xh = hh.children[Zh],
+             oh = Rh + xh.length;
+           if (Rh < bh && oh > Bh) return xx(xh, bh, Bh, Rh);
+           if (oh >= bh && -1 == Vh && (Vh = Zh, kh = Rh), Rh > Bh && xh.dom.parentNode == hh.dom) {
+             Oh = Zh, vh = nh;
+             break
+           }
+           nh = oh, Rh = oh + xh.breakAfter
```

#### 317. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6107-L6111` → after: `L8938-L9122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR8938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L8938-L9122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L8938-L9122) · [Before (L6107-L6111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6107-L6111)

```diff
-         if (0 === pZ) return GZ;
-         const yZ = GZ.slice(pZ),
-           rZ = [];
-         for (; pZ < sZ.length; pZ++) rZ.push("..");
-         return ["", ...rZ, ...yZ]
+         return {
+           from: kh,
+           to: vh < 0 ? xh + hh.length : vh,
+           startDOM: (Vh ? hh.children[Vh - 1].dom.nextSibling : null) || hh.dom.firstChild,
+           endDOM: Oh < hh.children.length && Oh >= 0 ? hh.children[Oh].dom : null
+         }
+       }
+       return hh.isText() ? {
+         from: xh,
+         to: xh + hh.length,
+         startDOM: hh.dom,
+         endDOM: hh.dom.nextSibling
+       } : null
+     }
+ 
+     function Vx(hh, bh) {
+ ... (169 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6113-L6116` → after: `L9124-L9135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9124-L9135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9124-L9135) · [Before (L6113-L6116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6113-L6116)

```diff
- 
-       function Ay(ZZ, fZ, QZ) {
-         oa.assert(mp(ZZ) > 0 === mp(fZ) > 0, "Paths must either both be absolute or both be relative");
-         return Zy(by(ZZ, fZ, "boolean" === typeof QZ && QZ ? bQ : AQ, "function" === typeof QZ ? QZ : vQ))
+       runHandlers(hh, bh) {
+         let Bh = this.handlers[hh];
+         if (Bh) {
+           for (let hh of Bh.observers) hh(this.view, bh);
+           for (let hh of Bh.handlers) {
+             if (bh.defaultPrevented) break;
+             if (hh(this.view, bh)) {
+               bh.preventDefault();
+               break
+             }
+           }
+         }
```

#### 319. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6118-L6120` → after: `L9137-L9149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9137-L9149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9137-L9149) · [Before (L6118-L6120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6118-L6120)

```diff
- 
-       function Wy(ZZ, fZ, QZ) {
-         return Hp(ZZ) ? Ly(fZ, ZZ, fZ, QZ, !1) : ZZ
+       ensureHandlers(hh) {
+         let bh = nx(hh),
+           Bh = this.handlers,
+           xh = this.view.contentDOM;
+         for (let Vh in bh)
+           if ("scroll" != Vh) {
+             let hh = !bh[Vh].handlers.length,
+               kh = Bh[Vh];
+             kh && hh != !kh.handlers.length && (xh.removeEventListener(Vh, this.handleEvent), kh = null), kh || xh.addEventListener(Vh, this.handleEvent, {
+               passive: hh
+             })
+           } for (let Vh in Bh) "scroll" == Vh || bh[Vh] || xh.removeEventListener(Vh, this.handleEvent);
+         this.handlers = bh
```

#### 320. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6122-L6124` → after: `L9151-L9155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9151-L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9151-L9155) · [Before (L6122-L6124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6122-L6124)

```diff
- 
-       function Sy(ZZ, fZ, QZ) {
-         return Ky(Ay(lp(ZZ), fZ, QZ))
+       keydown(hh) {
+         if (this.lastKeyCode = hh.keyCode, this.lastKeyTime = Date.now(), 9 == hh.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
+         if (this.tabFocusMode > 0 && 27 != hh.keyCode && Tx.indexOf(hh.keyCode) < 0 && (this.tabFocusMode = -1), ih.android && ih.chrome && !hh.synthetic && (13 == hh.keyCode || 8 == hh.keyCode)) return this.view.observer.delayAndroidKey(hh.key, hh.keyCode), !0;
+         let bh;
+         return !ih.ios || hh.synthetic || hh.altKey || hh.metaKey || hh.shiftKey || !((bh = ox.find((bh => bh.keyCode == hh.keyCode))) && !hh.ctrlKey || Wx.indexOf(hh.key) > -1 && hh.ctrlKey) ? (229 != hh.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = bh  … [truncated]
```

#### 321. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6126-L6134` → after: `L9157-L9159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9157-L9159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9157-L9159) · [Before (L6126-L6134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6126-L6134)

```diff
- 
-       function Ly(ZZ, fZ, QZ, aZ, sZ) {
-         const GZ = by(sy(QZ, ZZ), sy(QZ, fZ), AQ, aZ),
-           pZ = GZ[0];
-         if (sZ && Hp(pZ)) {
-           const ZZ = pZ.charAt(0) === Mp ? "file://" : "file:///";
-           GZ[0] = ZZ + pZ
-         }
-         return Zy(GZ)
+       flushIOSKey(hh) {
+         let bh = this.pendingIOSKey;
+         return !!bh && (!("Enter" == bh.key && hh && hh.from < hh.to && /^\S+$/.test(hh.insert.toString())) && (this.pendingIOSKey = void 0, Vb(this.view.contentDOM, bh.key, bh.keyCode, bh instanceof KeyboardEvent ? bh : void 0)))
```

#### 322. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6136-L6144` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9161-L9162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9161-L9162) · [Before (L6136-L6144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6136-L6144)

```diff
- 
-       function ey(ZZ, fZ) {
-         for (;;) {
-           const QZ = fZ(ZZ);
-           if (void 0 !== QZ) return QZ;
-           const aZ = lp(ZZ);
-           if (aZ === ZZ) return;
-           ZZ = aZ
-         }
+       ignoreDuringComposition(hh) {
+         return !(!/^key/.test(hh.type) || hh.synthetic) && (this.composing > 0 || !!(ih.safari && !ih.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
```

#### 323. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6146-L6148` → after: `L9164-L9165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9164-L9165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9164-L9165) · [Before (L6146-L6148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6146-L6148)

```diff
- 
-       function My(ZZ) {
-         return TQ(ZZ, "/node_modules")
+       startMouseSelection(hh) {
+         this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = hh
```

#### 324. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6150-L6160` → after: `L9167-L9168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9167-L9168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9167-L9168) · [Before (L6150-L6160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6150-L6160)

```diff
- 
-       function Xy(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         return {
-           code: ZZ,
-           category: fZ,
-           key: QZ,
-           message: aZ,
-           reportsUnnecessary: sZ,
-           elidedInCompatabilityPyramid: GZ,
-           reportsDeprecated: pZ
-         }
+       update(hh) {
+         this.view.observer.update(hh), this.mouseSelection && this.mouseSelection.update(hh), this.draggedContent && hh.docChanged && (this.draggedContent = this.draggedContent.map(hh.changes)), hh.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
```

#### 325. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L6162-L8287` → after: `L9170-L9171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9170-L9171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9170-L9171) · [Before (L6162-L8287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L6162-L8287)

```diff
-       var dy = {
-         Unterminated_string_literal: Xy(1002, 1, "Unterminated_string_literal_1002", "Unterminated string literal."),
-         Identifier_expected: Xy(1003, 1, "Identifier_expected_1003", "Identifier expected."),
-         _0_expected: Xy(1005, 1, "_0_expected_1005", "'{0}' expected."),
-         A_file_cannot_have_a_reference_to_itself: Xy(1006, 1, "A_file_cannot_have_a_reference_to_itself_1006", "A file cannot have a reference to itself."),
-         The_parser_expected_to_find_a_1_to_match_the_0_token_here: Xy(1007, 1, "The_parser_expected_to_find_a_1_to_match_the_0_token_here_1007", "The parser expected to find a '{1}' to match the '{0}' token here."),
-         Trailing_comma_not_allowed: Xy(1009, 1, "Trailing_comma_not_allowed_1009", "Trailing comma not allowed."),
-         Asterisk_Slash_expected: Xy(1010, 1, "Asterisk_Slash_expected_1010", "'*/' expected."),
-         An_element_access_expression_should_take_an_argument: Xy(1011, 1, "An_element_access_expression_should_take_an_argument_1011", "An element access expression should take an argument."),
-         Unexpected_token: Xy(1012, 1, "Unexpected_token_1012", "Unexpected token."),
-         A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma: Xy(1013, 1, "A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma_1013", "A rest parameter or binding pattern may not have a trailing comma."),
-         A_rest_parameter_must_be_last_in_a_parameter_list: Xy(1014, 1, "A_rest_parameter_must_be_last_in_a_parameter_list_1014", "A rest parameter must be last in a parameter list."),
-         Parameter_cannot_have_question_mark_and_initializer: Xy(1015, 1, "Parameter_cannot_have_question_mark_and_initializer_1015", "Parameter cannot have question mark and initializer."),
-         A_required_parameter_cannot_follow_an_optional_parameter: Xy(1016, 1, "A_required_parameter_cannot_follow_an_optional_parameter_1016", "A required parameter cannot follow an optional parameter."),
-         An_index_signature_cannot_have_a_rest_parameter: Xy(1017, 1, "An_index_signature_cannot_have_a_rest_parameter_1017", "An index signature cannot have a rest parameter."),
-         An_index_signature_parameter_cannot_have_an_accessibility_modifier: Xy(1018, 1, "An_index_signature_parameter_cannot_have_an_accessibility_modifier_1018", "An index signature parameter cannot have an accessibility modifier."),
- ... (2110 more removed lines; see GitHub link above)
+       destroy() {
+         this.mouseSelection && this.mouseSelection.destroy()
```

#### 326. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8290-L8475` → after: `L9175-L9180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9175-L9180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9175-L9180) · [Before (L8290-L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8290-L8475)

```diff
-       function ty(ZZ) {
-         return 32 === ZZ || Ey(ZZ)
-       }
-       var iy = {
-           abstract: 128,
-           accessor: 129,
-           any: 133,
-           as: 130,
-           asserts: 131,
-           assert: 132,
-           bigint: 163,
-           boolean: 136,
-           break: 83,
-           case: 84,
-           catch: 85,
-           class: 86,
- ... (170 more removed lines; see GitHub link above)
+     function Rx(hh, bh) {
+       return (Bh, xh) => {
+         try {
+           return bh.call(hh, xh, Bh)
+         } catch (Vh) {
+           yb(Bh.state, Vh)
```

#### 327. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8480-L8494` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9185-L9186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9185-L9186) · [Before (L8480-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8480-L8494)

```diff
-       function ly(ZZ, fZ) {
-         return my(ZZ, fZ >= 2 ? Yy : Vy)
-       }
- 
-       function xy(ZZ) {
-         const fZ = [];
-         return ZZ.forEach(((ZZ, QZ) => {
-           fZ[ZZ] = QZ
-         })), fZ
-       }
-       var wy = xy(Py);
- 
-       function jy(ZZ) {
-         return wy[ZZ]
-       }
+     function nx(hh) {
+       let bh = Object.create(null);
```

#### 328. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8497` → after: `L9189-L9192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9189-L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9189-L9192) · [Before (L8497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8497)

```diff
-         return Py.get(ZZ)
+         return bh[hh] || (bh[hh] = {
+           observers: [],
+           handlers: []
+         })
```

#### 329. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8499-L8502` → after: `L9194-L9259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9194-L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9194-L9259) · [Before (L8499-L8502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8499-L8502)

```diff
-       var Zr = xy(Uy);
- 
-       function fr(ZZ) {
-         return Zr[ZZ]
+       for (let xh of hh) {
+         let hh = xh.spec,
+           bh = hh && hh.plugin.domEventHandlers,
+           Vh = hh && hh.plugin.domEventObservers;
+         if (bh)
+           for (let kh in bh) {
+             let hh = bh[kh];
+             hh && Bh(kh).handlers.push(Rx(xh.value, hh))
+           }
+         if (Vh)
+           for (let kh in Vh) {
+             let hh = Vh[kh];
+             hh && Bh(kh).observers.push(Rx(xh.value, hh))
+           }
+       }
+       for (let xh in fx) Bh(xh).handlers.push(fx[xh]);
+ ... (50 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8504-L8506` → after: `L9261-L9262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9261-L9262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9261-L9262) · [Before (L8504-L8506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8504-L8506)

```diff
- 
-       function Qr(ZZ) {
-         return Uy.get(ZZ)
+       start(hh) {
+         !1 === this.dragging && this.select(hh)
```

#### 331. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8508-L8510` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9264-L9268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9264-L9268) · [Before (L8508-L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8508-L8510)

```diff
- 
-       function ar(ZZ) {
-         const fZ = [];
+       move(hh) {
+         if (0 == hh.buttons) return this.destroy();
+         if (this.dragging || null == this.dragging && (bh = this.startEvent, Bh = hh, Math.max(Math.abs(bh.clientX - Bh.clientX), Math.abs(bh.clientY - Bh.clientY)) < 10)) return;
+         var bh, Bh;
+         this.select(this.lastEvent = hh);
```

#### 332. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8512` → after: `L9270-L9387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9270-L9387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9270-L9387) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8512)

```diff
-           aZ = 0;
+           Vh = 0,
+           kh = 0,
+           Oh = 0,
+           vh = this.view.win.innerWidth,
+           Zh = this.view.win.innerHeight;
+         this.scrollParents.x && ({
+           left: kh,
+           right: vh
+         } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
+           top: Oh,
+           bottom: Zh
+         } = this.scrollParents.y.getBoundingClientRect());
+         let Rh = vB(this.view);
+         hh.clientX - Rh.left <= kh + 6 ? xh = -Hx(kh - hh.clientX) : hh.clientX + Rh.right >= vh - 6 && (xh = Hx(hh.clientX - vh)), hh.clientY - Rh.top <= Oh + 6 ? Vh = -Hx(Oh - hh.clientY) : hh.clientY + Rh.bottom >= Zh - 6 && (Vh = Hx(hh.clientY - Zh)), this.setScrollSpeed(xh,  … [truncated]
+       }
+       up(hh) {
+ ... (102 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8514-L8522` → after: `L9389-L9582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9389-L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9389-L9582) · [Before (L8514-L8522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8514-L8522)

```diff
-           const sZ = ZZ.charCodeAt(QZ);
-           switch (QZ++, sZ) {
-             case 13:
-               10 === ZZ.charCodeAt(QZ) && QZ++;
-             case 10:
-               fZ.push(aZ), aZ = QZ;
-               break;
-             default:
-               sZ > 127 && Kr(sZ) && (fZ.push(aZ), aZ = QZ)
+           let hh = (0, xh.T)(kh.text, Zh);
+           if (Vh(kh.text.slice(Zh, hh)) != Rh) break;
+           Zh = hh
+         }
+         return xh.j.range(vh + kh.from, Zh + kh.from)
+       }(hh.state, bh, Bh);
+       {
+         let Vh = hh.docView.lineAt(bh, Bh),
+           kh = hh.state.doc.lineAt(Vh ? Vh.posAtEnd : bh),
+           Oh = Vh ? Vh.posAtStart : kh.from,
+           vh = Vh ? Vh.posAtEnd : kh.to;
+         return vh < hh.state.doc.length && vh == kh.to && vh++, xh.j.range(Oh, vh)
+       }
+     }
+     Xx.scroll = hh => {
+       hh.inputState.lastScrollTop = hh.scrollDOM.scrollTop, hh.inputState.lastScrollLeft = hh.scrollDOM.scrollLeft
+ ... (178 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8527-L8529` → after: `L9659-L9665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9659-L9665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9659-L9665) · [Before (L8527-L8529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8527-L8529)

```diff
- 
-       function sr(ZZ, fZ, QZ, aZ) {
-         return ZZ.getPositionOfLineAndCharacter ? ZZ.getPositionOfLineAndCharacter(fZ, QZ, aZ) : Gr(pr(ZZ), fZ, QZ, ZZ.text, aZ)
+       let Vh;
+       if (ih.chrome && ih.android && (Vh = ox.find((hh => hh.inputType == bh.inputType))) && (hh.observer.delayAndroidKey(Vh.key, Vh.keyCode), "Backspace" == Vh.key || "Delete" == Vh.key)) {
+         let bh = (null === (xh = window.visualViewport) || void 0 === xh ? void 0 : xh.height) || 0;
+         setTimeout((() => {
+           var Bh;
+           ((null === (Bh = window.visualViewport) || void 0 === Bh ? void 0 : Bh.height) || 0) > bh + 10 && hh.hasFocus && (hh.contentDOM.blur(), hh.focus())
+         }), 100)
```

#### 335. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8532-L8535` → after: `L9673-L9678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9673-L9678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9673-L9678) · [Before (L8532-L8535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8532-L8535)

```diff
-       function Gr(ZZ, fZ, QZ, aZ, sZ) {
-         (fZ < 0 || fZ >= ZZ.length) && (sZ ? fZ = fZ < 0 ? 0 : fZ >= ZZ.length ? ZZ.length - 1 : fZ : oa.fail(`Bad line number. Line: ${fZ}, lineStarts.length: ${ZZ.length} , line map is correct? ${void 0!==aZ?sf(ZZ,ar(aZ)):"unknown"}`));
-         const GZ = ZZ[fZ] + QZ;
-         return sZ ? GZ > ZZ[fZ + 1] ? ZZ[fZ + 1] : "string" === typeof aZ && GZ > aZ.length ? aZ.length : GZ : (fZ < ZZ.length - 1 ? oa.assert(GZ < ZZ[fZ + 1]) : void 0 !== aZ && oa.assert(GZ <= aZ.length), GZ)
+     function Fx() {
+       gx = !1
+     }
+     class sx {
+       constructor(hh) {
+         this.lineWrapping = hh, this.doc = xh.C.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 336. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8537-L8539` → after: `L9680-L9682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9680-L9682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9680-L9682) · [Before (L8537-L8539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8537-L8539)

```diff
- 
-       function pr(ZZ) {
-         return ZZ.lineMap || (ZZ.lineMap = ar(ZZ.text))
+       heightForGap(hh, bh) {
+         let Bh = this.doc.lineAt(bh).number - this.doc.lineAt(hh).number + 1;
+         return this.lineWrapping && (Bh += Math.max(0, Math.ceil((bh - hh - Bh * this.lineLength * .5) / this.lineLength))), this.lineHeight * Bh
```

#### 337. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8541-L8546` → after: `L9684-L9698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9684-L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9684-L9698) · [Before (L8541-L8546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8541-L8546)

```diff
- 
-       function yr(ZZ, fZ) {
-         const QZ = rr(ZZ, fZ);
-         return {
-           line: QZ,
-           character: fZ - ZZ[QZ]
+       heightForLine(hh) {
+         if (!this.lineWrapping) return this.lineHeight;
+         return (1 + Math.max(0, Math.ceil((hh - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
+       }
+       setDoc(hh) {
+         return this.doc = hh, this
+       }
+       mustRefreshForWrapping(hh) {
+         return Nx.indexOf(hh) > -1 != this.lineWrapping
+       }
+       mustRefreshForHeights(hh) {
+         let bh = !1;
+         for (let Bh = 0; Bh < hh.length; Bh++) {
+           let xh = hh[Bh];
+           xh < 0 ? Bh++ : this.heightSamples[Math.floor(10 * xh)] || (bh = !0, this.heightSamples[Math.floor(10 * xh)] = !0)
```

#### 338. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8549-L8552` → after: `L9702-L9712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9702-L9712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9702-L9712) · [Before (L8549-L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8549-L8552)

```diff
- 
-       function rr(ZZ, fZ, QZ) {
-         let aZ = ef(ZZ, fZ, vQ, SQ, QZ);
-         return aZ < 0 && (aZ = ~aZ - 1, oa.assert(-1 !== aZ, "position cannot precede the beginning of the file")), aZ
+       refresh(hh, bh, Bh, xh, Vh, kh) {
+         let Oh = Nx.indexOf(hh) > -1,
+           vh = Math.abs(bh - this.lineHeight) > .3 || this.lineWrapping != Oh || Math.abs(Bh - this.charWidth) > .1;
+         if (this.lineWrapping = Oh, this.lineHeight = bh, this.charWidth = Bh, this.textHeight = xh, this.lineLength = Vh, vh) {
+           this.heightSamples = {};
+           for (let hh = 0; hh < kh.length; hh++) {
+             let bh = kh[hh];
+             bh < 0 ? hh++ : this.heightSamples[Math.floor(10 * bh)] = !0
+           }
+         }
+         return vh
```

#### 339. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8554-L8563` → after: `L9714-L9717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9714-L9717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9714-L9717) · [Before (L8554-L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8554-L8563)

```diff
- 
-       function Nr(ZZ, fZ, QZ) {
-         if (fZ === QZ) return 0;
-         const aZ = pr(ZZ),
-           sZ = Math.min(fZ, QZ),
-           GZ = sZ === QZ,
-           pZ = GZ ? fZ : QZ,
-           yZ = rr(aZ, sZ),
-           rZ = rr(aZ, pZ, yZ);
-         return GZ ? yZ - rZ : rZ - yZ
+     }
+     class qx {
+       constructor(hh, bh) {
+         this.from = hh, this.heights = bh, this.index = 0
```

#### 340. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8565-L8567` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9719-L9720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9719-L9720) · [Before (L8565-L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8565-L8567)

```diff
- 
-       function gr(ZZ, fZ) {
-         return yr(pr(ZZ), fZ)
+       get more() {
+         return this.index < this.heights.length
```

#### 341. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8569-L8571` → after: `L9722-L9725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9722-L9725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9722-L9725) · [Before (L8569-L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8569-L8571)

```diff
- 
-       function Ir(ZZ) {
-         return Cr(ZZ) || Kr(ZZ)
+     }
+     class zx {
+       constructor(hh, bh, Bh, xh, Vh) {
+         this.from = hh, this.length = bh, this.top = Bh, this.height = xh, this._content = Vh
```

#### 342. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8573-L8575` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9727-L9728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9727-L9728) · [Before (L8573-L8575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8573-L8575)

```diff
- 
-       function Cr(ZZ) {
-         return 32 === ZZ || 9 === ZZ || 11 === ZZ || 12 === ZZ || 160 === ZZ || 133 === ZZ || 5760 === ZZ || ZZ >= 8192 && ZZ <= 8203 || 8239 === ZZ || 8287 === ZZ || 12288 === ZZ || 65279 === ZZ
+       get type() {
+         return "number" == typeof this._content ? Jh.Text : Array.isArray(this._content) ? this._content : this._content.type
```

#### 343. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8577-L8579` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9730-L9731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9730-L9731) · [Before (L8577-L8579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8577-L8579)

```diff
- 
-       function Kr(ZZ) {
-         return 10 === ZZ || 13 === ZZ || 8232 === ZZ || 8233 === ZZ
+       get to() {
+         return this.from + this.length
```

#### 344. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8581-L8583` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9733-L9734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9733-L9734) · [Before (L8581-L8583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8581-L8583)

```diff
- 
-       function vr(ZZ) {
-         return ZZ >= 48 && ZZ <= 57
+       get bottom() {
+         return this.top + this.height
```

#### 345. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8585-L8587` → after: `L9736-L9737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9736-L9737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9736-L9737) · [Before (L8585-L8587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8585-L8587)

```diff
- 
-       function ur(ZZ) {
-         return vr(ZZ) || ZZ >= 65 && ZZ <= 70 || ZZ >= 97 && ZZ <= 102
+       get widget() {
+         return this._content instanceof gh ? this._content.widget : null
```

#### 346. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8589-L8591` → after: `L9739-L9740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9739-L9740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9739-L9740) · [Before (L8589-L8591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8589-L8591)

```diff
- 
-       function qr(ZZ) {
-         return ZZ >= 65 && ZZ <= 90 || ZZ >= 97 && ZZ <= 122
+       get widgetLineBreaks() {
+         return "number" == typeof this._content ? this._content : 0
```

#### 347. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8593-L8595` → after: `L9742-L9744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9742-L9744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9742-L9744) · [Before (L8593-L8595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8593-L8595)

```diff
- 
-       function zr(ZZ) {
-         return qr(ZZ) || vr(ZZ) || 95 === ZZ
+       join(hh) {
+         let bh = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(hh._content) ? hh._content : [hh]);
+         return new zx(this.from, this.length + hh.length, this.top, this.height + hh.height, bh)
```

#### 348. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8597-L8599` → after: `L9746-L9754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9746-L9754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9746-L9754) · [Before (L8597-L8599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8597-L8599)

```diff
- 
-       function hr(ZZ) {
-         return ZZ >= 48 && ZZ <= 55
+     }
+     var cx = function(hh) {
+       return hh[hh.ByPos = 0] = "ByPos", hh[hh.ByHeight = 1] = "ByHeight", hh[hh.ByPosNoHeight = 2] = "ByPosNoHeight", hh
+     }(cx || (cx = {}));
+     const Dx = .001;
+     class jx {
+       constructor(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.length = hh, this.height = bh, this.flags = Bh
```

#### 349. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8601-L8620` → after: `L9756-L9817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9756-L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9756-L9817) · [Before (L8601-L8620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8601-L8620)

```diff
- 
-       function or(ZZ, fZ) {
-         const QZ = ZZ.charCodeAt(fZ);
-         switch (QZ) {
-           case 13:
-           case 10:
-           case 9:
-           case 11:
-           case 12:
-           case 32:
-           case 47:
-           case 60:
-           case 124:
-           case 61:
-           case 62:
-             return !0;
- ... (4 more removed lines; see GitHub link above)
+       get outdated() {
+         return (2 & this.flags) > 0
+       }
+       set outdated(hh) {
+         this.flags = (hh ? 2 : 0) | -3 & this.flags
+       }
+       setHeight(hh) {
+         this.height != hh && (Math.abs(this.height - hh) > Dx && (gx = !0), this.height = hh)
+       }
+       replace(hh, bh, Bh) {
+         return jx.of(Bh)
+       }
+       decomposeLeft(hh, bh) {
+         bh.push(this)
+       }
+       decomposeRight(hh, bh) {
+ ... (46 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8624-L8686` → after: `L9824-L10168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR9824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L9824-L10168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L9824-L10168) · [Before (L8624-L8686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8624-L8686)

```diff
-       function nr(ZZ, fZ, QZ, aZ, sZ) {
-         if (pS(fZ)) return fZ;
-         let GZ = !1;
-         for (;;) {
-           const pZ = ZZ.charCodeAt(fZ);
-           switch (pZ) {
-             case 13:
-               10 === ZZ.charCodeAt(fZ + 1) && fZ++;
-             case 10:
-               if (fZ++, QZ) return fZ;
-               GZ = !!sZ;
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
- ... (47 more removed lines; see GitHub link above)
+     function ex(hh, bh) {
+       return hh == bh ? hh : (hh.constructor != bh.constructor && (gx = !0), bh)
+     }
+     jx.prototype.size = 1;
+     const Gx = Sh.replace({});
+     class yx extends jx {
+       constructor(hh, bh, Bh) {
+         super(hh, bh), this.deco = Bh, this.spaceAbove = 0
+       }
+       mainBlock(hh, bh) {
+         return new zx(bh, this.length, hh + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
+       }
+       blockAt(hh, bh, Bh, xh) {
+         return this.spaceAbove && hh < Bh + this.spaceAbove ? new zx(xh, 0, Bh, this.spaceAbove, Gx) : this.mainBlock(Bh, xh)
+       }
+       lineAt(hh, bh, Bh, xh, Vh) {
+ ... (329 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8688` → after: `L10170-L10200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10170-L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10170-L10200) · [Before (L8688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8688)

```diff
-           return fZ
+           Rh = "absolute" == Bh.position || "fixed" == Bh.position ? bh.offsetParent : bh.parentNode
+         } else {
+           if (11 != Rh.nodeType) break;
+           Rh = Rh.host
+         } return {
+         left: kh - Bh.left,
+         right: Math.max(kh, Oh) - Bh.left,
+         top: vh - (Bh.top + bh),
+         bottom: Math.max(vh, Zh) - (Bh.top + bh)
+       }
+     }
+ 
+     function hV(hh, bh) {
+       let Bh = hh.getBoundingClientRect();
+       return {
+         left: 0,
+ ... (15 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8691-L8699` → after: `L10204-L10256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10204-L10256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10204-L10256) · [Before (L8691-L8699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8691-L8699)

```diff
-       var Jr = 7;
- 
-       function cr(ZZ, fZ) {
-         if (oa.assert(fZ >= 0), 0 === fZ || Kr(ZZ.charCodeAt(fZ - 1))) {
-           const QZ = ZZ.charCodeAt(fZ);
-           if (fZ + Jr < ZZ.length) {
-             for (let aZ = 0; aZ < Jr; aZ++)
-               if (ZZ.charCodeAt(fZ + aZ) !== QZ) return !1;
-             return 61 === QZ || 32 === ZZ.charCodeAt(fZ + Jr)
+       draw(hh, bh) {
+         return Sh.replace({
+           widget: new BV(this.displaySize * (bh ? hh.scaleY : hh.scaleX), bh)
+         }).range(this.from, this.to)
+       }
+     }
+     class BV extends Ih {
+       constructor(hh, bh) {
+         super(), this.size = hh, this.vertical = bh
+       }
+       eq(hh) {
+         return hh.size == this.size && hh.vertical == this.vertical
+       }
+       toDOM() {
+         let hh = document.createElement("div");
+         return this.vertical ? hh.style.height = this.size + "px" : (hh.style.width = this.size + "px", hh.style.height = "2px", hh.style.display = "inline-block"), hh
+ ... (37 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8702` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10259) · [Before (L8702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8702)

```diff
-         return !1
+         return this.viewports = hh.sort(((hh, bh) => hh.from - bh.from)), this.updateScaler()
```

#### 354. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8704-L8715` → after: `L10261-L10332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10261-L10332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10261-L10332) · [Before (L8704-L8715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8704-L8715)

```diff
- 
-       function br(ZZ, fZ, QZ) {
-         QZ && QZ(dy.Merge_conflict_marker_encountered, fZ, Jr);
-         const aZ = ZZ.charCodeAt(fZ),
-           sZ = ZZ.length;
-         if (60 === aZ || 62 === aZ)
-           for (; fZ < sZ && !Kr(ZZ.charCodeAt(fZ));) fZ++;
-         else
-           for (oa.assert(124 === aZ || 61 === aZ); fZ < sZ;) {
-             const QZ = ZZ.charCodeAt(fZ);
-             if ((61 === QZ || 62 === QZ) && QZ !== aZ && cr(ZZ, fZ)) break;
-             fZ++
+       updateScaler() {
+         let hh = this.scaler;
+         return this.scaler = this.heightMap.height <= 7e6 ? vV : new RV(this.heightOracle, this.heightMap, this.viewports), hh.eq(this.scaler) ? 0 : 2
+       }
+       updateViewportLines() {
+         this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (hh => {
+           this.viewportLines.push(nV(hh, this.scaler))
+         }))
+       }
+       update(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.state = hh.state;
+         let Bh = this.stateDeco;
+         this.stateDeco = ZV(this.state);
+         let Vh = hh.changedRanges,
+           kh = RB.extendWithRanges(Vh, function(hh, bh, Bh) {
+ ... (56 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8717` → after: `L10334-L10342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10334-L10342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10334-L10342) · [Before (L8717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8717)

```diff
-         return fZ
+           fh > 0 && Xh > 0 ? nh = Math.max(fh, Xh) : fh < 0 && Xh < 0 && (nh = Math.min(fh, Xh)), Fx();
+           for (let Bh of this.viewports) {
+             let kh = Bh.from == this.viewport.from ? bh : hh.docView.measureVisibleLineHeights(Bh);
+             this.heightMap = (Oh ? jx.empty().applyChanges(this.stateDeco, xh.C.empty, this.heightOracle, [new RB(0, 0, 0, hh.state.doc.length)]) : this.heightMap).updateHeight(Vh, 0, Oh, new qx(Bh.from, kh))
+           }
+           gx && (Rh |= 2)
+         }
+         let wh = !this.viewportIsAppropriate(this.viewport, nh) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
+         return wh && (2 & Rh && (Rh |= this.updateScaler()), this.viewport = this.getViewport(nh, this.scrollTarget), Rh |= this.updateForViewport()), (2 & Rh || wh) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updat … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8719-L8722` → after: `L10344-L10345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10344-L10345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10344-L10345) · [Before (L8719-L8722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8719-L8722)

```diff
-       var Ar = /^#!.*/;
- 
-       function Wr(ZZ, fZ) {
-         return oa.assert(0 === fZ), Ar.test(ZZ)
+       get visibleTop() {
+         return this.scaler.fromDOM(this.pixelViewport.top)
```

#### 357. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8724-L8726` → after: `L10347-L10348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10347-L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10347-L10348) · [Before (L8724-L8726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8724-L8726)

```diff
- 
-       function Sr(ZZ, fZ) {
-         return fZ += Ar.exec(ZZ)[0].length
+       get visibleBottom() {
+         return this.scaler.fromDOM(this.pixelViewport.bottom)
```

#### 358. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8728-L8736` → after: `L10350-L10367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10350-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10350-L10367) · [Before (L8728-L8736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8728-L8736)

```diff
- 
-       function Lr(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-         let yZ, rZ, NZ, gZ, IZ = !1,
-           CZ = aZ,
-           KZ = pZ;
-         if (0 === QZ) {
-           CZ = !0;
-           const ZZ = Hr(fZ);
-           ZZ && (QZ = ZZ.length)
+       getViewport(hh, bh) {
+         let Bh = .5 - Math.max(-.5, Math.min(.5, hh / 1e3 / 2)),
+           xh = this.heightMap,
+           Vh = this.heightOracle,
+           {
+             visibleTop: kh,
+             visibleBottom: Oh
+           } = this,
+           vh = new VV(xh.lineAt(kh - 1e3 * Bh, cx.ByHeight, Vh, 0, 0).from, xh.lineAt(Oh + 1e3 * (1 - Bh), cx.ByHeight, Vh, 0, 0).to);
+         if (bh) {
+           let {
+             head: hh
+           } = bh.range;
+           if (hh < vh.from || hh > vh.to) {
+             let Bh, kh = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
+               Oh = xh.lineAt(hh, cx.ByPos, Vh, 0, 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8738-L8778` → after: `L10369-L10420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10369-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10369-L10420) · [Before (L8738-L8778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8738-L8778)

```diff
-         ZZ: for (; QZ >= 0 && QZ < fZ.length;) {
-           const pZ = fZ.charCodeAt(QZ);
-           switch (pZ) {
-             case 13:
-               10 === fZ.charCodeAt(QZ + 1) && QZ++;
-             case 10:
-               if (QZ++, aZ) break ZZ;
-               CZ = !0, IZ && (gZ = !0);
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
-               QZ++;
-               continue;
-             case 47:
- ... (25 more removed lines; see GitHub link above)
+         return vh
+       }
+       mapViewport(hh, bh) {
+         let Bh = bh.mapPos(hh.from, -1),
+           xh = bh.mapPos(hh.to, 1);
+         return new VV(this.heightMap.lineAt(Bh, cx.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(xh, cx.ByPos, this.heightOracle, 0, 0).to)
+       }
+       viewportIsAppropriate(hh) {
+         let {
+           from: bh,
+           to: Bh
+         } = hh, xh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!this.inView) return !0;
+         let {
+           top: Vh
+         } = this.heightMap.lineAt(bh, cx.ByPos, this.heightOracle, 0, 0), {
+ ... (36 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8780-L8784` → after: `L10422-L10447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10422-L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10422-L10447) · [Before (L8780-L8784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8780-L8784)

```diff
-               break ZZ;
-             default:
-               if (pZ > 127 && Ir(pZ)) {
-                 IZ && Kr(pZ) && (gZ = !0), QZ++;
-                 continue
+               let hh = this.gapSize(Rh, Vh, Oh, nh);
+               Th = new bV(Vh, Oh, hh, Bh || hh < 2e6 ? hh : 2e6)
+             }
+             vh.push(Th)
+           },
+           Rh = bh => {
+             if (bh.length < Oh || bh.type != Jh.Text) return;
+             let kh = function(hh, bh, Bh) {
+               let Vh = [],
+                 kh = hh,
+                 Oh = 0;
+               xh.t.spans(Bh, hh, bh, {
+                 span() {},
+                 point(hh, bh) {
+                   hh > kh && (Vh.push({
+                     from: kh,
+ ... (10 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8786-L8789` → after: `L10449-L10478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10449-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10449-L10478) · [Before (L8786-L8789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8786-L8789)

```diff
-               break ZZ
-           }
-         }
-         return IZ && (KZ = sZ(yZ, rZ, NZ, gZ, GZ, KZ)), KZ
+             }(bh.from, bh.to, this.stateDeco);
+             if (kh.total < Oh) return;
+             let vh, Rh, nh = this.scrollTarget ? this.scrollTarget.range.head : null;
+             if (Bh) {
+               let hh, Bh, xh = Vh / this.heightOracle.lineLength * this.heightOracle.lineHeight;
+               if (null != nh) {
+                 let Vh = OV(kh, nh),
+                   Oh = ((this.visibleBottom - this.visibleTop) / 2 + xh) / bh.height;
+                 hh = Vh - Oh, Bh = Vh + Oh
+               } else hh = (this.visibleTop - bh.top - xh) / bh.height, Bh = (this.visibleBottom - bh.top + xh) / bh.height;
+               vh = kV(kh, hh), Rh = kV(kh, Bh)
+             } else {
+               let Bh = kh.total * this.heightOracle.charWidth,
+                 xh = Vh * this.heightOracle.charWidth,
+                 Oh = 0;
+               if (Bh > 2e6)
+ ... (14 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8791-L8793` → after: `L10480-L10482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10480-L10482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10480-L10482) · [Before (L8791-L8793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8791-L8793)

```diff
- 
-       function er(ZZ, fZ, QZ, aZ) {
-         return Lr(!1, ZZ, fZ, !1, QZ, aZ)
+       gapSize(hh, bh, Bh, xh) {
+         let Vh = OV(xh, Bh) - OV(xh, bh);
+         return this.heightOracle.lineWrapping ? hh.height * Vh : xh.total * this.heightOracle.charWidth * Vh
```

#### 363. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8795-L8797` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10484-L10485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10484-L10485) · [Before (L8795-L8797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8795-L8797)

```diff
- 
-       function Mr(ZZ, fZ, QZ, aZ) {
-         return Lr(!1, ZZ, fZ, !0, QZ, aZ)
+       updateLineGaps(hh) {
+         bV.same(hh, this.lineGaps) || (this.lineGaps = hh, this.lineGapDeco = Sh.set(hh.map((hh => hh.draw(this, this.heightOracle.lineWrapping)))))
```

#### 364. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8799-L8801` → after: `L10487-L10508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10487-L10508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10487-L10508) · [Before (L8799-L8801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8799-L8801)

```diff
- 
-       function Xr(ZZ, fZ, QZ, aZ, sZ) {
-         return Lr(!0, ZZ, fZ, !1, QZ, aZ, sZ)
+       computeVisibleRanges(hh) {
+         let bh = this.stateDeco;
+         this.lineGaps.length && (bh = bh.concat(this.lineGapDeco));
+         let Bh = [];
+         xh.t.spans(bh, this.viewport.from, this.viewport.to, {
+           span(hh, bh) {
+             Bh.push({
+               from: hh,
+               to: bh
+             })
+           },
+           point() {}
+         }, 20);
+         let Vh = 0;
+         if (Bh.length != this.HBh.length) Vh = 12;
+         else
+ ... (6 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8803-L8805` → after: `L10510-L10511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10510-L10511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10510-L10511) · [Before (L8803-L8805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8803-L8805)

```diff
- 
-       function dr(ZZ, fZ, QZ, aZ, sZ) {
-         return Lr(!0, ZZ, fZ, !0, QZ, aZ, sZ)
+       lineBlockAt(hh) {
+         return hh >= this.viewport.from && hh <= this.viewport.to && this.viewportLines.find((bh => bh.from <= hh && bh.to >= hh)) || nV(this.heightMap.lineAt(hh, cx.ByPos, this.heightOracle, 0, 0), this.scaler)
```

#### 366. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8807-L8815` → after: `L10513-L10514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10513-L10514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10513-L10514) · [Before (L8807-L8815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8807-L8815)

```diff
- 
-       function Er(ZZ, fZ, QZ, aZ, sZ) {
-         let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
-         return GZ.push({
-           kind: QZ,
-           pos: ZZ,
-           end: fZ,
-           hasTrailingNewLine: aZ
-         }), GZ
+       lineBlockAtHeight(hh) {
+         return hh >= this.viewportLines[0].top && hh <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((bh => bh.top <= hh && bh.bottom >= hh)) || nV(this.heightMap.lineAt(this.scaler.fromDOM(hh), cx.ByHeight, this.heightOracle, 0, 0), this.sc … [truncated]
```

#### 367. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8817-L8819` → after: `L10516-L10517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10516-L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10516-L10517) · [Before (L8817-L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8817-L8819)

```diff
- 
-       function tr(ZZ, fZ) {
-         return Xr(ZZ, fZ, Er, void 0, void 0)
+       getScrollOffset() {
+         return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
```

#### 368. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8821-L8823` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10519-L10521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10519-L10521) · [Before (L8821-L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8821-L8823)

```diff
- 
-       function ir(ZZ, fZ) {
-         return dr(ZZ, fZ, Er, void 0, void 0)
+       scrollAnchorAt(hh) {
+         let bh = this.lineBlockAtHeight(hh + 8);
+         return bh.from >= this.viewport.from || this.viewportLines[0].top - hh > 200 ? bh : this.viewportLines[0]
```

#### 369. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8825-L8828` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10523-L10524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10523-L10524) · [Before (L8825-L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8825-L8828)

```diff
- 
-       function Hr(ZZ) {
-         const fZ = Ar.exec(ZZ);
-         if (fZ) return fZ[0]
+       elementAtHeight(hh) {
+         return nV(this.heightMap.blockAt(this.scaler.fromDOM(hh), this.heightOracle, 0, 0), this.scaler)
```

#### 370. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8830-L8832` → after: `L10526-L10527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10526-L10527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10526-L10527) · [Before (L8830-L8832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8830-L8832)

```diff
- 
-       function Pr(ZZ, fZ) {
-         return qr(ZZ) || 36 === ZZ || 95 === ZZ || ZZ > 127 && ly(ZZ, fZ)
+       get docHeight() {
+         return this.scaler.toDOM(this.heightMap.height)
```

#### 371. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8834-L8838` → after: `L10529-L10530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10529-L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10529-L10530) · [Before (L8834-L8838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8834-L8838)

```diff
- 
-       function Ur(ZZ, fZ, QZ) {
-         return zr(ZZ) || 36 === ZZ || 1 === QZ && (45 === ZZ || 58 === ZZ) || ZZ > 127 && function(ZZ, fZ) {
-           return my(ZZ, fZ >= 2 ? Oy : Dy)
-         }(ZZ, fZ)
+       get contentHeight() {
+         return this.docHeight + this.paddingTop + this.paddingBottom
```

#### 372. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8840-L8846` → after: `L10532-L10535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10532-L10535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10532-L10535) · [Before (L8840-L8846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8840-L8846)

```diff
- 
-       function kr(ZZ, fZ, QZ) {
-         let aZ = Dr(ZZ, 0);
-         if (!Pr(aZ, fZ)) return !1;
-         for (let sZ = Yr(aZ); sZ < ZZ.length; sZ += Yr(aZ))
-           if (!Ur(aZ = Dr(ZZ, sZ), fZ, QZ)) return !1;
-         return !0
+     }
+     class VV {
+       constructor(hh, bh) {
+         this.from = hh, this.to = bh
```

#### 373. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8849-L8854` → after: `L10539-L10588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10539-L10588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10539-L10588) · [Before (L8849-L8854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8849-L8854)

```diff
-       function Vr(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           aZ = arguments.length > 4 ? arguments[4] : void 0,
-           sZ = arguments.length > 5 ? arguments[5] : void 0;
-         var GZ, pZ, yZ, rZ, NZ, gZ, IZ, KZ, vZ = arguments.length > 3 ? arguments[3] : void 0,
-           uZ = 0,
+     function kV(hh, bh) {
+       let {
+         total: Bh,
+         eW: xh
+       } = hh;
+       if (bh <= 0) return xh[0].from;
+       if (bh >= 1) return xh[xh.length - 1].to;
+       let Vh = Math.floor(Bh * bh);
+       for (let kh = 0;; kh++) {
+         let {
+           from: hh,
+           to: bh
+         } = xh[kh], Bh = bh - hh;
+         if (Vh <= Bh) return hh + Vh;
+         Vh -= Bh
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L8857-L9141` → after: `L10591-L10646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10591-L10646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10591-L10646) · [Before (L8857-L9141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L8857-L9141)

```diff
-         jZ(vZ, sZ, arguments.length > 6 ? arguments[6] : void 0);
-         var hZ = {
-           getTokenFullStart: () => yZ,
-           getStartPos: () => yZ,
-           getTokenEnd: () => GZ,
-           getTextPos: () => GZ,
-           getToken: () => NZ,
-           getTokenStart: () => rZ,
-           getTokenPos: () => rZ,
-           getTokenText: () => vZ.substring(rZ, GZ),
-           getTokenValue: () => gZ,
-           hasUnicodeEscape: () => 0 !== (1024 & IZ),
-           hasExtendedUnicodeEscape: () => 0 !== (8 & IZ),
-           hasPrecedingLineBreak: () => 0 !== (1 & IZ),
-           hasPrecedingJSDocComment: () => 0 !== (2 & IZ),
-           hasPrecedingJSDocLeadingAsterisks: () => 0 !== (32768 & IZ),
- ... (269 more removed lines; see GitHub link above)
+         this.viewports = Bh.map((Bh => {
+           let {
+             from: Vh,
+             to: kh
+           } = Bh, Oh = bh.lineAt(Vh, cx.ByPos, hh, 0, 0).top, vh = bh.lineAt(kh, cx.ByPos, hh, 0, 0).bottom;
+           return xh += vh - Oh, {
+             from: Vh,
+             to: kh,
+             top: Oh,
+             bottom: vh,
+             domTop: 0,
+             domBottom: 0
+           }
+         })), this.scale = (7e6 - xh) / (bh.height - xh);
+         for (let Oh of this.viewports) Oh.domTop = kh + (Oh.top - Vh) * this.scale, kh = Oh.domBottom = Oh.domTop + (Oh.bottom - Oh.top), Vh = Oh.bottom
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 375. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9143-L9577` → after: `L10648-L10796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR10648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L10648-L10796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L10648-L10796) · [Before (L9143-L9577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9143-L9577)

```diff
-                     function iZ(ZZ) {
-                       return 93 === ZZ || -1 === ZZ || GZ >= pZ
-                     }
- 
-                     function HZ() {
-                       for (oa.assertEqual(JZ(GZ - 1), 91), 94 === cZ(GZ) && GZ++;;) {
-                         if (iZ(cZ(GZ))) return;
-                         const ZZ = GZ,
-                           fZ = YZ();
-                         if (45 === cZ(GZ)) {
-                           if (iZ(cZ(++GZ))) return;
-                           !fZ && zZ && bZ(dy.A_character_class_range_must_not_be_bounded_by_another_character_class, ZZ, GZ - 1 - ZZ);
-                           const QZ = GZ,
-                             aZ = YZ();
-                           if (!aZ && zZ) {
-                             bZ(dy.A_character_class_range_must_not_be_bounded_by_another_character_class, QZ, GZ - QZ);
- ... (419 more removed lines; see GitHub link above)
+     function XV(hh, bh, Bh) {
+       return new Vh.c(bh, {
+         finish: bh => /&/.test(bh) ? bh.replace(/&\w*/, (bh => {
+           if ("&" == bh) return hh;
+           if (!Bh || !Bh[bh]) throw new RangeError(`Unsupported selector: ${bh}`);
+           return Bh[bh]
+         })) : hh + " " + bh
+       })
+     }
+     const KV = XV("." + TV, {
+         "&": {
+           position: "relative !important",
+           boxSizing: "border-box",
+           "&.cm-focused": {
+             outline: "1px dotted #212121"
+           },
+ ... (133 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9580-L9591` → after: `L11018-L11037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11018-L11037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11018-L11037) · [Before (L9580-L9591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9580-L9591)

```diff
- 
-         function AZ() {
-           let ZZ = GZ,
-             fZ = !1,
-             QZ = !1,
-             aZ = "";
-           for (;;) {
-             const sZ = JZ(GZ);
-             if (95 !== sZ) {
-               if (!vr(sZ)) break;
-               fZ = !0, QZ = !1, GZ++
-             } else IZ |= 512, fZ ? (fZ = !1, QZ = !0, aZ += vZ.substring(ZZ, GZ)) : (IZ |= 16384, bZ(QZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1)), ZZ = ++GZ
+       }
+       onSelectionChange(hh) {
+         let bh = this.selectionChanged;
+         if (!this.readSelectionRange() || this.delayedAndroidKey) return;
+         let {
+           view: Bh
+         } = this, xh = this.selectionRange;
+         if (Bh.state.facet(Pb) ? Bh.root.activeElement != this.dom : !Dh(this.dom, xh)) return;
+         let Vh = xh.anchorNode && Bh.docView.tile.nearest(xh.anchorNode);
+         Vh && Vh.isWidget() && Vh.widget.ignoreEvent(hh) ? bh || (this.selectionChanged = !1) : (ih.ie && ih.ie_version <= 11 || ih.android && ih.chrome) && !Bh.state.selection.main.empty && xh.focusNode && eh(xh.focusNode, xh.focusOffset, xh.anchorNode, xh.anchorOffset) ? this.f … [truncated]
+       }
+       readSelectionRange() {
+         let {
+           view: hh
+         } = this, bh = zh(hh.root);
+         if (!bh) return !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9593-L9594` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11039) · [Before (L9593-L9594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9593-L9594)

```diff
-           return 95 === JZ(GZ - 1) && (IZ |= 16384, bZ(dy.Numeric_separators_are_not_allowed_here, GZ - 1, 1)), aZ + vZ.substring(ZZ, GZ)
-         }
+           let Bh = null;
```

#### 378. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9596-L9600` → after: `L11041-L11052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11041-L11052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11041-L11052) · [Before (L9596-L9600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9596-L9600)

```diff
-         function WZ() {
-           let ZZ, fZ, QZ, aZ = GZ;
-           if (48 === JZ(GZ))
-             if (95 === JZ(++GZ)) IZ |= 16896, bZ(dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ--, ZZ = AZ();
-             else if (LZ()) {
+           function xh(hh) {
+             hh.preventDefault(), hh.stopImmediatePropagation(), Bh = hh.getTargetRanges()[0]
+           }
+           return hh.contentDOM.addEventListener("beforeinput", xh, !0), hh.dom.ownerDocument.execCommand("indent"), hh.contentDOM.removeEventListener("beforeinput", xh, !0), Bh ? iV(hh, Bh) : null
+         }(this.view, bh) || bh;
+         if (!Bh || this.selectionRange.eq(Bh)) return !1;
+         let xh = Dh(this.dom, Bh);
+         return xh && !this.selectionChanged && hh.inputState.lastFocusTime > Date.now() - 200 && hh.inputState.lastTouchTime < Date.now() - 300 && function(hh, bh) {
+           let Bh = bh.focusNode,
+             xh = bh.focusOffset;
+           if (!Bh || bh.anchorNode != Bh || bh.anchorOffset != xh) return !1;
+           for (xh = Math.min(xh, rh(Bh));;)
```

#### 379. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9602-L9605` → after: `L11054-L11059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11054-L11059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11054-L11059) · [Before (L9602-L9605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9602-L9605)

```diff
-               gZ = "" + parseInt(gZ, 8), IZ |= 32;
-               const ZZ = 41 === NZ,
-                 fZ = (ZZ ? "-" : "") + "0o" + (+gZ).toString(8);
-               return ZZ && aZ--, bZ(dy.Octal_literals_are_not_allowed_Use_the_syntax_0, aZ, GZ - aZ, fZ), 9
+               if (1 != Bh.nodeType) return !1;
+               let hh = Bh.childNodes[xh - 1];
+               "false" == hh.contentEditable ? xh-- : (Bh = hh, xh = rh(Bh))
+             } else {
+               if (Bh == hh) return !0;
+               xh = Gh(Bh), Bh = Bh.parentNode
```

#### 380. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9607-L9640` → after: `L11061-L11080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11061-L11080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11061-L11080) · [Before (L9607-L9640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9607-L9640)

```diff
-             ZZ = "0"
-           } else IZ |= 8192, ZZ = "" + +gZ;
-           else ZZ = AZ();
-           46 === JZ(GZ) && (GZ++, fZ = AZ());
-           let sZ, pZ = GZ;
-           if (69 === JZ(GZ) || 101 === JZ(GZ)) {
-             GZ++, IZ |= 16, 43 !== JZ(GZ) && 45 !== JZ(GZ) || GZ++;
-             const ZZ = GZ,
-               fZ = AZ();
-             fZ ? (QZ = vZ.substring(pZ, ZZ) + fZ, pZ = GZ) : bZ(dy.Digit_expected)
-           }
-           if (512 & IZ ? (sZ = ZZ, fZ && (sZ += "." + fZ), QZ && (sZ += QZ)) : sZ = vZ.substring(aZ, pZ), 8192 & IZ) return bZ(dy.Decimals_with_leading_zeros_are_not_allowed, aZ, pZ - aZ), gZ = "" + +sZ, 9;
-           if (void 0 !== fZ || 16 & IZ) return SZ(aZ, void 0 === fZ && !!(16 & IZ)), gZ = "" + +sZ, 9;
-           {
-             gZ = sZ;
-             const ZZ = VZ();
- ... (18 more removed lines; see GitHub link above)
+         }(this.dom, Bh) ? (this.view.inputState.lastFocusTime = 0, hh.docView.updateSelection(), !1) : (this.selectionRange.setRange(Bh), xh && (this.selectionChanged = !0), !0)
+       }
+       setSelectionRange(hh, bh) {
+         this.selectionRange.set(hh.node, hh.offset, bh.node, bh.offset), this.selectionChanged = !1
+       }
+       clearSelectionRange() {
+         this.selectionRange.set(null, 0, null, 0)
+       }
+       listenForScroll() {
+         this.parentCheck = -1;
+         let hh = 0,
+           bh = null;
+         for (let Bh = this.dom; Bh;)
+           if (1 == Bh.nodeType) !bh && hh < this.scrollTargets.length && this.scrollTargets[hh] == Bh ? hh++ : bh || (bh = this.scrollTargets.slice(0, hh)), bh && bh.push(Bh), Bh = Bh.assignedSlot || Bh.parentNode;
+           else {
+             if (11 != Bh.nodeType) break;
+ ... (4 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9642-L9644` → after: `L11082-L11088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11082-L11088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11082-L11088) · [Before (L9642-L9644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9642-L9644)

```diff
- 
-         function eZ(ZZ, fZ) {
-           return MZ(ZZ, !0, fZ)
+       }
+       ignore(hh) {
+         if (!this.active) return hh();
+         try {
+           return this.stop(), hh()
+         } finally {
+           this.start(), this.clear()
```

#### 382. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9646-L9657` → after: `L11090-L11106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11090-L11106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11090-L11106) · [Before (L9646-L9657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9646-L9657)

```diff
- 
-         function MZ(ZZ, fZ, QZ) {
-           let aZ = [],
-             sZ = !1,
-             pZ = !1;
-           for (; aZ.length < ZZ || fZ;) {
-             let ZZ = JZ(GZ);
-             if (QZ && 95 === ZZ) IZ |= 512, sZ ? (sZ = !1, pZ = !0) : bZ(pZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ++;
-             else {
-               if (sZ = QZ, ZZ >= 65 && ZZ <= 70) ZZ += 32;
-               else if (!(ZZ >= 48 && ZZ <= 57 || ZZ >= 97 && ZZ <= 102)) break;
-               aZ.push(ZZ), GZ++, pZ = !1
+       }
+       start() {
+         this.active || (this.observer.observe(this.dom, mV), wV && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
+       }
+       stop() {
+         this.active && (this.active = !1, this.observer.disconnect(), wV && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
+       }
+       clear() {
+         this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
+       }
+       delayAndroidKey(hh, bh) {
+         var Bh;
+         if (!this.delayedAndroidKey) {
+           let hh = () => {
+             let hh = this.delayedAndroidKey;
+             if (hh) {
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9659-L9660` → after: `L11108-L11109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11108-L11109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11108-L11109) · [Before (L9659-L9660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9659-L9660)

```diff
-           }
-           return aZ.length < ZZ && (aZ = []), 95 === JZ(GZ - 1) && bZ(dy.Numeric_separators_are_not_allowed_here, GZ - 1, 1), String.fromCharCode(...aZ)
+           };
+           this.flushingAndroidKey = this.view.win.requestAnimationFrame(hh)
```

#### 384. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9662-L9686` → after: `L11111-L11143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11111-L11143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11111-L11143) · [Before (L9662-L9686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9662-L9686)

```diff
- 
-         function XZ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const fZ = JZ(GZ);
-           let QZ = "",
-             aZ = ++GZ;
-           for (;;) {
-             if (GZ >= pZ) {
-               QZ += vZ.substring(aZ, GZ), IZ |= 4, bZ(dy.Unterminated_string_literal);
-               break
-             }
-             const sZ = JZ(GZ);
-             if (sZ === fZ) {
-               QZ += vZ.substring(aZ, GZ), GZ++;
-               break
-             }
- ... (9 more removed lines; see GitHub link above)
+         this.delayedAndroidKey && "Enter" != hh || (this.delayedAndroidKey = {
+           key: hh,
+           keyCode: bh,
+           force: this.lastChange < Date.now() - 50 || !!(null === (Bh = this.delayedAndroidKey) || void 0 === Bh ? void 0 : Bh.force)
+         })
+       }
+       clearDelayedAndroidKey() {
+         this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
+       }
+       flushSoon() {
+         this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
+           this.delayedFlush = -1, this.flush()
+         })))
+       }
+       forceFlush() {
+         this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
+ ... (17 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9688-L9709` → after: `L11145-L11148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11145-L11148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11145-L11148) · [Before (L9688-L9709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9688-L9709)

```diff
- 
-         function dZ(ZZ) {
-           const fZ = 96 === JZ(GZ);
-           let QZ, aZ = ++GZ,
-             sZ = "";
-           for (;;) {
-             if (GZ >= pZ) {
-               sZ += vZ.substring(aZ, GZ), IZ |= 4, bZ(dy.Unterminated_template_literal), QZ = fZ ? 15 : 18;
-               break
-             }
-             const yZ = JZ(GZ);
-             if (96 === yZ) {
-               sZ += vZ.substring(aZ, GZ), GZ++, QZ = fZ ? 15 : 18;
-               break
-             }
-             if (36 === yZ && GZ + 1 < pZ && 123 === JZ(GZ + 1)) {
- ... (6 more removed lines; see GitHub link above)
+         return {
+           from: bh,
+           to: Bh,
+           typeOver: xh
```

#### 386. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9711-L9782` → after: `L11150-L11183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11150-L11183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11150-L11183) · [Before (L9711-L9782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9711-L9782)

```diff
- 
-         function EZ(fZ) {
-           const QZ = GZ;
-           if (++GZ >= pZ) return bZ(dy.Unexpected_end_of_text), "";
-           const aZ = JZ(GZ);
-           switch (GZ++, aZ) {
-             case 48:
-               if (GZ >= pZ || !vr(JZ(GZ))) return "\0";
-             case 49:
-             case 50:
-             case 51:
-               GZ < pZ && hr(JZ(GZ)) && GZ++;
-             case 52:
-             case 53:
-             case 54:
-             case 55:
- ... (56 more removed lines; see GitHub link above)
+       }
+       readChange() {
+         let {
+           from: hh,
+           to: bh,
+           typeOver: Bh
+         } = this.processRecords(), xh = this.selectionChanged && Dh(this.dom, this.selectionRange);
+         if (hh < 0 && !xh) return null;
+         hh > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
+         let Vh = new Bx(this.view, hh, bh, Bh);
+         return this.view.docView.domChanged = {
+           newSel: Vh.newSel ? Vh.newSel.main : null
+         }, Vh
+       }
+       flush() {
+         let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+ ... (18 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9786-L9803` → after: `L11212-L11264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11212-L11264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11212-L11264) · [Before (L9786-L9803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9786-L9803)

```diff
-         function tZ(ZZ) {
-           const fZ = GZ,
-             QZ = GZ += 3,
-             aZ = eZ(1, !1),
-             sZ = aZ ? parseInt(aZ, 16) : -1;
-           let yZ = !1;
-           return sZ < 0 ? (ZZ && bZ(dy.Hexadecimal_digit_expected), yZ = !0) : sZ > 1114111 && (ZZ && bZ(dy.An_extended_Unicode_escape_value_must_be_between_0x0_and_0x10FFFF_inclusive, QZ, GZ - QZ), yZ = !0), GZ >= pZ ? (ZZ && bZ(dy.Unexpected_end_of_text), yZ = !0) : 125 === JZ( … [truncated]
-         }
- 
-         function iZ() {
-           if (GZ + 5 < pZ && 117 === JZ(GZ + 1)) {
-             const ZZ = GZ;
-             GZ += 2;
-             const fZ = function(ZZ, fZ) {
-               const QZ = MZ(ZZ, !1, fZ);
-               return QZ ? parseInt(QZ, 16) : -1
- ... (2 more removed lines; see GitHub link above)
+     function CV(hh, bh, Bh) {
+       for (; bh;) {
+         let xh = WB.get(bh);
+         if (xh && xh.parent == hh) return xh;
+         let Vh = bh.parentNode;
+         bh = Vh != hh.dom ? Vh : Bh > 0 ? bh.nextSibling : bh.previousSibling
+       }
+       return null
+     }
+ 
+     function iV(hh, bh) {
+       let Bh = bh.startContainer,
+         xh = bh.startOffset,
+         Vh = bh.endContainer,
+         kh = bh.endOffset,
+         Oh = hh.docView.domAtPos(hh.state.selection.main.anchor, 1);
+ ... (37 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9805-L9814` → after: `L11266-L11285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11266-L11285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11266-L11285) · [Before (L9805-L9814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9805-L9814)

```diff
-           return -1
-         }
- 
-         function HZ() {
-           if (117 === oZ(GZ + 1) && 123 === oZ(GZ + 2)) {
-             const ZZ = GZ;
-             GZ += 3;
-             const fZ = eZ(1, !1),
-               QZ = fZ ? parseInt(fZ, 16) : -1;
-             return GZ = ZZ, QZ
+           let oh = {
+             from: nh.from + vh,
+             to: nh.toA + vh,
+             insert: xh.C.of(Bh.text.slice(nh.from, nh.toB).split("\n"))
+           };
+           if ((ih.mac || ih.android) && oh.from == Oh - 1 && /^\. ?$/.test(Bh.text) && "off" == hh.contentDOM.getAttribute("autocorrect") && (oh = {
+               from: vh,
+               to: Zh,
+               insert: xh.C.of([Bh.text.replace(".", " ")])
+             }), this.pendingContextChange = oh, !hh.state.readOnly) {
+             let bh = this.to - this.from + (oh.to - oh.from + oh.insert.length);
+             kx(hh, oh, xh.j.single(this.toEditorPos(Bh.selectionStart, bh), this.toEditorPos(Bh.selectionEnd, bh)))
+           }
+           this.pendingContextChange && (this.revertPending(hh.state), this.setSelection(hh.state)), oh.from < oh.to && !oh.insert.length && hh.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(bh.text.slice(Math.max(0, Bh.updateRangeStart - 1), Math.min(bh.text.l … [truncated]
+         }, this.handlers.characterboundsupdate = Bh => {
+           let xh = [],
+ ... (4 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9816-L9829` → after: `L11287-L11302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11287-L11302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11287-L11302) · [Before (L9816-L9829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9816-L9829)

```diff
-           return -1
-         }
- 
-         function PZ() {
-           let fZ = "",
-             QZ = GZ;
-           for (; GZ < pZ;) {
-             let aZ = oZ(GZ);
-             if (Ur(aZ, ZZ)) GZ += Yr(aZ);
-             else {
-               if (92 !== aZ) break;
-               if (aZ = HZ(), aZ >= 0 && Ur(aZ, ZZ)) {
-                 fZ += tZ(!0), QZ = GZ;
-                 continue
+           bh.updateCharacterBounds(Bh.rangeStart, xh)
+         }, this.handlers.textformatupdate = bh => {
+           let Bh = [];
+           for (let hh of bh.getTextFormats()) {
+             let bh = hh.underlineStyle,
+               xh = hh.underlineThickness;
+             if (!/none/i.test(bh) && !/none/i.test(xh)) {
+               let Vh = this.toEditorPos(hh.rangeStart),
+                 kh = this.toEditorPos(hh.rangeEnd);
+               if (Vh < kh) {
+                 let hh = `text-decoration: underline ${/^[a-z]/.test(bh)?bh+" ":"Dashed"==bh?"dashed ":"Squiggle"==bh?"wavy ":""}${/thin/i.test(xh)?1:2}px`;
+                 Bh.push(Sh.mark({
+                   attributes: {
+                     style: hh
+                   }
+                 }).range(Vh, kh))
```

#### 390. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9835-L9845` → after: `L11306-L11316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11306-L11316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11306-L11316) · [Before (L9835-L9845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9835-L9845)

```diff
-           return fZ += vZ.substring(QZ, GZ), fZ
-         }
- 
-         function UZ() {
-           const ZZ = gZ.length;
-           if (ZZ >= 2 && ZZ <= 12) {
-             const ZZ = gZ.charCodeAt(0);
-             if (ZZ >= 97 && ZZ <= 122) {
-               const ZZ = Hy.get(gZ);
-               if (void 0 !== ZZ) return NZ = ZZ
-             }
+           hh.dispatch({
+             effects: Gb.of(Sh.set(Bh))
+           })
+         }, this.handlers.compositionstart = () => {
+           hh.inputState.composing < 0 && (hh.inputState.composing = 0, hh.inputState.compositionFirstChange = !0)
+         }, this.handlers.compositionend = () => {
+           if (hh.inputState.composing = -1, hh.inputState.compositionFirstChange = null, this.composing) {
+             let {
+               drifted: bh
+             } = this.composing;
+             this.composing = null, bh && this.reset(hh.state)
```

#### 391. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9847-L9859` → after: `L11318-L11324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11318-L11324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11318-L11324) · [Before (L9847-L9859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9847-L9859)

```diff
-           return NZ = 80
-         }
- 
-         function kZ(ZZ) {
-           let fZ = "",
-             QZ = !1,
-             aZ = !1;
-           for (;;) {
-             const sZ = JZ(GZ);
-             if (95 !== sZ) {
-               if (QZ = !0, !vr(sZ) || sZ - 48 >= ZZ) break;
-               fZ += vZ[GZ], GZ++, aZ = !1
-             } else IZ |= 512, QZ ? (QZ = !1, aZ = !0) : bZ(aZ ? dy.Multiple_consecutive_numeric_separators_are_not_permitted : dy.Numeric_separators_are_not_allowed_here, GZ, 1), GZ++
+         };
+         for (let Bh in this.handlers) bh.addEventListener(Bh, this.handlers[Bh]);
+         this.measureReq = {
+           read: hh => {
+             this.editContext.updateControlBounds(hh.contentDOM.getBoundingClientRect());
+             let bh = zh(hh.root);
+             bh && bh.rangeCount && this.editContext.updateSelectionBounds(bh.getRangeAt(0).getBoundingClientRect())
```

#### 392. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9863-L9868` → after: `L11327-L11337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11327-L11337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11327-L11337) · [Before (L9863-L9868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9863-L9868)

```diff
- 
-         function VZ() {
-           if (110 === JZ(GZ)) return gZ += "n", 384 & IZ && (gZ = WS(gZ) + "n"), GZ++, 10;
-           {
-             const ZZ = 128 & IZ ? parseInt(gZ.slice(2), 2) : 256 & IZ ? parseInt(gZ.slice(2), 8) : +gZ;
-             return gZ = "" + ZZ, 9
+       }
+       applyEdits(hh) {
+         let bh = 0,
+           Bh = !1,
+           xh = this.pendingContextChange;
+         return hh.changes.iterChanges(((Vh, kh, Oh, vh, Zh) => {
+           if (Bh) return;
+           let Rh = Zh.length - (kh - Vh);
+           if (xh && kh >= xh.to) {
+             if (xh.from == Vh && xh.to == kh && xh.insert.eq(Zh)) return xh = this.pendingContextChange = null, bh += Rh, void(this.to += Rh);
+             xh = null, this.revertPending(hh.state)
```

#### 393. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L9870-L10124` → after: `L11339-L11342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11339-L11342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11339-L11342) · [Before (L9870-L10124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L9870-L10124)

```diff
-         }
- 
-         function DZ() {
-           for (yZ = GZ, IZ = 0;;) {
-             if (rZ = GZ, GZ >= pZ) return NZ = 1;
-             const aZ = oZ(GZ);
-             if (0 === GZ && 35 === aZ && Wr(vZ, GZ)) {
-               if (GZ = Sr(vZ, GZ), fZ) continue;
-               return NZ = 6
-             }
-             switch (aZ) {
-               case 10:
-               case 13:
-                 if (IZ |= 1, fZ) {
-                   GZ++;
-                   continue
- ... (239 more removed lines; see GitHub link above)
+           if (Vh += bh, (kh += bh) <= this.from) this.from += Rh, this.to += Rh;
+           else if (Vh < this.to) {
+             if (Vh < this.from || kh > this.to || this.to - this.from + Zh.length > 3e4) return void(Bh = !0);
+             this.editContext.updateText(this.toContextPos(Vh), this.toContextPos(kh), Zh.toString()), this.to += Rh
```

#### 394. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10126-L10229` → after: `L11344-L11345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11344-L11345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11344-L11345) · [Before (L10126-L10229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10126-L10229)

```diff
-           return gZ = vZ.substring(yZ, GZ), -1 === QZ ? 13 : 12
-         }
- 
-         function mZ() {
-           switch (yZ = GZ, JZ(GZ)) {
-             case 34:
-             case 39:
-               return gZ = XZ(!0), NZ = 11;
-             default:
-               return DZ()
-           }
-         }
- 
-         function lZ() {
-           if (yZ = rZ = GZ, IZ = 0, GZ >= pZ) return NZ = 1;
-           const fZ = oZ(GZ);
- ... (88 more removed lines; see GitHub link above)
+           bh += Rh
+         })), xh && !Bh && this.revertPending(hh.state), !Bh
```

#### 395. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10231-L10233` → after: `L11347-L11350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11347-L11350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11347-L11350) · [Before (L10231-L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10231-L10233)

```diff
- 
-       function Dr(ZZ, fZ) {
-         return ZZ.codePointAt(fZ)
+       update(hh) {
+         let bh = this.pendingContextChange,
+           Bh = hh.startState.selection.main;
+         this.composing && (this.composing.drifted || !hh.changes.touchesRange(Bh.from, Bh.to) && hh.transactions.some((hh => !hh.isUserEvent("input.type") && hh.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = hh.changes.mapP … [truncated]
```

#### 396. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10235-L10237` → after: `L11352-L11356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11352-L11356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11352-L11356) · [Before (L10235-L10237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10235-L10237)

```diff
- 
-       function Yr(ZZ) {
-         return ZZ >= 65536 ? 2 : -1 === ZZ ? 0 : 1
+       resetRange(hh) {
+         let {
+           head: bh
+         } = hh.selection.main;
+         this.from = Math.max(0, bh - 1e4), this.to = Math.min(hh.doc.length, bh + 1e4)
```

#### 397. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10239-L10247` → after: `L11358-L11359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11358-L11359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11358-L11359) · [Before (L10239-L10247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10239-L10247)

```diff
-       var Or = String.fromCodePoint ? ZZ => String.fromCodePoint(ZZ) : function(ZZ) {
-         if (oa.assert(0 <= ZZ && ZZ <= 1114111), ZZ <= 65535) return String.fromCharCode(ZZ);
-         const fZ = Math.floor((ZZ - 65536) / 1024) + 55296,
-           QZ = (ZZ - 65536) % 1024 + 56320;
-         return String.fromCharCode(fZ, QZ)
-       };
- 
-       function Fr(ZZ) {
-         return Or(ZZ)
+       reset(hh) {
+         this.resetRange(hh), this.editContext.updateText(0, this.editContext.text.length, hh.doc.sliceString(this.from, this.to)), this.setSelection(hh)
```

#### 398. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10249-L10266` → after: `L11361-L11363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11361-L11363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11361-L11363) · [Before (L10249-L10266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10249-L10266)

```diff
-       var Tr = new Map(Object.entries({
-           General_Category: "General_Category",
-           gc: "General_Category",
-           Script: "Script",
-           sc: "Script",
-           Script_Extensions: "Script_Extensions",
-           scx: "Script_Extensions"
-         })),
-         Rr = new Set(["ASCII", "ASCII_Hex_Digit", "AHex", "Alphabetic", "Alpha", "Any", "Assigned", "Bidi_Control", "Bidi_C", "Bidi_Mirrored", "Bidi_M", "Case_Ignorable", "CI", "Cased", "Changes_When_Casefolded", "CWCF", "Changes_When_Casemapped", "CWCM", "Changes_When_Lowercased … [truncated]
-         mr = new Set(["Basic_Emoji", "Emoji_Keycap_Sequence", "RGI_Emoji_Modifier_Sequence", "RGI_Emoji_Flag_Sequence", "RGI_Emoji_Tag_Sequence", "RGI_Emoji_ZWJ_Sequence", "RGI_Emoji"]),
-         lr = {
-           General_Category: new Set(["C", "Other", "Cc", "Control", "cntrl", "Cf", "Format", "Cn", "Unassigned", "Co", "Private_Use", "Cs", "Surrogate", "L", "Letter", "LC", "Cased_Letter", "Ll", "Lowercase_Letter", "Lm", "Modifier_Letter", "Lo", "Other_Letter", "Lt", "Titlecase_ … [truncated]
-           Script: new Set(["Adlm", "Adlam", "Aghb", "Caucasian_Albanian", "Ahom", "Arab", "Arabic", "Armi", "Imperial_Aramaic", "Armn", "Armenian", "Avst", "Avestan", "Bali", "Balinese", "Bamu", "Bamum", "Bass", "Bassa_Vah", "Batk", "Batak", "Beng", "Bengali", "Bhks", "Bhaiksuki" … [truncated]
-           Script_Extensions: void 0
-         };
- 
- ... (2 more removed lines; see GitHub link above)
+       revertPending(hh) {
+         let bh = this.pendingContextChange;
+         this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(bh.from), this.toContextPos(bh.from + bh.insert.length), hh.doc.sliceString(bh.from, bh.to))
```

#### 399. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10268-L10270` → after: `L11365-L11369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11365-L11369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11365-L11369) · [Before (L10268-L10270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10268-L10270)

```diff
- 
-       function wr(ZZ) {
-         return af(ZZ, rA, CA)
+       setSelection(hh) {
+         let {
+           main: bh
+         } = hh.selection, Bh = this.toContextPos(Math.max(this.from, Math.min(this.to, bh.anchor))), xh = this.toContextPos(bh.head);
+         this.editContext.selectionStart == Bh && this.editContext.selectionEnd == xh || this.editContext.updateSelection(Bh, xh)
```

#### 400. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10272-L10304` → after: `L11371-L11375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11371-L11375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11371-L11375) · [Before (L10272-L10304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10272-L10304)

```diff
-       lr.Script_Extensions = lr.Script;
-       var jr = new Map([
-         [99, "lib.esnext.full.d.ts"],
-         [11, "lib.es2024.full.d.ts"],
-         [10, "lib.es2023.full.d.ts"],
-         [9, "lib.es2022.full.d.ts"],
-         [8, "lib.es2021.full.d.ts"],
-         [7, "lib.es2020.full.d.ts"],
-         [6, "lib.es2019.full.d.ts"],
-         [5, "lib.es2018.full.d.ts"],
-         [4, "lib.es2017.full.d.ts"],
-         [3, "lib.es2016.full.d.ts"],
-         [2, "lib.es6.d.ts"]
-       ]);
- 
-       function Br(ZZ) {
- ... (17 more removed lines; see GitHub link above)
+       rangeIsValid(hh) {
+         let {
+           head: bh
+         } = hh.selection.main;
+         return !(this.from > 0 && bh - this.from < 500 || this.to < hh.doc.length && this.to - bh < 500 || this.to - this.from > 3e4)
```

#### 401. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10306-L10308` → after: `L11377-L11381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11377-L11381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11377-L11381) · [Before (L10306-L10308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10306-L10308)

```diff
- 
-       function ZN(ZZ) {
-         return ZZ.start + ZZ.length
+       toEditorPos(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
+         hh = Math.min(hh, bh);
+         let Bh = this.composing;
+         return Bh && Bh.drifted ? Bh.editorBase + (hh - Bh.contextBase) : hh + this.from
```

#### 402. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10310-L10312` → after: `L11383-L11385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11383-L11385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11383-L11385) · [Before (L10310-L10312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10310-L10312)

```diff
- 
-       function fN(ZZ) {
-         return 0 === ZZ.length
+       toContextPos(hh) {
+         let bh = this.composing;
+         return bh && bh.drifted ? bh.contextBase + (hh - bh.editorBase) : hh - this.from
```

#### 403. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10314-L10316` → after: `L11387-L11388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11387-L11388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11387-L11388) · [Before (L10314-L10316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10314-L10316)

```diff
- 
-       function QN(ZZ, fZ) {
-         return fZ >= ZZ.start && fZ < ZN(ZZ)
+       destroy() {
+         for (let hh in this.handlers) this.editContext.removeEventListener(hh, this.handlers[hh])
```

#### 404. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10318-L10320` → after: `L11390-L11393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11390-L11393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11390-L11393) · [Before (L10318-L10320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10318-L10320)

```diff
- 
-       function aN(ZZ, fZ) {
-         return fZ >= ZZ.pos && fZ <= ZZ.end
+     }
+     class QV {
+       get state() {
+         return this.viewState.state
```

#### 405. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10322-L10324` → after: `L11395-L11396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11395-L11396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11395-L11396) · [Before (L10322-L10324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10322-L10324)

```diff
- 
-       function sN(ZZ, fZ) {
-         return fZ.start >= ZZ.start && ZN(fZ) <= ZN(ZZ)
+       get viewport() {
+         return this.viewState.viewport
```

#### 406. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10326-L10328` → after: `L11398-L11399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11398-L11399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11398-L11399) · [Before (L10326-L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10326-L10328)

```diff
- 
-       function GN(ZZ, fZ) {
-         return fZ.pos >= ZZ.start && fZ.end <= ZN(ZZ)
+       get HBh() {
+         return this.viewState.HBh
```

#### 407. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10330-L10332` → after: `L11401-L11402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11401-L11402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11401-L11402) · [Before (L10330-L10332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10330-L10332)

```diff
- 
-       function pN(ZZ, fZ) {
-         return fZ.start >= ZZ.pos && ZN(fZ) <= ZZ.end
+       get inView() {
+         return this.viewState.inView
```

#### 408. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10334-L10336` → after: `L11404-L11405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11404-L11405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11404-L11405) · [Before (L10334-L10336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10334-L10336)

```diff
- 
-       function yN(ZZ, fZ) {
-         return void 0 !== rN(ZZ, fZ)
+       get composing() {
+         return !!this.inputState && this.inputState.composing > 0
```

#### 409. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10338-L10341` → after: `L11407-L11408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11407-L11408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11407-L11408) · [Before (L10338-L10341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10338-L10341)

```diff
- 
-       function rN(ZZ, fZ) {
-         const QZ = vN(ZZ, fZ);
-         return QZ && 0 === QZ.length ? void 0 : QZ
+       get compositionStarted() {
+         return !!this.inputState && this.inputState.composing >= 0
```

#### 410. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10343-L10345` → after: `L11410-L11411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11410-L11411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11410-L11411) · [Before (L10343-L10345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10343-L10345)

```diff
- 
-       function NN(ZZ, fZ) {
-         return IN(ZZ.start, ZZ.length, fZ.start, fZ.length)
+       get root() {
+         return this._root
```

#### 411. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10347-L10349` → after: `L11413-L11414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11413-L11414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11413-L11414) · [Before (L10347-L10349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10347-L10349)

```diff
- 
-       function gN(ZZ, fZ, QZ) {
-         return IN(ZZ.start, ZZ.length, fZ, QZ)
+       get win() {
+         return this.dom.ownerDocument.defaultView || window
```

#### 412. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10351-L10353` → after: `L11416-L11433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11416-L11433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11416-L11433) · [Before (L10351-L10353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10351-L10353)

```diff
- 
-       function IN(ZZ, fZ, QZ, aZ) {
-         return QZ <= ZZ + fZ && QZ + aZ >= ZZ
+       constructor() {
+         let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         var bh;
+         this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollD … [truncated]
+         let {
+           dispatch: Bh
+         } = hh;
+         this.dispatchTransactions = hh.dispatchTransactions || Bh && (hh => hh.forEach((hh => Bh(hh, this)))) || (hh => this.update(hh)), this.dispatch = this.dispatch.bind(this), this._root = hh.root || function(hh) {
+           for (; hh;) {
+             if (hh && (9 == hh.nodeType || 11 == hh.nodeType && hh.host)) return hh;
+             hh = hh.assignedSlot || hh.parentNode
+           }
+           return null
+         }(hh.parent) || document, this.viewState = new xV(this, hh.state || xh.k.create(hh)), hh.scrollTo && hh.scrollTo.is(eb) && (this.viewState.scrollTarget = hh.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Ub).map((hh => new Mb(hh)));
+         for (let xh of this.plugins) xh.update(this);
+         this.observer = new lV(this), this.inputState = new Zx(this), this.inputState.ensureHandlers(this.plugins), this.docView = new FB(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (bh = document.fonts) || void 0 === bh ? … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 413. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10355-L10357` → after: `L11435-L11438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11435-L11438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11435-L11438) · [Before (L10355-L10357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10355-L10357)

```diff
- 
-       function CN(ZZ, fZ) {
-         return fZ <= ZN(ZZ) && fZ >= ZZ.start
+       dispatch() {
+         for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
+         let Vh = 1 == bh.length && bh[0] instanceof xh.F ? bh : 1 == bh.length && Array.isArray(bh[0]) ? bh[0] : [this.state.update(...bh)];
+         this.dispatchTransactions(Vh, this)
```

#### 414. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10359-L10361` → after: `L11440-L11484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11440-L11484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11440-L11484) · [Before (L10359-L10361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10359-L10361)

```diff
- 
-       function KN(ZZ, fZ) {
-         return gN(fZ, ZZ.pos, ZZ.end - ZZ.pos)
+       update(hh) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
+         let bh, Bh = !1,
+           Vh = !1,
+           kh = this.state;
+         for (let xh of hh) {
+           if (xh.startState != kh) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
+           kh = xh.state
+         }
+         if (this.destroyed) return void(this.viewState.state = kh);
+         let Oh = this.hasFocus,
+           vh = 0,
+           Zh = null;
+         hh.some((hh => hh.annotation(Ix))) ? (this.inputState.notifiedFocused = Oh, vh = 1) : Oh != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Oh, Zh = Jx(kh, Oh), Zh || (vh = 1));
+         let Rh = this.observer.delayedAndroidKey,
+           nh = null;
+ ... (29 more added lines; see GitHub link above)
```

#### 415. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10363-L10367` → after: `L11486-L11499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11486-L11499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11486-L11499) · [Before (L10363-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10363-L10367)

```diff
- 
-       function vN(ZZ, fZ) {
-         const QZ = Math.max(ZZ.start, fZ.start),
-           aZ = Math.min(ZN(ZZ), ZN(fZ));
-         return QZ <= aZ ? zN(QZ, aZ) : void 0
+       setState(hh) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
+         if (this.destroyed) return void(this.viewState.state = hh);
+         this.updateState = 2;
+         let bh = this.hasFocus;
+         try {
+           for (let hh of this.plugins) hh.destroy(this);
+           this.viewState = new xV(this, hh), this.plugins = hh.facet(Ub).map((hh => new Mb(hh))), this.pluginMap.clear();
+           for (let hh of this.plugins) hh.update(this);
+           this.docView.destroy(), this.docView = new FB(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
+         } finally {
+           this.updateState = 0
+         }
+         bh && this.focus(), this.requestMeasure()
```

#### 416. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10369-L10378` → after: `L11501-L11527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11501-L11527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11501-L11527) · [Before (L10369-L10378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10369-L10378)

```diff
- 
-       function uN(ZZ) {
-         ZZ = ZZ.filter((ZZ => ZZ.length > 0)).sort(((ZZ, fZ) => ZZ.start !== fZ.start ? ZZ.start - fZ.start : ZZ.length - fZ.length));
-         const fZ = [];
-         let QZ = 0;
-         for (; QZ < ZZ.length;) {
-           let aZ = ZZ[QZ],
-             sZ = QZ + 1;
-           for (; sZ < ZZ.length && NN(aZ, ZZ[sZ]);) {
-             aZ = zN(Math.min(aZ.start, ZZ[sZ].start), Math.max(ZN(aZ), ZN(ZZ[sZ]))), sZ++
+       updatePlugins(hh) {
+         let bh = hh.startState.facet(Ub),
+           Bh = hh.state.facet(Ub);
+         if (bh != Bh) {
+           let xh = [];
+           for (let Vh of Bh) {
+             let Bh = bh.indexOf(Vh);
+             if (Bh < 0) xh.push(new Mb(Vh));
+             else {
+               let bh = this.plugins[Bh];
+               bh.mustUpdate = hh, xh.push(bh)
+             }
+           }
+           for (let bh of this.plugins) bh.mustUpdate != hh && bh.destroy(this);
+           this.plugins = xh, this.pluginMap.clear()
+         } else
+ ... (11 more added lines; see GitHub link above)
```

#### 417. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10384-L10390` → after: `L11531-L11594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11531-L11594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11531-L11594) · [Before (L10384-L10390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10384-L10390)

```diff
- 
-       function qN(ZZ, fZ) {
-         if (ZZ < 0) throw new Error("start < 0");
-         if (fZ < 0) throw new Error("length < 0");
-         return {
-           start: ZZ,
-           length: fZ
+       measure() {
+         let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.destroyed) return;
+         if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
+         this.measureScheduled = 0, hh && this.observer.forceFlush();
+         let bh = null,
+           Bh = this.viewState.scrollParent,
+           xh = this.viewState.getScrollOffset(),
+           {
+             scrollAnchorPos: Vh,
+             scrollAnchorHeight: kh
+           } = this.viewState;
+         Math.abs(xh - this.viewState.scrollOffset) > 1 && (kh = -1), this.viewState.scrollAnchorHeight = -1;
+         try {
+           for (let hh = 0;; hh++) {
+             if (kh < 0)
+ ... (48 more added lines; see GitHub link above)
```

#### 418. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10393-L10395` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11599-L11600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11599-L11600) · [Before (L10393-L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10393-L10395)

```diff
- 
-       function zN(ZZ, fZ) {
-         return qN(ZZ, fZ - ZZ)
+       get themeClasses() {
+         return TV + " " + (this.state.facet(WV) ? tV : HV) + " " + this.state.facet(oV)
```

#### 419. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10397-L10399` → after: `L11602-L11624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11602-L11624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11602-L11624) · [Before (L10397-L10399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10397-L10399)

```diff
- 
-       function hN(ZZ) {
-         return qN(ZZ.span.start, ZZ.newLength)
+       updateAttrs() {
+         let hh = IV(this, Eb, {
+             class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
+           }),
+           bh = {
+             spellcheck: "false",
+             autocorrect: "off",
+             autocapitalize: "off",
+             writingsuggestions: "false",
+             translate: "no",
+             contenteditable: this.state.facet(Pb) ? "true" : "false",
+             class: "cm-content",
+             style: `${ih.tabSize}: ${this.state.tabSize}`,
+             role: "textbox",
+             "aria-multiline": "true"
+           };
+ ... (7 more added lines; see GitHub link above)
```

#### 420. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10401-L10403` → after: `L11626-L11632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11626-L11632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11626-L11632) · [Before (L10401-L10403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10401-L10403)

```diff
- 
-       function oN(ZZ) {
-         return fN(ZZ.span) && 0 === ZZ.newLength
+       showAnnouncements(hh) {
+         let bh = !0;
+         for (let Bh of hh)
+           for (let hh of Bh.effects)
+             if (hh.is(QV.announce)) {
+               bh && (this.announceDOM.textContent = ""), bh = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = hh.value
+             }
```

#### 421. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10405-L10411` → after: `L11634-L11639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11634-L11639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11634-L11639) · [Before (L10405-L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10405-L10411)

```diff
- 
-       function nN(ZZ, fZ) {
-         if (fZ < 0) throw new Error("newLength < 0");
-         return {
-           span: ZZ,
-           newLength: fZ
-         }
+       mountStyles() {
+         this.styleModules = this.state.facet(ZB);
+         let hh = this.state.facet(QV.cspNonce);
+         Vh.c.mount(this.root, this.styleModules.concat(KV).reverse(), hh ? {
+           nonce: hh
+         } : void 0)
```

#### 422. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10413-L10430` → after: `L11641-L11651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11641-L11651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11641-L11651) · [Before (L10413-L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10413-L10430)

```diff
-       var JN = nN(qN(0, 0), 0);
- 
-       function cN(ZZ) {
-         if (0 === ZZ.length) return JN;
-         if (1 === ZZ.length) return ZZ[0];
-         const fZ = ZZ[0];
-         let QZ = fZ.span.start,
-           aZ = ZN(fZ.span),
-           sZ = QZ + fZ.newLength;
-         for (let GZ = 1; GZ < ZZ.length; GZ++) {
-           const fZ = ZZ[GZ],
-             pZ = QZ,
-             yZ = aZ,
-             rZ = sZ,
-             NZ = fZ.span.start,
-             gZ = ZN(fZ.span),
- ... (2 more removed lines; see GitHub link above)
+       readMeasured() {
+         if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
+         0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
+       }
+       requestMeasure(hh) {
+         if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), hh) {
+           if (this.measureRequests.indexOf(hh) > -1) return;
+           if (null != hh.key)
+             for (let bh = 0; bh < this.measureRequests.length; bh++)
+               if (this.measureRequests[bh].key === hh.key) return void(this.measureRequests[bh] = hh);
+           this.measureRequests.push(hh)
```

#### 423. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10434-L10438` → after: `L11654-L11656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11654-L11656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11654-L11656) · [Before (L10434-L10438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10434-L10438)

```diff
- 
-       function bN(ZZ) {
-         if (ZZ && 169 === ZZ.kind)
-           for (let fZ = ZZ; fZ; fZ = fZ.parent)
-             if (EI(fZ) || DI(fZ) || 265 === fZ.kind) return fZ
+       plugin(hh) {
+         let bh = this.pluginMap.get(hh);
+         return (void 0 === bh || bh && bh.plugin != hh) && this.pluginMap.set(hh, bh = this.plugins.find((bh => bh.plugin == hh)) || null), bh && bh.update(this).value
```

#### 424. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10440-L10442` → after: `L11658-L11659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11658-L11659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11658-L11659) · [Before (L10440-L10442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10440-L10442)

```diff
- 
-       function AN(ZZ, fZ) {
-         return OX(ZZ) && LJ(ZZ, 31) && 177 === fZ.kind
+       get documentTop() {
+         return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
```

#### 425. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10444-L10446` → after: `L11661-L11665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11661-L11665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11661-L11665) · [Before (L10444-L10446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10444-L10446)

```diff
- 
-       function WN(ZZ) {
-         return !!BI(ZZ) && oZ(ZZ.elements, SN)
+       get documentPadding() {
+         return {
+           top: this.viewState.paddingTop,
+           bottom: this.viewState.paddingBottom
+         }
```

#### 426. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10448-L10450` → after: `L11667-L11668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11667-L11668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11667-L11668) · [Before (L10448-L10450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10448-L10450)

```diff
- 
-       function SN(ZZ) {
-         return !!aE(ZZ) || WN(ZZ.name)
+       get scaleX() {
+         return this.viewState.scaleX
```

#### 427. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10452-L10456` → after: `L11670-L11671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11670-L11671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11670-L11671) · [Before (L10452-L10456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10452-L10456)

```diff
- 
-       function LN(ZZ) {
-         let fZ = ZZ.parent;
-         for (; Xd(fZ.parent);) fZ = fZ.parent.parent;
-         return fZ.parent
+       get scaleY() {
+         return this.viewState.scaleY
```

#### 428. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10458-L10462` → after: `L11673-L11674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11673-L11674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11673-L11674) · [Before (L10458-L10462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10458-L10462)

```diff
- 
-       function eN(ZZ, fZ) {
-         Xd(ZZ) && (ZZ = LN(ZZ));
-         let QZ = fZ(ZZ);
-         return 261 === ZZ.kind && (ZZ = ZZ.parent), ZZ && 262 === ZZ.kind && (QZ |= fZ(ZZ), ZZ = ZZ.parent), ZZ && 244 === ZZ.kind && (QZ |= fZ(ZZ)), QZ
+       elementAtHeight(hh) {
+         return this.readMeasured(), this.viewState.elementAtHeight(hh)
```

#### 429. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10464-L10466` → after: `L11676-L11677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11676-L11677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11676-L11677) · [Before (L10464-L10466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10464-L10466)

```diff
- 
-       function MN(ZZ) {
-         return eN(ZZ, VJ)
+       lineBlockAtHeight(hh) {
+         return this.readMeasured(), this.viewState.lineBlockAtHeight(hh)
```

#### 430. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10468-L10470` → after: `L11679-L11680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11679-L11680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11679-L11680) · [Before (L10468-L10470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10468-L10470)

```diff
- 
-       function XN(ZZ) {
-         return eN(ZZ, DJ)
+       get viewportLineBlocks() {
+         return this.viewState.viewportLines
```

#### 431. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10472-L10474` → after: `L11682-L11683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11682-L11683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11682-L11683) · [Before (L10472-L10474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10472-L10474)

```diff
- 
-       function dN(ZZ) {
-         return eN(ZZ, EN)
+       lineBlockAt(hh) {
+         return this.viewState.lineBlockAt(hh)
```

#### 432. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10476-L10478` → after: `L11685-L11686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11685-L11686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11685-L11686) · [Before (L10476-L10478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10476-L10478)

```diff
- 
-       function EN(ZZ) {
-         return ZZ.flags
+       get contentHeight() {
+         return this.viewState.contentHeight
```

#### 433. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10480-L10501` → after: `L11688-L11697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11688-L11697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11688-L11697) · [Before (L10480-L10501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10480-L10501)

```diff
-       var tN = ["cs", "de", "es", "fr", "it", "ja", "ko", "pl", "pt-br", "ru", "tr", "zh-cn", "zh-tw"];
- 
-       function iN(ZZ, fZ, QZ) {
-         const aZ = ZZ.toLowerCase(),
-           sZ = /^([a-z]+)(?:[_-]([a-z]+))?$/.exec(aZ);
-         if (!sZ) return void(QZ && QZ.push(aA(dy.Locale_must_be_of_the_form_language_or_language_territory_For_example_0_or_1, "en", "ja-jp")));
-         const GZ = sZ[1],
-           pZ = sZ[2];
- 
-         function yZ(ZZ, QZ, aZ) {
-           let sZ = ay(lp(yy(fZ.getExecutingFilePath())), ZZ);
-           if (QZ && (sZ = sZ + "-" + QZ), sZ = fZ.resolvePath(ay(sZ, "diagnosticMessages.generated.json")), !fZ.fileExists(sZ)) return !1;
-           let GZ = "";
-           try {
-             GZ = fZ.readFile(sZ)
-           } catch {
- ... (6 more removed lines; see GitHub link above)
+       moveByChar(hh, bh, Bh) {
+         return PB(this, hh, eB(this, hh, bh, Bh))
+       }
+       moveByGroup(hh, bh) {
+         return PB(this, hh, eB(this, hh, bh, (bh => function(hh, bh, Bh) {
+           let Vh = hh.state.charCategorizer(bh),
+             kh = Vh(Bh);
+           return hh => {
+             let bh = Vh(hh);
+             return kh == xh.g.Space && (kh = bh), kh == bh
```

#### 434. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10503-L10505` → after: `L11699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11699) · [Before (L10503-L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10503-L10505)

```diff
-           return !0
-         }
-         AZ(tN, aZ) && !yZ(GZ, pZ, QZ) && yZ(GZ, void 0, QZ), kQ(ZZ)
+         }(this, hh.head, bh))))
```

#### 435. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10507-L10524` → after: `L11701-L11705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11701-L11705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11701-L11705) · [Before (L10507-L10524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10507-L10524)

```diff
- 
-       function HN(ZZ, fZ) {
-         if (ZZ)
-           for (; void 0 !== ZZ.original;) ZZ = ZZ.original;
-         return ZZ && fZ ? fZ(ZZ) ? ZZ : void 0 : ZZ
-       }
- 
-       function PN(ZZ, fZ) {
-         for (; ZZ;) {
-           const QZ = fZ(ZZ);
-           if ("quit" === QZ) return;
-           if (QZ) return ZZ;
-           ZZ = ZZ.parent
-         }
-       }
- 
- ... (2 more removed lines; see GitHub link above)
+       visualLineSide(hh, bh) {
+         let Bh = this.bidiSpans(hh),
+           Vh = this.textDirectionAt(hh.from),
+           kh = Bh[bh ? Bh.length - 1 : 0];
+         return xh.j.cursor(kh.side(bh, Vh) + hh.from, kh.forward(!bh, Vh) ? 1 : -1)
```

#### 436. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10526-L10532` → after: `L11707-L11751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11707-L11751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11707-L11751) · [Before (L10526-L10532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10526-L10532)

```diff
- 
-       function kN(ZZ, fZ) {
-         if (void 0 === ZZ || UN(ZZ)) return ZZ;
-         for (ZZ = ZZ.original; ZZ;) {
-           if (UN(ZZ)) return !fZ || fZ(ZZ) ? ZZ : void 0;
-           ZZ = ZZ.original
-         }
+       moveToLineBoundary(hh, bh) {
+         return function(hh, bh, Bh, Vh) {
+           let kh = jB(hh, bh.head, bh.assoc || -1),
+             Oh = Vh && kh.type == Jh.Text && (hh.lineWrapping || kh.widgetLineBreaks) ? hh.coordsAtPos(bh.assoc < 0 && bh.head > kh.from ? bh.head - 1 : bh.head) : null;
+           if (Oh) {
+             let bh = hh.dom.getBoundingClientRect(),
+               Vh = hh.textDirectionAt(kh.from),
+               vh = hh.posAtCoords({
+                 x: Bh == (Vh == Rb.LTR) ? bh.right - 1 : bh.left + 1,
+                 y: (Oh.top + Oh.bottom) / 2
+               });
+             if (null != vh) return xh.j.cursor(vh, Bh ? -1 : 1)
+           }
+           return xh.j.cursor(Bh ? kh.to : kh.from, Bh ? -1 : 1)
+         }(this, hh, bh, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 437. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10534-L10536` → after: `L11753-L11755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11753-L11755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11753-L11755) · [Before (L10534-L10536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10534-L10536)

```diff
- 
-       function VN(ZZ) {
-         return ZZ.length >= 2 && 95 === ZZ.charCodeAt(0) && 95 === ZZ.charCodeAt(1) ? "_" + ZZ : ZZ
+       domAtPos(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         return this.docView.domAtPos(hh, bh)
```

#### 438. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10538-L10541` → after: `L11757-L11759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11757-L11759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11757-L11759) · [Before (L10538-L10541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10538-L10541)

```diff
- 
-       function DN(ZZ) {
-         const fZ = ZZ;
-         return fZ.length >= 3 && 95 === fZ.charCodeAt(0) && 95 === fZ.charCodeAt(1) && 95 === fZ.charCodeAt(2) ? fZ.substr(1) : fZ
+       posAtDOM(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return this.docView.posFromDOM(hh, bh)
```

#### 439. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10543-L10545` → after: `L11761-L11765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11761-L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11761-L11765) · [Before (L10543-L10545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10543-L10545)

```diff
- 
-       function YN(ZZ) {
-         return DN(ZZ.escapedText)
+       posAtCoords(hh) {
+         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this.readMeasured();
+         let Bh = UB(this, hh, bh);
+         return Bh && Bh.pos
```

#### 440. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10547-L10550` → after: `L11767-L11769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11767-L11769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11767-L11769) · [Before (L10547-L10550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10547-L10550)

```diff
- 
-       function ON(ZZ) {
-         const fZ = By(ZZ.escapedText);
-         return fZ ? rQ(fZ, uo) : void 0
+       posAndSideAtCoords(hh) {
+         let bh = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return this.readMeasured(), UB(this, hh, bh)
```

#### 441. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10552-L10554` → after: `L11771-L11778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11771-L11778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11771-L11778) · [Before (L10552-L10554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10552-L10554)

```diff
- 
-       function FN(ZZ) {
-         return ZZ.valueDeclaration && bI(ZZ.valueDeclaration) ? YN(ZZ.valueDeclaration.name) : DN(ZZ.escapedName)
+       coordsAtPos(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.readMeasured();
+         let Bh = this.docView.coordsAt(hh, bh);
+         if (!Bh || Bh.left == Bh.right) return Bh;
+         let xh = this.state.doc.lineAt(hh),
+           Vh = this.bidiSpans(xh);
+         return Uh(Bh, Vh[mb.find(Vh, hh - xh.from, -1, bh)].dir == Rb.LTR == bh > 0)
```

#### 442. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10556-L10580` → after: `L11780-L11781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11780-L11781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11780-L11781) · [Before (L10556-L10580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10556-L10580)

```diff
- 
-       function TN(ZZ) {
-         const fZ = ZZ.parent.parent;
-         if (fZ) {
-           if (YC(fZ)) return RN(fZ);
-           switch (fZ.kind) {
-             case 244:
-               if (fZ.declarationList && fZ.declarationList.declarations[0]) return RN(fZ.declarationList.declarations[0]);
-               break;
-             case 245:
-               let ZZ = fZ.expression;
-               switch (227 === ZZ.kind && 64 === ZZ.operatorToken.kind && (ZZ = ZZ.left), ZZ.kind) {
-                 case 212:
-                   return ZZ.name;
-                 case 213:
-                   const fZ = ZZ.argumentExpression;
- ... (9 more removed lines; see GitHub link above)
+       coordsForChar(hh) {
+         return this.readMeasured(), this.docView.coordsForChar(hh)
```

#### 443. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10582-L10585` → after: `L11783-L11784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11783-L11784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11783-L11784) · [Before (L10582-L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10582-L10585)

```diff
- 
-       function RN(ZZ) {
-         const fZ = jN(ZZ);
-         return fZ && AX(fZ) ? fZ : void 0
+       get defaultCharacterWidth() {
+         return this.viewState.heightOracle.charWidth
```

#### 444. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10587-L10589` → after: `L11786-L11787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11786-L11787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11786-L11787) · [Before (L10587-L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10587-L10589)

```diff
- 
-       function mN(ZZ, fZ) {
-         return !(!xN(ZZ) || !AX(ZZ.name) || YN(ZZ.name) !== YN(fZ)) || !(!uE(ZZ) || !mZ(ZZ.declarationList.declarations, (ZZ => mN(ZZ, fZ))))
+       get defaultLineHeight() {
+         return this.viewState.heightOracle.lineHeight
```

#### 445. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10591-L10593` → after: `L11789-L11790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11789-L11790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11789-L11790) · [Before (L10591-L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10591-L10593)

```diff
- 
-       function lN(ZZ) {
-         return ZZ.name || TN(ZZ)
+       get textDirection() {
+         return this.viewState.defaultTextDirection
```

#### 446. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10595-L10597` → after: `L11792-L11793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11792-L11793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11792-L11793) · [Before (L10595-L10597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10595-L10597)

```diff
- 
-       function xN(ZZ) {
-         return !!ZZ.name
+       textDirectionAt(hh) {
+         return !this.state.facet(zb) || hh < this.viewport.from || hh > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(hh))
```

#### 447. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10599-L10643` → after: `L11795-L11796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11795-L11796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11795-L11796) · [Before (L10599-L10643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10599-L10643)

```diff
- 
-       function wN(ZZ) {
-         switch (ZZ.kind) {
-           case 80:
-             return ZZ;
-           case 349:
-           case 342: {
-             const {
-               name: fZ
-             } = ZZ;
-             if (167 === fZ.kind) return fZ.right;
-             break
-           }
-           case 214:
-           case 227: {
-             const fZ = ZZ;
- ... (29 more removed lines; see GitHub link above)
+       get lineWrapping() {
+         return this.viewState.heightOracle.lineWrapping
```

#### 448. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10645-L10647` → after: `L11798-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11798-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11798-L11805) · [Before (L10645-L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10645-L10647)

```diff
- 
-       function jN(ZZ) {
-         if (void 0 !== ZZ) return wN(ZZ) || (Yd(ZZ) || Od(ZZ) || QE(ZZ) ? BN(ZZ) : void 0)
+       bidiSpans(hh) {
+         if (hh.length > LV) return Qb(hh.length);
+         let bh, Bh = this.textDirectionAt(hh.from);
+         for (let Vh of this.bidiCache)
+           if (Vh.from == hh.from && Vh.dir == Bh && (Vh.fresh || wb(Vh.isolates, bh = kB(this, hh)))) return Vh.order;
+         bh || (bh = kB(this, hh));
+         let xh = Yb(hh.text, Bh, bh);
+         return this.bidiCache.push(new dV(hh.from, hh.to, Bh, bh, !0, xh)), xh
```

#### 449. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10649-L10657` → after: `L11807-L11809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11807-L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11807-L11809) · [Before (L10649-L10657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10649-L10657)

```diff
- 
-       function BN(ZZ) {
-         if (ZZ.parent) {
-           if (Xt(ZZ.parent) || Xd(ZZ.parent)) return ZZ.parent.name;
-           if (wd(ZZ.parent) && ZZ === ZZ.parent.right) {
-             if (AX(ZZ.parent.left)) return ZZ.parent.left;
-             if (Lb(ZZ.parent.left)) return wz(ZZ.parent.left)
-           } else if (tE(ZZ.parent) && AX(ZZ.parent.name)) return ZZ.parent.name
-         }
+       get hasFocus() {
+         var hh;
+         return (this.dom.ownerDocument.hasFocus() || ih.safari && (null === (hh = this.inputState) || void 0 === hh ? void 0 : hh.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
```

#### 450. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10659-L10661` → after: `L11811-L11814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11811-L11814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11811-L11814) · [Before (L10659-L10661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10659-L10661)

```diff
- 
-       function Zg(ZZ) {
-         if (HJ(ZZ)) return LZ(ZZ.modifiers, FX)
+       focus() {
+         this.observer.ignore((() => {
+           Bb(this.contentDOM), this.docView.updateSelection()
+         }))
```

#### 451. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10663-L10665` → after: `L11816-L11817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11816-L11817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11816-L11817) · [Before (L10663-L10665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10663-L10665)

```diff
- 
-       function fg(ZZ) {
-         if (LJ(ZZ, 98303)) return LZ(ZZ.modifiers, eI)
+       setRoot(hh) {
+         this._root != hh && (this._root = hh, this.observer.setWindow((9 == hh.nodeType ? hh : hh.ownerDocument).defaultView || window), this.mountStyles())
```

#### 452. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10667-L10680` → after: `L11819-L11822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11819-L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11819-L11822) · [Before (L10667-L10680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10667-L10680)

```diff
- 
-       function Qg(ZZ, fZ) {
-         if (ZZ.name) {
-           if (AX(ZZ.name)) {
-             const QZ = ZZ.name.escapedText;
-             return dg(ZZ.parent, fZ).filter((ZZ => ui(ZZ) && AX(ZZ.name) && ZZ.name.escapedText === QZ))
-           } {
-             const QZ = ZZ.parent.parameters.indexOf(ZZ);
-             oa.assert(QZ > -1, "Parameters should always be in their parents' parameter list");
-             const aZ = dg(ZZ.parent, fZ).filter(ui);
-             if (QZ < aZ.length) return [aZ[QZ]]
-           }
-         }
-         return NZ
+       destroy() {
+         this.root.activeElement == this.contentDOM && this.contentDOM.blur();
+         for (let hh of this.plugins) hh.destroy(this);
+         this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
```

#### 453. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10682-L10684` → after: `L11824-L11827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11824-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11824-L11827) · [Before (L10682-L10684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10682-L10684)

```diff
- 
-       function ag(ZZ) {
-         return Qg(ZZ, !1)
+       static scrollIntoView(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         var Bh, Vh, kh, Oh;
+         return eb.of(new jb("number" == typeof hh ? xh.j.cursor(hh) : hh, null !== (Bh = bh.y) && void 0 !== Bh ? Bh : "nearest", null !== (Vh = bh.x) && void 0 !== Vh ? Vh : "nearest", null !== (kh = bh.yMargin) && void 0 !== kh ? kh : 5, null !== (Oh = bh.xMargin) && void 0 !== … [truncated]
```

#### 454. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10686-L10688` → after: `L11829-L11834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11829-L11834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11829-L11834) · [Before (L10686-L10688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10686-L10688)

```diff
- 
-       function sg(ZZ) {
-         return Qg(ZZ, !0)
+       scrollSnapshot() {
+         let {
+           scrollTop: hh,
+           scrollLeft: bh
+         } = this.scrollDOM, Bh = this.viewState.scrollAnchorAt(hh);
+         return eb.of(new jb(xh.j.cursor(Bh.from), "start", "start", Bh.top - hh, bh, !0))
```

#### 455. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10690-L10693` → after: `L11836-L11837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11836-L11837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11836-L11837) · [Before (L10690-L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10690-L10693)

```diff
- 
-       function Gg(ZZ, fZ) {
-         const QZ = ZZ.name.escapedText;
-         return dg(ZZ.parent, fZ).filter((ZZ => ni(ZZ) && ZZ.typeParameters.some((ZZ => ZZ.name.escapedText === QZ))))
+       setTabFocusMode(hh) {
+         null == hh ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof hh ? this.inputState.tabFocusMode = hh ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + hh)
```

#### 456. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10695-L10697` → after: `L11839-L11842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11839-L11842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11839-L11842) · [Before (L10695-L10697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10695-L10697)

```diff
- 
-       function pg(ZZ) {
-         return Gg(ZZ, !1)
+       static domEventHandlers(hh) {
+         return Ab.define((() => ({})), {
+           eventHandlers: hh
+         })
```

#### 457. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10699-L10701` → after: `L11844-L11847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11844-L11847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11844-L11847) · [Before (L10699-L10701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10699-L10701)

```diff
- 
-       function yg(ZZ) {
-         return Gg(ZZ, !0)
+       static domEventObservers(hh) {
+         return Ab.define((() => ({})), {
+           eventObservers: hh
+         })
```

#### 458. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10703-L10705` → after: `L11849-L11852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11849-L11852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11849-L11852) · [Before (L10703-L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10703-L10705)

```diff
- 
-       function rg(ZZ) {
-         return !!tg(ZZ, ui)
+       static theme(hh, bh) {
+         let Bh = Vh.c.newName(),
+           xh = [oV.of(Bh), ZB.of(XV(`.${Bh}`, hh))];
+         return bh && bh.dark && xh.push(WV.of(!0)), xh
```

#### 459. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10707-L10709` → after: `L11854-L11855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11854-L11855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11854-L11855) · [Before (L10707-L10709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10707-L10709)

```diff
- 
-       function Ng(ZZ) {
-         return tg(ZZ, fi)
+       static baseTheme(hh) {
+         return xh.q.lowest(ZB.of(XV("." + TV, hh, fV)))
```

#### 460. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10711-L10713` → after: `L11857-L11875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11857-L11875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11857-L11875) · [Before (L10711-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10711-L10713)

```diff
- 
-       function gg(ZZ) {
-         return ig(ZZ, Ai)
+       static findFromDOM(hh) {
+         var bh;
+         let Bh = hh.querySelector(".cm-content"),
+           xh = Bh && WB.get(Bh) || WB.get(hh);
+         return (null === (bh = null === xh || void 0 === xh ? void 0 : xh.root) || void 0 === bh ? void 0 : bh.view) || null
+       }
+     }
+     QV.styleModule = ZB, QV.inputHandler = gb, QV.clipboardInputFilter = sb, QV.clipboardOutputFilter = qb, QV.scrollHandler = Db, QV.focusChangeEffect = Fb, QV.perLineTextDirection = zb, QV.exceptionSink = ab, QV.updateListener = Nb, QV.editable = Pb, QV.mouseSelectionStyle = Sb … [truncated]
+       combine: hh => {
+         let bh = 5,
+           Bh = 5;
+         for (let xh of hh) "number" == typeof xh ? bh = Bh = xh : ({
+           x: bh,
+           y: Bh
+         } = xh);
+         return {
+ ... (3 more added lines; see GitHub link above)
```

#### 461. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10715-L10717` → after: `L11877-L11886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11877-L11886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11877-L11886) · [Before (L10715-L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10715-L10717)

```diff
- 
-       function Ig(ZZ) {
-         return tg(ZZ, ai)
+     }), QV.scrollMargins = OB, QV.darkTheme = WV, QV.cspNonce = xh.m.define({
+       combine: hh => hh.length ? hh[0] : ""
+     }), QV.contentAttributes = ub, QV.editorAttributes = Eb, QV.lineWrapping = QV.contentAttributes.of({
+       class: "cm-lineWrapping"
+     }), QV.announce = xh.z.define();
+     const LV = 4096,
+       pV = {};
+     class dV {
+       constructor(hh, bh, Bh, xh, Vh, kh) {
+         this.from = hh, this.to = bh, this.dir = Bh, this.isolates = xh, this.fresh = Vh, this.order = kh
```

#### 462. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10719-L10721` → after: `L11888-L11896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11888-L11896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11888-L11896) · [Before (L10719-L10721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10719-L10721)

```diff
- 
-       function Cg(ZZ) {
-         return tg(ZZ, Gi)
+       static update(hh, bh) {
+         if (bh.empty && !hh.some((hh => hh.fresh))) return hh;
+         let Bh = [],
+           xh = hh.length ? hh[hh.length - 1].dir : Rb.LTR;
+         for (let Vh = Math.max(0, hh.length - 10); Vh < hh.length; Vh++) {
+           let kh = hh[Vh];
+           kh.dir != xh || bh.touchesRange(kh.from, kh.to) || Bh.push(new dV(bh.mapPos(kh.from, 1), bh.mapPos(kh.to, -1), kh.dir, kh.isolates, !1, kh.order))
+         }
+         return Bh
```

#### 463. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10723-L10725` → after: `L11898-L12036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11898-L12036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L11898-L12036) · [Before (L10723-L10725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10723-L10725)

```diff
- 
-       function Kg(ZZ) {
-         return tg(ZZ, Gi, !0)
+     }
+ 
+     function IV(hh, bh, Bh) {
+       for (let xh = hh.state.facet(bh), Vh = xh.length - 1; Vh >= 0; Vh--) {
+         let bh = xh[Vh],
+           kh = "function" == typeof bh ? bh(hh) : bh;
+         kh && Yh(kh, Bh)
+       }
+       return Bh
+     }
+     const JV = ih.mac ? "mac" : ih.windows ? "win" : ih.linux ? "linux" : "key";
+ 
+     function SV(hh, bh, Bh) {
+       return bh.altKey && (hh = "Alt-" + hh), bh.ctrlKey && (hh = "Ctrl-" + hh), bh.metaKey && (hh = "Meta-" + hh), !1 !== Bh && bh.shiftKey && (hh = "Shift-" + hh), hh
+     }
+     const aV = xh.q.default(QV.domEventHandlers({
+ ... (123 more added lines; see GitHub link above)
```

#### 464. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10727-L10729` → after: `L12038-L12040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12038-L12040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12038-L12040) · [Before (L10727-L10729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10727-L10729)

```diff
- 
-       function vg(ZZ) {
-         return tg(ZZ, yi)
+       draw() {
+         let hh = document.createElement("div");
+         return hh.className = this.className, this.adjust(hh), hh
```

#### 465. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10731-L10733` → after: `L12042-L12043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12042-L12043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12042-L12043) · [Before (L10731-L10733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10731-L10733)

```diff
- 
-       function ug(ZZ) {
-         return tg(ZZ, yi, !0)
+       update(hh, bh) {
+         return bh.className == this.className && (this.adjust(hh), !0)
```

#### 466. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10735-L10737` → after: `L12045-L12046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12045-L12046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12045-L12046) · [Before (L10735-L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10735-L10737)

```diff
- 
-       function qg(ZZ) {
-         return tg(ZZ, ri)
+       adjust(hh) {
+         hh.style.left = this.left + "px", hh.style.top = this.top + "px", null != this.width && (hh.style.width = this.width + "px"), hh.style.height = this.height + "px"
```

#### 467. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10739-L10741` → after: `L12048-L12049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12048-L12049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12048-L12049) · [Before (L10739-L10741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10739-L10741)

```diff
- 
-       function zg(ZZ) {
-         return tg(ZZ, ri, !0)
+       eq(hh) {
+         return this.left == hh.left && this.top == hh.top && this.width == hh.width && this.height == hh.height && this.className == hh.className
```

#### 468. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10744-L10746` → after: `L12084-L12086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12084-L12086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12084-L12086) · [Before (L10744-L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10744-L10746)

```diff
-       function hg(ZZ) {
-         return tg(ZZ, Ni)
-       }
+           function Xh(hh, Bh, xh, Vh) {
+             return new jV(bh, hh - Zh.left, Bh - Zh.top, Math.max(0, xh - hh), Vh - Bh)
+           }
```

#### 469. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10748-L10750` → after: `L12088-L12096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12088-L12096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12088-L12096) · [Before (L10748-L10750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10748-L10750)

```diff
-       function og(ZZ) {
-         return tg(ZZ, Ni, !0)
-       }
+           function Kh(hh) {
+             let {
+               top: bh,
+               bottom: Bh,
+               horizontal: xh
+             } = hh, Vh = [];
+             for (let kh = 0; kh < xh.length; kh += 2) Vh.push(Xh(xh[kh], bh, xh[kh + 1], Bh));
+             return Vh
+           }
```

#### 470. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10752-L10754` → after: `L12098-L12101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12098-L12101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12098-L12101) · [Before (L10752-L10754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10752-L10754)

```diff
-       function ng(ZZ) {
-         return tg(ZZ, gi, !0)
-       }
+           function mh(bh, Bh, xh) {
+             let Vh = 1e9,
+               Oh = -1e9,
+               vh = [];
```

#### 471. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10756-L10758` → after: `L12103-L12127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12103-L12127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12103-L12127) · [Before (L10756-L10758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10756-L10758)

```diff
-       function Jg(ZZ) {
-         return tg(ZZ, Ci)
-       }
+             function Zh(bh, Bh, Zh, Rh, nh) {
+               let Th = hh.coordsAtPos(bh, bh == xh.to ? -2 : 2),
+                 Hh = hh.coordsAtPos(Zh, Zh == xh.from ? 2 : -2);
+               Th && Hh && (Vh = Math.min(Th.top, Hh.top, Vh), Oh = Math.max(Th.bottom, Hh.bottom, Oh), nh == Rb.LTR ? vh.push(kh && Bh ? oh : Th.left, kh && Rh ? Wh : Hh.right) : vh.push(!kh && Rh ? oh : Hh.left, !kh && Bh ? Wh : Th.right))
+             }
+             let Rh = null !== bh && void 0 !== bh ? bh : xh.from,
+               nh = null !== Bh && void 0 !== Bh ? Bh : xh.to;
+             for (let kh of hh.HBh)
+               if (kh.to > Rh && kh.from < nh)
+                 for (let xh = Math.max(kh.from, Rh), Vh = Math.min(kh.to, nh);;) {
+                   let kh = hh.state.doc.lineAt(xh);
+                   for (let Oh of hh.bidiSpans(kh)) {
+                     let hh = Oh.from + kh.from,
+                       vh = Oh.to + kh.from;
+                     if (hh >= Vh) break;
+                     vh > xh && Zh(Math.max(hh, xh), null == bh && hh <= Rh, Math.min(vh, Vh), null == Bh && vh >= nh, Oh.dir)
+ ... (9 more added lines; see GitHub link above)
```

#### 472. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10760-L10761` → after: `L12129-L12137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12129-L12137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12129-L12137) · [Before (L10760-L10761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10760-L10761)

```diff
-       function cg(ZZ) {
-         return tg(ZZ, Ci, !0)
+           function wh(hh, bh) {
+             let Bh = vh.top + (bh ? hh.top : hh.bottom);
+             return {
+               top: Bh,
+               bottom: Bh,
+               horizontal: []
+             }
+           }
+         }(hh, bh, Bh)
```

#### 473. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10764-L10765` → after: `L12141-L12145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12141-L12145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12141-L12145) · [Before (L10764-L10765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10764-L10765)

```diff
-       function bg(ZZ) {
-         return tg(ZZ, vi)
+     function eV(hh) {
+       let bh = hh.scrollDOM.getBoundingClientRect();
+       return {
+         left: (hh.textDirection == Rb.LTR ? bh.left : bh.right - hh.scrollDOM.clientWidth * hh.scaleX) - hh.scrollDOM.scrollLeft * hh.scaleX,
+         top: bh.top - hh.scrollDOM.scrollTop * hh.scaleY
```

#### 474. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10768-L10769` → after: `L12149-L12164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12149-L12164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12149-L12164) · [Before (L10768-L10769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10768-L10769)

```diff
-       function Ag(ZZ) {
-         return tg(ZZ, zi)
+     function GV(hh, bh, Bh, xh) {
+       let Vh = hh.coordsAtPos(bh, 2 * Bh);
+       if (!Vh) return xh;
+       let kh = hh.dom.getBoundingClientRect(),
+         Oh = (Vh.top + Vh.bottom) / 2,
+         vh = hh.posAtCoords({
+           x: kh.left + 1,
+           y: Oh
+         }),
+         Zh = hh.posAtCoords({
+           x: kh.right - 1,
+           y: Oh
+         });
+       return null == vh || null == Zh ? xh : {
+         from: Math.max(xh.from, Math.min(vh, Zh)),
+         to: Math.min(xh.to, Math.max(vh, Zh))
```

#### 475. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10771-L10773` → after: `L12166-L12172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12166-L12172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12166-L12172) · [Before (L10771-L10773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10771-L10773)

```diff
- 
-       function Wg(ZZ) {
-         return tg(ZZ, qi)
+     }
+     class yV {
+       constructor(hh, bh) {
+         this.view = hh, this.layer = bh, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
+           read: this.measure.bind(this),
+           write: this.draw.bind(this)
+         }, this.dom = hh.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), bh.above && this.dom.classList.add("cm-layer-above"), bh.class && this.dom.classList.add(bh.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this. … [truncated]
```

#### 476. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10775-L10777` → after: `L12174-L12175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12174-L12175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12174-L12175) · [Before (L10775-L10777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10775-L10777)

```diff
- 
-       function Sg(ZZ) {
-         return tg(ZZ, ni)
+       update(hh) {
+         hh.startState.facet(PV) != hh.state.facet(PV) && this.setOrder(hh.state), (this.layer.update(hh, this.dom) || hh.geometryChanged) && (this.scale(), hh.view.requestMeasure(this.measureReq))
```

#### 477. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10779-L10781` → after: `L12177-L12178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12177-L12178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12177-L12178) · [Before (L10779-L10781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10779-L10781)

```diff
- 
-       function Lg(ZZ) {
-         return tg(ZZ, Wi)
+       docViewUpdate(hh) {
+         !1 !== this.layer.updateOnDocViewUpdate && hh.requestMeasure(this.measureReq)
```

#### 478. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10783-L10786` → after: `L12180-L12184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12180-L12184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12180-L12184) · [Before (L10783-L10786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10783-L10786)

```diff
- 
-       function eg(ZZ) {
-         const fZ = tg(ZZ, oi);
-         if (fZ && fZ.typeExpression && fZ.typeExpression.type) return fZ
+       setOrder(hh) {
+         let bh = 0,
+           Bh = hh.facet(PV);
+         for (; bh < Bh.length && Bh[bh] != this.layer;) bh++;
+         this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - bh)
```

#### 479. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10788-L10791` → after: `L12186-L12187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12186-L12187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12186-L12187) · [Before (L10788-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10788-L10791)

```diff
- 
-       function Mg(ZZ) {
-         let fZ = tg(ZZ, oi);
-         return !fZ && OX(ZZ) && (fZ = nZ(ag(ZZ), (ZZ => !!ZZ.typeExpression))), fZ && fZ.typeExpression && fZ.typeExpression.type
+       measure() {
+         return this.layer.markers(this.view)
```

#### 480. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10793-L10802` → after: `L12189-L12206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12189-L12206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12189-L12206) · [Before (L10793-L10802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10793-L10802)

```diff
- 
-       function Xg(ZZ) {
-         const fZ = Wg(ZZ);
-         if (fZ && fZ.typeExpression) return fZ.typeExpression.type;
-         const QZ = eg(ZZ);
-         if (QZ && QZ.typeExpression) {
-           const ZZ = QZ.typeExpression.type;
-           if (Nd(ZZ)) {
-             const fZ = nZ(ZZ.members, Zd);
-             return fZ && fZ.type
+       scale() {
+         let {
+           scaleX: hh,
+           scaleY: bh
+         } = this.view;
+         hh == this.scaleX && bh == this.scaleY || (this.scaleX = hh, this.scaleY = bh, this.dom.style.transform = `scale(${1/hh}, ${1/bh})`)
+       }
+       draw(hh) {
+         if (hh.length != this.drawn.length || hh.some(((hh, bh) => {
+             return Bh = hh, xh = this.drawn[bh], !(Bh.constructor == xh.constructor && Bh.eq(xh));
+             var Bh, xh
+           }))) {
+           let bh = this.dom.firstChild,
+             Bh = 0;
+           for (let xh of hh) xh.update && bh && xh.constructor && this.drawn[Bh].constructor && xh.update(bh, this.drawn[Bh]) ? (bh = bh.nextSibling, Bh++) : this.dom.insertBefore(xh.draw(), bh);
+           for (; bh;) {
+ ... (2 more added lines; see GitHub link above)
```

#### 481. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10804` → after: `L12208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12208) · [Before (L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10804)

```diff
-           if (pd(ZZ) || lt(ZZ)) return ZZ.type
+           this.drawn = hh, ih.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
```

#### 482. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10808-L10814` → after: `L12217-L12251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12217-L12251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12217-L12251) · [Before (L10808-L10814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10808-L10814)

```diff
-       function dg(ZZ, fZ) {
-         var QZ;
-         if (!bh(ZZ)) return NZ;
-         let aZ = null == (QZ = ZZ.jsDoc) ? void 0 : QZ.jsDocCache;
-         if (void 0 === aZ || fZ) {
-           const QZ = Ah(ZZ, fZ);
-           oa.assert(QZ.length < 2 || QZ[0] !== QZ[1]), aZ = iZ(QZ, (ZZ => jt(ZZ) ? ZZ.tags : ZZ)), fZ || (ZZ.jsDoc ?? (ZZ.jsDoc = []), ZZ.jsDoc.jsDocCache = aZ)
+     function rV(hh) {
+       return [Ab.define((bh => new yV(bh, hh))), PV.of(hh)]
+     }
+     const UV = xh.m.define({
+       combine: hh => (0, xh.N)(hh, {
+         cursorBlinkRate: 1200,
+         drawRangeCursor: !0,
+         iosSelectionHandles: !0
+       }, {
+         cursorBlinkRate: (hh, bh) => Math.min(hh, bh),
+         drawRangeCursor: (hh, bh) => hh || bh
+       })
+     });
+ 
+     function AV() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+ ... (19 more added lines; see GitHub link above)
```

#### 483. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10817-L10848` → after: `L12254-L12282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12254-L12282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12254-L12282) · [Before (L10817-L10848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10817-L10848)

```diff
-       }
- 
-       function Eg(ZZ) {
-         return dg(ZZ, !1)
-       }
- 
-       function tg(ZZ, fZ, QZ) {
-         return nZ(dg(ZZ, QZ), fZ)
-       }
- 
-       function ig(ZZ, fZ) {
-         return Eg(ZZ).filter(fZ)
-       }
- 
-       function Hg(ZZ, fZ) {
-         return Eg(ZZ).filter((ZZ => ZZ.kind === fZ))
- ... (16 more removed lines; see GitHub link above)
+       },
+       update(hh, bh) {
+         hh.transactions.some((hh => hh.selection)) && (bh.style.animationName = "cm-blink" == bh.style.animationName ? "cm-blink2" : "cm-blink");
+         let Bh = MV(hh);
+         return Bh && uV(hh.state, bh), hh.docChanged || hh.selectionSet || Bh
+       },
+       mount(hh, bh) {
+         uV(bh.state, hh)
+       },
+       class: "cm-cursorLayer"
+     });
+ 
+     function uV(hh, bh) {
+       bh.style.animationDuration = hh.facet(UV).cursorBlinkRate + "ms"
+     }
+     const hk = rV({
+ ... (13 more added lines; see GitHub link above)
```

#### 484. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10852-L10859` → after: `L12320-L12323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12320-L12323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12320-L12323) · [Before (L10852-L10859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10852-L10859)

```diff
-         if (qh(ZZ)) return oa.assert(321 === ZZ.parent.kind), iZ(ZZ.parent.tags, (ZZ => ni(ZZ) ? ZZ.typeParameters : void 0));
-         if (ZZ.typeParameters) return ZZ.typeParameters;
-         if (AH(ZZ) && ZZ.typeParameters) return ZZ.typeParameters;
-         if (qz(ZZ)) {
-           const fZ = qJ(ZZ);
-           if (fZ.length) return fZ;
-           const QZ = Mg(ZZ);
-           if (QZ && pd(QZ) && QZ.typeParameters) return QZ.typeParameters
+         update(hh) {
+           var bh;
+           let Bh = hh.state.field(xk);
+           null == Bh ? null != this.cursor && (null === (bh = this.cursor) || void 0 === bh || bh.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (hh.startStat … [truncated]
```

#### 485. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10861-L10886` → after: `L12325-L12372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12325-L12372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12325-L12372) · [Before (L10861-L10886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10861-L10886)

```diff
-         return NZ
-       }
- 
-       function kg(ZZ) {
-         return ZZ.constraint ? ZZ.constraint : ni(ZZ.parent) && ZZ === ZZ.parent.typeParameters[0] ? ZZ.parent.constraint : void 0
-       }
- 
-       function Vg(ZZ) {
-         return 80 === ZZ.kind || 81 === ZZ.kind
-       }
- 
-       function Dg(ZZ) {
-         return 179 === ZZ.kind || 178 === ZZ.kind
-       }
- 
-       function Yg(ZZ) {
- ... (10 more removed lines; see GitHub link above)
+         readPos() {
+           let {
+             view: hh
+           } = this, bh = hh.state.field(xk), Bh = null != bh && hh.coordsAtPos(bh);
+           if (!Bh) return null;
+           let xh = hh.scrollDOM.getBoundingClientRect();
+           return {
+             left: Bh.left - xh.left + hh.scrollDOM.scrollLeft * hh.scaleX,
+             top: Bh.top - xh.top + hh.scrollDOM.scrollTop * hh.scaleY,
+             height: Bh.bottom - Bh.top
+           }
+         }
+         drawCursor(hh) {
+           if (this.cursor) {
+             let {
+               scaleX: bh,
+ ... (32 more added lines; see GitHub link above)
```

#### 486. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10888-L10890` → after: `L12374-L12403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12374-L12403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12374-L12403) · [Before (L10888-L10890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10888-L10890)

```diff
-       function Tg(ZZ) {
-         const fZ = ZZ.kind;
-         return !!(64 & ZZ.flags) && (212 === fZ || 213 === fZ || 214 === fZ || 236 === fZ)
+     function kk() {
+       return [xk, Vk]
+     }
+ 
+     function Ok(hh, bh, Bh, xh, Vh) {
+       bh.lastIndex = 0;
+       for (let kh, Oh = hh.iterRange(Bh, xh), vh = Bh; !Oh.next().done; vh += Oh.value.length)
+         if (!Oh.lineBreak)
+           for (; kh = bh.exec(Oh.value);) Vh(vh + kh.index, kh)
+     }
+     class vk {
+       constructor(hh) {
+         const {
+           regexp: bh,
+           decoration: Bh,
+           decorate: xh,
+ ... (14 more added lines; see GitHub link above)
```

#### 487. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10892-L10894` → after: `L12405-L12427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12405-L12427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12405-L12427) · [Before (L10892-L10894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10892-L10894)

```diff
- 
-       function Rg(ZZ) {
-         return Tg(ZZ) && !yE(ZZ) && !!ZZ.questionDotToken
+       createDeco(hh) {
+         let bh = new xh.s,
+           Bh = bh.add.bind(bh);
+         for (let {
+             from: xh,
+             to: Vh
+           }
+           of
+           function(hh, bh) {
+             let Bh = hh.HBh;
+             if (1 == Bh.length && Bh[0].from == hh.viewport.from && Bh[0].to == hh.viewport.to) return Bh;
+             let xh = [];
+             for (let {
+                 from: Vh,
+                 to: kh
+               }
+ ... (7 more added lines; see GitHub link above)
```

#### 488. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10896-L10898` → after: `L12429-L12470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12429-L12470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12429-L12470) · [Before (L10896-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10896-L10898)

```diff
- 
-       function mg(ZZ) {
-         return Rg(ZZ.parent) && ZZ.parent.expression === ZZ
+       updateDeco(hh, bh) {
+         let Bh = 1e9,
+           xh = -1;
+         return hh.docChanged && hh.changes.iterChanges(((bh, Vh, kh, Oh) => {
+           Oh >= hh.view.viewport.from && kh <= hh.view.viewport.to && (Bh = Math.min(kh, Bh), xh = Math.max(Oh, xh))
+         })), hh.viewportMoved || xh - Bh > 1e3 ? this.createDeco(hh.view) : xh > -1 ? this.updateRange(hh.view, bh.map(hh.changes), Bh, xh) : bh
+       }
+       updateRange(hh, bh, Bh, xh) {
+         for (let Vh of hh.HBh) {
+           let kh = Math.max(Vh.from, Bh),
+             Oh = Math.min(Vh.to, xh);
+           if (Oh >= kh) {
+             let Bh = hh.state.doc.lineAt(kh),
+               xh = Bh.to < Oh ? hh.state.doc.lineAt(Oh) : Bh,
+               vh = Math.max(Vh.from, Bh.from),
+               Zh = Math.min(Vh.to, xh.to);
+ ... (26 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10900-L10902` → after: `L12472-L12513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12472-L12513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12472-L12513) · [Before (L10900-L10902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10900-L10902)

```diff
- 
-       function lg(ZZ) {
-         return !Tg(ZZ.parent) || Rg(ZZ.parent) || ZZ !== ZZ.parent.expression
+     }
+     const Zk = null != /x/.unicode ? "gu" : "g",
+       Rk = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Zk),
+       nk = {
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+ ... (26 more added lines; see GitHub link above)
```

#### 490. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10905-L10906` → after: `L12517-L12569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12517-L12569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12517-L12569) · [Before (L10905-L10906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10905-L10906)

```diff
-       function xg(ZZ) {
-         return 227 === ZZ.kind && 61 === ZZ.operatorToken.kind
+     function Hk() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Tk.of(hh), tk || (tk = Ab.fromClass(class {
+         constructor(hh) {
+           this.view = hh, this.Cb = Sh.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(hh.state.facet(Tk)), this.Cb = this.decorator.createDeco(hh)
+         }
+         makeDecorator(hh) {
+           return new vk({
+             regexp: hh.specialChars,
+             decoration: (bh, Bh, Vh) => {
+               let {
+                 doc: kh
+               } = Bh.state, Oh = (0, xh.H)(bh[0], 0);
+               if (9 == Oh) {
+                 let hh = kh.lineAt(Vh),
+                   bh = Bh.state.tabSize,
+ ... (37 more added lines; see GitHub link above)
```

#### 491. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10908-L10910` → after: `L12571-L12572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12571-L12572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12571-L12572) · [Before (L10908-L10910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10908-L10910)

```diff
- 
-       function wg(ZZ) {
-         return Gd(ZZ) && AX(ZZ.typeName) && "const" === ZZ.typeName.escapedText && !ZZ.typeArguments
+       ignoreEvent() {
+         return !1
```

#### 492. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10912-L10914` → after: `L12574-L12577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12574-L12577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12574-L12577) · [Before (L10912-L10914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10912-L10914)

```diff
- 
-       function jg(ZZ) {
-         return pH(ZZ, 8)
+     }
+     class Xk extends Ih {
+       constructor(hh) {
+         super(), this.width = hh
```

#### 493. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10916-L10918` → after: `L12579-L12580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12579-L12580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12579-L12580) · [Before (L10916-L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10916-L10918)

```diff
- 
-       function Bg(ZZ) {
-         return yE(ZZ) && !!(64 & ZZ.flags)
+       eq(hh) {
+         return hh.width == this.width
```

#### 494. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10920-L10922` → after: `L12582-L12584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12582-L12584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12582-L12584) · [Before (L10920-L10922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10920-L10922)

```diff
- 
-       function ZI(ZZ) {
-         return 253 === ZZ.kind || 252 === ZZ.kind
+       toDOM() {
+         let hh = document.createElement("span");
+         return hh.textContent = "\t", hh.className = "cm-tab", hh.style.width = this.width + "px", hh
```

#### 495. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10924-L10926` → after: `L12586-L12587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12586-L12587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12586-L12587) · [Before (L10924-L10926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10924-L10926)

```diff
- 
-       function fI(ZZ) {
-         return 281 === ZZ.kind || 280 === ZZ.kind
+       ignoreEvent() {
+         return !1
```

#### 496. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10929-L10930` → after: `L12591-L12635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12591-L12635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12591-L12635) · [Before (L10929-L10930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10929-L10930)

```diff
-       function QI(ZZ) {
-         return 349 === ZZ.kind || 342 === ZZ.kind
+     function Kk() {
+       return wk
+     }
+     const mk = Sh.line({
+         class: "cm-activeLine"
+       }),
+       wk = Ab.fromClass(class {
+         constructor(hh) {
+           this.Cb = this.getDeco(hh)
+         }
+         update(hh) {
+           (hh.docChanged || hh.selectionSet) && (this.Cb = this.getDeco(hh.view))
+         }
+         getDeco(hh) {
+           let bh = -1,
+             Bh = [];
+ ... (29 more added lines; see GitHub link above)
```

#### 497. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10932-L10934` → after: `L12637-L12638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12637-L12638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12637-L12638) · [Before (L10932-L10934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10932-L10934)

```diff
- 
-       function aI(ZZ) {
-         return ZZ >= 167
+       ignoreEvent() {
+         return !1
```

#### 498. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10937-L10939` → after: `L12642-L12741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12642-L12741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12642-L12741) · [Before (L10937-L10939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10937-L10939)

```diff
-       function sI(ZZ) {
-         return ZZ >= 0 && ZZ <= 166
-       }
+     function Ck(hh) {
+       let bh = Ab.fromClass(class {
+         constructor(bh) {
+           this.view = bh, this.placeholder = hh ? Sh.set([Sh.widget({
+             widget: new lk(hh),
+             side: 1
+           }).range(0)]) : Sh.none
+         }
+         get Cb() {
+           return this.view.state.doc.length ? Sh.none : this.placeholder
+         }
+       }, {
+         Cb: hh => hh.Cb
+       });
+       return "string" == typeof hh ? [bh, QV.contentAttributes.of({
+         "aria-placeholder": hh
+ ... (84 more added lines; see GitHub link above)
```

#### 499. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10941-L10942` → after: `L12743-L12804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12743-L12804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12743-L12804) · [Before (L10941-L10942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10941-L10942)

```diff
-       function GI(ZZ) {
-         return sI(ZZ.kind)
+     function Ik() {
+       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [bh, Bh] = pk[hh.key || "Alt"],
+         xh = Ab.fromClass(class {
+           constructor(hh) {
+             this.view = hh, this.isDown = !1
+           }
+           set(hh) {
+             this.isDown != hh && (this.isDown = hh, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(hh) {
+               this.set(hh.keyCode == bh || Bh(hh))
+             },
+             keyup(hh) {
+ ... (46 more added lines; see GitHub link above)
```

#### 500. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10945-L10946` → after: `L12808-L12814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR12808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L12808-L12814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L12808-L12814) · [Before (L10945-L10946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10945-L10946)

```diff
-       function pI(ZZ) {
-         return Ef(ZZ, "pos") && Ef(ZZ, "end")
+     function ak(hh) {
+       let bh = hh.dom.ownerDocument.documentElement;
+       return {
+         top: 0,
+         left: 0,
+         bottom: bh.clientHeight,
+         right: bh.clientWidth
```

#### 501. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10949-L10950` → after: `L13006-L13084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13006-L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13006-L13084) · [Before (L10949-L10950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10949-L10950)

```diff
-       function yI(ZZ) {
-         return 9 <= ZZ && ZZ <= 15
+     function sk(hh, bh) {
+       let Bh = parseInt(hh.style.left, 10);
+       (isNaN(Bh) || Math.abs(bh - Bh) > 1) && (hh.style.left = bh + "px")
+     }
+     const qk = QV.baseTheme({
+         ".cm-tooltip": {
+           zIndex: 500,
+           boxSizing: "border-box"
+         },
+         "&light .cm-tooltip": {
+           border: "1px solid #bbb",
+           backgroundColor: "#f5f5f5"
+         },
+         "&light .cm-tooltip-section:not(:first-child)": {
+           borderTop: "1px solid #bbb"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 502. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10952-L10954` → after: `L13086-L13087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13086-L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13086-L13087) · [Before (L10952-L10954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10952-L10954)

```diff
- 
-       function rI(ZZ) {
-         return yI(ZZ.kind)
+       constructor(hh) {
+         this.view = hh, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Sk(hh, Dk, ((hh, bh) => this.createHostedView(hh, bh)), (hh => hh.dom.remove()))
```

#### 503. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10956-L10966` → after: `L13089-L13091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13089-L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13089-L13091) · [Before (L10956-L10966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10956-L10966)

```diff
- 
-       function NI(ZZ) {
-         switch (ZZ.kind) {
-           case 211:
-           case 210:
-           case 14:
-           case 219:
-           case 232:
-             return !0
-         }
-         return !1
+       createHostedView(hh, bh) {
+         let Bh = hh.create(this.view);
+         return Bh.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(Bh.dom, bh ? bh.dom.nextSibling : this.dom.firstChild), this.mounted && Bh.mount && Bh.mount(this.view), Bh
```

#### 504. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10968-L10970` → after: `L13093-L13095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13093-L13095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13093-L13095) · [Before (L10968-L10970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10968-L10970)

```diff
- 
-       function gI(ZZ) {
-         return 15 <= ZZ && ZZ <= 18
+       mount(hh) {
+         for (let bh of this.manager.tooltipViews) bh.mount && bh.mount(hh);
+         this.mounted = !0
```

#### 505. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10972-L10974` → after: `L13097-L13098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13097-L13098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13097-L13098) · [Before (L10972-L10974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10972-L10974)

```diff
- 
-       function II(ZZ) {
-         return gI(ZZ.kind)
+       positioned(hh) {
+         for (let bh of this.manager.tooltipViews) bh.positioned && bh.positioned(hh)
```

#### 506. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L10976-L10979` → after: `L13100-L13101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR13100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/d28e9736de9faee154f96cf2839c62dfa1ed30f9...build/bloxd.io/vzkonn.8dead62b#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L13100-L13101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/363.js#L13100-L13101) · [Before (L10976-L10979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/d28e9736de9faee154f96cf2839c62dfa1ed30f9/bundles/bloxd.io/chunks/js/363.js#L10976-L10979)

```diff
- 
-       function CI(ZZ) {
-         const fZ = ZZ.kind;
-         return 17 === fZ || 18 === fZ
+       update(hh) {
+         this.manager.update(hh)
```
