# Changed — Bundle Modifications Report (Part 023 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `23 / 199` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 022](part-022.md) · [Part 024 →](part-024.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 17. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L781-L783` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L131-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L131-L132) · [Before (L781-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L781-L783)

```diff
- 
-     function PI(II, LI) {
-       let eI = Date.now();
+     async function jV() {
+       if (!(0, fV.j)(kV.featureFlags.settings.canUseShaderPacks)) return null;
```

#### 18. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L785-L787` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L134-L137) · [Before (L785-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L785-L787)

```diff
-         return LI()
-       } finally {
-         console.log(II + " time: " + (Date.now() - eI) + "ms")
+         const VV = await (0, yV.i)(!0);
+         return VV || (0, KV.i)("none"), await (0, dV.startShaderPackPresetV2)(VV), VV
+       } catch (VV) {
+         return console.error("Failed to read the stored shader pack", VV), (0, KV.i)(null), null
```

#### 19. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L791-L794` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L142) · [Before (L791-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L791-L794)

```diff
-     function bI(II, LI) {
-       return LI()
-     }
-     var kI = 0;
+     function eV(VV, GV) {}
```

#### 20. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L796-L842` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L144-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L144-L145) · [Before (L796-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L796-L842)

```diff
-     function oI(II) {
-       return II + "" + ++kI
-     }
- 
-     function IL(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == LI && (LI = II, II = 0);
-       let AI = II => II < LI;
-       eI < 0 && (AI = II => LI < II);
-       let XI = [];
-       for (let aI = II; AI(aI); aI += eI) XI.push(aI);
-       return XI
-     }
- 
-     function LL(II, LI) {
-       let eI = {};
- ... (31 more removed lines; see GitHub link above)
+     function gV() {
+       return null
```

#### 21. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L844-L955` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L147-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L147-L155) · [Before (L844-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L844-L955)

```diff
-     var aL = "3.1.1";
- 
-     function KL(II) {
-       II._prev._next = II._next, II._next._prev = II._prev, delete II._next, delete II._prev
-     }
- 
-     function SL(II, LI) {
-       if ("_next" !== II && "_prev" !== II) return LI
-     }
-     var fL = class {
-         constructor() {
-           XI(this, "_sentinel");
-           let II = {};
-           II._next = II._prev = II, this._sentinel = II
-         }
-         dequeue() {
- ... (96 more removed lines; see GitHub link above)
+   },
+   10419: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV,
+       i: () => lV
+     });
+     var kV = FV(36);
+     const iV = "shaderPack";
+     async function lV() {
```

#### 22. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L957-L1018` → after: `L157-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L157-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L157-L168) · [Before (L957-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L957-L1018)

```diff
-       ("greedy" === II.graph().acyclicer ? uL(II, (eI = II, II => eI.edge(II).weight)) : function(II, LI) {
-         let eI = [],
-           AI = {},
-           XI = {};
- 
-         function aI(LI) {
-           Object.hasOwn(XI, LI) || (XI[LI] = !0, AI[LI] = !0, II.outEdges(LI).forEach((II => {
-             Object.hasOwn(AI, II.w) ? eI.push(II) : aI(II.w)
-           })), delete AI[LI])
-         }
- 
-         function KI(aI) {
-           var SI;
-           Object.hasOwn(XI, aI) || (XI[aI] = !0, AI[aI] = !0, null == (SI = II.outEdges(aI)) || SI.forEach((XI => {
-             var SI, fI;
-             Object.hasOwn(AI, XI.w) || (null == (SI = LI.node(aI)) ? void 0 : SI.rank) > (null == (fI = LI.node(XI.w)) ? void 0 : fI.rank) && function(II, LI, eI) {
- ... (46 more removed lines; see GitHub link above)
+       let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (VV = await kV.g.getItem(iV, GV)) && void 0 !== VV ? VV : null
+     }
+   },
+   10393: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       shaderPackTextures: () => KV
+     });
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
```

#### 23. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1020-L1030` → after: `L170-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L170-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L170-L178) · [Before (L1020-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1020-L1030)

```diff
-     function cL(II) {
-       let LI = {};
-       II.sources().forEach((function eI(AI) {
-         let XI = II.node(AI);
-         if (Object.hasOwn(LI, AI)) return XI.rank;
-         LI[AI] = !0;
-         let aI = II.outEdges(AI),
-           KI = aI ? aI.map((LI => null == LI ? Number.POSITIVE_INFINITY : eI(LI.w) - II.edge(LI).minlen)) : [],
-           SI = tI(Math.min, KI);
-         return SI === Number.POSITIVE_INFINITY && (SI = 0), XI.rank = SI
-       }))
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+         return iV ??= (0, kV.o)(FV, lV, GV), iV
+       })), lV
```

#### 24. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1033-L1044` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L181-L182) · [Before (L1033-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1033-L1044)

```diff
-     function JL(II, LI) {
-       return II.node(LI.w).rank - II.node(LI.v).rank - II.edge(LI).minlen
-     }
-     var BL = function(II) {
-       let LI = new VI({
-           directed: !1
-         }),
-         eI = II.nodes();
-       if (0 === eI.length) throw new Error("Graph must have at least one node");
-       let AI, XI, aI = eI[0],
-         KI = II.nodeCount();
-       for (LI.setNode(aI, {}); hL(LI, II) < KI && (AI = pL(LI, II), AI);) XI = LI.hasNode(AI.v) ? JL(II, AI) : -JL(II, AI), zL(LI, II, XI);
+     function KV() {
+       if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
```

#### 25. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1065-L1072` → after: `L185-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L185-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L185-L199) · [Before (L1065-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1065-L1072)

```diff
- 
-     function zL(II, LI, eI) {
-       II.nodes().forEach((II => LI.node(II).rank += eI))
-     }
-     var {
-       preorder: dL,
-       postorder: CL
-     } = BI, wL = mL;
+   },
+   8124: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV,
+       h: () => fV,
+       l: () => kV,
+       o: () => RV,
+       p: () => XV,
+       q: () => iV,
+       t: () => lV,
+       u: () => IV,
+       v: () => dV,
+       y: () => MV
+     });
+     const kV = 5;
```

#### 26. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1075-L1136` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L202) · [Before (L1075-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1075-L1136)

```diff
-       II = function(II) {
-         let LI = (new VI).setGraph(II.graph());
-         return II.nodes().forEach((eI => LI.setNode(eI, II.node(eI)))), II.edges().forEach((eI => {
-           let AI = LI.edge(eI.v, eI.w) || {
-               weight: 0,
-               minlen: 1
-             },
-             XI = II.edge(eI);
-           LI.setEdge(eI.v, eI.w, {
-             weight: AI.weight + XI.weight,
-             minlen: Math.max(AI.minlen, XI.minlen)
-           })
-         })), LI
-       }(II), cL(II);
-       let LI, eI, AI = BL(II);
-       for (WL(AI), UL(AI, II); LI = lL(AI);) eI = nL(AI, II, LI), DL(AI, II, LI, eI)
- ... (46 more removed lines; see GitHub link above)
+       return VV === kV
```

#### 27. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1140-L1168` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L206) · [Before (L1140-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1140-L1168)

```diff
-       return II.edges().find((LI => II.edge(LI).cutvalue < 0))
-     }
- 
-     function nL(II, LI, eI) {
-       let AI = eI.v,
-         XI = eI.w;
-       LI.hasEdge(AI, XI) || (AI = eI.w, XI = eI.v);
-       let aI = II.node(AI),
-         KI = II.node(XI),
-         SI = aI,
-         fI = !1;
-       return aI.lim > KI.lim && (SI = KI, fI = !0), LI.edges().filter((LI => fI === OL(II, II.node(LI.v), SI) && fI !== OL(II, II.node(LI.w), SI))).reduce(((II, eI) => JL(LI, eI) < JL(LI, II) ? eI : II))
-     }
- 
-     function DL(II, LI, eI, AI) {
-       let XI = eI.v,
- ... (13 more removed lines; see GitHub link above)
+       return [...VV.features]
```

#### 28. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1170-L1193` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L208-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L208-L210) · [Before (L1170-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1170-L1193)

```diff
- 
-     function OL(II, LI, eI) {
-       return eI.low <= LI.lim && LI.lim <= eI.lim
-     }
-     mL.initLowLimValues = WL, mL.initCutValues = UL, mL.calcCutValue = sL, mL.leaveEdge = lL, mL.enterEdge = nL, mL.exchangeEdges = DL;
-     var ML = function(II) {
-       let LI = II.graph().ranker;
-       if ("function" == typeof LI) return LI(II);
-       switch (LI) {
-         case "network-simplex":
-         default:
-           ZL(II);
-           break;
-         case "tight-tree":
-           ! function(II) {
-             cL(II), BL(II)
- ... (8 more removed lines; see GitHub link above)
+     const fV = 262144,
+       KV = 256,
+       yV = 256;
```

#### 29. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1196-L1232` → after: `L213-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L213-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L213-L228) · [Before (L1196-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1196-L1232)

```diff
-       wL(II)
-     }
-     var jL = function(II) {
-       let LI = function(II) {
-           let LI = {},
-             eI = 0;
- 
-           function AI(XI) {
-             let aI = eI;
-             II.children(XI).forEach(AI), LI[XI] = {
-               low: aI,
-               lim: eI++
-             }
-           }
-           return II.children(AL).forEach(AI), LI
-         }(II),
- ... (21 more removed lines; see GitHub link above)
+       if ("object" !== typeof VV || null === VV || Array.isArray(VV)) return "The pack has no files.";
+       const GV = [];
+       for (const [FV, kV] of Object.entries(VV)) {
+         if ("string" !== typeof kV) return `${FV} isn't text.`;
+         GV.push({
+           path: FV,
+           source: kV
+         })
+       }
+       return GV.sort(((VV, GV) => XV(VV.path, GV.path))),
+         function(VV) {
+           if (0 === VV.length) return "The pack has no .wgsl files.";
+           if (VV.length > KV) return `The pack has more than ${KV} .wgsl files.`;
+           const GV = new Set;
+           for (const {
+               path: FV
```

#### 30. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1234-L1262` → after: `L230-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L230-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L230-L234) · [Before (L1234-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1234-L1262)

```diff
-           }(II, LI, XI.v, XI.w),
-           KI = aI.path,
-           SI = aI.lca,
-           fI = 0,
-           GI = KI[fI],
-           uI = !0;
-         for (; eI !== XI.w;) {
-           if (AI = II.node(eI), uI) {
-             for (;
-               (GI = KI[fI]) !== SI && II.node(GI).maxRank < AI.rank;) fI++;
-             GI === SI && (uI = !1)
-           }
-           if (!uI) {
-             for (; fI < KI.length - 1 && II.node(KI[fI + 1]).minRank <= AI.rank;) fI++;
-             GI = KI[fI]
-           }
- ... (13 more removed lines; see GitHub link above)
+             of VV) {
+             const VV = LV(FV);
+             if (null !== VV) return VV;
+             if (GV.has(FV)) return `The pack has two files at ${FV}.`;
+             GV.add(FV)
```

#### 31. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1264-L1363` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L236-L237) · [Before (L1264-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1264-L1363)

```diff
-           return II.children(AL).forEach((II => eI(II, 1))), LI
-         }(II),
-         AI = Object.values(eI),
-         XI = tI(Math.max, AI) - 1,
-         aI = 2 * XI + 1;
-       II.graph().nestingRoot = LI, II.edges().forEach((LI => II.edge(LI).minlen *= aI));
-       let KI = function(II) {
-         return II.edges().reduce(((LI, eI) => LI + II.edge(eI).weight), 0)
-       }(II) + 1;
-       II.children(AL).forEach((AI => {
-         iL(II, LI, aI, KI, XI, eI, AI)
-       })), II.graph().nodeRankFactor = aI
-     }
- 
-     function iL(II, LI, eI, AI, XI, aI, KI) {
-       var SI;
- ... (84 more removed lines; see GitHub link above)
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+         }(GV) ?? GV
```

#### 32. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1367-L1393` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L241-L242) · [Before (L1367-L1393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1367-L1393)

```diff
-       let LI = II.x;
-       II.x = II.y, II.y = LI
-     }
- 
-     function tL(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         eI = {},
-         AI = II.nodes().filter((LI => !II.children(LI).length)),
-         XI = AI.map((LI => II.node(LI).rank)),
-         aI = IL(tI(Math.max, XI) + 1).map((() => []));
-       return AI.sort(((LI, eI) => II.node(LI).rank - II.node(eI).rank)).forEach((function AI(XI) {
-         if (eI[XI]) return;
-         eI[XI] = !0;
-         let KI = II.node(XI);
-         aI[KI.rank].push(XI);
-         let SI = II.successors(XI);
- ... (11 more removed lines; see GitHub link above)
+       const GV = {};
+       for (const FV of VV) GV[FV.path] = FV.source;
```

#### 33. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1424-L1462` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L247) · [Before (L1424-L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1424-L1462)

```diff
-       let eI = {};
-       return II.forEach(((II, LI) => {
-           let AI = {
-             indegree: 0,
-             in: [],
-             out: [],
-             vs: [II.v],
-             i: LI
-           };
-           void 0 !== II.barycenter && (AI.barycenter = II.barycenter, AI.weight = II.weight), eI[II.v] = AI
-         })), LI.edges().forEach((II => {
-           let LI = eI[II.v],
-             AI = eI[II.w];
-           void 0 !== LI && void 0 !== AI && (AI.indegree++, LI.out.push(AI))
-         })),
-         function(II) {
- ... (23 more removed lines; see GitHub link above)
+       return VV < GV ? -1 : VV > GV ? 1 : 0
```

#### 34. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1465-L1496` → after: `L250-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L250-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L250-L254) · [Before (L1465-L1496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1465-L1496)

```diff
-     function kL(II, LI, eI, AI, XI) {
-       let aI = {},
-         KI = null,
-         SI = null,
-         fI = XI;
-       "boolean" == typeof LI ? (fI = LI, aI = {}) : LI && (aI = LI, KI = null != eI ? eI : null, SI = null != AI ? AI : null);
-       let GI = function(II, LI) {
-           let eI = {
-             lhs: [],
-             rhs: []
-           };
-           return II.forEach((II => {
-             LI(II) ? eI.lhs.push(II) : eI.rhs.push(II)
-           })), eI
-         }(II, (II => Object.hasOwn(II, "barycenter"))),
-         uI = GI.lhs,
- ... (16 more removed lines; see GitHub link above)
+     function MV(VV) {
+       const GV = new TextEncoder;
+       let FV = 0;
+       for (const {
+           source: kV
```

#### 35. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1498-L1514` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L256) · [Before (L1498-L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1498-L1514)

```diff
-       }(SI, KI, !!fI));
-       for (let [BI, hI] of Object.entries(aI)) {
-         let II = uI.findIndex((II => II.vs[0] === BI));
-         uI.splice(II + 1, 0, hI)
-       }
-       cI = oL(TI, yI, cI), uI.forEach((II => {
-         cI += II.vs.length, TI.push(II.vs), HI += II.barycenter * II.weight, vI += II.weight, cI = oL(TI, yI, cI)
-       }));
-       let JI = {
-         vs: TI.flat(1)
-       };
-       return vI && (JI.barycenter = HI / vI, JI.weight = vI), JI
-     }
- 
-     function oL(II, LI, eI) {
-       let AI;
- ... (1 more removed lines; see GitHub link above)
+         of VV) FV += GV.encode(kV).byteLength;
```

#### 36. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1645-L1699` → after: `L261-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L261-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L261-L264) · [Before (L1645-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1645-L1699)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       if ("function" == typeof LI.customOrder) return void LI.customOrder(II, ee);
-       let AI = gI(II),
-         XI = Ae(II, IL(1, AI + 1), "inEdges"),
-         aI = Ae(II, IL(AI - 1, -1, -1), "outEdges"),
-         KI = tL(II, eI);
-       if (ae(II, KI), LI.disableOptimalOrderHeuristic) return;
-       let SI, fI = Number.POSITIVE_INFINITY,
-         GI = LI.constraints || [];
-       for (let uI = 0, yI = 0; yI < 4; ++uI, ++yI) {
-         Xe(uI % 2 ? XI : aI, uI % 4 >= 2, GI, eI), KI = rI(II);
-         let LI = gL(II, KI);
-         LI < fI ? (yI = 0, SI = Object.assign({}, KI), fI = LI) : LI === fI && (SI = structuredClone(KI))
-       }
-       ae(II, SI)
- ... (39 more removed lines; see GitHub link above)
+       if (!VV.toLowerCase().endsWith(".wgsl")) return `${VV} isn't a .wgsl file.`;
+       if (VV.length > yV) return `A file path is over ${yV} characters.`;
+       if (VV.includes("\\") || /[\u0000-\u001f]/.test(VV)) return `${VV} isn't a valid file path.`;
+       return VV.split("/").some((VV => "" === VV || "." === VV || ".." === VV)) ? `${VV} isn't a valid file path.` : null
```

#### 37. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1703-L1920` → after: `L269-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L269-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L269-L276) · [Before (L1703-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1703-L1920)

```diff
-       Object.values(LI).forEach((LI => LI.forEach(((LI, eI) => II.node(LI).order = eI))))
-     }
- 
-     function Ke(II, LI, eI) {
-       if (LI > eI) {
-         let II = LI;
-         LI = eI, eI = II
-       }
-       let AI = II[LI];
-       AI || (II[LI] = AI = {}), AI[eI] = !0
-     }
- 
-     function Se(II, LI, eI) {
-       if (LI > eI) {
-         let II = LI;
-         LI = eI, eI = II
- ... (202 more removed lines; see GitHub link above)
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
+       const kV = new Map;
+       GV.forEach(((VV, GV) => {
+         let {
+           numAnimStates: FV,
+           animStartIdx: iV
+         } = VV;
+         for (let lV = 1; lV < FV; lV++) kV.set(iV + lV - 1, GV)
```

#### 38. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1922-L2014` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L278-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L278-L282) · [Before (L1922-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L1922-L2014)

```diff
-       let KI = function(II, LI) {
-         return Object.values(LI).reduce(((LI, eI) => {
-           let AI = Number.NEGATIVE_INFINITY,
-             XI = Number.POSITIVE_INFINITY;
-           Object.entries(eI).forEach((LI => {
-             let [eI, aI] = LI, KI = function(II, LI) {
-               return II.node(LI).width
-             }(II, eI) / 2;
-             AI = Math.max(aI + KI, AI), XI = Math.min(aI - KI, XI)
-           }));
-           let aI = AI - XI;
-           return aI < LI[0] && (LI = [aI, eI]), LI
-         }), [Number.POSITIVE_INFINITY, null])[1]
-       }(II, aI);
-       return function(II, LI) {
-           let eI = Object.values(LI),
- ... (77 more removed lines; see GitHub link above)
+       const iV = Object.entries(VV),
+         lV = new Map;
+       for (const [RV, eV] of iV) {
+         const VV = jV.exec(RV);
+         "1" === VV?.[2] && lV.set(VV[1], eV + 1)
```

#### 39. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2016-L2077` → after: `L284-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L284-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L284-L298) · [Before (L2016-L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L2016-L2077)

```diff
-     }
- 
-     function ce(II, LI, eI) {
-       var AI;
-       let XI = II.nodes().filter((LI => II.children(LI).length)),
-         aI = {};
-       XI.forEach((AI => {
-         let XI = II.node(AI);
-         if (XI && XI.rankdir) {
-           let KI = new VI({
-             multigraph: !0,
-             compound: !0
-           });
-           KI.setGraph({
-             rankdir: XI.rankdir
-           });
- ... (46 more removed lines; see GitHub link above)
+       const fV = VV => {
+           const GV = jV.exec(VV);
+           return GV && lV.has(GV[1]) ? {
+             root: GV[1],
+             rotation: Number(GV[2]) - 1
+           } : null
+         },
+         KV = new Set(iV.map((VV => {
+           let [GV] = VV;
+           return fV(GV)?.root ?? GV
+         }))),
+         yV = (VV, FV) => {
+           const kV = VV.replace(/_?0$/, "");
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+         },
```

#### 40. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2079-L2083` → after: `L300-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L300-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L300-L311) · [Before (L2079-L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L2079-L2083)

```diff
-       XI.forEach((LI => {
-         let eI = II.node(LI);
-         eI && eI.rankdir && aI[LI] && SI.set(LI, (II.children(LI) || []).filter((II => II !== LI)))
-       }));
-       let fI = new Set([...SI.values()].flat()),
+       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
+       const dV = iV.reduce(((VV, GV) => {
+           let [, FV] = GV;
+           return Math.max(VV, FV + 1)
+         }), 0),
+         XV = Array.from({
+           length: dV
+         }, ((VV, GV) => ({
+           id: GV + 1,
+           rotation: 0
+         }))),
+         MV = new Map,
```

#### 41. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2085-L2177` → after: `L313-L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L313-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L313-L337) · [Before (L2085-L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L2085-L2177)

```diff
-       SI.forEach(((LI, eI) => {
-         fI.has(eI) || GI.set(eI, (LI => {
-           let eI = [],
-             AI = (II.children(LI) || []).filter((II => II !== LI));
-           for (; AI.length > 0;) {
-             let LI = AI.shift();
-             eI.push(LI), (II.children(LI) || []).filter((II => II !== LI)).forEach((II => AI.push(II)))
-           }
-           return eI
-         })(eI))
-       }));
-       let uI = new Set([...GI.values()].flat()),
-         yI = II => {
-           for (let [LI, eI] of GI)
-             if (eI.includes(II)) return LI;
-           return II
- ... (77 more removed lines; see GitHub link above)
+       for (const [jV, RV] of iV) {
+         const VV = fV(jV),
+           GV = kV.get(RV);
+         if (void 0 !== GV) {
+           const FV = IV.get(GV);
+           LV.set(jV, {
+             name: jV,
+             texture: FV,
+             kind: "frame"
+           }), VV && !LV.has(VV.root) && LV.set(VV.root, {
+             name: VV.root,
+             texture: FV,
+             kind: "frame"
+           });
+           continue
+         }
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2179-L2488` → after: `L339-L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L339-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L339-L360) · [Before (L2179-L2488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L2179-L2488)

```diff
-             node: AI,
-             parent: XI
-           } = LI;
-           II.setNode(eI, AI), void 0 !== XI && II.setParent(eI, XI)
-         })), KI.forEach((LI => {
-           let {
-             edge: eI,
-             label: AI
-           } = LI;
-           II.setEdge(eI, AI)
-         })), AI.nodes().forEach((LI => {
-           if (LI === eI) return;
-           let XI = AI.node(LI),
-             aI = II.node(LI);
-           aI && XI && "number" == typeof XI.x && "number" == typeof XI.y && (aI.x = uI + (XI.x - TI), aI.y = yI + (XI.y - HI))
-         })), delete GI._dagreClusterSubgraph
- ... (294 more removed lines; see GitHub link above)
+             rotation: VV.rotation
+           }, MV.set(FV, GV), LV.set(jV, {
+             name: jV,
+             texture: FV,
+             kind: "rotation"
+           })
+         } else MV.set(FV, RV + 1)
+       }
+       for (const jV of MV.keys()) LV.delete(jV);
+       for (const [jV, RV] of FV) {
+         const VV = MV.get(RV);
+         void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
+       }
+       return {
+         named: [...MV].sort(((VV, GV) => {
+           let [FV] = VV, [kV] = GV;
+ ... (6 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L2490-L2493` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L362-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/164.js#L362-L364) · [Before (L2490-L2493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/164.js#L2490-L2493)

```diff
-         }))
-       }(II))), {
-         graph: II,
-         rawNodes: GI
+         })),
+         aliases: [...LV.values()],
+         layers: XV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165];
+ export const ids = [165, 202];
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L124` → after: `L4-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L4-L77) · [Before (L4-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L4-L124)

```diff
-     9369: (II, LI, eI) => {
-       eI.d(LI, {
-         A: () => cI,
-         D: () => nI,
-         c: () => NI,
-         g: () => GI,
-         k: () => TI,
-         o: () => sI,
-         s: () => VI,
-         t: () => BI,
-         v: () => yI,
-         z: () => fI
-       });
-       var AI = eI(9331),
-         XI = eI(9373);
-       const aI = {
- ... (105 more removed lines; see GitHub link above)
+   10393: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => fV,
+       shaderPackTextures: () => KV
+     });
+     var kV = FV(8124);
+     let iV = null,
+       lV = null;
+ 
+     function fV() {
+       return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: GV,
+           textureNameToIndex: FV,
+           textureAnimationData: lV
+         } = VV;
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L126-L154` → after: `L79-L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L79-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L79-L123) · [Before (L126-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L126-L154)

```diff
-         }
-         return null
-       }
-       const HI = /^\s*api\.\w+\s*\(/,
-         vI = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
- 
-       function cI(II, LI, eI) {
-         if (null === II || II.length > AI.t) return null;
-         const XI = II.split("\n"),
-           aI = [],
-           KI = [];
-         let SI = "";
-         for (const AI of XI) {
-           const II = JI(AI) && !hI(SI) ? TI(AI, LI, eI) : null;
-           null !== II && pI(AI, II, eI) ? aI.push({
-             line: AI.trim(),
- ... (13 more removed lines; see GitHub link above)
+           return MV(VV) > fV ? `The pack's .wgsl files are over ${fV/1024} KB in total.` : null
+         }(GV) ?? GV
+     }
+ 
+     function dV(VV) {
+       const GV = {};
+       for (const FV of VV) GV[FV.path] = FV.source;
+       return GV
+     }
+ 
+     function XV(VV, GV) {
+       return VV < GV ? -1 : VV > GV ? 1 : 0
+     }
+ 
+     function MV(VV) {
+       const GV = new TextEncoder;
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L156-L179` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L125) · [Before (L156-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L156-L179)

```diff
-         if (null === LI) return !1;
-         const eI = BI(II, LI[0].length);
-         return null !== eI && /^\s*;?\s*(?:\/\/.*)?$/.test(II.slice(eI + 1))
-       }
- 
-       function BI(II, LI) {
-         let eI = 0,
-           AI = null;
-         for (let XI = LI; XI < II.length; XI++) {
-           const LI = II[XI];
-           if (null !== AI) "\\" === LI ? XI++ : LI === AI && (AI = null);
-           else if ('"' === LI || "'" === LI || "`" === LI) AI = LI;
-           else if ("([{".includes(LI)) eI++;
-           else if (")]}".includes(LI)) {
-             if (0 === eI) return XI;
-             eI--
- ... (8 more removed lines; see GitHub link above)
+         "1" === VV?.[2] && lV.set(VV[1], eV + 1)
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L181-L214` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L127-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L127-L132) · [Before (L181-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L181-L214)

```diff
- 
-       function pI(II, LI, eI) {
-         var AI, XI;
-         if (!KI.has(null !== (AI = ZI(II)) && void 0 !== AI ? AI : "") || null === LI.line) return !0;
-         const aI = uI(II),
-           SI = EI(null !== (XI = null === eI || void 0 === eI ? void 0 : eI.constants) && void 0 !== XI ? XI : []);
-         return null !== aI && zI(aI, LI.line, SI)
-       }
- 
-       function zI(II, LI, eI) {
-         var AI, XI;
-         let aI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         const KI = uI(LI);
-         if (null === KI) return !1;
-         const SI = null !== (AI = dI[null !== (XI = ZI(LI)) && void 0 !== XI ? XI : ""]) && void 0 !== AI ? AI : [],
-           fI = II => {
- ... (18 more removed lines; see GitHub link above)
+       const fV = VV => {
+           const GV = jV.exec(VV);
+           return GV && lV.has(GV[1]) ? {
+             root: GV[1],
+             rotation: Number(GV[2]) - 1
+           } : null
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L216-L222` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L134) · [Before (L216-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L216-L222)

```diff
-         wI = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
-         mI = /`([^`\n]+)`/g,
-         UI = 1e3;
- 
-       function sI(II, LI) {
-         if (null === LI || void 0 === LI || II.length > UI || !II.includes("api.")) return null;
-         const eI = new Set([...II.matchAll(XI.f)].map((II => {
+         KV = new Set(iV.map((VV => {
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L292` → after: `L136-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L136-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L136-L156) · [Before (L224-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L224-L292)

```diff
-           return LI
-         })));
-         if (eI.size > 1 || 0 === eI.size && !wI.test(II)) return null;
-         const AI = 1 === eI.size ? [...eI][0] : "onPlayerJoin",
-           aI = EI(LI.constants);
-         for (const [, uI] of II.matchAll(mI))
-           for (const II of uI.matchAll(/\bapi\.(\w+)\s*\(/g)) {
-             var KI;
-             const eI = II[1],
-               yI = Object.hasOwn(CI, eI) ? CI[eI] : void 0,
-               TI = void 0 === yI ? null : fI(uI, II.index + II[0].length),
-               HI = null === TI || void 0 === yI ? null : GI(TI[yI], aI);
-             if (null === HI) continue;
-             const vI = (null !== (KI = LI.calls) && void 0 !== KI ? KI : []).find((II => {
-               var LI;
-               return II.name === eI && (0, XI.j)(II.where) === AI && (null === (LI = II.strings[0]) || void 0 === LI ? void 0 : LI.trim().toLowerCase()) === HI.trim().toLowerCase()
- ... (53 more removed lines; see GitHub link above)
+           return fV(GV)?.root ?? GV
+         }))),
+         yV = (VV, FV) => {
+           const kV = VV.replace(/_?0$/, "");
+           return (GV[FV]?.numAnimStates ?? 0) > 1 && !KV.has(kV) ? kV : VV
+         },
+         IV = new Map;
+       for (const [jV, RV] of iV) IV.set(RV, yV(fV(jV)?.root ?? jV, RV));
+       const dV = iV.reduce(((VV, GV) => {
+           let [, FV] = GV;
+           return Math.max(VV, FV + 1)
+         }), 0),
+         XV = Array.from({
+           length: dV
+         }, ((VV, GV) => ({
+           id: GV + 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L294-L317` → after: `L158-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L158-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L158-L161) · [Before (L294-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L294-L317)

```diff
-           XI = MI(LI);
-         return AI.size >= 2 && AI.size >= eI * XI.size && [...AI].every((II => XI.has(II)))
-       }
- 
-       function ZI(II) {
-         var LI, eI;
-         return void 0 === II ? null : null !== (LI = null === (eI = /\bapi\.(\w+)/.exec(II)) || void 0 === eI ? void 0 : eI[1]) && void 0 !== LI ? LI : null
-       }
-       const jI = .7,
-         QI = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
-         iI = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
- 
-       function VI(II, LI, eI, KI, uI) {
-         var yI, HI;
-         if (null === II || null === LI || null === uI || void 0 === uI || II.length > AI.t) return null;
-         const vI = (null !== (yI = uI.messages) && void 0 !== yI ? yI : []).filter((II => !II.text.includes("\u2026"))),
- ... (8 more removed lines; see GitHub link above)
+           GV = kV.get(RV);
+         if (void 0 !== GV) {
+           const FV = IV.get(GV);
+           LV.set(jV, {
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L319-L346` → after: `L163-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L163-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L163-L174) · [Before (L319-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L319-L346)

```diff
-             text: KI
-           })
-         }
-         if (/\breplace\b/i.test(LI)) {
-           var BI, hI, pI;
-           const II = null === (BI = /`([^`\n]+)`/.exec(LI)) || void 0 === BI || null === (hI = BI[1]) || void 0 === hI ? void 0 : hI.replace(/\s+/g, " ").trim(),
-             eI = void 0 === II ? void 0 : vI.find((LI => void 0 !== LI.line && LI.line.replace(/\s+/g, " ").trim() === II));
-           return void 0 !== eI && 1 === JI.length && ZI(eI.line) === JI[0].name && NI(JI[0].text, eI.text, jI) && SI(JI[0].text) !== SI(eI.text) ? {
-             kind: "sameWords",
-             where: eI.where,
-             line: null !== (pI = eI.line) && void 0 !== pI ? pI : null,
-             text: eI.text
-           } : null
-         }
-         const zI = new Set(uI.callbacks.map((II => {
-             let {
- ... (12 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "frame"
+           }), VV && !LV.has(VV.root) && LV.set(VV.root, {
+             name: VV.root,
+             texture: FV,
+             kind: "frame"
+           });
+           continue
+         }
+         const FV = IV.get(RV),
+           iV = VV?.root ?? jV;
+         if (FV !== iV && LV.set(iV, {
```

#### 10. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L348-L385` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L176-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L176-L183) · [Before (L348-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L348-L385)

```diff
-             text: XI
-           }
-           of JI) {
-           const II = wI.find((II => ZI(II.line) === AI && NI(XI, II.text) && SI(XI) !== SI(II.text)));
-           var mI;
-           if (void 0 !== II) return {
-             kind: "sameWords",
-             where: II.where,
-             line: null !== (mI = II.line) && void 0 !== mI ? mI : null,
-             text: II.text
-           }
-         }
-         const UI = wI.find((II => void 0 !== II.line && /\bapi\.sendMessage\b/.test(II.line))),
-           sI = QI.test(`${null!==eI&&void 0!==eI?eI:""}\n${KI}`);
-         var WI;
-         if ("onPlayerJoin" === CI && void 0 !== UI && sI && JI.some((II => {
- ... (22 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "frame"
+           }), VV) {
+           const GV = lV.get(VV.root);
+           XV[RV] = {
+             id: GV,
+             rotation: VV.rotation
+           }, MV.set(FV, GV), LV.set(jV, {
```

#### 11. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L387-L594` → after: `L185-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L185-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L185-L203) · [Before (L387-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L387-L594)

```diff
-             value: AI
-           } = II;
-           const XI = null === (LI = /^(["'`])(.*)\1$/.exec(AI)) || void 0 === LI ? void 0 : LI[2];
-           return void 0 === XI ? [] : [
-             [eI, XI]
-           ]
-         })))
-       }
-     },
-     9373: (II, LI, eI) => {
-       eI.d(LI, {
-         c: () => XI,
-         f: () => AI,
-         j: () => aI,
-         l: () => KI,
-         m: () => SI
- ... (192 more removed lines; see GitHub link above)
+             texture: FV,
+             kind: "rotation"
+           })
+         } else MV.set(FV, RV + 1)
+       }
+       for (const jV of MV.keys()) LV.delete(jV);
+       for (const [jV, RV] of FV) {
+         const VV = MV.get(RV);
+         void 0 === VV || MV.has(jV) || (MV.set(jV, VV), LV.delete(jV))
+       }
+       return {
+         named: [...MV].sort(((VV, GV) => {
+           let [FV] = VV, [kV] = GV;
+           return FV < kV ? -1 : FV > kV ? 1 : 0
+         })).map((VV => {
+           let [GV, FV] = VV;
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L596-L1193` → after: `L205-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L205-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/165.js#L205-L213) · [Before (L596-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/165.js#L596-L1193)

```diff
-           return null
-         }(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== eI ? eI : mI(II, LI)
-       }
- 
-       function sI(II, LI) {
-         var eI, AI;
-         return null !== (eI = null === (AI = UI(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === AI ? void 0 : AI.hint) && void 0 !== eI ? eI : null
-       }
-     },
-     9361: (II, LI, eI) => {
-         eI.d(LI, {
-           A: () => JI,
-           E: () => YI,
-           H: () => hI,
-           b: () => vI,
-           d: () => uI,
- ... (582 more removed lines; see GitHub link above)
+         })),
+         aliases: [...LV.values()],
+         layers: XV
+       }
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const VV in modules) Object.freeze(modules[VV]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L5-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/166.js#L5-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   9355: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => AI
+   9560: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       Graph: () => WV,
+       debug: () => BF,
+       default: () => DF,
+       graphlib: () => lV,
+       layout: () => LF,
+       util: () => mF,
+       version: () => lG
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L15-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/166.js#L15-L457) · [Before (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/166.js#L8-L47)

```diff
-     const AI = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var kV = Object.defineProperty,
+       iV = (VV, GV, FV) => ((VV, GV, FV) => GV in VV ? kV(VV, GV, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: FV
+       }) : VV[GV] = FV)(VV, "symbol" != typeof GV ? GV + "" : GV, FV),
+       lV = {};
+     ((VV, GV) => {
+       for (var FV in GV) kV(VV, FV, {
+         get: GV[FV],
+         enumerable: !0
+       })
+     })(lV, {
+       Graph: () => WV,
+       alg: () => gV
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L50-L152` → after: `L460-L2529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L460-L2529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/166.js#L460-L2529) · [Before (L50-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/166.js#L50-L152)

```diff
-       lobbyTeamColumns: null,
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
- ... (87 more removed lines; see GitHub link above)
+       tV = () => 1;
+ 
+     function qV(VV, GV, FV, kV) {
+       return function(VV, GV, FV, kV) {
+         let iV, lV, fV = {},
+           KV = new OV,
+           yV = function(VV) {
+             let GV = VV.v !== iV ? VV.v : VV.w,
+               kV = fV[GV];
+             if (!kV) return;
+             let yV = FV(VV),
+               IV = lV.distance + yV;
+             if (yV < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + VV + " Weight: " + yV);
+             IV < kV.distance && (kV.distance = IV, kV.predecessor = iV, KV.decrease(GV, IV))
+           };
+         for (VV.nodes().forEach((function(VV) {
+ ... (2054 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L154-L181` → after: `L2531-L2549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R2531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L2531-L2549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/166.js#L2531-L2549) · [Before (L154-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/166.js#L154-L181)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (12 more removed lines; see GitHub link above)
+       TF = ["labelpos"];
+ 
+     function cF(VV) {
+       let GV = new WV({
+           multigraph: !0,
+           compound: !0
+         }),
+         FV = aF(VV.graph());
+       return GV.setGraph(Object.assign({}, wF, pF(FV, YF), GG(FV, oF))), VV.nodes().forEach((FV => {
+         let kV = pF(aF(VV.node(FV)), OF);
+         Object.keys(tF).forEach((VV => {
+           void 0 === kV[VV] && (kV[VV] = tF[VV])
+         })), GV.setNode(FV, kV);
+         let iV = VV.parent(FV);
+         void 0 !== iV && GV.setParent(FV, iV)
+       })), VV.edges().forEach((FV => {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/167.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/167.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9)

#### 1. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L172` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L4-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L4-L23) · [Before (L4-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L4-L172)

```diff
-   10254: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => KI,
-       d: () => SI
-     });
-     var AI = eI(121);
-     const XI = "AW-16469618203",
-       aI = !(0, AI.isMobileApp)();
- 
-     function KI() {
-       aI && window.gtag("config", XI)
-     }
- 
-     function SI() {
-       aI && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${XI}/ipUBCJKWoJUZEJvcqa09`
- ... (153 more removed lines; see GitHub link above)
+     9620: (VV, GV, FV) => {
+       FV.d(GV, {
+         e: () => JV,
+         g: () => IV,
+         h: () => MV,
+         l: () => cV,
+         p: () => WV,
+         r: () => gV,
+         t: () => XV,
+         u: () => yV,
+         w: () => RV,
+         y: () => mV
+       });
+       var kV = FV(9577),
+         iV = FV(9626);
+       const lV = {
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L174-L347` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L25-L28) · [Before (L174-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L174-L347)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
-         }
-       },
-       bI = new Set([...jI.d, "seat_timeout"]);
- 
-     function kI(II, LI) {
-       if (!II.isError() || LI.direct || LI.review) return null;
-       const {
-         code: eI,
-         debugResult: AI
-       } = II.asError(), {
-         VL: aI,
-         gameRefused: KI,
- ... (158 more removed lines; see GitHub link above)
+         fV = new Set(["giveItem", "applyEffect"]);
+ 
+       function KV(VV) {
+         return VV.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
```

#### 3. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L349-L422` → after: `L30-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L30-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L30-L44) · [Before (L349-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L349-L422)

```diff
-     }
- 
-     function UL() {
-       return new Promise((II => {
-         (0, JL.s)(II)
-       }))
-     }
- 
-     function sL() {
-       (0, KI.b)() || (0, CL.loadWasmPlayAhead)().catch((II => {
-         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
-       }))
-     }
- 
-     function WL(II) {
-       (0, dL.c)(), wL || (0, pL.c)({
- ... (58 more removed lines; see GitHub link above)
+ 
+       function yV(VV, GV) {
+         const FV = [];
+         let kV = 0,
+           iV = null,
+           lV = GV;
+         for (let fV = GV; fV < VV.length; fV++) {
+           const GV = VV[fV];
+           if (null !== iV) "\\" === GV ? fV++ : GV === iV && (iV = null);
+           else if ('"' === GV || "'" === GV || "`" === GV) iV = GV;
+           else if ("([{".includes(GV)) kV++;
+           else if (")]}".includes(GV)) {
+             if (0 === kV) return FV.push(VV.slice(lV, fV).trim()), FV;
+             kV--
+           } else "," === GV && 0 === kV && (FV.push(VV.slice(lV, fV).trim()), lV = fV + 1)
```

#### 4. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L424-L450` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L46-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L46-L61) · [Before (L424-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L424-L450)

```diff
-       }(), (0, CL.loadWasmPreviews)()
-     }
-     cL || (cL = !0, document.addEventListener("keydown", (II => {
-       ! function(II, LI) {
-         if (!aI.e.get("isKeydownEnabled") || II.repeat || (0, yL.e)(II)) return;
-         if ("Escape" !== II.key && (0, yL.i)(II.target)) return;
-         const eI = II.code;
-         "Escape" === II.key ? (0, TL.p)(II) : HL.y.OpenSettingsPage.includes(eI) ? (0, TL.Z)(II, GL.r.SETTINGS) : HL.y.OpenSettings.includes(eI) ? (0, TL.X)(II) : HL.y.OpenCharacterCustomization.includes(eI) ? (0, uL.d)() || (0, TL.Z)(II, GL.r.CUSTOMISATION, LI()) : HL.y.ShowDebu … [truncated]
-           showDebugOverlay: !aI.e.get("showDebugOverlay")
-         })
-       }(II, vL)
-     }))), (0, SI.e)() ? (0, zL.f)((() => {
-       (0, GI.d)(FL)
-     })) : WL("save_data");
-     const iL = aI.e.get("router");
-     null === iL ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function II(LI) {
- ... (11 more removed lines; see GitHub link above)
+         return null
+       }
+ 
+       function IV(VV, GV) {
+         var FV, kV, iV, lV;
+         const fV = null !== (FV = null !== (kV = null === (iV = /^\[\s*(.*?)\s*\]$/.exec(null !== VV && void 0 !== VV ? VV : "")) || void 0 === iV ? void 0 : iV[1]) && void 0 !== kV ? kV : VV) && void 0 !== FV ? FV : "",
+           KV = /^(["'`])((?:(?!\1)[^\\$]|\\.)*)\1$/.exec(fV);
+         return null !== KV ? KV[2] : null !== (lV = GV.get(fV)) && void 0 !== lV ? lV : null
+       }
+ 
+       function dV(VV) {
+         const GV = /\bapi\.\w+\s*\(/.exec(VV);
+         return null === GV ? null : yV(VV, GV.index + GV[0].length)
+       }
+ 
+       function XV(VV, GV, FV, kV) {
```

#### 5. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L452-L590` → after: `L63-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L63-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L63-L112) · [Before (L452-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L452-L590)

```diff
-         (0, yI.k)(II) && !(0, yI.i)(II) && (LI = JI.g.getItem(hI), AI = Date.now(), "number" !== typeof LI || AI < LI || AI - LI >= pI) && (0, GI.d)((() => {
-           (async function() {
-             if ("landingPage" !== aI.e.get("gameState")) return;
-             const II = await (0, BI.g)();
-             if (void 0 === (null === II || void 0 === II ? void 0 : II.listing)) return;
-             JI.g.setItem(hI, Date.now());
-             const {
-               followListingUpdates: LI
-             } = await Promise.all([eI.e(104), eI.e(197), eI.e(198), eI.e(138)]).then((() => eI(54629)));
-             await LI(II, II.listing) || JI.g.removeItem(hI)
-           })().catch((II => {
-             console.error("Failed to check the shader pack listing for an update", II)
-           }))
-         }))
-       }(), TI.shaderPackPage.prefetchHint() && (0, SI.e)() && (0, GI.d)((() => {
-         (0, KI.b)() || (0, uI.b)() || (0, HI.shaderPackPresetTestUndecided)() || (0, vI.shaderPackPresetV2Undecided)() || (0, HI.shaderPackPresetTestLeftHere)() || (0, fI.b)() || ((0, yI.c)(!0), TI.shaderPackPage.loadAhead().finally((() => {
- ... (123 more removed lines; see GitHub link above)
+         const fV = null === (iV = dV(GV)) || void 0 === iV ? void 0 : iV[0];
+         if (void 0 === VV || void 0 === fV) return !1;
+         if (VV.replace(/\s+/g, "") === fV.replace(/\s+/g, "")) return !0;
+         const KV = null === (lV = kV.callbacks.find((VV => {
+             let {
+               name: GV
+             } = VV;
+             return GV === FV
+           }))) || void 0 === lV ? void 0 : lV.params,
+           yV = (null !== KV && void 0 !== KV ? KV : []).filter((VV => null !== VV && /player|id$|^p$/i.test(VV)));
+         return void 0 !== KV && 1 === yV.length
+       }
+ 
+       function MV(VV, GV, FV) {
+         let dV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (null === VV || null === GV || null === FV || void 0 === FV || VV.length > kV.r || /\breplace\b/i.test(GV)) return null;
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L592-L604` → after: `L114-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L114-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L114-L124) · [Before (L592-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L592-L604)

```diff
-           if (NI.isError() && "retry" === RI && !fI.aborted && jI.f.takeAutoRetry()) {
-             if (!await jI.f.waitToRetry(fI)) return eL();
-             console.log("Joining through Cloudflare again"), yI.matchmadeAgain = !0;
-             const II = await BI();
-             if (fI.aborted) return eL();
-             if (II.isError()) return jI.f.afterAutoRetryFailed(null), NI.asError().forward();
-             if (NI = await pI(fI), NI.isError() && !fI.aborted) {
-               const II = NI.asError().debugResult;
-               await jI.f.afterJoinFailed(HI.endpoint, II, null), jI.f.afterAutoRetryFailed(II)
-             } else if (!NI.isError()) {
-               var qI;
-               jI.f.afterAutoRetryJoined(null !== (qI = ZI()) && void 0 !== qI ? qI : 0)
-             }
+           if (!fV.has(GV)) continue;
+           const OV = MV.flatMap((VV => {
+               const GV = IV(VV, RV);
+               return null === GV ? [] : [GV]
+             })),
+             tV = 0 === OV.length ? void 0 : (null !== (eV = FV.calls) && void 0 !== eV ? eV : []).find((VV => VV.name === GV && (0, iV.i)(VV.where) === jV && VV.strings.join("\n") === OV.join("\n") && (void 0 === VV.line || XV(MV[0], VV.line, jV, FV)) && (dV || void 0 === VV.line … [truncated]
+           var wV;
+           if (void 0 !== tV) return {
+             where: tV.where,
+             line: null !== (wV = tV.line) && void 0 !== wV ? wV : null,
+             text: tV.strings.join(", ")
```

#### 7. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L614-L633` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L127) · [Before (L614-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L614-L633)

```diff
-       }(II);
-       return function() {
-         for (var II = arguments.length, eI = new Array(II), AI = 0; AI < II; AI++) eI[AI] = arguments[AI];
-         const [XI, , aI, , KI, SI] = eI, fI = {
-           loadStartMarked: !1,
-           matchmadeAgain: !1,
-           serverWait: new YI.b(KI, (II => {
-             UI.i.zy("waitingForServer", II)
-           }))
-         };
-         return IL((II => LI({
-           retrying: II,
-           state: fI
-         }, ...eI)), {
-           direct: !(0, zI.G)(aI),
-           quickPlay: (0, zI.G)(XI),
- ... (4 more removed lines; see GitHub link above)
+         return null
```

#### 8. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L635-L654` → after: `L129-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L129-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L129-L151) · [Before (L635-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L635-L654)

```diff
-     }((async function(II, LI) {
-       let {
-         place: eI,
-         userContext: aI,
-         direct: KI,
-         matchedAt: SI,
-         rematch: fI
-       } = II;
-       const GI = KI ? 1 / 0 : SI;
-       let uI;
-       try {
-         uI = await (0, CL.loadWasmPlay)()
-       } catch (yI) {
-         return console.error("The wasm client did not load:", yI), (0, OI.p)({
-           websocketUrl: null
-         }), AI.c.errorWithCode(String(yI), XI.o.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       const LV = /^\s*api\.\w+\s*\(/,
+         jV = /^(?:\}\s*)?(?:if|else|for|while|do)\b/;
+ 
+       function RV(VV, GV, FV) {
+         if (null === VV || VV.length > kV.r) return null;
+         const iV = VV.split("\n"),
+           lV = [],
+           fV = [];
+         let KV = "";
+         for (const kV of iV) {
+           const VV = eV(kV) && !YV(KV) ? MV(kV, GV, FV) : null;
+           null !== VV && wV(kV, VV, FV) ? lV.push({
+             line: kV.trim(),
+             done: VV
+           }) : fV.push(kV), "" === kV.trim() || /^\s*\/\//.test(kV) || (KV = kV)
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L656-L685` → after: `L153-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L153-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L153-L158) · [Before (L656-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L656-L685)

```diff
-       return uI.playWasmGame({
-         userContext: aI,
-         place: eI,
-         matchedAt: GI,
-         rematch: fI
-       }, LI)
-     }));
- 
-     function EL() {
-       return (0, CL.loadWasmPlay)().catch((() => {})), VL(...arguments)
-     }
-   },
-   9407: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => uI,
-       f: () => HI
- ... (14 more removed lines; see GitHub link above)
+ 
+       function eV(VV) {
+         const GV = LV.exec(VV);
+         if (null === GV) return !1;
+         const FV = gV(VV, GV[0].length);
+         return null !== FV && /^\s*;?\s*(?:\/\/.*)?$/.test(VV.slice(FV + 1))
```

#### 10. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L687-L692` → after: `L160-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L160-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L160-L174) · [Before (L687-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L687-L692)

```diff
-       const LI = await II.json().catch((() => null));
-       return "object" === typeof LI && null !== LI && Number.isFinite(LI.version) ? "ours" : "other"
-     }
-     const HI = new class {
-       constructor(II) {
-         this.deps = II, this.autoRetriesLeft = 1, this.aliasFailedAt = null
+ 
+       function gV(VV, GV) {
+         let FV = 0,
+           kV = null;
+         for (let iV = GV; iV < VV.length; iV++) {
+           const GV = VV[iV];
+           if (null !== kV) "\\" === GV ? iV++ : GV === kV && (kV = null);
+           else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
+           else if ("([{".includes(GV)) FV++;
+           else if (")]}".includes(GV)) {
+             if (0 === FV) return iV;
+             FV--
+           }
+         }
+         return null
```

#### 11. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L694-L695` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L176-L179) · [Before (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L694-L695)

```diff
-       hostFor(II) {
-         return (0, AI.o)(II) && this.holdsAlias() ? (0, AI.e)(II) : II
+ 
+       function YV(VV) {
+         const GV = VV.replace(/\/\/.*$/, "").trim();
+         return jV.test(GV) && !/[{;]$/.test(GV)
```

#### 12. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L697-L701` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L181-L187) · [Before (L697-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L697-L701)

```diff
-       async afterJoinFailed(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const XI = new URL(II).hostname;
-         return (0, AI.k)(XI) ? await this.afterAliasJoinFailed(XI, LI, eI) : void 0 !== LI.gameServerUnreachable && this.checksJoinsTo(XI) && this.settle(await this.check(XI)) ? "reroute" : null
+ 
+       function wV(VV, GV, FV) {
+         var kV, iV;
+         if (!fV.has(null !== (kV = EV(VV)) && void 0 !== kV ? kV : "") || null === GV.line) return !0;
+         const lV = dV(VV),
+           KV = vV(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.constants) && void 0 !== iV ? iV : []);
+         return null !== lV && oV(lV, GV.line, KV)
```

#### 13. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L703-L704` → after: `L189-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L189-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L189-L207) · [Before (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L703-L704)

```diff
-       holdsAlias() {
-         return this.deps.enabled && "cloudflare" === this.heldRoute()
+ 
+       function oV(VV, GV, FV) {
+         var kV, iV;
+         let lV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         const fV = dV(GV);
+         if (null === fV) return !1;
+         const KV = null !== (kV = OV[null !== (iV = EV(GV)) && void 0 !== iV ? iV : ""]) && void 0 !== kV ? kV : [],
+           yV = VV => {
+             var GV;
+             return null !== (GV = IV(VV, FV)) && void 0 !== GV ? GV : VV.replace(/\s+/g, "").replace(/'/g, '"')
+           };
+         for (let dV = 1; dV < Math.max(VV.length, fV.length); dV++) {
+           var XV, MV;
+           const GV = null !== (XV = VV[dV]) && void 0 !== XV ? XV : KV[dV],
+             kV = null !== (MV = fV[dV]) && void 0 !== MV ? MV : KV[dV];
+           if (void 0 === GV || void 0 === kV) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L706-L707` → after: `L209-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L209-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L209-L248) · [Before (L706-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L706-L707)

```diff
-       aliasFailurePending() {
-         return null !== this.aliasFailedAt
+       const OV = {
+           giveItem: [void 0, void 0, "1"]
+         },
+         tV = {
+           giveItem: 1,
+           applyEffect: 1
+         },
+         qV = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+         AV = /`([^`\n]+)`/g,
+         TV = 1e3;
+ 
+       function cV(VV, GV) {
+         if (null === GV || void 0 === GV || VV.length > TV || !VV.includes("api.")) return null;
+         const FV = new Set([...VV.matchAll(iV.h)].map((VV => {
+           let [GV] = VV;
+           return GV
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L709-L710` → after: `L250-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L250-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L250-L278) · [Before (L709-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L709-L710)

```diff
-       hasAutoRetry() {
-         return this.autoRetriesLeft > 0
+       const pV = 4,
+         aV = 2,
+         BV = 50;
+ 
+       function mV(VV) {
+         var GV, FV;
+         if (null === VV || void 0 === VV) return null;
+         const kV = (null !== (GV = VV.calls) && void 0 !== GV ? GV : []).flatMap((VV => {
+             let {
+               name: GV,
+               strings: FV,
+               where: kV
+             } = VV;
+             return "onPlayerJoin" !== (0, iV.i)(kV) || void 0 === FV[0] ? [] : "giveItem" === GV ? [FV[0]] : "applyEffect" === GV ? [`the ${FV[0]} effect`] : []
+           })),
+           lV = (null !== (FV = VV.messages) && void 0 !== FV ? FV : []).filter((VV => {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L712-L713` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L280-L283) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L712-L713)

```diff
-       takeAutoRetry() {
-         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+ 
+       function DV(VV) {
+         var GV;
+         return VV.length <= 1 ? null !== (GV = VV[0]) && void 0 !== GV ? GV : "" : `${VV.slice(0,-1).join(", ")} and ${VV[VV.length-1]}`
```

#### 17. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L715-L717` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L285-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L285-L288) · [Before (L715-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L715-L717)

```diff
-       async waitToRetry(II) {
-         const LI = 1e3 + 2e3 * this.deps.random();
-         return await this.deps.sleep(LI, II).then((() => !0), (() => !1))
+       const CV = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function UV(VV) {
+         return new Set(VV.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((VV => "" === VV || CV.has(VV) ? [] : /^(?:minutes?|mins?)$/.test(VV) ? ["min"] : /^(?:seconds?|secs?)$/.test(VV) ? ["sec"] : [VV.length > 3 && VV … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L719-L720` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L290-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L290-L295) · [Before (L719-L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L719-L720)

```diff
-       afterAutoRetryJoined(II) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", II)
+ 
+       function JV(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const kV = UV(VV),
+           iV = UV(GV);
+         return kV.size >= 2 && kV.size >= FV * iV.size && [...kV].every((VV => iV.has(VV)))
```

#### 19. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L722-L728` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L297-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L297-L300) · [Before (L722-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L722-L728)

```diff
-       afterAutoRetryFailed(II) {
-         if (!this.deps.enabled) return;
-         if (null === II) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: LI
-         } = II;
-         void 0 === LI ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === LI.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", LI.code) : this.deps.report("game_server_route", `cf_retry_failed:${LI.at}`, LI.code)
+ 
+       function EV(VV) {
+         var GV, FV;
+         return void 0 === VV ? null : null !== (GV = null === (FV = /\bapi\.(\w+)/.exec(VV)) || void 0 === FV ? void 0 : FV[1]) && void 0 !== GV ? GV : null
```

#### 20. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L730-L733` → after: `L302-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L302-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L302-L379) · [Before (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L730-L733)

```diff
-       afterMatchmade(II) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const LI = (0, AI.k)(new URL(II).hostname);
-         this.deps.report("game_server_route", LI ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+       const uV = .7,
+         rV = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         ZV = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function WV(VV, GV, FV, fV, dV) {
+         var XV, LV;
+         if (null === VV || null === GV || null === dV || void 0 === dV || VV.length > kV.r) return null;
+         const jV = (null !== (XV = dV.messages) && void 0 !== XV ? XV : []).filter((VV => !VV.text.includes("\u2026"))),
+           RV = vV(dV.constants),
+           eV = [];
+         for (const kV of VV.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const GV = kV[1],
+             FV = Object.hasOwn(lV, GV) ? lV[GV] : void 0,
+             iV = void 0 === FV ? null : yV(VV, kV.index + kV[0].length),
+             fV = null === iV || void 0 === FV ? null : IV(iV[FV], RV);
+           null !== fV && eV.push({
+ ... (62 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L735-L740` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L381-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L381-L393) · [Before (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L735-L740)

```diff
-       async checkStalledJoin(II, LI, eI) {
-         const AI = new URL(II).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(AI) || !await this.deps.seatLegs.whenSlow(LI)) return null;
-         const XI = this.deps.seatLegs.answered,
-           aI = await this.check(AI);
-         return eI() ? this.settle(aI) ? "blocked" : "reported" : "blocked" !== aI.outcome || LI.aborted || this.deps.seatLegs.answered !== XI ? null : (this.settle(aI), "blocked")
+ 
+       function vV(VV) {
+         return new Map(VV.flatMap((VV => {
+           var GV;
+           let {
+             name: FV,
+             value: kV
+           } = VV;
+           const iV = null === (GV = /^(["'`])(.*)\1$/.exec(kV)) || void 0 === GV ? void 0 : GV[2];
+           return void 0 === iV ? [] : [
+             [FV, iV]
+           ]
+         })))
```

#### 22. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L742-L743` → after: `L395-L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L395-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L395-L408) · [Before (L742-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L742-L743)

```diff
-       afterAliasJoinLeft(II) {
-         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", II)
+     },
+     9626: (VV, GV, FV) => {
+       FV.d(GV, {
+         d: () => iV,
+         h: () => kV,
+         i: () => lV,
+         k: () => fV,
+         n: () => KV
+       });
+       const kV = /\b(?:on[A-Z]\w*|tick)\b/g,
+         iV = /tick|loop|update/i;
+ 
+       function lV(VV) {
+         return VV.split(" > ")[0].trim()
```

#### 23. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L745-L755` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L410-L412) · [Before (L745-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L745-L755)

```diff
-       afterJoined(II) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const LI = new URL(II).hostname,
-           eI = (0, AI.k)(LI);
-         if (eI) this.deps.report("game_server_route", "cf_join", 0);
-         else if (!(0, AI.o)(LI) || this.deps.random() >= .01) return;
-         const XI = eI ? (0, AI.i)(LI) : LI;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(XI, "direct", "direct_failed"), await this.reportRtt((0, AI.e)(XI), "cf", "cf_failed")
-         }))
+ 
+       function fV(VV) {
+         return VV.replace(/\s*\(\+\d+ more\)\s*$/, "").split(";").map((VV => VV.split(">").map((VV => VV.trim()))))
```

#### 24. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L757` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L414-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L414-L415) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L757)

```diff
-       async afterAliasJoinFailed(II, LI, eI) {
+ 
+       function KV(VV) {
```

#### 25. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L759-L766` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L417-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L417-L423) · [Before (L759-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: XI,
-           joinFailure: aI
-         } = LI;
-         return void 0 === aI ? null : "refused" === aI.at ? (this.deps.report("game_server_route", "cf_join_refused", aI.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${aI.at}`, aI.code), null !== eI && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         const FV = VV.trim(),
+           kV = null === (GV = /^\((.*)\)$/.exec(FV)) || void 0 === GV ? void 0 : GV[1];
+         if (void 0 === kV) return FV;
+         let iV = 0;
+         for (const lV of kV)
+           if (iV += "(" === lV ? 1 : ")" === lV ? -1 : 0, iV < 0) return FV;
+         return kV.trim()
```

#### 26. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L768-L769` → after: `L425-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L425-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L425-L442) · [Before (L768-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L768-L769)

```diff
-       checksJoinsTo(II) {
-         return (0, AI.o)(II) && "direct" !== this.heldRoute()
+     },
+     9611: (VV, GV, FV) => {
+       FV.d(GV, {
+         c: () => TV,
+         e: () => cV
+       });
+       var kV = FV(9577),
+         iV = FV(7954);
+       const lV = /(?:_MS|_MILLIS|_SECS?|_SECONDS|_TIME|_DURATION|_TICKS|[a-z](?:Ms|Millis|Secs?|Seconds|Time|Duration|Ticks))$/,
+         fV = /(<=|>=|<|>)\s*$/,
+         KV = /^\s*(<=|>=|<|>)(?![<>=])/,
+         yV = /^\s*(?:$|[)\]};,?:]|&&|\|\||[=!]==?)/,
+         IV = /(?:^|[([{};,?:]|&&|\|\||(?:^|[^<>=!])=|[=!]==?|\breturn)\s*$/,
+         dV = 50,
+         XV = /^(?:now|Date\.now\(\)|\w*(?:[Tt]ime|[Tt]ick)\w*)\s*-\s*[\w$.[\]]+$/;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L771-L779` → after: `L444-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L444-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L444-L463) · [Before (L771-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L771-L779)

```diff
-       settle(II) {
-         let {
-           outcome: LI,
-           cfMs: eI
-         } = II;
-         return this.deps.report("game_server_route", LI, eI), "blocked" === LI && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+ 
+       function LV(VV, GV, FV) {
+         let kV = 0,
+           iV = GV;
+         for (; iV >= 0 && iV < VV.length; iV += FV) {
+           const GV = VV[iV],
+             lV = 1 === FV ? ")]}" : "([{";
+           if ((1 === FV ? "([{" : ")]}").includes(GV)) kV++;
+           else if (lV.includes(GV)) {
+             if (0 === kV) break;
+             kV--
+           } else if (0 === kV) {
+             const kV = 1 === FV ? VV.slice(iV, iV + 2) : VV.slice(iV - 1, iV + 1),
+               lV = ">" === GV && "=" === VV[iV - 1];
+             if ("&&" === kV || "||" === kV || "?:,;".includes(GV) || "=" === GV && "<=" !== kV && ">=" !== kV || lV) break;
+             if ("!" === GV && -1 === FV && "=" !== VV[iV + 1]) return null
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L781-L785` → after: `L465-L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L465-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L465-L505) · [Before (L781-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L781-L785)

```diff
-       async check(II) {
-         const LI = this.probeHost((0, AI.e)(II));
-         if ("none" !== (await this.probeHost(II)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
+       const jV = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         RV = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         eV = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         gV = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+       function YV(VV) {
+         return VV.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L787-L796` → after: `L507-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L507-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L507-L530) · [Before (L787-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L787-L796)

```diff
-         const {
-           answer: eI,
-           ms: XI
-         } = await LI;
-         return "ours" !== eI && "ipv6Refused" !== eI ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(II)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: XI
+         const KV = `a bigger ${VV} makes \`${GV}\` true ${FV?"more":"less"} often`,
+           yV = function(VV, GV, FV, kV) {
+             var iV, lV;
+             if (null === GV || ! function(VV) {
+                 const GV = YV(VV);
+                 return GV.includes("void") || GV.includes("height") || "y" === GV.at(-1) && GV.some((VV => tV.test(VV)))
+               }(VV) || !OV.test(GV)) return null;
+             const [fV, KV] = kV ? ["sooner", "later"] : ["later", "sooner"], yV = null !== FV && /^-?\d+(?:\.\d+)?$/.test(FV.trim()) ? Number(FV) : null, IV = null !== (iV = null === FV || void 0 === FV || null === (lV = FV.trim().split(".")[1]) || void 0 === lV ? void 0 : lV.len … [truncated]
+             return {
+               bigger: `higher = players are caught ${fV}`,
+               smaller: `lower = players are caught ${KV}`,
+               example: XV
+             }
+           }(VV, iV, lV, FV !== fV);
+         var IV;
+         return null === yV ? FV && null !== iV && gV.test(iV) ? {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L798-L799` → after: `L532-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L532-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L532-L534) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L798-L799)

```diff
-           outcome: "ipv6Refused" === eI ? "blocked_ipv6" : "blocked",
-           cfMs: XI
+           hint: `${KV}: ${yV.bigger}${yV.example}`,
+           bigger: yV.bigger,
+           smaller: yV.smaller
```

#### 31. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L802-L807` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L537-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L537-L569) · [Before (L802-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L802-L807)

```diff
-       async reportRtt(II, LI, eI) {
-         const AI = "ours" === (await this.probeHost(II)).answer ? await this.probeHost(II) : null;
-         "ours" === (null === AI || void 0 === AI ? void 0 : AI.answer) ? this.deps.report("game_server_rtt", LI, AI.ms): this.deps.report("game_server_rtt", eI, 0)
-       }
-       probeHost(II) {
-         return this.deps.probe(`https://${II}/version`, 8e3)
+ 
+       function AV(VV, GV) {
+         const FV = (0, kV.f)(VV);
+         if (function(VV, GV) {
+             const FV = new RegExp(`^\\s*${(0,kV.f)(VV)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...GV.matchAll(/\bsetTimeout\s*\(/g)].some((VV => {
+               const kV = function(VV, GV) {
+                 let FV = 0,
+                   kV = null,
+                   iV = -1;
+                 for (let lV = GV; lV < VV.length; lV++) {
+                   const GV = VV[lV];
+                   if (null !== kV) "\\" === GV ? lV++ : GV === kV && (kV = null);
+                   else if ('"' === GV || "'" === GV || "`" === GV) kV = GV;
+                   else if ("([{".includes(GV)) FV++;
+                   else if (")]}".includes(GV)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L809-L818` → after: `L571-L594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L571-L594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L571-L594) · [Before (L809-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L809-L818)

```diff
-       stored() {
-         return function(II) {
-           if ("object" !== typeof II || null === II) return null;
-           const {
-             route: LI,
-             until: eI
-           } = II;
-           return "cloudflare" !== LI && "direct" !== LI || "number" !== typeof eI ? null : {
-             route: LI,
-             until: eI
+ 
+       function TV(VV, GV) {
+         var FV;
+         return null !== (FV = function(VV, GV, FV) {
+           const lV = `${(0,kV.f)(VV)}(?![\\w$])`,
+             dV = VV => (0, iV.d)(VV, new RegExp(lV), iV.k).length > 0;
+           for (const kV of (0, iV.d)(GV, new RegExp(lV, "g"), iV.k)) {
+             const lV = GV.slice(0, kV.index),
+               jV = GV.slice(kV.index + VV.length),
+               RV = (0, iV.d)(lV, fV, (0, iV.i)("<>=!"))[0];
+             if (void 0 !== RV && yV.test(jV)) {
+               const kV = RV[1],
+                 iV = LV(GV, lV.length - RV[0].length - 1, -1);
+               if (null !== iV && !dV(iV)) {
+                 const GV = kV.startsWith(">") && MV(VV) && XV.test(iV);
+                 return qV(VV, `${iV} ${kV} ${VV}`, kV.startsWith("<"), GV, iV, FV, oV.test(jV))
+ ... (8 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L820` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L596-L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L596-L597) · [Before (L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L820)

```diff
-         }(this.deps.storage.getItem(yI))
+           return null
+         }(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FV ? FV : AV(VV, GV)
```

#### 34. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L822-L827` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L599-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L599-L602) · [Before (L822-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L822-L827)

```diff
-       heldRoute() {
-         const II = this.stored();
-         return null !== II && II.until > this.deps.now() ? II.route : null
-       }
-       store(II) {
-         this.deps.storage.setItem(yI, II)
+ 
+       function cV(VV, GV) {
+         var FV, kV;
+         return null !== (FV = null === (kV = TV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === kV ? void 0 : kV.hint) && void 0 !== FV ? FV : null
```

#### 35. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L829-L844` → after: `L604-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L604-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L604-L630) · [Before (L829-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L829-L844)

```diff
-     }({
-       storage: XI.g,
-       probe: async function(II, LI) {
-         const eI = performance.now(),
-           AI = await (0, KI.p)(II, {
-             cache: "no-store"
-           }, LI, (async II => {
-             const LI = Math.round(performance.now() - eI);
-             return {
-               answer: await TI(II),
-               ms: LI
-             }
-           }));
-         return null !== AI && void 0 !== AI ? AI : {
-           answer: "none",
-           ms: 0
+     },
+     9607: (VV, GV, FV) => {
+         FV.d(GV, {
+           B: () => JV,
+           F: () => RV,
+           I: () => eV,
+           J: () => PV,
+           K: () => YV,
+           c: () => jV,
+           f: () => dV,
+           j: () => vV,
+           m: () => uV,
+           o: () => yV,
+           q: () => BV,
+           u: () => DV,
+           w: () => tV,
+ ... (11 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L846-L991` → after: `L632-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L632-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L632-L677) · [Before (L846-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L846-L991)

```diff
-       },
-       report: GI.C,
-       enabled: !(0, aI.isDiscordClient)(),
-       now: Date.now,
-       random: Math.random,
-       delay: II => new Promise((LI => {
-         setTimeout(LI, II)
-       })),
-       sleep: SI.e,
-       seatLegs: fI.k
-     })
-   },
-   42087: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => TI,
-       f: () => uI,
- ... (130 more removed lines; see GitHub link above)
+ 
+         function IV(VV, GV) {
+           const FV = VV.charCodeAt(GV - 1);
+           return VV.slice(0, FV >= 55296 && FV <= 56319 ? GV - 1 : GV)
+         }
+ 
+         function dV(VV, GV) {
+           return VV.length <= GV ? VV : `${IV(VV,Math.max(0,GV-1))}\u2026`
+         }
+         const XV = /\b(updated?s?|upd|patch(es|ed)?|changelog|changes?|version|v\d+(\.\d+)*|\d+\.\d+(\.\d+)?|added|adds|new:|fixed|fix(es)?|bug ?fix(es)?|nerf(ed)?|buff(ed)?|removed|reworked|hotfix)\b/gi,
+           MV = /^\W*(new )?(update|upd|patch|changelog|v\d|\d+\.\d+|added|fixed|removed|hotfix)/i,
+           LV = /\b(play(ers?|ing)?|collect|survive|build|fight|win|escape|explore|parkour|obby|levels?|race|shoot|kill|teams?|rounds?|maps?|quests?|find|reach|beat|jump|defend|craft|mine|farm|trade|battle|pvp|tycoon|simulator|story|adventure|puzzle|horror|friends)\b/gi;
+ 
+         function jV(VV) {
+           var GV, FV, kV, iV;
+           const lV = yV(VV, 1 / 0);
+ ... (30 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/167.js` (Changed code · before: `L993-L1068` → after: `L679-L1193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9R679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3107cbcb7455107f151868651358fcb88546fd60ef20a420c0ffd2a678078ff9) · [After (L679-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/167.js#L679-L1193) · [Before (L993-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/167.js#L993-L1068)

```diff
-           ...null !== OI && {
-             review: OI
-           }
-         };
-       return null !== nI && (0, GI.yc)(nI) ? (MI.lobbyName = (0, AI.h)(nI, (0, AI.v)(LI), eI), {
-         roomName: `classic_${uI.e}`,
-         joinOptions: MI
-       }) : {
-         roomName: LI,
-         joinOptions: MI
-       }
-     }
-   },
-   42109: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => XI
- ... (60 more removed lines; see GitHub link above)
+           oV = .15,
+           OV = 100,
+           tV = "Messages my game sends";
+ 
+         function qV(VV) {
+           return VV.map((VV => {
+                 let {
+                   text: GV,
+                   where: FV,
+                   line: kV
+                 } = VV;
+                 return void 0 === kV ? `- ${FV}: ${JSON.stringify(dV(GV,OV))}` : `- ${FV}, current line ${iV=kV,iV.includes("`")?`\`\` ${iV} \`\``: `\`${iV}\``
+               }
+               `;var iV}))}const AV=/[<>*/%+]|-\s*[\w(]|[!=]==?/,TV=.2;function cV(VV){return VV>=1e3?Math.round(VV/100)/10+"k":String(VV)}function pV(VV,GV){return VV.length>GV?`
+               $ {
+                 IV(VV, GV - 2)
+ ... (499 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/168.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/168.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf)

#### 1. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/168.js#L4)

```diff
-   9409: (II, LI, eI) => {
+   9598: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/168.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/168.js#L6-L8)

```diff
-       e: () => KI,
-       i: () => XI,
-       k: () => aI
+       c: () => kV
```

#### 3. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L173-L174` → after: `L9-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L9-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/168.js#L9-L48) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/168.js#L173-L174)

```diff
-         targetBytes: KI,
-         leastBytes: fI
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/168.js` (Changed code · before: `L176-L416` → after: `L50-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bfR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-82e6eaded1a94451e3bf4f3e618cc3b244fa73535869c681835545931c7303bf) · [After (L50-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/168.js#L50-L184) · [Before (L176-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/168.js#L176-L416)

```diff
-       dI = {
-         targetBytes: SI,
-         leastBytes: fI
-       };
- 
-     function CI(II) {
-       return II >= XI.c ? zI : dI
-     }
-     const wI = 2 * aI;
- 
-     function mI(II, LI, eI) {
-       return II + LI + wI > eI
-     }
-     const UI = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? II => {
- ... (225 more removed lines; see GitHub link above)
+       lobbyTeamColumns: null,
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/169.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/169.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2)

#### 1. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L4-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L4-L104) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L4)

```diff
-   42990: (II, LI, eI) => {
+   10505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       e: () => KV
+     });
+     var kV = FV(116);
+     const iV = "AW-16469618203",
+       lV = !(0, kV.isMobileApp)();
+ 
+     function fV() {
+       lV && window.gtag("config", iV)
+     }
+ 
+     function KV() {
+       lV && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${iV}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L106-L111) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L6)

```diff
-       getShaderKitDownloads: () => uI
+       loadCharacterCustomisationUI: () => EG,
+       loadCharacterPreview: () => uG,
+       loadGameAheadOfCode: () => JG,
+       matchmakeAndPlay: () => vG,
+       matchmakeForAhead: () => fG,
+       setUpGame: () => rG
```

#### 3. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L113-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L113-L180) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L8-L9)

```diff
-     var AI = eI(9418);
-     const XI = "low high ultra".split(" ");
+     var kV = FV(1614),
+       iV = FV(453),
+       lV = FV(21),
+       fV = FV(7282),
+       KV = FV(42091),
+       yV = FV(1021),
+       IV = FV(2193),
+       dV = FV(5846),
+       XV = FV(5834),
+       MV = FV(42096),
+       LV = FV(5822),
+       jV = FV(5860);
+     var RV = FV(116),
+       eV = FV(36),
+       gV = FV(10419);
+     const YV = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L12-L13` → after: `L183-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L183-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L183-L344) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L12-L13)

```diff
-       var eI, AI;
-       const XI = null !== (eI = null === (AI = /^\/\/ ?(.*)$/m.exec(LI)) || void 0 === AI ? void 0 : AI[1]) && void 0 !== eI ? eI : "";
+       if (!VV.isError() || GV.direct || GV.review) return null;
+       const {
+         code: FV,
+         debugResult: kV
+       } = VV.asError(), {
+         uG: lV,
+         gameRefused: fV,
+         rematch: KV,
+         gameServerUnreachable: yV,
+         joinFailure: IV,
+         error: dV
+       } = kV;
+       return !0 === lV || !0 === fV || !0 === KV ? null : FV === iV.o.REQUEST_TO_MATCHMAKING ? (0, NV.c)(dV) && !GV.updateRejoin && !0 !== kV.serverWaitEnded ? "matchmake" : null : FV !== iV.o.CONNECT_TO_GAME_SERVER || void 0 === IV ? null : "refused" === IV.at ? IV.code === HV.e … [truncated]
+     }
+     const QV = {
+       readFlag: () => (0, sV.o)(nV.h, {
+ ... (146 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L15-L20` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L346-L347) · [Before (L15-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L15-L20)

```diff
-         name: II,
-         fileName: II,
-         detail: /^[^.]*\.?/.exec(XI)[0],
-         blob: () => new Blob([LI], {
-           type: "text/plain"
-         })
+         joinStarted: fV.d,
+         language: gG.f.get().getCurrentLanguageCode()
```

#### 6. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L25-L26` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L364-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L364-L367) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L25-L26)

```diff
-       const LI = XI.indexOf(II.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === LI ? XI.length : LI
+       (0, OG.e)(), qG || (0, wG.c)({
+         step: "skip",
+         reason: VV
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L30` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L394-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L394-L398) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L30)

```diff
-       return II.name.localeCompare(LI.name)
+       (UG ??= (0, sV.o)(nV.G).then((VV => !0 === VV), (() => !1)), UG).then((async FV => {
+         if (!FV || !GV()) return;
+         const kV = await (0, tG.loadWasmPlay)();
+         GV() && kV.loadGameAheadOfCode(VV, GV)
+       })).catch((() => {}))
```

#### 8. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L33-L41` → after: `L401-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L401-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L401-L422) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L33-L41)

```diff
-     function fI(II) {
-       const LI = new Map,
-         eI = [];
-       for (const [AI, KI] of II) {
-         var XI;
-         const II = AI.indexOf("/");
-         if (-1 === II) {
-           AI.endsWith(".wgsl") && eI.push(aI(AI, KI));
-           continue
+     function EG() {
+       return Promise.all([FV.e(269), FV.e(274)]).then((() => FV(54386)))
+     }
+ 
+     function uG() {
+       return FV.e(269).then((() => FV(54394)))
+     }
+     async function rG() {
+       return await async function() {
+         if ((0, eG.e)()) {
+           if ((0, KV.d)()) try {
+             await (0, eG.m)("wasm loads ahead");
+             const VV = await (0, tG.importClientLoad)();
+             qG = !0, (0, oG.n)("prefetch"), await Promise.race([VV.startLoadAheadOfJoin(AG()), TG()]), await (0, eG.m)("wasm previews");
+             const {
+               pagePreviews: GV
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L43-L65` → after: `L424-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L424-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L424-L542) · [Before (L43-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L43-L65)

```diff
-         const SI = AI.slice(0, II),
-           fI = null !== (XI = LI.get(SI)) && void 0 !== XI ? XI : new Map;
-         fI.set(AI.slice(II + 1), KI), LI.set(SI, fI)
-       }
-       const fI = [...LI].map((II => {
-           let [LI, eI] = II;
-           return function(II, LI) {
-             var eI;
-             const XI = LI.get("pack.json");
-             return {
-               name: XI && null !== (eI = JSON.parse(XI).name) && void 0 !== eI ? eI : II,
-               fileName: `${II}.zip`,
-               detail: [...LI.keys()].join(", "),
-               blob: () => {
-                 const eI = (0, AI.c)([...LI].map((LI => {
-                   let [eI, AI] = LI;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, tG.loadWasmPreviews)()
+     }
+     RG || (RG = !0, document.addEventListener("keydown", (VV => {
+       ! function(VV, GV) {
+         if (!lV.e.get("isKeydownEnabled") || VV.repeat || (0, XG.d)(VV)) return;
+         if ("Escape" !== VV.key && (0, XG.e)(VV.target)) return;
+         const FV = VV.code;
+         "Escape" === VV.key ? (0, MG.j)(VV) : LG.y.OpenSettingsPage.includes(FV) ? (0, MG.N)(VV, IG.j.SETTINGS) : LG.y.OpenSettings.includes(FV) ? (0, MG.M)(VV) : LG.y.OpenCharacterCustomization.includes(FV) ? (0, dG.e)() || (0, MG.N)(VV, IG.j.CUSTOMISATION, GV()) : LG.y.ShowDebu … [truncated]
+           showDebugOverlay: !lV.e.get("showDebugOverlay")
+         })
+       }(VV, jG)
+     }))), (0, KV.d)() ? (0, oG.d)((() => {
+       (0, IV.g)(aG)
+     })) : pG("save_data");
+     const ZG = lV.e.get("router");
+     null === ZG ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function VV(GV) {
+ ... (103 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L577-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L577-L633) · [Before (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L69-L76)

```diff
-           }(LI, eI)
-         })),
-         GI = II => /^preset_/.test(II.fileName),
-         uI = II => Number(/^default\.zip$/.test(II.fileName));
-       return {
-         packs: fI.filter((II => !GI(II))).sort(((II, LI) => uI(LI) - uI(II) || SI(II, LI))),
-         presets: fI.filter(GI).sort(((II, LI) => KI(II) - KI(LI) || SI(II, LI))),
-         apiFiles: eI
+           }(LV.endpoint, wV, yV);
+           let UV = null !== AV && void 0 !== AV ? AV : aV.blockedAt,
+             JV = aV.result;
+           const EV = () => null === UV ? null : performance.now() - UV,
+             SV = JV.isError() && !0 === JV.asError().debugResult.rematch,
+             HV = SV && !dV;
+           let nV = null;
+           if (!JV.isError() || YV || yV.aborted || SV || null !== aV.blockedAt || aV.failureChecked || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV())), JV.isError() && !YV && ("reroute" === nV || !yV.aborted && (HV || null !== aV.blockedAt))) {
+             if (SV || (UV ??= performance.now(), TV.i.wX("gameServerRouteSwitched")), yV.aborted) return GG(UV), FG();
+             console.log("Matchmaking again"), XV.matchmadeAgain = !0;
+             const VV = await gV();
+             if (VV.isError()) return VV.asError().forward();
+             if (yV.aborted) return GG(UV), FG();
+             JV = await wV(yV), nV = null, !JV.isError() || yV.aborted || SV && !qV() || (nV = await uV.d.afterJoinFailed(LV.endpoint, JV.asError().debugResult, EV()))
+           }
+           if (JV.isError() && "retry" === nV && !yV.aborted && uV.d.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L635-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L635-L662) · [Before (L78-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L78-L79)

```diff
-     }
-     const GI = eI(42999);
+     }((async function(VV, GV) {
+       let {
+         place: FV,
+         userContext: lV,
+         direct: fV,
+         matchedAt: KV,
+         rematch: yV
+       } = VV;
+       const IV = fV ? 1 / 0 : KV;
+       let dV;
+       try {
+         dV = await (0, tG.loadWasmPlay)()
+       } catch (XV) {
+         return console.error("The wasm client did not load:", XV), (0, CV.o)({
+           websocketUrl: null
+         }), kV.c.errorWithCode(String(XV), iV.o.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L665) · [Before (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L82)

```diff
-       return fI(new Map(GI.keys().filter((II => II.startsWith("./"))).sort().map((II => [II.slice(2), GI(II)]))))
+       return (0, tG.loadWasmPlay)().catch((() => {})), WG(...arguments)
```

#### 13. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L668) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L85)

```diff
-   9418: (II, LI, eI) => {
+   9659: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L87` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L670-L671) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L87)

```diff
-       c: () => aI
+       b: () => dV,
+       d: () => LV
```

#### 15. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L673-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L673-L875) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L89-L95)

```diff
-     const AI = Array.from({
-       length: 256
-     }, ((II, LI) => {
-       let eI = LI;
-       for (let AI = 0; AI < 8; AI++) eI = 1 & eI ? 3988292384 ^ eI >>> 1 : eI >>> 1;
-       return eI >>> 0
-     }));
+     var kV = FV(9669),
+       iV = FV(36),
+       lV = FV(862),
+       fV = FV(1591),
+       KV = FV(2534),
+       yV = FV(9662),
+       IV = FV(2490);
+     const dV = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       XV = "gameServerRoute";
+     async function MV(VV) {
+       if (!VV.ok) {
+         const GV = await VV.text().catch((() => ""));
+         return 403 === VV.status && GV === kV.b ? "ipv6Refused" : "other"
+       }
+       const GV = await VV.json().catch((() => null));
+       return "object" === typeof GV && null !== GV && Number.isFinite(GV.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L877-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L877-L888) · [Before (L97-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L97-L100)

```diff
-     function XI(II) {
-       let LI = 4294967295;
-       for (const eI of II) LI = AI[255 & (LI ^ eI)] ^ LI >>> 8;
-       return (4294967295 ^ LI) >>> 0
+     function dV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       (0, lV.j)(VV, KV)
+     }
+ 
+     function XV() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).setItem(IV, !0)
+     }
+ 
+     function MV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m;
+       return (0, lV.c)(VV, KV)
```

#### 17. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L104-L105` → after: `L892-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L892-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L892-L954) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L104-L105)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const eI = new TextEncoder,
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fV.m;
+       const FV = (0, lV.c)(GV, KV),
+         dV = function(VV) {
+           const GV = VV.getItem(yV);
+           return "string" !== typeof GV ? null : GV
+         }(GV),
+         XV = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV.m).getItem(IV)
+         }(GV);
+       let MV;
+       return MV = null !== FV && null !== dV && (0, lV.g)(GV, KV) && function(VV, GV, FV) {
+           const iV = (0, kV.Ab)(VV),
+             lV = (0, kV.Ab)(GV),
+             fV = (0, kV.vb)(VV),
+             KV = (0, kV.vb)(GV);
+           return !(iV !== lV || !FV) || iV === lV && fV === KV
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L107-L108` → after: `L956-L995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L956-L995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L956-L995) · [Before (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L107-L108)

```diff
-           time: (aI = LI).getHours() << 11 | aI.getMinutes() << 5 | Math.floor(aI.getSeconds() / 2),
-           date: Math.max(1980, aI.getFullYear()) - 1980 << 9 | aI.getMonth() + 1 << 5 | aI.getDate()
+           cookies: (0, eV.getAllCookiesForGameNameWithVariation)(GV),
+           isMobile: (0, jV.isMobile)(),
+           isUsingCustomGameTexturePack: null !== mV && BV(mV),
+           generalCookies: {
+             joinDiscord: !!wV.j.getItem("DiscordPressed"),
+             newGo: LV.c,
+             ...(0, OV.f)(VV.getMetricsCookies()),
+             trafficCode: aV,
+             compliance: jV.compliance,
+             [fV.d]: String(!(0, TV.d)())
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, jV.getBrowserName)(),
+             version: (0, jV.getBrowserVersion)(),
+             platform: navigator.platform,
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L110-L121` → after: `L997-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L997-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L997-L1002) · [Before (L110-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L110-L121)

```diff
-       var aI;
-       const KI = [],
-         SI = [];
-       let fI = 0;
-       for (const HI of II) {
-         const II = eI.encode(HI.name),
-           LI = eI.encode(HI.text),
-           aI = XI(LI),
-           GI = new DataView(new ArrayBuffer(30));
-         GI.setUint32(0, 67324752, !0), GI.setUint16(4, 20, !0), GI.setUint16(6, 2048, !0), GI.setUint16(8, 0, !0), GI.setUint16(10, AI.time, !0), GI.setUint16(12, AI.date, !0), GI.setUint32(14, aI, !0), GI.setUint32(18, LI.length, !0), GI.setUint32(22, LI.length, !0), GI.setUint1 … [truncated]
-         const uI = new DataView(new ArrayBuffer(46));
-         uI.setUint32(0, 33639248, !0), uI.setUint16(4, 20, !0), uI.setUint16(6, 20, !0), uI.setUint16(8, 2048, !0), uI.setUint16(10, 0, !0), uI.setUint16(12, AI.time, !0), uI.setUint16(14, AI.date, !0), uI.setUint32(16, aI, !0), uI.setUint32(20, LI.length, !0), uI.setUint32(24, L … [truncated]
+       return null !== mV && (0, IV.mc)(mV) ? (UV.lobbyName = (0, kV.g)(mV, (0, kV.r)(GV), FV), {
+         roomName: `classic_${dV.f}`,
+         joinOptions: UV
+       }) : {
+         roomName: GV,
+         joinOptions: UV
```

#### 20. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L132-L181` → after: `L1006-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1006-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L1006-L1036) · [Before (L132-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L132-L181)

```diff
-   42999: (II, LI, eI) => {
-     var AI = {
-       "./bloxd-api.wgsl": 7625,
-       "./clouds/clouds.wgsl": 43004,
-       "./clouds/pack.json": 43008,
-       "./clouds/pack.wgsl": 43015,
-       "./crack/pack.json": 43020,
-       "./crack/pack.wgsl": 43028,
-       "./default/pack.json": 43033,
-       "./default/pack.wgsl": 7633,
-       "./dissolve/pack.json": 43040,
-       "./dissolve/pack.wgsl": 43044,
-       "./invert/pack.json": 43048,
-       "./invert/pack.wgsl": 43050,
-       "./preset_high/clouds.wgsl": 43058,
-       "./preset_high/common.wgsl": 43060,
- ... (34 more removed lines; see GitHub link above)
+   42140: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => iV
+     });
+     var kV = FV(1699);
+ 
+     function iV(VV) {
+       const GV = Math.round(performance.now());
+       if ("finish" === VV.step) {
+         const {
+           tookMs: FV,
+           ...iV
+         } = VV;
+         (0, kV.logClientMeasurement)("wasm_load_ahead", {
+           ms: GV,
+           took: Math.round(FV)
+ ... (15 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L184-L185` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L1039) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L184-L185)

```diff
-       var LI = aI(II);
-       return eI(LI)
+       return `${kV}${VV}`
```

#### 22. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L189-L193` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L1043) · [Before (L189-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L189-L193)

```diff
-       if (!eI.o(AI, II)) {
-         var LI = new Error("Cannot find module '" + II + "'");
-         throw LI.code = "MODULE_NOT_FOUND", LI
-       }
-       return AI[II]
+       return VV.slice(kV.length)
```

#### 23. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L195-L326` → after: `L1045-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1045-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L1045-L1053) · [Before (L195-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L195-L326)

```diff
-     XI.keys = function() {
-       return Object.keys(AI)
-     }, XI.resolve = aI, II.exports = XI, XI.id = 42999
-   },
-   43004: II => {
-     II.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43008: II => {
-     II.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43015: II => {
-     II.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43020: II => {
-     II.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function fV(VV) {
+       return VV.startsWith(iV("game-server-"))
+     }
+ 
+     function KV(VV) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(VV)
+     }
+     const yV = "ipv6_unsupported"
```

#### 24. `bundles/bloxd.io/chunks/js/169.js` (Changed code · before: `L328-L329` → after: `L1055-L1064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-25b9c4637dd9f78b3cedb218e9dbbb55a1c2d772b32f6d6813dd08535e580fc2) · [After (L1055-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/169.js#L1055-L1064) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/169.js#L328-L329)

```diff
-   43224: II => {
-     II.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   42125: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => iV
+     });
+     var kV = FV(146);
+ 
+     function iV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = (0, kV.q)(VV)) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : VV
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/170.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/170.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251)

#### 1. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L4)

```diff
-   13114: (II, LI, eI) => {
+   9662: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L6)

```diff
-       b: () => zI
+       b: () => fV,
+       f: () => iV,
+       g: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L69` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L10-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L10-L36) · [Before (L8-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L8-L69)

```diff
-     var AI = eI(1533),
-       XI = eI(1304),
-       aI = eI(1309),
-       KI = eI.n(aI),
-       SI = eI(73),
-       fI = eI(1905),
-       GI = eI(4895),
-       uI = eI(1438),
-       yI = eI(3921),
-       TI = eI(1864),
-       HI = eI(4810),
-       vI = eI(4546),
-       cI = eI(4953),
-       JI = eI(1367),
-       BI = eI(1336);
-     const hI = 15e3,
- ... (46 more removed lines; see GitHub link above)
+     var kV = FV(1173);
+     class iV extends Error {
+       constructor(VV) {
+         super("The game server didn't answer in time"), this.leg = VV, this.name = "SeatRequestTimedOut"
+       }
+     }
+     const lV = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L71-L242` → after: `L38-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L38-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L38-L64) · [Before (L71-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L71-L242)

```diff
-           return GI(), () => {
-             SI = !0, clearTimeout(aI)
-           }
-         }), [II, LI, XI, eI, AI]), aI.requestKey === XI ? aI.leaderboard : {
-           status: "loading"
-         }
-       }(eI, sI), lI = function(II) {
-         const LI = (0, SI.useRef)(null),
-           eI = (0, SI.useRef)(0),
-           AI = (0, SI.useRef)(),
-           [XI, aI] = (0, SI.useState)({});
-         return (0, SI.useEffect)((() => {
-           const XI = null === II || void 0 === II ? void 0 : II.entries;
-           if (!XI) return;
-           const KI = new Map(XI.map((II => [II.player.name, II.value]))),
-             SI = LI.current;
- ... (156 more removed lines; see GitHub link above)
+           this.waiting.add(FV), VV.addEventListener("abort", FV, {
+             once: !0
+           })
+         }))
+       }
+     };
+     class fV {
+       constructor(VV) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new kV.c(45e3, VV), this.slow = new kV.c(8e3, (() => {
+           this.countedSlow = !0, lV.add()
+         }))
+       }
+       restart() {
+         lV.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L246-L290` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L77) · [Before (L246-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L246-L290)

```diff
-       let {
-         event: LI,
-         progress: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, uI.C)(), XI = null !== eI && LI.prizeGoals.some(((II, LI) => eI[LI] >= II.target));
-       let aI = 1 === LI.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return XI && (aI = "gameEvents:prizeEarned"), (0, BI.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, BI.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: AI(aI)
-         }), (0, BI.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: LI.prizeGoals.map(((II, LI) => {
- ... (29 more removed lines; see GitHub link above)
+       return (VV / iV).toFixed(1)
```

#### 6. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L293-L295` → after: `L80-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L80-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L80-L87) · [Before (L293-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L293-L295)

```diff
-   13105: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => iL
+   41714: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       e: () => yV,
+       g: () => KV,
+       h: () => fV,
+       k: () => IV,
+       n: () => dV
```

#### 7. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L297-L329` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L89-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L89-L99) · [Before (L297-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L297-L329)

```diff
-     var AI = eI(1533),
-       XI = eI(435),
-       aI = eI(5083),
-       KI = eI(5043),
-       SI = eI(5099),
-       fI = eI(6367),
-       GI = eI(1438),
-       uI = eI(42),
-       yI = eI(2294),
-       TI = eI(1745),
-       HI = eI(1853),
-       vI = eI(1309),
-       cI = eI.n(vI),
-       JI = eI(2203),
-       BI = eI(73),
-       hI = eI(97),
- ... (17 more removed lines; see GitHub link above)
+     var kV = FV(948);
+     const iV = 32 * FV(41457).c,
+       lV = 6144,
+       fV = 4608,
+       KV = 512,
+       yV = function() {
+         const VV = MV(kV.h.maxChunkHorizAddDistance + 1, kV.h.maxChunkVertAddDistance + 1);
+         let GV = VV;
+         for (; XV(GV) < VV;) GV++;
+         return GV
+       }();
```

#### 8. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L332-L426` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L102) · [Before (L332-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L332-L426)

```diff
-       let {
-         gameNameWithVariation: LI
-       } = II;
-       const eI = (0, lI.z)(LI),
-         [AI, XI] = (0, BI.useState)(null);
-       if ((0, BI.useEffect)((() => {
-           if (!eI) return;
-           let II = !0;
-           return Promise.all([(0, nI.h)(eI), (0, OI.h)()]).then((LI => {
-             let [eI] = LI;
-             II && XI(eI)
-           })).catch((II => {
-             console.error(`Failed to load the page copy for ${eI.name}`, II)
-           })), () => {
-             II = !1
-           }
- ... (79 more removed lines; see GitHub link above)
+       return Math.floor(iV * VV / lV)
```

#### 9. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L460-L481` → after: `L106-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L106-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L106-L114) · [Before (L460-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L460-L481)

```diff
-       let {
-         preview: LI,
-         isBroken: eI
-       } = II;
-       const AI = null === LI ? null : (0, KI.e)(LI, "small"),
-         XI = (0, aI.c)(null !== AI && void 0 !== AI ? AI : KI.p);
-       return null === LI ? (0, ZI.jsx)("div", {
-         className: cI()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: eI
-         }),
-         children: (0, ZI.jsx)(iI.d, {
-           name: eI ? "triangle-exclamation" : "star"
-         })
-       }) : (0, ZI.jsx)("div", {
-         className: cI()("FeaturedGamesPopupSlotThumbnail", fI.j),
-         style: (0, fI.h)(XI),
- ... (6 more removed lines; see GitHub link above)
+       const GV = XV(VV);
+       let FV = kV.h.maxChunkHorizAddDistance,
+         iV = kV.h.maxChunkVertAddDistance;
+       if (MV(FV + 1, iV + 1) <= GV) return null;
+       for (; MV(FV + 1, iV + 1) > GV && (FV > 0 || iV > 0);) FV > iV ? FV-- : iV--;
+       return {
+         horizontal: FV,
+         vertical: iV
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L485-L591` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L118) · [Before (L485-L591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L485-L591)

```diff
-       let {
-         schematicId: LI,
-         gameName: eI
-       } = II;
-       const {
-         userContext: AI
-       } = (0, CI.d)(), aI = (0, HL.c)(), [KI, SI] = (0, BI.useState)(null), [fI, GI] = (0, BI.useState)(null), [uI, yI] = (0, BI.useState)(!1), TI = (0, BI.useCallback)((() => {
-         GI(null), EI.b.getFeaturedGames(AI).then((II => {
-           aI.current && SI(II.slots)
-         })).catch((II => {
-           console.error("Failed to get featured games", II), aI.current && GI("Failed to load featured games")
-         }))
-       }), [AI, aI]);
-       (0, BI.useEffect)((() => {
-         TI()
-       }), [TI]);
- ... (91 more removed lines; see GitHub link above)
+       return VV - Math.floor(VV / 6)
```

#### 11. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L598-L621` → after: `L121-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L121-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L121-L128) · [Before (L598-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L598-L621)

```diff
-     function dL(II) {
-       let {
-         customLobbies: LI,
-         favouriteLobbies: eI,
-         toggleLikeLobby: AI,
-         showReport: XI
-       } = II;
-       const [aI, KI] = (0, BI.useState)(pL);
-       return (0, BI.useEffect)((() => {
-         if (aI >= LI.length) return;
-         let II = !0;
-         return (0, OI.h)().then((() => {
-           II && KI(aI + zL)
-         })), () => {
-           II = !1
-         }
- ... (8 more removed lines; see GitHub link above)
+     function MV(VV, GV) {
+       const FV = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && GV >= 2 && VV >= 2.5,
+         kV = Math.max(VV, GV);
+       let iV = 0;
+       for (let lV = -kV; lV <= kV; lV++)
+         for (let fV = -kV; fV <= kV; fV++)
+           for (let KV = -kV; KV <= kV; KV++) LV(VV, GV, lV, FV && 1 === Math.abs(fV) ? 0 : fV, KV) && iV++;
+       return iV
```

#### 12. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L655-L673` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L131-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L131-L133) · [Before (L655-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L655-L673)

```diff
-     function ZL(II, LI) {
-       const eI = GL.j[II.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, KI.e)(II, "large"),
-         badges: [],
-         category: II.gameCategory,
-         title: void 0 !== (null === eI || void 0 === eI ? void 0 : eI.title) ? LI(eI.title) : II.name,
-         variationTitle: null,
-         description: void 0 !== (null === eI || void 0 === eI ? void 0 : eI.description) ? LI(eI.description) : II.description,
-         ownerSocialPreviewWithoutLocation: "owner" in II ? II.owner : null,
-         ccu: II.ccu,
-         favourites: II.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in II ? II.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
- ... (3 more removed lines; see GitHub link above)
+     function LV(VV, GV, FV, kV, iV) {
+       const lV = FV * FV + iV * iV;
+       return VV === GV ? lV + kV * kV <= VV * VV : VV > GV ? Math.abs(kV) <= GV && lV + kV * kV <= VV * VV : lV <= VV * VV && lV + kV * kV <= GV * GV
```

#### 13. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L677-L684` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L155) · [Before (L677-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L677-L684)

```diff
-       var LI, eI, AI;
-       return null !== (LI = null !== (eI = (0, DL.h)() ? function(II) {
-         for (const [LI, eI] of Object.entries(OL)) {
-           const AI = [LI, ...eI.map((II => (0, LL.Hb)(LI, II)))];
-           if (AI.includes(II)) return AI
-         }
-         return null
-       }(II) : null) && void 0 !== eI ? eI : null === (AI = GL.d[II]) || void 0 === AI ? void 0 : AI.listedVariations) && void 0 !== LI ? LI : null
+       return "footprint" !== VV && "gcPressure" !== VV
```

#### 14. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L688-L696` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L158-L159) · [Before (L688-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L688-L696)

```diff
-     function iL() {
-       const {
-         gameNameWithVariation: II
-       } = (0, RI.z)();
-       if ((0, BI.useEffect)(UL.y, []), II && (0, oI.r)(II)) return (0, ZI.jsx)(VL, {
-         urlId: II
-       }, II);
-       const LI = II && (0, IL.l)(II) ? II : "firstParty";
-       return (0, ZI.jsx)(xL, {}, LI)
+     function LV(VV) {
+       return MV(VV) ? "wasm memory was refused" : "gcPressure" === VV ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 15. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L700-L736` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L168-L169) · [Before (L700-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L700-L736)

```diff
-       let {
-         urlId: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, GI.C)(), {
-         userContext: AI,
-         isUserContextUpdating: XI
-       } = (0, CI.d)(), aI = (0, BI.useMemo)((() => (0, rI.d)(LI)), [LI]);
-       (0, BI.useMemo)((() => {
-         if (null === aI) return;
-         const II = xI.userContextManager.peekCurrentUserContext();
-         (null !== II ? EI.b.getGame(II, aI.schematicId) : xI.userContextManager.getCurrentUserContext().then((II => EI.b.getGame(II, aI.schematicId)))).catch((II => {
-           null === (0, EI.f)(II) && console.error(`Failed to get the custom game ${aI.schematicId}`, II), (0, rI.c)(LI)
-         }))
-       }), [aI, LI]);
- ... (21 more removed lines; see GitHub link above)
+       const GV = gV + (0, iV.k)(VV) + VV * YV;
+       return Math.ceil((2 * eV + GV) / lV) * lV
```

#### 16. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L739-L740` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L181-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L181-L182) · [Before (L739-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L739-L740)

```diff
-     function EL(II, LI) {
-       (0, qI.navigateToHomePage)(), (0, nL.e)(II, LI)
+     function tV(VV) {
+       return VV >= iV.b ? oV : OV
```

#### 17. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L743-L792` → after: `L186-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L186-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L186-L207) · [Before (L743-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L743-L792)

```diff
-     function xL(II) {
-       var LI, eI, SI, vI, nI, DI, OI, MI;
-       let {
-         gameNameWithVariation: NI,
-         knownCustomGame: QI = null
-       } = II;
-       const {
-         t: xI
-       } = (0, GI.C)();
-       (0, SL.h)();
-       const YI = (0, SL.p)(),
-         {
-           userContext: rI,
-           isUserContextUpdating: gI
-         } = (0, CI.d)(),
-         oI = (0, mL.e)(),
- ... (34 more removed lines; see GitHub link above)
+     function AV(VV, GV, FV) {
+       return VV + GV + qV > FV
+     }
+     const TV = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? VV => {
+         requestIdleCallback(VV)
+       } : null
+     };
+     class cV {
+       constructor(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TV;
+         this.memory = VV, this.readPeakStoredChunks = GV, this.onError = FV, this.clock = kV, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L794-L813` → after: `L209-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L209-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L209-L226) · [Before (L794-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L794-L813)

```diff
-       }), [UL]);
-       const [nL, DL] = (0, BI.useState)(""), OL = BI.useRef(null), [iL, VL] = (0, BI.useState)(), xL = (0, IL.l)(pL.gameNameWithVariation), rL = (0, BI.useMemo)((() => xL ? null : function(II, LI, eI) {
-         var AI, XI;
-         const aI = GL.d[II];
-         return (0, ML.G)(aI) ? null : {
-           listedVariations: jL(II),
-           backgroundImage: (0, KI.k)(II, (0, KI.b)(aI)),
-           badges: (0, yI.filterBadges)(aI.badges),
-           category: aI.type,
-           title: eI(aI.title),
-           variationTitle: aI.variationTitle ? eI(aI.variationTitle) : null,
-           description: eI(aI.description),
-           ownerSocialPreviewWithoutLocation: null,
-           ccu: null !== LI ? null !== (AI = LI[II]) && void 0 !== AI ? AI : 0 : null,
-           favourites: null,
-           isFavourite: null,
- ... (4 more removed lines; see GitHub link above)
+       }
+       setShedUntilBallast() {
+         this.shedUntilBallast = !0
+       }
+       get shedCount() {
+         return this.sheds
+       }
+       shedDistanceInUse() {
+         return this.distanceInUse
+       }
+       setFootprint(VV) {
+         this.footprint = VV
+       }
+       setGcPressure(VV) {
+         this.gcPressure = {
+           highEpisode: VV,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L815-L821` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L228-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L228-L234) · [Before (L815-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L815-L821)

```diff
-       }(pL.gameNameWithVariation, YI, xI)), [xL, pL.gameNameWithVariation, YI, xI]), [RL, qL] = (0, BI.useState)(!1), [tL, gL] = (0, BI.useState)(null), [PL, bL] = (0, BI.useState)((() => QI ? ZL(QI, xI) : NL)), kL = null !== rL && void 0 !== rL ? rL : PL, [oL] = (0, BI.useState) … [truncated]
-         keepPrevious: !0,
-         decode: !0
-       }), {
-         recentlyPlayedPublicLobbies: Le,
-         recentlyPlayedCustomLobbies: ee
-       } = (0, BI.useMemo)((() => function(II, LI, eI, AI) {
+       }
+       setCeiling(VV) {
+         this.ceilingBytes = VV, this.call((() => {
+           this.memory.setCeiling(VV)
+         }), void 0)
+       }
+       ceilingMayRefuse(VV, GV) {
```

#### 20. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L823-L837` → after: `L236-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L236-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L236-L250) · [Before (L823-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L823-L837)

```diff
-         const aI = II => {
-             const eI = (0, IL.y)(II),
-               AI = LI.find((LI => "custom" === LI.type ? LI.schematicId === eI : LI.gameNameWithVariation === II));
-             return AI ? [...AI.recentLobbies] : []
-           },
-           KI = (0, yI.getRecentGameNameWithVariationLobbiesKey)(II),
-           SI = null !== (XI = uI.g.getItem(KI)) && void 0 !== XI ? XI : [],
-           fI = [...aI(II), ...SI],
-           GI = [];
-         for (const uI of fI)(0, yL.v)(uI) && !GI.includes(uI) && GI.push(uI);
-         let TI = fI;
-         if (eI) {
-           const II = aI("classic_worlds"),
-             LI = fI.filter((LI => !II.includes(LI)));
-           TI = [...II, ...LI]
+         return AV(this.memory.memoryBytes(), VV, null !== (FV = this.ceilingBytes) && void 0 !== FV ? FV : GV)
+       }
+       reserveAtJoin(VV) {
+         let {
+           targetBytes: GV,
+           leastBytes: FV
+         } = VV;
+         const kV = this.memory.memoryBytes(),
+           iV = kV + FV,
+           lV = Math.max(GV + (this.ballastOn() ? dV : 0), iV),
+           fV = this.call((() => this.memory.reserveUpFront(lV) ? "target" : lV > iV && this.memory.reserveUpFront(iV) ? "least" : "none"), "none");
+         if (this.stopped) return !1;
+         if ("target" !== fV) {
+           const VV = "least" === fV ? `took ${iV} bytes instead` : "frames grow it in steps";
+           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${lV} bytes was refused at ${kV} bytes; ${VV}`)
```

#### 21. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L839-L844` → after: `L252-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L252-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L252-L262) · [Before (L839-L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L839-L844)

```diff
-         const HI = [],
-           vI = !1 === AI ? [] : TI;
-         for (const uI of vI)(0, yL.v)(uI) || HI.includes(uI) || HI.push(uI);
-         return {
-           recentlyPlayedPublicLobbies: GI,
-           recentlyPlayedCustomLobbies: HI
+         return this.joinReserveTaken = fV, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== fV && this.shedFor("joinReserve"), "none" !== fV
+       }
+       afterFrame() {
+         if (this.stopped) return;
+         const VV = this.clock.now(),
+           GV = null !== this.stepsHeldUntil && VV >= this.stepsHeldUntil;
+         if (GV && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
+         if (null === this.stepsHeldUntil && VV >= this.ballastCheckAt) {
+           const GV = this.takeBallast(VV);
+           if (this.stopped) return;
+           if (0 === GV && this.shedUntilBallast && !this.stepsRefused && (this.stepForBallast(VV), this.stopped)) return
```

#### 22. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L846-L863` → after: `L264-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L264-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L264-L311) · [Before (L846-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L846-L863)

```diff
-       }(pL.gameNameWithVariation, oI, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies)), [pL.gameNameWithVariation, oI, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies]), [Ae, Xe] = (0, BI.useState)(!0), [ae, Ke] = (0, BI.useState)([]), [Se, fe] = (0 … [truncated]
-         (0, hI.unstable_batchedUpdates)((() => {
-           VL(II), bL((LI => ({
-             ...ZL(II, xI),
-             isFavourite: LI.isFavourite
-           })))
-         }))
-       }), [xI]);
-       (0, BI.useEffect)((() => {
-         null === KL.e.get("gameEntrySource") && (0, KL.m)("gameInformationPageDirect")
-       }), []);
-       const He = (0, BI.useRef)(null);
-       (0, BI.useEffect)((() => {
-         const II = II => {
-             He.current = II.target instanceof Element ? II.target.closest("a, button") : null
-           },
- ... (2 more removed lines; see GitHub link above)
+         const FV = this.stepsRefused || null !== this.stepsHeldUntil ? "none" : this.call((() => this.memory.lowWater()), "none"),
+           kV = GV && "now" === FV ? "none" : FV,
+           {
+             requestIdle: iV
+           } = this.clock;
+         "now" === kV || null !== this.pendingSince && VV - this.pendingSince >= 500 ? this.step() : "idle" === kV && null === this.pendingSince && (null === iV ? this.step() : (this.pendingSince = VV, iV((() => {
+           null !== this.pendingSince && this.step()
+         })))), VV - this.statsAt >= 1e3 && (this.statsAt = VV, this.refreshStats(), this.checkFootprint(), this.checkGcPressure(VV))
+       }
+       refreshStats() {
+         this.call((() => {
+           var VV, GV;
+           (this.main = this.memory.stats(), this.peakStoredChunks = this.readPeakStoredChunks(), this.sheds > 0 && null !== this.shedding) && (this.distanceInUse = null !== (GV = this.shedding.readDistanceInUse()) && void 0 !== GV ? GV : this.distanceInUse);
+           null === (VV = this.footprint) || void 0 === VV || VV.read(this.memory.memoryBytes() + this.workersMemoryBytes())
+         }), void 0)
+       }
+ ... (32 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L865-L866` → after: `L313-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L313-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L313-L319) · [Before (L865-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L865-L866)

```diff
-         return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", LI, !0), () => {
-           document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", LI, !0)
+         null !== this.joinReserveTaken && (iV.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (iV.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
+         const lV = this.main;
+         if (lV) {
+           iV.wasmMemoryMain = pV(lV);
+           const VV = Math.max(0, lV.peakLiveBytes - this.ballastPeakBytes),
+             GV = 0 === this.peakStoredChunks ? "-" : (VV / this.peakStoredChunks / kV.b).toFixed(1);
+           iV.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${GV} KiB`
```

#### 24. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L868-L893` → after: `L321-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L321-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L321-L333) · [Before (L868-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L868-L893)

```diff
-       }), []), (0, wI.c)("Enter", (II => {
-         const LI = II.target instanceof Element ? II.target : null;
-         if (II.defaultPrevented || null !== LI && void 0 !== LI && LI.closest("input, textarea, select")) return;
-         const eI = null === LI || void 0 === LI ? void 0 : LI.closest("a, button");
-         eI && eI !== He.current || (II.preventDefault(), Ue())
-       })), (0, mI.e)(qI.navigateToHomePage);
-       const ve = Le.length > 0 || ee.length > 0,
-         ce = Le[0],
-         Je = zL.asksLeader || !kL.useRejoinLastLobbyButton || 0 === Le.length,
-         Be = xL && null === kL.ownerSocialPreviewWithoutLocation,
-         he = rI.getPlayerName() === (null === iL || void 0 === iL || null === (LI = iL.owner) || void 0 === LI ? void 0 : LI.name),
-         pe = rI.playerHasRank("developer") || rI.playerHasRank("admin") && he ? (0, eL.f)(pL.gameNameWithVariation, !0) : null,
-         ze = null !== (eI = null === (SI = kL.badges.find((II => "event" === II.type))) || void 0 === SI ? void 0 : SI.event) && void 0 !== eI ? eI : null,
-         de = Je ? HI.k : HI.f,
-         Ce = function(II, LI, eI, AI) {
-           const XI = void 0 === LI || eI ? null : AI("homePage:rejoinLobbyNumber", {
- ... (10 more removed lines; see GitHub link above)
+         for (const [kV, {
+             stats: KV,
+             gone: yV
+           }] of this.workers) iV[`wasmMemory${kV}`] = pV(KV) + (yV ? " (gone)" : "");
+         const fV = null !== (VV = null === (GV = this.footprint) || void 0 === GV ? void 0 : GV.describe()) && void 0 !== VV ? VV : null;
+         return null !== fV && (iV.wasmMemoryFootprint = fV), iV
+       }
+       pageKillSnapshot() {
+         var VV, GV, FV, iV, lV;
+         let fV = (null !== (VV = null === (GV = this.main) || void 0 === GV ? void 0 : GV.reservesRefused) && void 0 !== VV ? VV : 0) + this.replacedRefusals.reserves,
+           KV = (null !== (FV = null === (iV = this.main) || void 0 === iV ? void 0 : iV.allocationsRefused) && void 0 !== FV ? FV : 0) + this.replacedRefusals.allocations;
+         for (const {
+             stats: kV
```

#### 25. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L895-L970` → after: `L335-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L335-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L335-L343) · [Before (L895-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L895-L970)

```diff
-         }(nL, ce, !Je, xI),
-         we = (0, ZI.jsx)(TI.c, {
-           tooltipInner: (0, ZI.jsx)("div", {
-             children: xI("homePage:quickPlayInfo")
-           }),
-           hoverOnly: !0,
-           children: (0, ZI.jsx)(de, {
-             className: "GameInformationButton",
-             padDefaultFocus: Je,
-             disabled: zL.requested,
-             onClick: () => {
-               Ue()
-             },
-             children: (0, ZI.jsxs)("div", {
-               className: "GameInformationButtonInner",
-               children: [Je && !zL.requested && (0, ZI.jsxs)(ZI.Fragment, {
- ... (60 more removed lines; see GitHub link above)
+           of this.workers.values()) fV += kV.reservesRefused, KV += kV.allocationsRefused;
+         return {
+           wasmMainMiB: Number((0, kV.d)(this.memory.memoryBytes())),
+           wasmWorkersMiB: Number((0, kV.d)(this.workersMemoryBytes())),
+           peakStoredChunks: this.peakStoredChunks,
+           refusedReserves: fV,
+           refusedAllocations: KV,
+           sheds: this.sheds,
+           ...null === (lV = this.footprint) || void 0 === lV ? void 0 : lV.snapshot()
```

#### 26. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L972-L1675` → after: `L345-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L345-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L345-L350) · [Before (L972-L1675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L972-L1675)

```diff
-       }), [gI, pL, Ge, kL.showWorldsInsteadOfCustomLobbies, kL.canCreateCustomLobbies, rI]);
-       const se = (0, BI.useCallback)((async II => {
-           try {
-             if (!Se) return;
-             Se.includes(II) ? (EI.b.unfavouriteLobby(rI, II), fe(Se.filter((LI => LI !== II)))) : (EI.b.favouriteLobby(rI, II).catch((II => {
-               console.error("Failed to favourite lobby", II)
-             })), fe([...Se, II]))
-           } catch (LI) {
-             console.error("Failed to like lobby", LI)
-           }
-         }), [rI, Se]),
-         We = (null === iL || void 0 === iL ? void 0 : iL.schematicId) === (0, IL.y)(cL.gameNameWithVariation) ? iL : null,
-         Fe = We && (0, lI.A)(cL.gameNameWithVariation, (II => xI(II)), We);
-       (0, tI.e)(We && (0, lI.u)(cL.gameNameWithVariation, We));
-       const le = VI.featureFlags.canUseCustomLobbies && !0 === kL.canCreateCustomLobbies;
-       (0, BI.useEffect)((() => {
- ... (688 more removed lines; see GitHub link above)
+       }
+       workersMemoryBytes() {
+         let VV = 0;
+         for (const {
+             stats: GV,
+             gone: FV
```

#### 27. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1677` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L352-L353) · [Before (L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L1677)

```diff
-         }
+           of this.workers.values()) VV += FV ? 0 : GV.memoryBytes;
+         return VV
```

#### 28. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1679-L1708` → after: `L355-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L355-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L355-L391) · [Before (L1679-L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L1679-L1708)

```diff
-     }
- 
-     function SI(II) {
-       return null === II.manualOverride && II.rows.some((II => "reportHold" === II.kind && !II.passed))
-     }
-   },
-   12915: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => JI,
-       e: () => BI
-     });
-     var AI = eI(707),
-       XI = eI(896),
-       aI = eI(733),
-       KI = eI(1285),
-       SI = eI(424),
- ... (14 more removed lines; see GitHub link above)
+       checkFootprint() {
+         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       }
+       checkGcPressure(VV) {
+         const GV = this.gcPressure;
+         if (null === GV) return;
+         if (null !== GV.nextAt || "undefined" !== typeof document && document.hidden || (GV.nextAt = VV + 6e4), null === GV.nextAt || VV < GV.nextAt) return;
+         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
+         const FV = GV.highEpisode();
+         null !== FV && FV !== GV.shedEpisode && (GV.shedEpisode = FV, GV.nextAt = VV + 3e4, this.shedFor("gcPressure"))
+       }
+       step() {
+         this.reserveStep(IV, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       }
+       reserveStep(VV, GV) {
+         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(VV)), GV)
+ ... (21 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1710-L1759` → after: `L393-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L393-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L393-L410) · [Before (L1710-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L1710-L1759)

```diff
-           gameNameWithVariation: LI,
-           lobbyName: eI,
-           shownLobbyName: AI
-         } = fI.gameBridge.latest("connectedGame"), XI = "classic" === LI && (0, SI.q)(eI) ? AI : await (0, GI.f)(II, LI, eI);
-         return "" !== XI ? II("general:cantJoinGame", {
-           game: XI
-         }) : II("general:cantJoinThisGame")
-       }(II).then((eI => {
-         dI(II, eI, LI.message)
-       })), !0;
-       const {
-         joinFailure: KI
-       } = LI.debugResult, uI = "refused" === (null === KI || void 0 === KI ? void 0 : KI.at) ? KI.code : null;
-       return uI === XI.e.reviewLobbyEmpty.code ? (dI(II, II("general:cantJoinThisGame"), XI.e.reviewLobbyEmpty.text), !0) : uI === XI.e.schematicNotPublished.code ? (async function(II, LI) {
-         const eI = hI(),
-           AI = await zI(eI);
- ... (34 more removed lines; see GitHub link above)
+           shedding: GV
+         } = this;
+         if (null === GV) return;
+         this.pendingSince = null;
+         const FV = this.call((() => GV.shed(VV)), null);
+         if (this.stopped) return;
+         if (null === FV) return void(MV(VV) && this.stopSteps("nothing is left to shed"));
+         this.sheds++, this.shedCap = FV, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
+         const kV = "gcPressure" === VV ? ++this.gcSheds : this.sheds - this.gcSheds;
+         GV.report(VV, kV, this.details())
+       }
+       call(VV, GV) {
+         if (this.stopped) return GV;
+         try {
+           return VV()
+         } catch (FV) {
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/170.js` (Changed code · before: `L1810-L1816` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09ec103691a7c0e933730767badf65dc7b03ab927f5eddbb7929ff7b72a12251) · [After (L415-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/170.js#L415-L416) · [Before (L1810-L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/170.js#L1810-L1816)

```diff
-       return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const HI = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       const GV = (VV, GV) => `${VV}/${(0,kV.d)(GV)}`;
+       return `memory ${(0,kV.d)(VV.memoryBytes)} live ${(0,kV.d)(VV.liveBytes)} peak ${(0,kV.d)(VV.peakLiveBytes)} unused ${(0,kV.d)(VV.unusedBytes)} ceiling ${(0,kV.d)(VV.ceilingBytes)} MiB; grows upFront ${GV(VV.grows.upFront,VV.grownBytes.upFront)} ahead ${GV(VV.grows.ahead,VV … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L62` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L4-L62)

```diff
-   42196: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => fI,
-       g: () => cI,
-       k: () => uI,
-       l: () => SI,
-       m: () => yI,
-       p: () => vI,
-       q: () => KI,
-       r: () => HI
-     });
-     var AI = eI(2294);
-     let XI = !1;
-     const aI = [];
- 
-     function KI(II) {
- ... (43 more removed lines; see GitHub link above)
+   42996: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getShaderKitDownloads: () => dV
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L64-L87` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L8-L9) · [Before (L64-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L64-L87)

```diff
-     var AI = eI(2510);
-     const XI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       aI = II => "string" === typeof II.icon && "" !== II.icon && "string" === typeof II.keycode && XI.test(II.keycode),
-       KI = II => "Space" === II ? "_" : AI.l[II]
-   },
-   42105: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => aI,
-       f: () => KI,
-       h: () => SI
-     });
-     let AI = !1;
-     const XI = [];
- 
-     function aI() {
-       return AI
- ... (8 more removed lines; see GitHub link above)
+     var kV = FV(9673);
+     const iV = "low high ultra".split(" ");
```

#### 3. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L128` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L11-L19) · [Before (L89-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L89-L128)

```diff
-     function SI(II) {
-       XI.push(II)
-     }
-   },
-   42853: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => AI
-     });
-     class AI {
-       constructor(II) {
-         this.events = II, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(II, LI) {
-         if (null === II) return this.recent.length = 0, void this.endEpisode(LI);
-         if (this.sampleSum += II, this.sampleCount++, this.recent.push(II), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, II), this.episode.sum += II, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const eI = function(II) {
- ... (24 more removed lines; see GitHub link above)
+     function lV(VV, GV) {
+       var FV, kV;
+       const iV = null !== (FV = null === (kV = /^\/\/ ?(.*)$/m.exec(GV)) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : "";
+       return {
+         name: VV,
+         fileName: VV,
+         detail: /^[^.]*\.?/.exec(iV)[0],
+         blob: () => new Blob([GV], {
+           type: "text/plain"
```

#### 4. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L140` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L25-L26) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L140)

```diff
-       return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
+       const GV = iV.indexOf(VV.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === GV ? iV.length : GV
```

#### 5. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L143-L144` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L29-L30) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L143-L144)

```diff
-     function aI(II) {
-       return Math.round(10 * II) / 10
+     function KV(VV, GV) {
+       return VV.name.localeCompare(GV.name)
```

#### 6. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L154-L162` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L34-L36) · [Before (L154-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L154-L162)

```diff
-       if ("error" === II.type) {
-         const {
-           error: LI,
-           filename: eI
-         } = II;
-         return LI instanceof Error && (eI.startsWith(window.location.origin) || eI.startsWith("wasm://"))
-       }
-       const LI = II.reason;
-       if (LI instanceof Error) {
+       const GV = new Map,
+         FV = [];
+       for (const [kV, fV] of VV) {
```

#### 7. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L164-L288` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L38-L41) · [Before (L164-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L164-L288)

```diff
-         const II = `${LI.name}: ${LI.message}`;
-         return !(0, AI.o)(null !== (eI = LI.stack) && void 0 !== eI ? eI : "") && !(0, AI.k)(II) && !(0, AI.l)(II)
-       }
-       return "string" === typeof LI && !(0, AI.k)(LI)
-     }
-   },
-   42830: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => nI
-     });
-     var AI = eI(26),
-       XI = eI(2562),
-       aI = eI(42105),
-       KI = eI(29),
-       SI = eI(2089),
-       fI = eI(42838),
- ... (109 more removed lines; see GitHub link above)
+         const VV = kV.indexOf("/");
+         if (-1 === VV) {
+           kV.endsWith(".wgsl") && FV.push(lV(kV, fV));
+           continue
```

#### 8. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L290-L368` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L43-L67) · [Before (L290-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L290-L368)

```diff
-       }
-       keyUp(II) {
-         const LI = this.source.now();
-         this.release(II, LI) && this.updateActionBits(LI)
-       }
-       setMouseButtons(II, LI, eI) {
-         const AI = II ^ this.mouseButtons;
-         if (0 === AI) return;
-         const XI = AI & II;
-         this.gameButtons = this.gameButtons & ~XI & II | (eI ? XI : 0), this.mouseButtons = II, this.mouseShortcut = LI;
-         for (const [aI, KI] of CI) 0 !== (AI & aI) && (0 === (II & aI) ? this.keyUp((0, BI.e)(KI)) : !this.typing && this.source.isInPlay() && this.keyDown(KI, LI))
-       }
-       reconcile() {
-         const II = this.playStateChangedAtMs,
-           LI = this.typingTarget;
-         if (this.updateTyping(function(II) {
- ... (63 more removed lines; see GitHub link above)
+         const KV = kV.slice(0, VV),
+           yV = null !== (iV = GV.get(KV)) && void 0 !== iV ? iV : new Map;
+         yV.set(kV.slice(VV + 1), fV), GV.set(KV, yV)
+       }
+       const yV = [...GV].map((VV => {
+           let [GV, FV] = VV;
+           return function(VV, GV) {
+             var FV;
+             const iV = GV.get("pack.json");
+             return {
+               name: iV && null !== (FV = JSON.parse(iV).name) && void 0 !== FV ? FV : VV,
+               fileName: `${VV}.zip`,
+               detail: [...GV.keys()].join(", "),
+               blob: () => {
+                 const FV = (0, kV.c)([...GV].map((GV => {
+                   let [FV, kV] = GV;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L370-L386` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L69-L76) · [Before (L370-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L370-L386)

```diff
-           }
-           return {
-             bound: eI,
-             actionBits: AI
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(II) {
-         this.typingTarget = II, this.setTyping(this.source.isTyping(II))
-       }
-       setTyping(II) {
-         II && !this.typing ? (this.typing = !0, this.releaseAll()) : !II && this.typing && this.playStateChanged(), this.typing = II
-       }
-       emit(II, LI, eI, AI, XI, aI) {
-         const KI = BI.c[II];
-         this.lastRecordMs = Math.max(this.lastRecordMs, aI);
- ... (1 more removed lines; see GitHub link above)
+           }(GV, FV)
+         })),
+         IV = VV => /^preset_/.test(VV.fileName),
+         dV = VV => Number(/^default\.zip$/.test(VV.fileName));
+       return {
+         packs: yV.filter((VV => !IV(VV))).sort(((VV, GV) => dV(GV) - dV(VV) || KV(VV, GV))),
+         presets: yV.filter(IV).sort(((VV, GV) => fV(VV) - fV(GV) || KV(VV, GV))),
+         apiFiles: FV
```

#### 10. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L389-L402` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L79) · [Before (L389-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L389-L402)

```diff
- 
-     function mI(II) {
-       var LI;
-       return null !== (LI = II.composedPath()[0]) && void 0 !== LI ? LI : II.target
-     }
- 
-     function UI(II, LI) {
-       return II.push(LI), () => {
-         const eI = II.indexOf(LI); - 1 !== eI && II.splice(eI, 1)
-       }
-     }
-     const sI = "replayInput",
-       WI = new Set([...vI.D, ...vI.k].filter((II => "replayViewerOpen" !== II && "toggleFreeCam" !== II)));
-     let FI = null;
+     const IV = FV(43001);
```

#### 11. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L405-L427` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L82) · [Before (L405-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L405-L427)

```diff
-       var II;
-       return (null !== (II = XI.c.get("customButtons")) && void 0 !== II ? II : []).filter(uI.g).map((II => II.keycode))
-     }
- 
-     function nI() {
-       return null === FI && "0" !== String(cI.g.getItem(sI)) && (FI = new wI({
-         isInPlay: () => "inGame" === AI.e.get("gameState") && !(0, SI.x)() && !(0, aI.d)() && !(0, HI.c)(),
-         isTyping: GI.g,
-         getBindings: () => ({
-           ...vI.y,
-           customButtons: lI(),
-           pageKeys: (0, fI.d)()
-         }),
-         ignoredActions: WI,
-         onBindingsChanged: II => {
-           KI.i.subscribe("customBindingsChanged", II), XI.c.subscribe("customButtons", II), XI.c.subscribeReset(II), (0, fI.g)(II)
- ... (7 more removed lines; see GitHub link above)
+       return yV(new Map(IV.keys().filter((VV => VV.startsWith("./"))).sort().map((VV => [VV.slice(2), IV(VV)]))))
```

#### 12. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L430` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L85) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L430)

```diff
-   42213: (II, LI, eI) => {
+   9673: (VV, GV, FV) => {
```

#### 13. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L432-L437` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L87) · [Before (L432-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L432-L437)

```diff
-       b: () => KI,
-       e: () => cI,
-       i: () => XI,
-       l: () => SI,
-       o: () => GI,
-       q: () => TI
+       c: () => lV
```

#### 14. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L439-L442` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L89-L95) · [Before (L439-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L439-L442)

```diff
-     var AI = eI(42219);
-     const XI = "data-camera-fade",
-       aI = "data-catches-game-presses",
-       KI = "data-camera-fade-layer";
+     const kV = Array.from({
+       length: 256
+     }, ((VV, GV) => {
+       let FV = GV;
+       for (let kV = 0; kV < 8; kV++) FV = 1 & FV ? 3988292384 ^ FV >>> 1 : FV >>> 1;
+       return FV >>> 0
+     }));
```

#### 15. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L445-L565` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L98-L100) · [Before (L445-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L445-L565)

```diff
-       return II instanceof Element && II.hasAttribute(aI)
-     }
-     let fI = null;
- 
-     function GI(II) {
-       fI = II
-     }
- 
-     function uI() {
-       const II = document.createElement("div"),
-         {
-           style: LI
-         } = II;
-       return LI.position = "absolute", LI.left = "0", LI.right = "0", LI.pointerEvents = "none", II
-     }
- 
- ... (105 more removed lines; see GitHub link above)
+       let GV = 4294967295;
+       for (const FV of VV) GV = kV[255 & (GV ^ FV)] ^ GV >>> 8;
+       return (4294967295 ^ GV) >>> 0
```

#### 16. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L570-L581` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L111-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L111-L129) · [Before (L570-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L570-L581)

```diff
-       return AI.set(II, (null !== (LI = AI.get(II)) && void 0 !== LI ? LI : 0) + 1), aI(), () => {
-         const LI = AI.get(II) - 1;
-         0 === LI ? AI.delete(II) : AI.set(II, LI), aI()
-       }
-     }
- 
-     function SI() {
-       return [...AI.keys()]
-     }
- 
-     function fI(II) {
-       XI.push(II)
+       const fV = [],
+         KV = [];
+       let yV = 0;
+       for (const LV of VV) {
+         const VV = FV.encode(LV.name),
+           GV = FV.encode(LV.text),
+           lV = iV(GV),
+           IV = new DataView(new ArrayBuffer(30));
+         IV.setUint32(0, 67324752, !0), IV.setUint16(4, 20, !0), IV.setUint16(6, 2048, !0), IV.setUint16(8, 0, !0), IV.setUint16(10, kV.time, !0), IV.setUint16(12, kV.date, !0), IV.setUint32(14, lV, !0), IV.setUint32(18, GV.length, !0), IV.setUint32(22, GV.length, !0), IV.setUint1 … [truncated]
+         const dV = new DataView(new ArrayBuffer(46));
+         dV.setUint32(0, 33639248, !0), dV.setUint16(4, 20, !0), dV.setUint16(6, 20, !0), dV.setUint16(8, 2048, !0), dV.setUint16(10, 0, !0), dV.setUint16(12, kV.time, !0), dV.setUint16(14, kV.date, !0), dV.setUint32(16, lV, !0), dV.setUint32(20, GV.length, !0), dV.setUint32(24, G … [truncated]
+       }
+       const IV = KV.reduce(((VV, GV) => VV + GV.length), 0),
+         dV = new DataView(new ArrayBuffer(22));
+       dV.setUint32(0, 101010256, !0), dV.setUint16(8, VV.length, !0), dV.setUint16(10, VV.length, !0), dV.setUint32(12, IV, !0), dV.setUint32(16, yV, !0);
+       const XV = new Uint8Array(yV + IV + 22);
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L584-L599` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L132-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L132-L180) · [Before (L584-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L584-L599)

```diff
-   42845: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => cI,
-       d: () => JI,
-       f: () => BI,
-       j: () => uI,
-       m: () => vI,
-       o: () => TI,
-       q: () => GI,
-       s: () => HI,
-       u: () => yI
-     });
-     var AI = eI(41442);
-     const XI = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43001: (VV, GV, FV) => {
+     var kV = {
+       "./bloxd-api.wgsl": 7798,
+       "./clouds/clouds.wgsl": 43008,
+       "./clouds/pack.json": 43012,
+       "./clouds/pack.wgsl": 43021,
+       "./crack/pack.json": 43030,
+       "./crack/pack.wgsl": 43037,
+       "./default/pack.json": 43039,
+       "./default/pack.wgsl": 7807,
+       "./dissolve/pack.json": 43043,
+       "./dissolve/pack.wgsl": 43052,
+       "./invert/pack.json": 43054,
+       "./invert/pack.wgsl": 43061,
+       "./preset_high/clouds.wgsl": 43069,
+       "./preset_high/common.wgsl": 43075,
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L615-L619` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L184-L185) · [Before (L615-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L615-L619)

```diff
-       KI = II, fI = null === II ? XI : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI
-     }
- 
-     function TI() {
-       return KI
+       var GV = lV(VV);
+       return FV(GV)
```

#### 19. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L623-L639` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L189-L191) · [Before (L623-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L623-L639)

```diff
-       SI = II
-     }
- 
-     function vI() {
-       return SI
-     }
- 
-     function cI() {
-       var II, LI;
-       return !0 === (null === (II = KI) || void 0 === II || null === (LI = II.currentViewer) || void 0 === LI ? void 0 : LI.inPlayback)
-     }
- 
-     function JI(II, LI, eI) {
-       let XI = "off";
-       return !0 === (null === II || void 0 === II ? void 0 : II.recording) ? XI = "rec" : LI ? XI = "busy" : !0 === (null === II || void 0 === II ? void 0 : II.clipping) && (XI = "clip"), "off" === XI && 0 === eI ? null : {
-         recState: XI,
- ... (1 more removed lines; see GitHub link above)
+       if (!FV.o(kV, VV)) {
+         var GV = new Error("Cannot find module '" + VV + "'");
+         throw GV.code = "MODULE_NOT_FOUND", GV
```

#### 20. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L642-L646` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L195-L197) · [Before (L642-L646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L642-L646)

```diff
- 
-     function BI() {
-       var II, LI;
-       return JI(null !== (II = null === (LI = KI) || void 0 === LI ? void 0 : LI.recorder.current) && void 0 !== II ? II : null, fI.busy(), fI.memoryBytes())
-     }
+     iV.keys = function() {
+       return Object.keys(kV)
+     }, iV.resolve = lV, VV.exports = iV, iV.id = 43001
```

#### 21. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L648-L659` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L199-L200) · [Before (L648-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L648-L659)

```diff
-   41442: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => AI,
-       g: () => XI,
-       i: () => aI
-     });
-     const AI = 1024,
-       XI = 1024 * AI;
- 
-     function aI(II) {
-       return (II / XI).toFixed(1)
-     }
+   43008: VV => {
+     VV.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L661-L681` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L202-L203) · [Before (L661-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L661-L681)

```diff
-   9437: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => AI,
-       h: () => aI,
-       k: () => XI,
-       o: () => KI,
-       s: () => fI,
-       t: () => SI
-     });
-     const AI = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       XI = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       aI = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       KI = 3;
- 
-     function SI(II) {
-       return void 0 === II ? -1 : XI.indexOf(II)
- ... (5 more removed lines; see GitHub link above)
+   43012: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 23. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L683-L712` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L205-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/171.js#L205-L329) · [Before (L683-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/171.js#L683-L712)

```diff
-   9444: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => AI,
-       e: () => aI,
-       h: () => SI,
-       l: () => GI
-     });
-     const AI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
-         length: 10
-       }, ((II, LI) => `Digit${LI}`)), ...Array.from({
-         length: 12
-       }, ((II, LI) => `F${LI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((II, LI) => `Numpad${LI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       XI = new Map(AI.map(((II, LI) => [II, LI])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43021: VV => {
+     VV.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43030: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43037: VV => {
+     VV.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43039: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43043: VV => {
+     VV.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43052: VV => {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L4-L6)

```diff
-   43805: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => JL
+   42215: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => RV,
+       l: () => dV,
+       m: () => KV,
+       q: () => XV,
+       t: () => jV,
+       x: () => fV,
+       z: () => LV
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L60` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L15-L17) · [Before (L8-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L8-L60)

```diff
-     eI(7778), eI(9485), eI(9449);
-     var AI = eI(73),
-       XI = eI(7766),
-       aI = eI(1438),
-       KI = eI(7695),
-       SI = eI(1771),
-       fI = eI(1864),
-       GI = eI(1921),
-       uI = eI(1853),
-       yI = eI(1950),
-       TI = eI(9473),
-       HI = eI(9478),
-       vI = eI(7758),
-       cI = eI(9505),
-       JI = eI(1533),
-       BI = eI(1743),
- ... (37 more removed lines; see GitHub link above)
+     var kV = FV(2423);
+     let iV = !1;
+     const lV = [];
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L63-L78` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L20-L23) · [Before (L63-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L63-L78)

```diff
-       let {
-         names: LI,
-         assets: eI,
-         picked: AI,
-         onPick: XI
-       } = II;
-       const aI = (0, UI.c)();
-       return (0, FI.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (aI ? LI : LI.slice(0, lI)).map((II => (0, FI.jsx)(nI, {
-           name: II,
-           assets: eI,
-           picked: II === AI,
-           onPick: XI
-         }, II)))
-       })
+       if (VV !== iV) {
+         iV = VV;
+         for (const VV of lV) VV()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L82-L129` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L27) · [Before (L82-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L82-L129)

```diff
-       let {
-         picked: LI,
-         assets: eI,
-         onPick: XI
-       } = II;
-       const {
-         t: KI
-       } = (0, aI.C)(), [SI, fI] = (0, AI.useState)((() => (0, CI.o)(LI) ? "symbols" : "items")), [GI, uI] = (0, AI.useState)(""), yI = (0, WI.l)(GI), TI = "" !== yI, {
-         shown: HI,
-         total: vI
-       } = (0, AI.useMemo)((() => (0, WI.d)(SI, yI)), [SI, yI]), cI = (0, AI.useMemo)((() => [{
-         value: "items",
-         label: KI("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: KI("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       lV.push(VV)
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L138-L167` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L30-L31) · [Before (L138-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L138-L167)

```diff
-     function VI(II) {
-       let {
-         code: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, aI.C)(), [XI, KI] = (0, iI.i)(), fI = (0, AI.useRef)(null), GI = eI(XI ? "general:copied" : "general:copy");
-       return (0, FI.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, FI.jsx)("pre", {
-           ref: fI,
-           className: "CodeSnippetText",
-           children: LI
-         }), (0, FI.jsx)("button", {
-           type: "button",
-           className: dI()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function yV() {
+       return iV
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L169-L181` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L33) · [Before (L169-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L169-L181)

```diff
-     var EI = eI(9694);
-     const xI = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const IV = new Set;
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L183-L190` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L35-L36) · [Before (L183-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L183-L190)

```diff
-     function YI(II, LI, eI) {
-       const AI = JSON.stringify(LI),
-         {
-           promptMethod: XI,
-           callback: aI,
-           idParam: KI
-         } = xI[II];
-       return [`// ${eI.prompt}`, `// ${XI}(playerId, ${AI})`, "", aI, `\tif (${KI} === ${AI}) {`, `\t\t// ${eI.grant}`, "\t}", "}"].join("\n")
+     function dV() {
+       for (const VV of IV) VV()
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L194-L219` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L40-L42) · [Before (L194-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L194-L219)

```diff
-       let {
-         kind: LI,
-         sku: eI
-       } = II;
-       const {
-         t: AI
-       } = (0, aI.C)();
-       return (0, FI.jsxs)(FI.Fragment, {
-         children: [(0, FI.jsx)(VI, {
-           code: YI(LI, eI, {
-             prompt: AI(`creatorMonetise:codePrompt_${LI}`),
-             grant: AI(`creatorMonetise:codeGrant_${LI}`)
-           })
-         }), (0, FI.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: EI.i,
- ... (10 more removed lines; see GitHub link above)
+       return IV.add(VV), () => {
+         IV.delete(VV)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L222` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L44) · [Before (L221-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L221-L222)

```diff
-     var RI = eI(9725),
-       qI = eI(9723);
+     let MV = null;
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L225-L357` → after: `L47-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L47-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L47-L86) · [Before (L225-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L225-L357)

```diff
-       let {
-         kind: LI,
-         product: eI,
-         statusAction: XI,
-         form: KI,
-         assets: fI,
-         skuFollowsName: GI,
-         iconFollowsName: yI,
-         showCode: TI,
-         problemOf: HI,
-         update: vI,
-         showProblem: JI,
-         onSkuTyped: BI,
-         onPickIcon: hI
-       } = II;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       MV = VV
+     }
+ 
+     function jV() {
+       null !== MV ? MV() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function RV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return iV || (0, kV.isTextEntry)(VV)
+     }
+   },
+   12846: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => fV,
+       f: () => lV
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L361-L391` → after: `L90-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L90-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L90-L128) · [Before (L361-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L361-L391)

```diff
-       let {
-         kind: LI,
-         price: eI,
-         locked: AI,
-         problem: XI,
-         onChange: KI,
-         onBlur: SI
-       } = II;
-       const {
-         t: fI
-       } = (0, aI.C)();
-       return (0, FI.jsx)(NI.g, {
-         label: fI(`creatorMonetise:priceLabel_${LI}`),
-         caption: fI(AI ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${LI}`, MI.g),
-         problem: XI,
-         children: (0, FI.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       iV.push(VV)
+     }
+   },
+   42831: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV
+     });
+     class kV {
+       constructor(VV) {
+         this.events = VV, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(VV, GV) {
+         if (null === VV) return this.recent.length = 0, void this.endEpisode(GV);
+         if (this.sampleSum += VV, this.sampleCount++, this.recent.push(VV), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, VV), this.episode.sum += VV, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const FV = function(VV) {
+           let GV = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L393` → after: `L130-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L130-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L130-L144) · [Before (L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L393)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: iV(this.minWindowAvg),
+           fps_avg_bucket: iV(this.sampleSum / this.sampleCount)
+         }
+       }
+     }
+ 
+     function iV(VV) {
+       return VV < 15 ? "<15" : VV < 30 ? "15-30" : VV < 50 ? "30-50" : "50+"
+     }
+ 
+     function lV(VV) {
+       return Math.round(10 * VV) / 10
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L395-L397` → after: `L146-L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L146-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L146-L151) · [Before (L395-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L395-L397)

```diff
-     var PI = eI(9709),
-       bI = eI(9687),
-       kI = eI(9494);
+   },
+   42793: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV
+     });
+     var kV = FV(1742);
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L400-L415` → after: `L154-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L154-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L154-L216) · [Before (L400-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L400-L415)

```diff
-       let {
-         kind: LI,
-         game: eI,
-         product: XI,
-         assets: KI,
-         onSaved: SI,
-         close: fI
-       } = II;
-       const {
-         t: GI
-       } = (0, aI.C)(), {
-         userContext: yI
-       } = (0, hI.d)(), TI = null === XI, [HI, vI] = (0, AI.useState)((() => null === XI ? (0, MI.B)(LI) : (0, MI.d)(XI))), [cI, JI] = (0, AI.useState)(new Set), [zI, dI] = (0, AI.useState)(!1), [CI, wI] = (0, AI.useState)(!1), [mI, UI] = (0, AI.useState)(!1), [sI, lI] = (0, AI.us … [truncated]
-       (0, AI.useEffect)((() => {
-         if (TI) return (0, pI.f)((() => {
-           (0, WI.f)()
+       if ("error" === VV.type) {
+         const {
+           error: GV,
+           filename: FV
+         } = VV;
+         return GV instanceof Error && (FV.startsWith(window.location.origin) || FV.startsWith("wasm://"))
+       }
+       const GV = VV.reason;
+       if (GV instanceof Error) {
+         var FV;
+         const VV = `${GV.name}: ${GV.message}`;
+         return !(0, kV.k)(null !== (FV = GV.stack) && void 0 !== FV ? FV : "") && !(0, kV.e)(VV) && !(0, kV.g)(VV)
+       }
+       return "string" === typeof GV && !(0, kV.e)(GV)
+     }
+   },
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L417-L500` → after: `L218-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L218-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L218-L244) · [Before (L417-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L417-L500)

```diff
-       }), [TI]);
-       const jI = (0, MI.h)(LI, HI, TI ? eI.products : null),
-         QI = Object.keys(jI).length > 0,
-         iI = (0, MI.w)(XI, HI),
-         VI = II => {
-           ZI(null), vI((LI => ({
-             ...LI,
-             ...II
-           })))
-         },
-         EI = II => {
-           SI(II), fI()
-         },
-         xI = II => {
-           DI(!0), ZI(null), (0, kI.o)(yI, {
-             schematicId: eI.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(VV) {
+         return TV(this.keyListeners, VV)
+       }
+       onUnboundKey(VV) {
+         return this.onKey(((GV, FV, kV, iV, lV, fV) => {
+           FV && iV && !kV && VV(GV, fV)
+         }))
+       }
+       onActions(VV) {
+         return TV(this.actionsListeners, VV)
+       }
+       onPointerLock(VV) {
+         return TV(this.pointerLockListeners, VV)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L502-L512` → after: `L246-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L246-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L246-L262) · [Before (L502-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L502-L512)

```diff
-       }) : (0, FI.jsxs)(BI.j, {
-         close: fI,
-         className: "CreatorProductEditor",
-         title: CI ? "creatorMonetise:iconTitle" : oI,
-         padStartsOn: "content",
-         confirm: CI ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: iI || nI,
-           loading: nI,
-           onClick: () => {
-             QI ? JI(new Set(Object.keys(jI))) : xI((0, MI.l)(HI))
+         return !1
+       }
+       listen(VV, GV) {
+         this.doc = GV, this.typingTarget = GV.activeElement, this.typing = this.source.isTyping(GV.activeElement), this.pointerLocked = null !== GV.pointerLockElement;
+         const FV = {
+           capture: !0,
+           passive: !0
+         };
+         VV.addEventListener("keydown", (VV => {
+           this.updateTyping(AV(VV)), VV.isComposing || this.typing || this.keyDown(VV.code, VV.altKey || VV.ctrlKey || VV.metaKey)
+         }), FV), VV.addEventListener("keyup", (VV => {
+           this.typing || ("MetaLeft" === VV.code || "MetaRight" === VV.code ? this.releaseAll() : this.keyUp((0, gV.d)(VV.code)))
+         }), FV);
+         const kV = VV => {
+           if ("pointerdown" === VV.type ? this.pointersDown.set(VV.pointerId, this.source.now()) : "pointerup" === VV.type && this.pointersDown.delete(VV.pointerId), "mouse" === VV.pointerType && VV.isTrusted) {
+             const GV = ("pointerdown" === VV.type || 0 !== this.gameButtons) && this.source.isOnGame(AV(VV));
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L514-L518` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L264-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L264-L280) · [Before (L514-L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L514-L518)

```diff
-         },
-         cancel: CI ? {
-           text: "general:back",
-           onClick: () => {
-             wI(!1)
+         };
+         VV.addEventListener("pointerdown", kV, FV), VV.addEventListener("pointermove", kV, FV), VV.addEventListener("pointerup", kV, FV), VV.addEventListener("pointercancel", (VV => {
+           this.pointersDown.delete(VV.pointerId)
+         }), FV), VV.addEventListener("focusin", (VV => {
+           this.updateTyping(AV(VV))
+         }), FV), VV.addEventListener("focusout", (VV => {
+           this.updateTyping(VV.relatedTarget)
+         }), FV), VV.addEventListener("blur", (GV => {
+           GV.target === VV && this.releaseAll()
+         }), FV), GV.addEventListener("visibilitychange", (() => {
+           GV.hidden && this.releaseAll()
+         })), GV.addEventListener("pointerlockchange", (() => {
+           const VV = null !== GV.pointerLockElement;
+           if (VV !== this.pointerLocked) {
+             this.pointerLocked = VV;
+             const GV = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L520-L531` → after: `L282-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L282-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L282-L369) · [Before (L520-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L520-L531)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: fI
-         },
-         footer: qI,
-         children: [CI && (0, FI.jsx)(OI, {
-           picked: HI.icon,
-           assets: KI,
-           onPick: II => {
-             VI({
-               icon: II
-             }), UI(!0), wI(!1)
+         }))
+       }
+       keyDown(VV, GV) {
+         const FV = (0, gV.d)(VV);
+         if (0 === this.held[FV]) {
+           const VV = this.source.now();
+           this.press(FV, GV, VV) && this.updateActionBits(VV)
+         }
+       }
+       keyUp(VV) {
+         const GV = this.source.now();
+         this.release(VV, GV) && this.updateActionBits(GV)
+       }
+       setMouseButtons(VV, GV, FV) {
+         const kV = VV ^ this.mouseButtons;
+         if (0 === kV) return;
+ ... (72 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L533-L555` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L371-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L371-L373) · [Before (L533-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L533-L555)

```diff
-         }), !CI && (0, FI.jsx)(tI, {
-           kind: LI,
-           product: XI,
-           statusAction: gI,
-           form: HI,
-           assets: KI,
-           skuFollowsName: TI && !zI,
-           iconFollowsName: TI && !mI,
-           showCode: void 0 === jI.sku,
-           problemOf: II => {
-             if ((null === NI || void 0 === NI ? void 0 : NI.field) === II) return GI(NI.key, MI.g);
-             const LI = cI.has(II) ? jI[II] : void 0;
-             return void 0 === LI ? null : GI(LI, MI.g)
-           },
-           update: VI,
-           showProblem: II => {
- ... (7 more removed lines; see GitHub link above)
+           return {
+             bound: FV,
+             actionBits: kV
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L557-L558` → after: `L375-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L375-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L375-L387) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L557-L558)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(VV) {
+         this.typingTarget = VV, this.setTyping(this.source.isTyping(VV))
+       }
+       setTyping(VV) {
+         VV && !this.typing ? (this.typing = !0, this.releaseAll()) : !VV && this.typing && this.playStateChanged(), this.typing = VV
+       }
+       emit(VV, GV, FV, kV, iV, lV) {
+         const fV = gV.b[VV];
+         this.lastRecordMs = Math.max(this.lastRecordMs, lV);
+         for (const KV of this.keyListeners) KV(fV, GV, FV, kV, iV, lV)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L564-L589` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L391-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L391-L392) · [Before (L564-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L564-L589)

```diff
-       let {
-         fn: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, aI.C)();
-       return (0, FI.jsxs)(JI.b, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, FI.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: LL.map(((II, LI) => (0, FI.jsxs)("li", {
-             children: [(0, FI.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: LI + 1
- ... (10 more removed lines; see GitHub link above)
+       var GV;
+       return null !== (GV = VV.composedPath()[0]) && void 0 !== GV ? GV : VV.target
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L592` → after: `L395-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L395-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L395-L404) · [Before (L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L592)

```diff
-     function AL(II) {
+     function TV(VV, GV) {
+       return VV.push(GV), () => {
+         const FV = VV.indexOf(GV); - 1 !== FV && VV.splice(FV, 1)
+       }
+     }
+     const cV = "replayInput",
+       pV = new Set([...jV.F, ...jV.k].filter((VV => "replayViewerOpen" !== VV && "toggleFreeCam" !== VV)));
+     let aV = null;
+ 
+     function BV() {
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L594-L671` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L406) · [Before (L594-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L594-L671)

```diff
-       let {
-         kind: eI,
-         game: XI,
-         countBySku: KI,
-         assets: fI,
-         canEdit: GI,
-         isDeveloper: yI,
-         onProduct: TI,
-         onDeleted: HI
-       } = II;
-       const {
-         t: vI
-       } = (0, aI.C)(), [JI, BI] = (0, AI.useState)(void 0), hI = (0, AI.useMemo)((() => (0, bI.B)(XI.products.filter((II => II.kind === eI)))), [XI.products, eI]), pI = hI.filter((II => "approved" === II.status || "pendingReview" === II.status)).length >= cI.l[eI], zI = GI && "pr … [truncated]
-         BI(II)
-       }), []), CI = (0, AI.useCallback)((() => {
-         BI(null)
- ... (62 more removed lines; see GitHub link above)
+       return (null !== (VV = iV.b.get("customButtons")) && void 0 !== VV ? VV : []).filter(dV.f).map((VV => VV.keycode))
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L697-L709` → after: `L409-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L409-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L409-L416) · [Before (L697-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L697-L709)

```diff
-     function GL(II) {
-       let {
-         label: LI,
-         icon: eI,
-         value: AI,
-         lead: XI
-       } = II;
-       return (0, FI.jsxs)(JI.b, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: dI()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: XI
+     function mV() {
+       return null === aV && "0" !== String(RV.j.getItem(cV)) && (aV = new qV({
+         isInPlay: () => "inGame" === kV.e.get("gameState") && !(0, KV.n)() && !(0, lV.e)() && !(0, LV.d)(),
+         isTyping: IV.h,
+         getBindings: () => ({
+           ...jV.y,
+           customButtons: BV(),
+           pageKeys: (0, yV.g)()
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L711-L718` → after: `L418-L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L418-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L418-L427) · [Before (L711-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L711-L718)

```diff
-         children: [(0, FI.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [eI, LI]
-         }), (0, FI.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: AI
-         })]
-       })
+         ignoredActions: pV,
+         onBindingsChanged: VV => {
+           fV.i.subscribe("customBindingsChanged", VV), iV.b.subscribe("customButtons", VV), iV.b.subscribeReset(VV), (0, yV.i)(VV)
+         },
+         onPlayStateChanged: VV => {
+           (0, IV.m)(VV), (0, lV.i)(VV), (0, KV.B)(VV), fV.i.subscribe("appManagerUpdated|gameState", VV)
+         },
+         isOnGame: VV => VV instanceof Element && (0, XV.p)(VV) && !(0, MV.j)(VV),
+         now: eV.e
+       }), aV.listen(window, document)), aV
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L722-L783` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L445) · [Before (L722-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L722-L783)

```diff
-       let {
-         state: LI,
-         hasApproved: eI,
-         earnings: AI
-       } = II;
-       const {
-         t: XI
-       } = (0, aI.C)(), KI = "loaded" === LI.status && (LI.data.superGems > 0 || LI.data.bySku.length > 0);
-       return eI || KI || "error" === LI.status ? (0, FI.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, FI.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, FI.jsx)(SI.d, {
-             name: "coins"
-           }), XI("creatorMonetise:salesTitle")]
-         }), (0, FI.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       return VV instanceof Element && VV.hasAttribute(lV)
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L785` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L447) · [Before (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L785)

```diff
-     const yL = [];
+     let yV = null;
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L788-L818` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L450) · [Before (L788-L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L788-L818)

```diff
-       let {
-         status: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, aI.C)(), [KI, fI] = (0, AI.useState)(!1), GI = (0, vI.w)(LI, !0).canAccept && XI.b, HI = (0, FI.jsxs)(FI.Fragment, {
-         children: [(0, FI.jsx)(SI.d, {
-           name: vI.s.icon
-         }), eI(vI.s.labelKey)]
-       });
-       return (0, FI.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, FI.jsx)("p", {
-           children: eI(null !== LI.agreement ? "creatorMonetise:reacceptLine" : vI.s.lineKey)
-         }), GI && (0, FI.jsx)(uI.k, {
-           onClick: () => {
- ... (15 more removed lines; see GitHub link above)
+       yV = VV
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L821-L839` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L453-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L453-L456) · [Before (L821-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L821-L839)

```diff
-     function HL(II) {
-       let {
-         schematicId: LI,
-         gameName: eI,
-         published: XI,
-         earnings: GI,
-         isOwner: uI,
-         isDeveloper: yI
-       } = II;
-       const {
-         t: TI
-       } = (0, aI.C)(), {
-         state: HI,
-         onProduct: vI,
-         onDeleted: cI
-       } = (0, kI.p)(LI), JI = (0, kI.y)(LI), BI = (0, AI.useMemo)((() => "loaded" === JI.status ? new Map(JI.data.bySku.map((II => {
- ... (3 more removed lines; see GitHub link above)
+     function dV() {
+       const VV = document.createElement("div"),
+         {
+           style: GV
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L841-L892` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L458) · [Before (L841-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L841-L892)

```diff
-         return [LI, eI]
-       }))) : null), [JI]), hI = (0, KI.b)(), pI = "loaded" === HI.status ? HI.data.products : yL, zI = (0, AI.useMemo)((() => ({
-         schematicId: LI,
-         name: eI,
-         published: XI,
-         products: pI
-       })), [LI, eI, XI, pI]);
-       if ("loading" === HI.status) return (0, FI.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, FI.jsx)(fI.e, {})
-       });
-       if ("error" === HI.status) return (0, FI.jsx)("div", {
-         className: "StudioPageMessage",
-         children: TI("creatorMonetise:productsFailed")
-       });
-       const dI = pI.some((II => "approved" === II.status)),
- ... (36 more removed lines; see GitHub link above)
+       return GV.position = "absolute", GV.left = "0", GV.right = "0", GV.pointerEvents = "none", VV
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L896-L908` → after: `L462-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L462-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L462-L463) · [Before (L896-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L896-L908)

```diff
-       let {
-         ownerDbId: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, aI.C)();
-       return (0, FI.jsxs)(GI.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, EI.e)(LI),
-         children: [eI("creatorMonetise:creatorDashboard"), (0, FI.jsx)(SI.d, {
-           name: "arrow-right"
-         })]
-       })
+       const GV = dV();
+       return GV.style[VV] = "0", GV.style.height = 100 * kV.b + "%", GV.style.background = "#000000", GV.style.pointerEvents = "auto", MV(GV), GV
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L912-L945` → after: `L467-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L467-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L467-L478) · [Before (L912-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L912-L945)

```diff
-       let {
-         isDeveloper: LI,
-         ...eI
-       } = II;
-       const {
-         t: AI
-       } = (0, aI.C)(), XI = (0, vI.x)(void 0, {
-         refresh: !0
-       });
-       if ("loading" === XI.kind) return (0, FI.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, FI.jsx)(fI.e, {})
-       });
-       if ("error" === XI.kind) return (0, FI.jsx)("div", {
-         className: "StudioPageMessage",
-         children: AI("creatorMonetise:failedToLoad")
- ... (18 more removed lines; see GitHub link above)
+       VV.setAttribute(lV, "");
+       const GV = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       VV.addEventListener("mousedown", jV), VV.addEventListener("contextmenu", LV);
+       for (const FV of GV) VV.addEventListener(FV, LV);
+       return () => {
+         VV.removeAttribute(lV), VV.removeEventListener("mousedown", jV), VV.removeEventListener("contextmenu", LV);
+         for (const FV of GV) VV.removeEventListener(FV, LV)
+       }
+     }
+ 
+     function LV(VV) {
+       VV.preventDefault(), VV.stopPropagation()
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L949-L964` → after: `L482-L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L482-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L482-L544) · [Before (L949-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L949-L964)

```diff
-       let {
-         isOwner: LI,
-         isDeveloper: eI,
-         ...AI
-       } = II;
-       return (0, FI.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [LI && (0, FI.jsx)(cL, {
-           ...AI,
-           isDeveloper: eI
-         }), !LI && (0, FI.jsx)(HL, {
-           ...AI,
-           isOwner: !1,
-           isDeveloper: eI
-         })]
-       })
+       LV(VV);
+       const GV = document.activeElement;
+       GV instanceof HTMLElement && GV !== document.body && GV.blur()
+     }
+     class RV {
+       constructor(VV) {
+         this.getContainer = VV, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(VV, GV) {
+         var FV;
+         if (!this.elements && GV <= 0) return;
+         const {
+           fade: kV
+         } = this.getElements(), iV = null !== (FV = yV) && void 0 !== FV ? FV : this.getContainer();
+         kV.parentElement !== iV && iV.appendChild(kV);
+         const lV = this.markHost(GV > 0 ? yV : null, GV >= 1);
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L967` → after: `L547-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L547-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L547-L555) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L967)

```diff
-   9464: (II, LI, eI) => {
+   42234: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV,
+       d: () => iV
+     });
+     const kV = .12,
+       iV = 1 - 2 * kV
+   },
+   42809: (VV, GV, FV) => {
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L970` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L558) · [Before (L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L970)

```diff
-       f: () => uI,
+       g: () => KV,
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L973-L978` → after: `L561-L703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L561-L703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L561-L703) · [Before (L973-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L973-L978)

```diff
-     var AI = eI(9451),
-       XI = eI(424),
-       aI = eI(1438),
-       KI = eI(4089),
-       SI = eI(1745),
-       fI = eI(1336);
+     const kV = new Map,
+       iV = [];
+ 
+     function lV() {
+       for (const VV of iV) VV()
+     }
+ 
+     function fV(VV) {
+       var GV;
+       return kV.set(VV, (null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : 0) + 1), lV(), () => {
+         const GV = kV.get(VV) - 1;
+         0 === GV ? kV.delete(VV) : kV.set(VV, GV), lV()
+       }
+     }
+ 
+     function KV() {
+ ... (127 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L981-L985` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L706) · [Before (L981-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L981-L985)

```diff
-       const LI = (0, AI.c)(II);
-       return 0 === LI ? (0, XI.D)(Math.round(II)) : II.toLocaleString(void 0, {
-         minimumFractionDigits: LI,
-         maximumFractionDigits: LI
-       })
+       return /^Key[A-Z]$/.test(VV) ? "letter" : /^(Digit|Numpad)\d$/.test(VV) ? "digit" : fV.has(VV) ? "symbol" : null
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L987-L993` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L708) · [Before (L987-L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L987-L993)

```diff
-     const uI = [{
-       id: "superGems",
-       icon: (0, fI.jsx)(KI.l, {})
-     }, {
-       id: "memberCores",
-       icon: (0, fI.jsx)(KI.g, {})
-     }];
+     const yV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L996-L1030` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/172.js#L711) · [Before (L996-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/172.js#L996-L1030)

```diff
-       let {
-         earnings: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, aI.C)();
-       return null === LI ? (0, fI.jsx)("td", {
-         children: "-"
-       }) : (0, fI.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, fI.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: GI(LI.total)
-         }), (0, fI.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: uI.map((II => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << yV.indexOf(VV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L4)

```diff
-   55051: (II, LI, eI) => {
+   43857: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => YL
+       default: () => eG
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L8-L26) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var AI = eI(2532),
-       XI = eI(42139),
-       aI = eI(1736),
-       KI = eI(1887),
-       SI = eI(4802),
-       fI = eI(3137),
-       GI = eI(5527);
-     eI(4599);
-     var uI = eI(1438),
-       yI = eI(4558),
-       TI = eI(4089),
-       HI = eI(73),
-       vI = eI(1309),
+     FV(7981), FV(9736), FV(9699);
+     var kV = FV(76),
+       iV = FV(7972),
+       lV = FV(1565),
+       fV = FV(7890),
+       KV = FV(1897),
+       yV = FV(1988),
+       IV = FV(2043),
+       dV = FV(1979),
+       XV = FV(2069),
+       MV = FV(9727),
+       LV = FV(9733),
+       jV = FV(7969),
+       RV = FV(9755),
+       eV = FV(1649),
+       gV = FV(1870),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L22-L57` → after: `L28-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L28-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L28-L53) · [Before (L22-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L22-L57)

```diff
-       JI = eI(1853);
-     class BI {
-       constructor(II, LI) {
-         this.delayMs = II, this.now = LI, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const II = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       tV = FV(9775),
+       qV = FV(5086),
+       AV = FV(2351),
+       TV = FV(7231),
+       cV = FV(10010),
+       pV = FV(9767),
+       aV = FV(1444);
+     const BV = 40,
+       mV = (0, kV.memo)((function(VV) {
+         let {
+           name: GV,
+           assets: FV,
+           picked: kV,
+           onPick: iV
+         } = VV;
+         const lV = (0, tV.m)(GV) ? (0, pV.i)(GV) : GV;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L59-L66` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L55-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L55-L60) · [Before (L59-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L59-L66)

```diff
-           onKeyDownCapture: LI => {
-             if ("Enter" === LI.key || " " === LI.key) return LI.repeat || !II.isReady() ? (LI.preventDefault(), void LI.stopPropagation()) : void II.pressStarted()
-           }
-         }
-       }
-     }
-     var pI = eI(1336);
-     const zI = 3e3;
+           children: (0, aV.jsx)(cV.c, {
+             name: GV,
+             assets: FV
+           })
+         })
+       }));
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L70-L74` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L64-L67) · [Before (L70-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L70-L74)

```diff
-         disabled: LI = !1,
-         loading: eI = !1,
-         onBuy: AI,
-         analyticsClick: XI,
-         children: aI
+         names: GV,
+         assets: FV,
+         picked: kV,
+         onPick: iV
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L76-L98` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L69-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L69-L77) · [Before (L76-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L76-L98)

```diff
-       const [SI] = (0, HI.useState)((() => new BI(zI, (() => performance.now())))), {
-         ready: fI,
-         wrapperProps: GI
-       } = hI(SI);
-       return (0, pI.jsxs)("div", {
-         className: cI()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !fI
-         }),
-         ...GI,
-         children: [(0, pI.jsx)(JI.k, {
-           disabled: LI,
-           loading: eI,
-           padDefaultFocus: !0,
-           onClick: () => {
-             SI.takeClick() && null === document.pointerLockElement && (XI && (0, KI.reportAnalyticsClick)(XI), AI())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const lV = (0, TV.b)();
+       return (0, aV.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (lV ? GV : GV.slice(0, BV)).map((VV => (0, aV.jsx)(mV, {
+           name: VV,
+           assets: FV,
+           picked: VV === kV,
+           onPick: iV
+         }, VV)))
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L114-L115` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L83-L85) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L114-L115)

```diff
-         title: LI,
-         aside: eI
+         picked: GV,
+         assets: FV,
+         onPick: iV
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L117-L122` → after: `L87-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L87-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L87-L128) · [Before (L117-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L117-L122)

```diff
-       return (0, pI.jsxs)(FI.c, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, pI.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: LI
-         }), eI]
+       const {
+         t: fV
+       } = (0, lV.D)(), [KV, yV] = (0, kV.useState)((() => (0, tV.m)(GV) ? "symbols" : "items")), [IV, dV] = (0, kV.useState)(""), XV = (0, pV.k)(IV), MV = "" !== XV, {
+         shown: LV,
+         total: jV
+       } = (0, kV.useMemo)((() => (0, pV.d)(KV, XV)), [KV, XV]), RV = (0, kV.useMemo)((() => [{
+         value: "items",
+         label: fV("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: fV("creatorMonetise:iconKind_symbols")
+       }]), [fV]);
+       return (0, aV.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, aV.jsx)(AV.c, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L128` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L140) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L128)

```diff
-         kind: LI
+         code: GV
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L132` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L144) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L132)

```diff
-       } = (0, uI.C)();
+       } = (0, lV.D)(), [iV, fV] = (0, ZV.j)(), yV = (0, kV.useRef)(null), IV = FV(iV ? "general:copied" : "general:copy");
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L134-L138` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L146-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L146-L165) · [Before (L134-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L134-L138)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, pI.jsx)("div", {
-           children: eI("creatorPurchase:testFree")
-         }), "membership" === LI && (0, pI.jsx)("div", {
-           children: eI("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, aV.jsx)("pre", {
+           ref: yV,
+           className: "CodeSnippetText",
+           children: GV
+         }), (0, aV.jsx)("button", {
+           type: "button",
+           className: OV()("CodeSnippetCopy", {
+             CodeSnippetCopied: iV
+           }),
+           title: IV,
+           "aria-label": IV,
+           onClick: () => {
+             (0, rV.f)(GV).then(fV, (VV => {
+               console.error("Failed to copy a code snippet", VV), document.getSelection().selectAllChildren(yV.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L145-L146` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L195-L196) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L145-L146)

```diff
-         icon: LI,
-         className: eI
+         kind: GV,
+         sku: FV
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L148-L154` → after: `L198-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L198-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L198-L217) · [Before (L148-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L148-L154)

```diff
-       return (0, pI.jsxs)("div", {
-         className: eI,
-         children: [(0, WI.o)(LI) && (0, pI.jsx)(lI.d, {
-           name: LI
-         }), !(0, WI.o)(LI) && (0, pI.jsx)(nI.b, {
-           itemName: LI,
-           amount: 0
+       const {
+         t: kV
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(WV, {
+           code: PV(GV, FV, {
+             prompt: kV(`creatorMonetise:codePrompt_${GV}`),
+             grant: kV(`creatorMonetise:codeGrant_${GV}`)
+           })
+         }), (0, aV.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: vV.f,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: VV => {
+             (0, uV.g)(VV, `${EV.c}${vV.f}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L161-L162` → after: `L226-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L226-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L226-L238) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L161-L162)

```diff
-         prompt: LI,
-         price: eI
+         kind: GV,
+         product: FV,
+         statusAction: iV,
+         form: fV,
+         assets: yV,
+         skuFollowsName: IV,
+         iconFollowsName: XV,
+         showCode: MV,
+         problemOf: LV,
+         update: jV,
+         showProblem: eV,
+         onSkuTyped: gV,
+         onPickIcon: YV
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L165-L170` → after: `L244-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L244-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L244-L247) · [Before (L165-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L165-L170)

```diff
-         className: cI()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(eI)
-         }),
-         children: [(0, pI.jsx)(NI, {
-           icon: LI.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== FV && (0, aV.jsx)(nV.h, {
+           product: FV,
+           action: iV
```

#### 17. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L172-L177` → after: `L249-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L249-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L249-L348) · [Before (L172-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L172-L177)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, pI.jsx)("b", {
-             children: LI.name
-           }), "" !== LI.description && (0, pI.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: LI.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, aV.jsxs)(dV.W, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: wV("creatorMonetise:iconChange"),
+             onClick: YV,
+             children: [(0, aV.jsx)(cV.c, {
+               name: fV.icon,
+               assets: yV
+             }), (0, aV.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, aV.jsx)(KV.e, {
+                 name: "pen"
+               })
+             })]
+           }), (0, aV.jsx)(JV.c, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L179` → after: `L350-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L350-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L350-L356) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L179)

```diff
-         }), eI]
+         }), MV && (0, aV.jsx)(JV.c, {
+           label: wV("creatorMonetise:codeLabel"),
+           children: (0, aV.jsx)(HV, {
+             kind: GV,
+             sku: fV.sku
+           })
+         })]
```

#### 19. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L185-L186` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L362-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L362-L367) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L185-L186)

```diff
-         hint: LI,
-         label: eI
+         kind: GV,
+         price: FV,
+         locked: kV,
+         problem: iV,
+         onChange: fV,
+         onBlur: KV
```

#### 20. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L188-L196` → after: `L369-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L369-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L369-L392) · [Before (L188-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L188-L196)

```diff
-       return (0, pI.jsxs)(pI.Fragment, {
-         children: [(0, pI.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: LI
-         }), (0, pI.jsx)(JI.k, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: eI
-         })]
+       const {
+         t: yV
+       } = (0, lV.D)();
+       return (0, aV.jsx)(JV.c, {
+         label: yV(`creatorMonetise:priceLabel_${GV}`),
+         caption: yV(kV ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${GV}`, UV.g),
+         problem: iV,
+         children: (0, aV.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, aV.jsx)(xV.e, {
+             kind: GV
+           }), kV && (0, aV.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: FV
+           }), !kV && (0, aV.jsx)(AV.c, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L202-L203` → after: `L401-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L401-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L401-L406) · [Before (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L202-L203)

```diff
-         messageKey: LI,
-         onRetry: eI
+         kind: GV,
+         game: FV,
+         product: iV,
+         assets: fV,
+         onSaved: KV,
+         close: yV
```

#### 22. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L205-L218` → after: `L408-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L408-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L408-L557) · [Before (L205-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L205-L218)

```diff
-       return (0, pI.jsx)(UI.h, {
-         messageKey: LI,
-         retry: eI,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function iI() {
-       return (0, pI.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, pI.jsx)(DI.e, {})
+       const {
+         t: IV
+       } = (0, lV.D)(), {
+         userContext: XV
+       } = (0, YV.e)(), MV = null === iV, [LV, jV] = (0, kV.useState)((() => null === iV ? (0, UV.G)(GV) : (0, UV.e)(iV))), [RV, eV] = (0, kV.useState)(new Set), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, BV] = (0, kV.us … [truncated]
+       (0, kV.useEffect)((() => {
+         if (MV) return (0, wV.d)((() => {
+           (0, pV.f)()
+         }))
+       }), [MV]);
+       const uV = (0, UV.k)(GV, LV, MV ? FV.products : null),
+         rV = Object.keys(uV).length > 0,
+         ZV = (0, UV.D)(iV, LV),
+         WV = VV => {
+           EV(null), jV((GV => ({
+             ...GV,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L224-L228` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L565) · [Before (L224-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L224-L228)

```diff
-         ending: {
-           messageKey: LI,
-           tone: eI
-         },
-         item: AI
+         JC: GV
```

#### 24. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L232-L239` → after: `L569-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L569-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L569-L588) · [Before (L232-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L232-L239)

```diff
-       } = (0, uI.C)();
-       return (0, pI.jsx)("div", {
-         className: cI()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === eI
-         }),
-         children: XI(LI, {
-           item: AI
-         })
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, aV.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: GG.map(((VV, GV) => (0, aV.jsxs)("li", {
+             children: [(0, aV.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: GV + 1
+             }), FV(`creatorMonetise:${VV}`)]
+           }, VV)))
+         }), (0, aV.jsxs)(dV.h, {
+           className: "CreatorProductEmptyAdd",
+           onClick: GV,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L246-L250` → after: `L595-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L595-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L595-L602) · [Before (L246-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L246-L250)

```diff
-         shortBy: eI,
-         source: AI,
-         onPaid: XI,
-         onLogIn: aI,
-         onOpenStore: KI
+         kind: FV,
+         game: iV,
+         countBySku: fV,
+         assets: yV,
+         canEdit: IV,
+         isDeveloper: XV,
+         onProduct: MV,
+         onDeleted: LV
```

#### 26. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L254-L282` → after: `L606-L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L606-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L606-L647) · [Before (L254-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L254-L282)

```diff
-       } = (0, uI.C)(), {
-         bundles: fI,
-         loadFailed: GI,
-         retry: yI,
-         purchaseUnderWay: vI,
-         notice: JI,
-         buyBundle: BI
-       } = (0, CI.c)(aI), [hI, zI] = (0, HI.useState)(null), WI = (0, pI.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: SI("creatorPurchase:shortBy", {
-           amount: eI.toLocaleString()
-         })
-       });
-       if (GI) return (0, pI.jsxs)(pI.Fragment, {
-         children: [WI, (0, pI.jsx)(QI, {
-           messageKey: "homePage:premiumCurrencyBundlesUnavailable",
- ... (13 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), [eV, gV] = (0, kV.useState)(void 0), YV = (0, kV.useMemo)((() => (0, bV.A)(iV.products.filter((VV => VV.kind === FV)))), [iV.products, FV]), wV = YV.filter((VV => "approved" === VV.status || "pendingReview" === VV.status)).length >= RV.l[FV], oV = IV && "pr … [truncated]
+         gV(VV)
+       }), []), tV = (0, kV.useCallback)((() => {
+         gV(null)
+       }), []), qV = (0, kV.useCallback)((() => {
+         gV(void 0)
+       }), []), AV = void 0 === eV || null === eV ? null : null !== (GV = YV.find((VV => VV.sku === eV))) && void 0 !== GV ? GV : null;
+       return (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, aV.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, aV.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, aV.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, aV.jsx)(xV.e, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L284-L307` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L649-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L649-L657) · [Before (L284-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L284-L307)

```diff
-             const LI = II === nI;
-             return (0, pI.jsxs)("button", {
-               type: "button",
-               className: cI()("CreatorPurchaseBundle", {
-                 Selected: LI
-               }),
-               "aria-pressed": LI,
-               disabled: vI,
-               onClick: () => {
-                 zI(II.sku)
-               },
-               children: [(0, pI.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, pI.jsx)(TI.k, {
-                   amount: II.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var GV;
+             return (0, aV.jsx)(VG.e, {
+               product: VV,
+               count: null === fV ? null : null !== (GV = fV.get(VV.sku)) && void 0 !== GV ? GV : 0,
+               assets: yV,
+               isDeveloper: XV,
+               onEdit: IV ? OV : void 0,
+               onProduct: MV,
+               onDeleted: LV
```

#### 28. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L310-L334` → after: `L660-L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L660-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L660-L666) · [Before (L310-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L310-L334)

```diff
-         }), lI && DI > 0 && (0, pI.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: SI("creatorPurchase:leftOver", {
-             amount: DI.toLocaleString()
-           })
-         }), !lI && (0, pI.jsx)(sI.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: KI,
-           children: SI("creatorPurchase:getMoreGems")
-         }), (0, pI.jsx)(UI.d, {
-           notice: JI,
-           className: "CreatorPurchaseNotice"
-         }), (0, pI.jsx)(dI, {
-           loading: vI,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== eV && (null === eV || null !== AV) && (0, aV.jsx)(QV, {
+           kind: FV,
+           game: iV,
+           product: AV,
+           assets: yV,
+           onSaved: MV,
+           close: qV
```

#### 29. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L338-L339` → after: `L670-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L670-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L670-L692) · [Before (L338-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L338-L339)

```diff
-     var xI = eI(2940),
-       YI = eI(39278);
+     var iG = FV(481),
+       lG = FV(4260),
+       fG = FV(9716);
+     const KG = [{
+         id: "superGems",
+         icon: (0, aV.jsx)(lG.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, aV.jsx)(KV.e, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, aV.jsx)(lG.i, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L343-L351` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L696-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L696-L699) · [Before (L343-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L343-L351)

```diff
-         prompt: LI,
-         buy: eI,
-         store: AI,
-         data: XI,
-         spendable: aI,
-         shortOutcome: KI,
-         endings: SI,
-         gaveUp: fI,
-         onShort: GI
+         label: GV,
+         icon: FV,
+         value: kV,
+         lead: iV
```

#### 31. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L353-L355` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L701-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L701-L706) · [Before (L353-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L353-L355)

```diff
-       const uI = (0, xI.c)(),
-         [yI, TI] = (0, HI.useState)({
-           kind: "choose"
+       return (0, aV.jsxs)(eV.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: OV()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: iV
```

#### 32. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L357-L440` → after: `L708-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L708-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L708-L715) · [Before (L357-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L357-L440)

```diff
-         vI = (0, HI.useCallback)((() => {
-           (async () => {
-             let II;
-             TI({
-               kind: "buying"
-             });
-             try {
-               II = await eI(LI.price)
-             } catch (XI) {
-               console.error("Creator purchase: sending failed", LI.sku, XI), II = "failed"
-             }
-             if ("purchased" !== II) {
-               if (uI.current) II === KI ? (await GI(), uI.current && TI({
-                 kind: "choose"
-               })) : TI({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, aV.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [FV, GV]
+         }), (0, aV.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: kV
+         })]
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L446-L449` → after: `L720-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L720-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L720-L722) · [Before (L446-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L446-L449)

```diff
-         prompt: AI,
-         buy: XI,
-         onLogIn: aI,
-         onOpenStore: KI
+         state: GV,
+         hasApproved: FV,
+         earnings: kV
```

#### 34. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L453-L480` → after: `L726-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L726-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L726-L771) · [Before (L453-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L453-L480)

```diff
-       } = (0, uI.C)(), fI = (0, yI.usePremiumCurrencyWalletState)(), GI = null !== (LI = null === (eI = fI.data) || void 0 === eI ? void 0 : eI.balance) && void 0 !== LI ? LI : null, HI = RI(yI.premiumCurrencyWalletStore, {
-         skip: AI.isTest
-       }), {
-         step: vI,
-         purchase: cI,
-         onPaid: JI
-       } = rI({
-         prompt: AI,
-         buy: XI,
-         store: yI.premiumCurrencyWalletStore,
-         data: fI.data,
-         spendable: II => II.balance,
-         shortOutcome: "notEnough",
-         endings: qI,
-         gaveUp: tI,
-         onShort: gI
- ... (12 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), fV = "loaded" === GV.status && (GV.data.superGems > 0 || GV.data.bySku.length > 0);
+       return FV || fV || "error" === GV.status ? (0, aV.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, aV.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "coins"
+           }), iV("creatorMonetise:salesTitle")]
+         }), (0, aV.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: KG.map((VV => {
+             let {
+               id: FV,
+               icon: kV,
+               lead: lV
+             } = VV;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L527-L528` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L780) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L527-L528)

```diff
-       });
-       var UI
+       }) : null
```

#### 36. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L530-L547` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L782) · [Before (L530-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L530-L547)

```diff
-     var bI = eI(2660),
-       kI = eI(9772),
-       oI = eI(4563),
-       IL = eI(5586),
-       LL = eI(9835),
-       eL = eI(2665),
-       AL = eI(2629),
-       XL = eI(3092),
-       aL = eI(9850),
-       KL = eI(441),
-       SL = eI(4981),
-       fL = eI(5e3),
-       GL = eI(9779),
-       uL = eI(9792),
-       yL = eI(9801),
-       TL = eI(4046),
- ... (2 more removed lines; see GitHub link above)
+     const XG = [];
```

#### 37. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L551-L559` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L786) · [Before (L551-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L551-L559)

```diff
-         item: LI,
-         coresNeeded: eI,
-         sku: AI,
-         upgrading: XI,
-         heldPlan: aI,
-         noPlan: KI,
-         tooFewSold: SI,
-         onPaid: fI,
-         onLogIn: GI
+         status: GV
```

#### 38. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L563-L577` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L790-L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L790-L793) · [Before (L563-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L563-L577)

```diff
-       } = (0, uI.C)(), {
-         plans: TI,
-         loadFailed: HI,
-         retry: vI,
-         purchaseUnderWay: cI,
-         subscribeHeld: JI,
-         notice: BI,
-         subscribePlan: hI,
-         changePlan: zI
-       } = (0, uL.e)(GI, {
-         inPopup: !0
-       }), CI = (0, yL.g)(GL.l, null !== aI), wI = null !== CI.subscription && CI.subscription.info.currentPeriodEnd <= Date.now();
-       if (HI) return (0, pI.jsx)(QI, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: vI
+       } = (0, lV.D)(), [fV, yV] = (0, kV.useState)(!1), IV = (0, jV.r)(GV, !0).canAccept && iV.e, LV = (0, aV.jsxs)(aV.Fragment, {
+         children: [(0, aV.jsx)(KV.e, {
+           name: jV.o.icon
+         }), FV(jV.o.labelKey)]
```

#### 39. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L579-L607` → after: `L795-L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L795-L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L795-L801) · [Before (L579-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L579-L607)

```diff
-       if (null === TI || CI.loading) return (0, pI.jsx)(iI, {});
-       if (null !== aI && wI) return aI;
-       const mI = null === XI ? (0, GL.o)(TI, eI) : (0, GL.o)((0, GL.d)(TI, XI.from.levels), XI.cores);
-       if (null === mI) return 0 === TI.length ? KI : SI;
-       const sI = (0, SL.f)(yI, mI.pkg, "long"),
-         WI = 1 === eI;
-       let FI = "creatorPurchase:planNeedsBigger";
-       return null !== XI ? FI = WI ? "creatorPurchase:planUpgrade_one" : "creatorPurchase:planUpgrade_other" : mI.cores === eI && (FI = WI ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pI.jsxs)(pI.Fragment, {
-         children: [(0, pI.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: yI(FI, {
-             item: LI,
-             count: eI,
-             cores: mI.cores,
-             price: sI,
-             lock: (0, KL.bb)(bI.g)
- ... (13 more removed lines; see GitHub link above)
+       return (0, aV.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, aV.jsx)("p", {
+           children: FV(null !== GV.agreement ? "creatorMonetise:reacceptLine" : jV.o.lineKey)
+         }), IV && (0, aV.jsx)(dV.h, {
+           onClick: () => {
+             yV(!0)
```

#### 40. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L609-L616` → after: `L803-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L803-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L803-L809) · [Before (L609-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L609-L616)

```diff
-           onBuy: () => {
-             !async function() {
-               const II = function(II) {
-                   return `creatorMembership:${II}`
-                 }(AI),
-                 LI = await (null === XI ? hI(mI, II) : zI(XI.from, mI, II));
-               "completed" === (null === LI || void 0 === LI ? void 0 : LI.kind) && fI()
-             }()
+           children: LV
+         }), !IV && (0, aV.jsx)(dV.h, {
+           to: XV.u.monetise,
+           children: LV
+         }), fV && (0, aV.jsx)(MV.b, {
+           close: () => {
+             yV(!1)
```

#### 41. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L618-L620` → after: `L811-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L811-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L811-L813) · [Before (L618-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L618-L620)

```diff
-           children: yI(null === XI ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, vL.c)() && (0, pI.jsx)(vL.b, {
-           pkg: mI.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 42. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L628-L631` → after: `L820-L825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L820-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L820-L825) · [Before (L628-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L628-L631)

```diff
-         cores: AI,
-         appStorePlanChange: XI,
-         tooFewSold: aI,
-         ...KI
+         schematicId: GV,
+         gameName: FV,
+         published: iV,
+         earnings: IV,
+         isOwner: dV,
+         isDeveloper: XV
```

#### 43. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L633-L639` → after: `L827-L847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L827-L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L827-L847) · [Before (L633-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L633-L639)

```diff
-       const SI = (0, yL.g)(GL.l, !0),
-         fI = (0, uL.j)(SI),
-         GI = null !== (LI = null === (eI = SI.subscription) || void 0 === eI ? void 0 : eI.storePage) && void 0 !== LI ? LI : null;
-       if (SI.loading) return (0, pI.jsx)(iI, {});
-       if (SI.loadFailed && !SI.loaded) return (0, pI.jsx)(QI, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: SI.reload
+       const {
+         t: MV
+       } = (0, lV.D)(), {
+         state: LV,
+         onProduct: jV,
+         onDeleted: RV
+       } = (0, hV.A)(GV), eV = (0, hV.L)(GV), gV = (0, kV.useMemo)((() => "loaded" === eV.status ? new Map(eV.data.bySku.map((VV => {
+         let {
+           sku: GV,
+           count: FV
+         } = VV;
+         return [GV, FV]
+       }))) : null), [eV]), YV = (0, fV.c)(), wV = "loaded" === LV.status ? LV.data.products : XG, oV = (0, kV.useMemo)((() => ({
+         schematicId: GV,
+         name: FV,
+         published: iV,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L641-L657` → after: `L849-L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L849-L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L849-L888) · [Before (L641-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L641-L657)

```diff
-       if (null === fI) {
-         const II = XI && (0, vL.c)() && "appStore" === (null === GI || void 0 === GI ? void 0 : GI.store) ? GI.url : null;
-         return null === II ? KI.noPlan : (0, pI.jsx)(BL, {
-           url: II,
-           cores: AI,
-           sku: KI.sku,
-           tooFewSold: aI
-         })
-       }
-       return (0, pI.jsx)(cL, {
-         ...KI,
-         upgrading: {
-           from: fI,
-           cores: AI
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === LV.status) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: MV("creatorMonetise:productsFailed")
+       });
+       const OV = wV.some((VV => "approved" === VV.status)),
+         tV = XV && !dV && wV.some((VV => (0, bV.p)(VV)));
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: [tV && (0, aV.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: MV("creatorMonetise:devOnly")
+         }), OV && !iV && (0, aV.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, aV.jsx)(KV.e, {
+             name: "lock"
+           }), MV("creatorMonetise:gameUnpublished")]
+         }), (0, aV.jsx)(dG, {
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L663-L666` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L894) · [Before (L663-L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L663-L666)

```diff
-         url: LI,
-         cores: eI,
-         sku: AI,
-         tooFewSold: XI
+         ownerDbId: GV
```

#### 46. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L670-L691` → after: `L898-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L898-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L898-L904) · [Before (L670-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L670-L691)

```diff
-       } = (0, uI.C)(), {
-         plans: KI,
-         loadFailed: fI,
-         retry: GI
-       } = (0, uL.e)(SI.e, {
-         inPopup: !0
-       });
-       return fI ? (0, pI.jsx)(QI, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: GI
-       }) : null === KI ? (0, pI.jsx)(iI, {}) : null === (0, GL.o)(KI, eI) ? XI : (0, pI.jsx)(JI.W, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: AI
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, lV.D)();
+       return (0, aV.jsxs)(IV.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, vV.c)(GV),
+         children: [FV("creatorMonetise:creatorDashboard"), (0, aV.jsx)(KV.e, {
+           name: "arrow-right"
+         })]
```

#### 47. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L716-L740` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L910-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L910-L911) · [Before (L716-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L716-L740)

```diff
-         shortfall: LI,
-         plural: eI
-       } = II;
-       const {
-         t: AI,
-         selectedLanguage: XI
-       } = (0, uI.C)(), aI = pL.freeFrom[eI];
-       return (0, pI.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: AI(aI, {
-           memberships: (0, aL.e)(XI.code, aI, LI.toEnd),
-           date: (0, LL.d)(XI.code, aI, LI.until)
-         })
-       })
-     }
- 
- ... (9 more removed lines; see GitHub link above)
+         isDeveloper: GV,
+         ...FV
```

#### 48. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L744-L774` → after: `L915-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L915-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L915-L924) · [Before (L744-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L744-L774)

```diff
-       } = (0, uI.C)(), GI = (0, AL.useMemberCorePlansSold)(), yI = 1 === LI.shortBy ? "one" : "other", TI = pL["ownTooFew" === LI.kind ? "more" : "free"][yI], HI = (0, pI.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: fI(TI, {
-           count: LI.shortBy
-         })
-       }), vI = (0, pI.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: fI("creatorPurchase:coresNotSoldHere")
-       }), cI = GI && (0, hL.d)(LI), BI = II => (0, pI.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: fI("creatorPurchase:noPlanGivesCores", {
-           cores: String(II)
-         })
-       }), hI = (0, pI.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: fI("creatorPurchase:coresRanOutHint")
- ... (15 more removed lines; see GitHub link above)
+       } = (0, lV.D)(), iV = (0, jV.v)(void 0, {
+         refresh: !0
+       });
+       if ("loading" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, aV.jsx)(yV.c, {})
+       });
+       if ("error" === iV.kind) return (0, aV.jsx)("div", {
+         className: "StudioPageMessage",
+         children: kV("creatorMonetise:failedToLoad")
```

#### 49. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L905-L991` → after: `L927-L940`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L927-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L927-L940) · [Before (L905-L991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L905-L991)

```diff
-         t: KI
-       } = (0, uI.C)(), SI = (0, oI.i)(kI.e, !1), {
-         reading: fI,
-         read: GI
-       } = RI(kI.e, {
-         skip: eI.isTest,
-         watch: UL
-       }), yI = (0, HI.useCallback)((() => {
-         GI()
-       }), [GI]), {
-         step: vI,
-         purchase: cI,
-         onPaid: JI
-       } = rI({
-         prompt: eI,
-         buy: AI,
- ... (71 more removed lines; see GitHub link above)
+         tab: fV
+       } = iV.status;
+       return (0, aV.jsxs)(aV.Fragment, {
+         children: ["monetiseManage" === fV && (0, aV.jsx)(LG, {
+           ...FV,
+           isOwner: !0,
+           isDeveloper: GV
+         }), "monetiseRevoked" === fV && (0, aV.jsx)(LV.c, {
+           status: iV.status
+         }), "monetiseOnboarding" === fV && (0, aV.jsx)(MG, {
+           status: iV.status
+         }), null === fV && (0, aV.jsx)("div", {
+           className: "StudioPageMessage",
+           children: kV("creatorMonetise:notOpenYet")
```

#### 50. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1112-L1114` → after: `L947-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L947-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L947-L949) · [Before (L1112-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1112-L1114)

```diff
-         prompt: LI,
-         gate: eI,
-         close: AI
+         isOwner: GV,
+         isDeveloper: FV,
+         ...kV
```

#### 51. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1122-L1185` → after: `L952-L959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L952-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L952-L959) · [Before (L1122-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1122-L1185)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${nL}ms`
-         },
-         children: [(0, pI.jsx)(OI, {
-           title: XI("creatorPurchase:got", {
-             item: LI.name
-           }),
-           aside: LI.isTest && (0, pI.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: XI("creatorPurchase:testBadge")
-           })
-         }), (0, pI.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, pI.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [GV && (0, aV.jsx)(RG, {
+           ...kV,
+           isDeveloper: FV
+         }), !GV && (0, aV.jsx)(LG, {
+           ...kV,
+           isOwner: !1,
+           isDeveloper: FV
```

#### 52. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1369-L1426` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L964) · [Before (L1369-L1426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1369-L1426)

```diff
-   9824: (II, LI, eI) => {
-     function AI(II, LI) {
-       return II.active.reduce(((II, LI) => II + LI.cores), LI)
-     }
- 
-     function XI(II, LI, eI) {
-       const XI = LI - II.freeCores;
-       if (XI <= 0) return null;
-       const aI = AI(II, LI);
-       if (II.ownedCores < LI) return {
-         shortBy: XI,
-         kind: "ownTooFew",
-         owned: II.ownedCores,
-         delegated: aI - LI,
-         upgradeTo: aI
-       };
- ... (42 more removed lines; see GitHub link above)
+   9716: (VV, GV, FV) => {
```

#### 53. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1637-L1647` → after: `L970-L975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L970-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L970-L975) · [Before (L1637-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1637-L1647)

```diff
-     var AI = eI(73),
-       XI = eI(2665),
-       aI = eI(4973),
-       KI = eI(2629),
-       SI = eI(9772),
-       fI = eI(9779),
-       GI = eI(5178);
- 
-     function uI(II) {
-       return null !== II && II.info.store === (0, KI.getBillingStore)()
-     }
+     var kV = FV(9704),
+       iV = FV(786),
+       lV = FV(1565),
+       fV = FV(4260),
+       KV = FV(1878),
+       yV = FV(1444);
```

#### 54. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1650-L1678` → after: `L978-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L978-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L978-L982) · [Before (L1650-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1650-L1678)

```diff
-       return (0, AI.useMemo)((() => null === II ? [] : (0, fI.c)(II)), [II])
-     }
- 
-     function TI(II) {
-       let {
-         subscription: LI,
-         reload: eI
-       } = II;
-       const AI = yI(uI(LI) ? LI.actions.changeTo : null);
-       return KI.memberCoreUpgradesOffered && null !== LI && 0 !== AI.length ? {
-         subscription: LI,
-         levels: AI,
-         reload: eI
-       } : null
-     }
- 
- ... (13 more removed lines; see GitHub link above)
+       const GV = (0, kV.b)(VV);
+       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
+         minimumFractionDigits: GV,
+         maximumFractionDigits: GV
+       })
```

#### 55. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1680-L1686` → after: `L984-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L984-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L984-L990) · [Before (L1680-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1680-L1686)

```diff
-     const vI = {
-       placementId: XI.Q,
-       plan: {
-         item: XI.Q
-       },
-       loadPreview: null
-     };
+     const dV = [{
+       id: "superGems",
+       icon: (0, yV.jsx)(fV.l, {})
+     }, {
+       id: "memberCores",
+       icon: (0, yV.jsx)(fV.i, {})
+     }];
```

#### 56. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1690-L1749` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L994) · [Before (L1690-L1749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1690-L1749)

```diff
-         inPopup: LI = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const eI = (0, KI.useMemberCorePlansSold)(),
-         {
-           offer: uI,
-           purchaseUnderWay: yI,
-           notice: TI,
-           subscribeHeld: HI,
-           mountedRef: cI,
-           checkOut: JI,
-           retry: BI
-         } = (0, GI.k)(vI, II),
-         [hI, pI] = (0, AI.useState)(!1);
-       let zI = null;
-       return eI && "unavailable" !== (null === uI || void 0 === uI ? void 0 : uI.kind) ? "loaded" === (null === uI || void 0 === uI ? void 0 : uI.kind) && (zI = (0, fI.f)(uI.packages)) : zI = [], {
-         plans: zI,
- ... (44 more removed lines; see GitHub link above)
+         earnings: GV
```

#### 57. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1766-L1786` → after: `L997-L1024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L997-L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L997-L1024) · [Before (L1766-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1766-L1786)

```diff
-         userContext: XI
-       } = (0, SI.d)(), hI = (0, GI.usePurchasesAllowed)(), pI = LI && hI, zI = null !== (eI = null === II || void 0 === II ? void 0 : II.placementId) && void 0 !== eI ? eI : null, dI = (0, AI.useRef)(II);
-       dI.current = II;
-       const [CI, wI] = (0, AI.useState)(null), [mI, UI] = (0, AI.useState)(!1), [sI, WI] = (0, AI.useState)(!1), [FI, lI] = (0, AI.useState)(null), [nI, DI] = (0, AI.useState)(0);
-       (0, AI.useEffect)((() => {
-         if (!pI) return;
-         let II = !1;
-         const LI = () => {
-           (async function(II) {
-             var LI, eI;
-             const [AI, XI] = await Promise.all([(0, cI.getBillingClient)().getSubscriptions(), null === II ? [] : (0, vI.k)(II.placementId)]), aI = void 0 === (null === II || void 0 === II ? void 0 : II.renewalPlacementIdOf) ? void 0 : JI(AI, II.entitlementId), KI = void 0 === aI … [truncated]
-             return [AI, null === KI ? XI : await (0, vI.k)(KI)]
-           })(dI.current).then((LI => {
-             let [eI, AI] = LI;
-             II || (wI({
-               for: XI,
- ... (5 more removed lines; see GitHub link above)
+         t: FV
+       } = (0, lV.D)();
+       return null === GV ? (0, yV.jsx)("td", {
+         children: "-"
+       }) : (0, yV.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: IV(GV.total)
+         }), (0, yV.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: dV.map((VV => {
+             let {
+               id: kV,
+               icon: iV
+             } = VV;
+ ... (12 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L1788-L2130` → after: `L1026-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L1026-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/173.js#L1026-L1027) · [Before (L1788-L2130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/173.js#L1788-L2130)

```diff
-         };
-         LI();
-         const eI = fI.d.addRefetchListener("billing", LI);
-         return () => {
-           II = !0, eI()
-         }
-       }), [pI, XI, zI, nI]);
-       const OI = pI && null !== II && null !== CI && CI.for === XI,
-         MI = OI ? function(II, LI, eI, AI) {
-           var XI, SI;
-           const fI = (0, HI.b)(II.customerInfo, LI, AI),
-             uI = null === fI ? void 0 : JI(II, LI);
-           if (null === fI || void 0 === uI) return null;
-           const [TI, vI] = uI, cI = (0, GI.getBillingStore)(), hI = (0, GI.getBillingSurface)(), pI = BI(vI), zI = vI.store === cI && null !== (XI = eI.find((II => II.productId === pI))) && void 0 !== XI ? XI : null;
-           return {
-             key: TI,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L4)

```diff
-   43232: (II, LI, eI) => {
+   54804: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L6-L8)

```diff
-       emptyColumnHeight: () => pI,
-       loadHeatmapSchematic: () => zI,
-       readSchematicBlocks: () => dI
+       onCreatorPurchaseGameMessage: () => PG
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L8-L21) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L10)

```diff
-     var AI = eI(3339),
+     var kV = FV(2645),
+       iV = FV(42162),
+       lV = FV(1863),
+       fV = FV(1996),
+       KV = FV(4964),
+       yV = FV(3249),
+       IV = FV(5679);
+     FV(4759);
+     var dV = FV(2727),
+       XV = FV(1565),
+       MV = FV(4713),
+       LV = FV(4260),
+       jV = FV(76),
+       RV = FV(1414),
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L12-L19` → after: `L23-L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L23-L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L23-L1013) · [Before (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L12-L19)

```diff
-       aI = eI(3292),
-       KI = eI(43240),
-       SI = eI(896),
-       fI = eI(9539),
-       GI = eI(43256);
-     const uI = [{
-         name: "x",
-         type: "int"
+       gV = FV(1979);
+     class YV {
+       constructor(VV, GV) {
+         this.delayMs = VV, this.now = GV, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const VV = this.pressStartedAt;
+ ... (975 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L21-L22` → after: `L1015-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1015-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1015-L1020) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L24-L29` → after: `L1022-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1022-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1022-L1027) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       yI = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L31-L35` → after: `L1029-L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1029-L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1029-L1034) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: uI
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L37-L41` → after: `L1036-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1036-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1036-L1104) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: uI
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L43-L51` → after: `L1106-L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1106-L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1106-L1240) · [Before (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...uI, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+         delayMs: 120,
+         colour: 0,
+         size: .8,
+         spin: -600
+       }];
+ 
+     function CG(VV) {
+ ... (119 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L54-L70` → after: `L1243-L1266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1243-L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1243-L1266) · [Before (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L54-L70)

```diff
-       }],
-       TI = XI().Type.forSchema({
-         type: "record",
-         fields: yI
-       }),
-       HI = XI().Type.forSchema({
-         type: "record",
-         fields: [...yI, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...uI, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const jV = lV.NotificationProvider.showCustomPopup({
+         body: GV => {
+           iV = GV;
+           const FV = () => {
+             GV(), (0, KV.c)()
+           };
+           return "membership" === VV.kind ? (0, oV.jsx)(pG, {
+             prompt: VV.prompt,
+             buy: LV(VV.buy),
+             onOpenMemberCores: () => {
+               GV(), (0, IV.c)(VV.prompt)
+             },
+             onLogIn: FV,
+             onClose: GV
+           }) : (0, oV.jsx)(bV, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L72-L89` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1268-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1268-L1274) · [Before (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: uI
-           }
-         }]
-       }),
-       vI = 2,
-       cI = 6,
-       JI = 16,
-       BI = 4096,
-       hI = SI.i.jy,
-       pI = -2147483648;
-     async function zI(II) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: MV,
+         onExitButton: MV,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L91-L92` → after: `L1276-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1276-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1276-L1284) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L91-L92)

```diff
-         surface: eI.surface,
-         topDown: wI(eI.columnTops)
+         result: jV.getResult().then((() => (FV || GV.isHeld || (0, fV.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: GV.sku
+         }), FV ? "purchased" : "declined"))),
+         showSuccess: XV,
+         close: () => {
+           var VV;
+           jV.tearDownNotification(), null === (VV = dV) || void 0 === VV || VV()
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L95-L106` → after: `L1287-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1287-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1287-L1328) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L95-L106)

```diff
-     async function dI(II, LI) {
-       var eI;
-       if (II.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const AI = new DataView(II.buffer, II.byteOffset, II.byteLength).getUint32(0, !0);
-       if (AI > cI) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const XI = (AI >= vI ? HI : TI).decode(aI.Cy.from(II.subarray(4)), 0).value;
-       if (!XI) throw new Error("The file isn't a schematic.");
-       if (0 === XI.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const SI = null !== (eI = XI.pasteOffset) && void 0 !== eI ? eI : {
-           x: 0,
-           y: 0,
-           z: 0
+     const JG = 24e4;
+     let EG = null;
+ 
+     function uG(VV, GV) {
+       const FV = VV.waitingBuy;
+       VV.waitingBuy = null, null === FV || void 0 === FV || FV.settle(GV)
+     }
+ 
+     function rG(VV, GV) {
+       kV.gameBridge.send("answerCreatorPurchase", {
+         xK: VV,
+         accepted: !0,
+         sK: GV
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L108-L118` → after: `L1330-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1330-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1330-L1350) · [Before (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L108-L118)

```diff
-         fI = [SI.x, SI.y, SI.z].map((II => Math.floor(II / hI))),
-         GI = XI.chunkData.map((II => ({
-           x: II.x + fI[0],
-           y: II.y + fI[1],
-           z: II.z + fI[2],
-           rle: II.rle
-         }))),
-         uI = new Map;
-       for (const [aI, TI] of GI.entries()) {
-         const II = new Uint16Array(hI ** 3);
-         KI.decode(TI.rle, II), uI.set(`${TI.x},${TI.y},${TI.z}`, II), aI % JI === JI - 1 && await mI()
+         kV = VV => FV => function(VV, GV, FV) {
+           return new Promise((kV => {
+             const iV = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${VV.xK}`), uG(VV, "failed")
+             }), JG);
+             VV.waitingBuy = {
+               sK: GV,
+               settle: VV => {
+                 clearTimeout(iV), kV(FV(VV))
+               }
+             }, rG(VV.xK, GV)
+           }))
+         }(GV, FV, VV);
+       return "product" === VV.cpProductKind ? {
+         kind: "product",
+         prompt: FV,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L120-L129` → after: `L1352-L1400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1352-L1400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1352-L1400) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L120-L129)

```diff
-       const yI = (II, LI, eI) => II * hI * hI + LI * hI + eI,
-         BI = (II, LI, eI) => {
-           var AI, XI;
-           const aI = Math.floor(II / hI),
-             KI = Math.floor(LI / hI),
-             SI = Math.floor(eI / hI);
-           return null !== (AI = null === (XI = uI.get(`${aI},${KI},${SI}`)) || void 0 === XI ? void 0 : XI[yI(II - aI * hI, LI - KI * hI, eI - SI * hI)]) && void 0 !== AI ? AI : 0
-         },
-         zI = new Map,
-         dI = [],
+     }
+ 
+     function PG(VV) {
+       const GV = VV;
+       "prompt" === GV.cpMsg ? function(VV) {
+         var GV;
+         if ((null === (GV = EG) || void 0 === GV ? void 0 : GV.xK) === VV.cpPromptId) return void(EG.declined ? ZG(EG.xK) : null !== EG.waitingBuy && rG(EG.xK, EG.waitingBuy.sK));
+         const FV = {
+             xK: VV.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           kV = UG(SG(VV, FV));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L132-L157` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1419-L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1419-L1420) · [Before (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L132-L157)

```diff
-         const II = uI.get(`${KI.x},${KI.y},${KI.z}`),
-           eI = [KI.x * hI, KI.y * hI, KI.z * hI],
-           AI = (LI, AI, XI) => LI < 0 || AI < 0 || XI < 0 || LI >= hI || AI >= hI || XI >= hI ? BI(eI[0] + LI, eI[1] + AI, eI[2] + XI) : II[yI(LI, AI, XI)],
-           XI = `${KI.x},${KI.z}`;
-         let SI = zI.get(XI);
-         void 0 === SI && (SI = {
-           chunkX: KI.x,
-           chunkZ: KI.z,
-           heights: new Int32Array(hI * hI).fill(pI),
-           colours: new Uint8Array(hI * hI * 3)
-         }, zI.set(XI, SI));
-         for (let aI = 0; aI < hI; aI++)
-           for (let XI = 0; XI < hI; XI++)
-             for (let KI = 0; KI < hI; KI++) {
-               const fI = II[yI(aI, XI, KI)];
-               if (0 === fI) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (MV >= fV) break;
+         XV.push(eV), MV += eV.cores, LV = kV
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L159-L167` → after: `L1422-L1429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1422-L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1422-L1429) · [Before (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L159-L167)

```diff
-       if (0 === dI.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: XI.name,
-         surface: {
-           positions: Int32Array.from(dI),
-           colours: Uint8Array.from(wI),
-           count: dI.length / 3
-         },
-         columnTops: [...zI.values()]
+       const jV = XV[XV.length - 1],
+         RV = yV.findLast(((VV, GV) => GV > LV && MV - jV.cores + VV.cores >= fV));
+       return void 0 !== RV && (XV[XV.length - 1] = RV), {
+         shortBy: iV,
+         kind: "locked",
+         until: dV,
+         toEnd: XV,
+         upgradeTo: lV
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L172-L174` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1438) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L172-L174)

```diff
-       if (0 === II) return !0;
-       const LI = fI.j[II];
-       return void 0 === LI || LI.HT || LI.transTex || !1 === LI.solid
+       return "ownTooFew" === VV.kind && 0 === VV.owned && VV.delegated > 0
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L178-L185` → after: `L1456-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R1456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L1456-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/174.js#L1456-L1488) · [Before (L178-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/174.js#L178-L185)

```diff
-       let LI = 1 / 0,
-         eI = -1 / 0,
-         AI = 1 / 0,
-         XI = -1 / 0;
-       for (const {
-           chunkX: vI,
-           chunkZ: cI,
-           heights: JI
+       let {
+         waiting: GV,
+         store: FV,
+         data: fV,
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       } = VV;
+       const dV = (0, kV.useRef)({
+         arrived: KV,
+         onArrived: yV,
+         onGaveUp: IV
+       });
+       dV.current = {
+         arrived: KV,
+         onArrived: yV,
+ ... (17 more added lines; see GitHub link above)
```
