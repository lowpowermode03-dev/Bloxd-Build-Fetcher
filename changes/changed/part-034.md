# Changed — Bundle Modifications Report (Part 034 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `34 / 199` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 29. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L427-L443` → after: `L874-L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L874-L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L874-L907) · [Before (L427-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L427-L443)

```diff
-         }), null !== VL && (0, mI.jsx)("div", {
-           className: "StudioHeatmapMapReadout SmallTextLight",
-           children: null === qI ? tI("studio:heatmapBlockReadout", {
-             x: VL.x,
-             y: VL.y,
-             z: VL.z,
-             count: (0, HI.D)(VL.value)
-           }) : qI(VL.x, VL.y, VL.z, VL.value)
-         }), (0, mI.jsxs)("div", {
-           className: "StudioHeatmapMapControls",
-           children: [EI, (0, mI.jsx)(hI.W, {
-             active: null === sL,
-             onClick: () => {
-               WL(null)
-             },
-             children: (0, mI.jsx)(pI.d, {
- ... (1 more removed lines; see GitHub link above)
+         }
+       },
+       xG = () => {
+         const VV = LG(nG()),
+           GV = (() => {
+             let VV = null,
+               GV = !1,
+               FV = !1;
+             return yV.d.register({
+               name: "wheel",
+               isActive: () => null !== pV(),
+               peek: () => {
+                 const VV = pV();
+                 return VV && aV(VV) ? null : {
+                   over: "gameplay",
+                   stick: (0, IV.i)().swapSticks ? "right" : "left"
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L445-L448` → after: `L909-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L909-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L909-L922) · [Before (L445-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L445-L448)

```diff
-           })]
-         })]
-       })
-     }
+           })(),
+           FV = null;
+         return () => {
+           VV(), GV(), null === FV || void 0 === FV || FV()
+         }
+       }
+   },
+   44019: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => fV,
+       e: () => lV,
+       h: () => iV
+     });
+     let kV = null;
```

#### 31. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L451-L556` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L925) · [Before (L451-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L451-L556)

```diff
-       let {
-         heading: LI,
-         pitch: eI,
-         onViewFrom: XI,
-         onTurn: aI,
-         onFlip: KI
-       } = II;
-       const {
-         t: SI
-       } = (0, cI.C)(), fI = (0, AI.useRef)(null), GI = IL({
-         heading: LI,
-         pitch: eI
-       }), uI = LL(LI), yI = GL(GI, uI), TI = xI + YI + 2, HI = EI.flatMap((II => [1, -1].map((LI => {
-         const eI = SL(II.direction, LI);
-         return {
-           ...II,
- ... (90 more removed lines; see GitHub link above)
+       kV = VV
```

#### 32. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L560-L593` → after: `L929-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L929-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L929-L999) · [Before (L560-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L560-L593)

```diff
-       var LI, eI, AI;
-       const {
-         chunkGridOrigin: XI,
-         camera: aI
-       } = II;
-       if (null === XI) return;
-       const KI = [aI.position.x, aI.position.y, aI.position.z],
-         SI = [0, 2].map((II => Math.floor((KI[II] + XI[II]) / vI.i.jy))),
-         fI = II.chunkGridCentre;
-       if (null !== fI && fI.every(((II, LI) => II === SI[LI]))) return;
-       const yI = null === (LI = null === (eI = II.chunkGrid) || void 0 === eI ? void 0 : eI.isVisible) || void 0 === LI || LI;
-       null === (AI = II.chunkGrid) || void 0 === AI || AI.dispose();
-       const [HI, cI] = [0, 2].map(((II, LI) => {
-         const eI = [];
-         for (let AI = SI[LI] - MI; AI <= SI[LI] + MI + 1; AI++) eI.push(AI * vI.i.jy - XI[II]);
-         return eI
- ... (18 more removed lines; see GitHub link above)
+       kV === VV && (kV = null)
+     }
+ 
+     function fV() {
+       var VV;
+       null === (VV = kV) || void 0 === VV || VV()
+     }
+   },
+   43954: (VV, GV, FV) => {
+     FV.d(GV, {
+       A: () => TV,
+       D: () => qV,
+       H: () => BV,
+       L: () => oV,
+       M: () => OV,
+       P: () => eV,
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L597-L609` → after: `L1003-L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1003-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1003-L1006) · [Before (L597-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L597-L609)

```diff
-       const {
-         camera: LI,
-         translucent: eI
-       } = II, AI = [LI.position.x, LI.position.y, LI.position.z], XI = II.translucentSortedFrom;
-       if (null !== XI && Math.hypot(AI[0] - XI[0], AI[1] - XI[1], AI[2] - XI[2]) < OI) return;
-       II.translucentSortedFrom = AI;
-       const aI = new Float64Array(eI.count),
-         KI = new Uint32Array(eI.count);
-       for (let GI = 0; GI < eI.count; GI++) {
-         const II = eI.eD[3 * GI] - AI[0],
-           LI = eI.eD[3 * GI + 1] - AI[1],
-           XI = eI.eD[3 * GI + 2] - AI[2];
-         aI[GI] = II * II + LI * LI + XI * XI, KI[GI] = GI
+       if ("string" !== typeof VV) return VV;
+       for (let GV = 0; GV < VV.length; GV++) {
+         const FV = VV.charCodeAt(GV);
+         if (FV >= 55296 && FV <= 57343) return yV.decode(KV.encode(VV))
```

#### 34. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L611-L616` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1008) · [Before (L611-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L611-L616)

```diff
-       KI.sort(((II, LI) => aI[LI] - aI[II]));
-       const SI = new Float32Array(3 * eI.count),
-         fI = new Float32Array(4 * eI.count);
-       KI.forEach(((II, LI) => {
-         SI.set(eI.eD.subarray(3 * II, 3 * II + 3), 3 * LI), fI.set(eI.colours.subarray(4 * II, 4 * II + 4), 4 * LI)
-       })), bI(II.translucentCells, SI, fI, eI.count), II.needsRender = !0
+       return VV
```

#### 35. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L619-L623` → after: `L1013`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1013) · [Before (L619-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L619-L623)

```diff
-     function oI(II, LI) {
-       const eI = (eI, AI, XI) => new uI.c(0 === eI ? II[0] : LI[0], 0 === AI ? II[1] : LI[1], 0 === XI ? II[2] : LI[2]),
-         AI = [];
-       for (const XI of [0, 1])
-         for (const II of [0, 1]) AI.push([eI(0, XI, II), eI(1, XI, II)], [eI(XI, 0, II), eI(XI, 1, II)], [eI(XI, II, 0), eI(XI, II, 1)]);
+     function IV(VV) {
```

#### 36. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L628` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1019) · [Before (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L628)

```diff
-       return [Math.sin(II.heading) * Math.cos(II.pitch), -Math.sin(II.pitch), Math.cos(II.heading) * Math.cos(II.pitch)]
+       return null === VV || "object" !== typeof VV ? VV : [fV(VV.policy), fV(VV.Bf)]
```

#### 37. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L632` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1023) · [Before (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L632)

```diff
-       return [Math.cos(II), 0, -Math.sin(II)]
+       return null === VV || "object" !== typeof VV ? VV : [lV(VV.PG, IV), lV(VV.WK, IV)]
```

#### 38. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L635-L658` → after: `L1026-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1026-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1026-L1028) · [Before (L635-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L635-L658)

```diff
-     function eL(II, LI, eI) {
-       let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: QI,
-         pitch: iI
-       };
-       const XI = [II.max[0] - II.min[0], II.max[1] - II.min[1], II.max[2] - II.min[2]],
-         aI = IL(AI),
-         KI = LL(AI.heading),
-         SI = GL(aI, KI),
-         fI = Math.tan(eI / 2),
-         GI = fI * LI;
-       let uI = 1;
-       for (const yI of [-XI[0] / 2, XI[0] / 2])
-         for (const II of [-XI[1] / 2, XI[1] / 2])
-           for (const LI of [-XI[2] / 2, XI[2] / 2]) {
-             const eI = [yI, II, LI],
- ... (8 more removed lines; see GitHub link above)
+     function LV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Nd), fV(GV.zd)];
+       var GV
```

#### 39. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L661-L670` → after: `L1031-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1031-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1031-L1033) · [Before (L661-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L661-L670)

```diff
-     function AL(II, LI, eI) {
-       const AI = aL(II),
-         XI = aL(eI),
-         aI = KL(II.position, SL(LI, -1)),
-         KI = [0, 1, 2].reduce(((II, LI) => KL(II, SL(XI[LI], fL(aI, AI[LI])))), [0, 0, 0]);
-       return {
-         position: KL(LI, KI),
-         heading: eI.heading,
-         pitch: eI.pitch
-       }
+     function jV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.id, GV.accepted];
+       var GV
```

#### 40. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L674` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1037-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1037-L1038) · [Before (L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L674)

```diff
-       return SL(KL(II.min, II.max), .5)
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.Cl, fV(GV.Ul), GV.Jl, fV(GV.rl), GV.Sl, GV.Pl, GV.kX, fV(GV.iX), fV(GV.lX)];
+       var GV
```

#### 41. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L678-L680` → after: `L1042-L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1042-L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1042-L1043) · [Before (L678-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L678-L680)

```diff
-       const LI = IL(II),
-         eI = LL(II.heading);
-       return [LI, eI, GL(LI, eI)]
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.qf, IV), GV.Af];
+       var GV
```

#### 42. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L683-L684` → after: `L1046-L1048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1046-L1048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1046-L1048) · [Before (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L683-L684)

```diff
-     function KL(II, LI) {
-       return [II[0] + LI[0], II[1] + LI[1], II[2] + LI[2]]
+     function gV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Pf, (VV => fV(VV))), fV(GV.Hf), GV.nf];
+       var GV
```

#### 43. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L687-L688` → after: `L1051-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1051-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1051-L1053) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L687-L688)

```diff
-     function SL(II, LI) {
-       return [II[0] * LI, II[1] * LI, II[2] * LI]
+     function YV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [lV(GV.Lf, IV), fV(GV.jf), fV(GV.Rf), GV.ef];
+       var GV
```

#### 44. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L691-L692` → after: `L1056-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1056-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1056-L1058) · [Before (L691-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L691-L692)

```diff
-     function fL(II, LI) {
-       return II[0] * LI[0] + II[1] * LI[1] + II[2] * LI[2]
+     function wV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ii), fV(GV.di)];
+       var GV
```

#### 45. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L695-L696` → after: `L1061-L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1061-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1061-L1063) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L695-L696)

```diff
-     function GL(II, LI) {
-       return [II[1] * LI[2] - II[2] * LI[1], II[2] * LI[0] - II[0] * LI[2], II[0] * LI[1] - II[1] * LI[0]]
+     function oV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Qd)];
+       var GV
```

#### 46. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L717-L718` → after: `L1066-L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1066-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1066-L1067) · [Before (L717-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L717-L718)

```diff
-     function SI(II, LI) {
-       LI.heading = II.heading, LI.pitch = II.pitch
+     function OV(VV) {
+       return fV(VV)
```

#### 47. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L721-L723` → after: `L1070-L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1070-L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1070-L1072) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L721-L723)

```diff
-     function fI(II, LI) {
-       const eI = LI - II;
-       return eI - aI * Math.floor((eI + Math.PI) / aI)
+     function tV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.GK), fV(GV.FK), fV(GV.policy), fV(GV.Bf), lV(GV.kK, (VV => fV(VV)))];
+       var GV
```

#### 48. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L727-L729` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1076) · [Before (L727-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L727-L729)

```diff
-       if (!Number.isFinite(II)) return II;
-       const LI = II - aI * Math.floor(II / aI);
-       return LI < aI ? LI : 0
+       return XV(VV)
```

#### 49. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L732-L733` → after: `L1079-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1079-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1079-L1080) · [Before (L732-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L732-L733)

```diff
-     function uI(II, LI) {
-       return II + fI(II, LI)
+     function AV(VV) {
+       return XV(VV)
```

#### 50. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L737` → after: `L1084-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1084-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1084-L1085) · [Before (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L737)

```diff
-       return Math.max(-AI, Math.min(AI, II))
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Ff)];
+       var GV
```

#### 51. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L740-L742` → after: `L1088-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1088-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1088-L1089) · [Before (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L740-L742)

```diff
-     function TI(II, LI, eI) {
-       const AI = Math.cos(LI);
-       return eI[0] = AI * Math.sin(II), eI[1] = -Math.sin(LI), eI[2] = AI * Math.cos(II), eI
+     function cV(VV) {
+       return VV
```

#### 52. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L745-L747` → after: `L1092-L1094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1092-L1094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1092-L1094) · [Before (L745-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L745-L747)

```diff
-     function HI(II, LI, eI, AI) {
-       const XI = Math.sqrt(II * II + eI * eI);
-       return XI < KI && Math.abs(LI) < KI || (XI >= KI && (AI.heading = Math.atan2(II, eI)), AI.pitch = yI(Math.atan2(-LI, XI) + 0)), AI
+     function pV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.wy), fV(GV.oy)];
+       var GV
```

#### 53. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L750-L751` → after: `L1097-L1098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1097-L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1097-L1098) · [Before (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L750-L751)

```diff
-     function vI(II, LI) {
-       return HI(II[0], II[1], II[2], LI)
+     function aV(VV) {
+       return fV(VV)
```

#### 54. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L754-L755` → after: `L1101-L1137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1101-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1101-L1137) · [Before (L754-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L754-L755)

```diff
-     function cI(II, LI, eI) {
-       return HI(LI[0] - II[0], LI[1] - II[1], LI[2] - II[2], eI)
+     function BV(VV) {
+       return MV(VV)
+     }
+ 
+     function mV(VV) {
+       return MV(VV)
+     }
+ 
+     function DV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.Mf)];
+       var GV
+     }
+ 
+     function CV(VV) {
+       return (dV ??= (0, kV.d)().map((VV => VV.name)), dV).map((GV => {
+         return "string" === typeof(FV = VV[GV]) ? fV(FV) : lV(FV, IV);
+ ... (21 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L758` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1140) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L758)

```diff
-   43791: (II, LI, eI) => {
+   44028: (VV, GV, FV) => {
```

#### 56. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L760` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1142-L1143) · [Before (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L760)

```diff
-       d: () => KI
+       d: () => kV,
+       h: () => iV
```

#### 57. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L762-L763` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1145) · [Before (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L762-L763)

```diff
-     var AI = eI(4100),
-       XI = eI(4102);
+     const kV = ["creative", "useCreativeInventory"];
```

#### 58. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L765-L766` → after: `L1147-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1147-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1147-L1161) · [Before (L765-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L765-L766)

```diff
-     function aI() {
-       document.pointerLockElement && document.exitPointerLock()
+     function iV(VV) {
+       return Boolean(VV("creative")) || Boolean(VV("useCreativeInventory"))
+     }
+   },
+   42640: (VV, GV, FV) => {
+     function kV(VV) {
+       return VV.includes("Leaf Bed")
+     }
+ 
+     function iV(VV) {
+       return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
+     }
+ 
+     function lV(VV) {
+       return VV.includes(" Strongbed")
```

#### 59. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L770-L771` → after: `L1183-L1213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L1183-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L1183-L1213) · [Before (L770-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L770-L771)

```diff
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aI;
-       (0, XI.i)(AI.g.PointerLock, AI.k.Releasing, 0, 0, 0), II()
+       if (null !== lV) return lV;
+       const VV = [],
+         GV = [],
+         FV = [],
+         fV = [];
+       for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
+       return lV = {
+         leafBeds: VV,
+         woolBeds: GV,
+         strongBeds: FV,
+         beds: [...VV, ...GV, ...FV],
+         bedHeads: fV
+       }, lV
+     }
+     const KV = {
+       get leafBeds() {
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L4)

```diff
-   42629: (II, LI, eI) => {
+   42656: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L6-L7)

```diff
-       b: () => dI,
-       d: () => zI
+       e: () => jk,
+       ungzip: () => Lk
```

#### 3. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L33-L36` → after: `L10-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L10-L32) · [Before (L33-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L33-L36)

```diff
-       function NI() {
-         const II = null !== vI && void 0 !== vI ? vI : "Rested Speed";
-         GI.gameBridge.send("wakeUp", WI ? II : null), MI.current = null, eI(!1), dI(null), mI(1), sI(!1), FI(!1)
-       }
+     function kV(VV) {
+       let GV = VV.length;
+       for (; --GV >= 0;) VV[GV] = 0
+     }
+     const iV = 256,
+       lV = 286,
+       fV = 30,
+       KV = 15,
+       yV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
+       IV = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
+       dV = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
+       XV = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       MV = new Array(576);
+     kV(MV);
+     const LV = new Array(60);
+     kV(LV);
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L38-L139` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L34-L35) · [Before (L38-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L38-L139)

```diff
-       function ZI() {
-         return !UI && (NI(), !0)
-       }
-       return (0, XI.i)("PlayerPhysicsTypeUpdate", (II => {
-         II !== MI.current && (MI.current = II, II === KI.m.SLEEPING ? (DI.current || (lI.current = GI.gameBridge.lookup("cameraZoom", null), DI.current = !0), nI.current = !0, GI.gameBridge.send("setCameraZoom", 3), eI(!0), mI(function() {
-           for (const II of GI.gameBridge.lookup("blocksStandingOn", null)) {
-             if (HI.b.leafBeds.includes(II)) return console.log(`Found leaf bed: ${II}`), 1;
-             if (HI.b.woolBeds.includes(II)) return console.log(`Found woold bed: ${II}`), 2;
-             if (HI.b.strongBeds.includes(II)) return console.log(`Found strong bed ${II}`), 3
-           }
-           return 1
-         }())) : (DI.current = !1, eI(!1), dI(null), mI(1)))
-       })), (0, aI.useEffect)((() => () => {
-         (0, fI.v)(zI)
-       }), []), (0, aI.useEffect)((() => {
-         LI ? (0, fI.x)(zI) : ((0, fI.v)(zI), nI.current && (GI.gameBridge.send("setCameraZoom", lI.current), nI.current = !1))
- ... (86 more removed lines; see GitHub link above)
+     function YV(VV, GV, FV, kV, iV) {
+       this.static_tree = VV, this.extra_bits = GV, this.extra_base = FV, this.elems = kV, this.max_length = iV, this.has_stree = VV && VV.length
```

#### 5. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L141-L187` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L37-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L37-L40) · [Before (L141-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L141-L187)

```diff
-     const CI = (0, aI.memo)((function(II) {
-       let {
-         children: LI,
-         restedEffect: eI,
-         oS: AI,
-         setChosenRestedEffect: XI
-       } = II;
-       return eI === AI ? (0, pI.jsx)(yI.k, {
-         onClick: II => {
-           II.stopPropagation()
-         },
-         children: LI
-       }) : (0, pI.jsx)(yI.g, {
-         onClick: II => {
-           XI(eI), II.stopPropagation()
-         },
- ... (31 more removed lines; see GitHub link above)
+     let wV, oV, OV;
+ 
+     function tV(VV, GV) {
+       this.dyn_tree = VV, this.max_code = 0, this.stat_desc = GV
```

#### 6. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L189-L209` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L42-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L42-L45) · [Before (L189-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L189-L209)

```diff
-     const TI = (II, LI, eI, AI, XI) => {
-         let aI = 1;
-         return "boost" === eI.lookCurve ? aI = II.update(LI, eI, XI) : II.reset(),
-           function(II, LI) {
-             let {
-               yawBoost: eI = 1,
-               aiming: AI = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const XI = (0, uI.h)((0, uI.l)(II, LI.lookDeadzone), LI.lookCurve),
-               aI = 220 * Math.PI / 180,
-               KI = AI ? LI.aimLookSensitivity / 100 : 1,
-               SI = LI.lookSensitivityX / 100 * KI,
-               fI = LI.lookSensitivityY / 100 * KI;
-             return {
-               yawRadPerSec: XI.x * aI * SI * eI * (LI.invertLookX ? -1 : 1),
-               pitchRadPerSec: XI.y * aI * .7 * fI * (LI.invertLookY ? -1 : 1)
- ... (5 more removed lines; see GitHub link above)
+     kV(gV);
+     const qV = VV => VV < 256 ? jV[VV] : jV[256 + (VV >>> 7)],
+       AV = (VV, GV) => {
+         VV.pending_buf[VV.pending++] = 255 & GV, VV.pending_buf[VV.pending++] = GV >>> 8 & 255
```

#### 7. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L211-L229` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L47-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L47-L48) · [Before (L211-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L211-L229)

```diff
-       HI = (II, LI) => LI ? {
-         move: II.rightStick,
-         look: II.leftStick
-       } : {
-         move: II.leftStick,
-         look: II.rightStick
-       };
-     var vI = eI(1565),
-       cI = eI(6448),
-       JI = eI(42629),
-       BI = eI(2265),
-       hI = eI(1433),
-       pI = eI(12100),
-       zI = eI(12577),
-       dI = eI(12700);
-     const CI = {
- ... (3 more removed lines; see GitHub link above)
+       TV = (VV, GV, FV) => {
+         VV.bi_valid > 16 - FV ? (VV.bi_buf |= GV << VV.bi_valid & 65535, AV(VV, VV.bi_buf), VV.bi_buf = GV >> 16 - VV.bi_valid, VV.bi_valid += FV - 16) : (VV.bi_buf |= GV << VV.bi_valid & 65535, VV.bi_valid += FV)
```

#### 8. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L231-L269` → after: `L50-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L50-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L50-L66) · [Before (L231-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L231-L269)

```diff
-       wI = Object.keys(CI),
-       mI = "dead",
-       UI = II => (0, vI.s)().includes(II),
-       sI = [{
-         isOpen: aI.j,
-         openButton: () => (0, SI.k)("emoteWheel"),
-         aim: II => {
-           XI.i.zy("emoteWheelPadAim", II)
-         },
-         commit: II => {
-           XI.i.zy("requestEmoteWheelPadCommit", II)
-         },
-         close: () => {
-           XI.i.zy("requestEmoteWheelClose")
-         }
-       }, {
- ... (23 more removed lines; see GitHub link above)
+       cV = (VV, GV, FV) => {
+         TV(VV, FV[2 * GV], FV[2 * GV + 1])
+       },
+       pV = (VV, GV) => {
+         let FV = 0;
+         do {
+           FV |= 1 & VV, VV >>>= 1, FV <<= 1
+         } while (--GV > 0);
+         return FV >>> 1
+       },
+       aV = (VV, GV, FV) => {
+         const kV = new Array(16);
+         let iV, lV, fV = 0;
+         for (iV = 1; iV <= KV; iV++) kV[iV] = fV = fV + FV[iV - 1] << 1;
+         for (lV = 0; lV <= GV; lV++) {
+           let GV = VV[2 * lV + 1];
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L276-L326` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L69-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L69-L74) · [Before (L276-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L276-L326)

```diff
-       FI = II => (0, SI.O)(II.openButton()),
-       lI = (II, LI) => !(0, uI.F)(II.frame.values, LI);
-     var nI = eI(26),
-       DI = eI(2089),
-       OI = eI(6461),
-       MI = eI(12561),
-       NI = eI(12092),
-       ZI = eI(1784),
-       jI = eI(2211),
-       QI = eI(12521),
-       iI = eI(12698),
-       VI = eI(2532),
-       EI = eI(12617),
-       xI = eI(12610),
-       YI = eI(12568);
-     class rI {
- ... (35 more removed lines; see GitHub link above)
+       BV = VV => {
+         let GV;
+         for (GV = 0; GV < lV; GV++) VV.dyn_ltree[2 * GV] = 0;
+         for (GV = 0; GV < fV; GV++) VV.dyn_dtree[2 * GV] = 0;
+         for (GV = 0; GV < 19; GV++) VV.bl_tree[2 * GV] = 0;
+         VV.dyn_ltree[512] = 1, VV.opt_len = VV.static_len = 0, VV.last_lit = VV.matches = 0
```

#### 10. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L329-L389` → after: `L77-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L77-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L77-L153) · [Before (L329-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L329-L389)

```diff
-         let LI = null;
-         const eI = new YI.b,
-           AI = () => {
-             LI && (((II, LI, eI) => {
-               switch (eI.kind) {
-                 case "reload":
-                   return void LI.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void LI.specialActionUp(eI.action);
-                 case "customButton":
-                   return void VI.gameBridge.send("pressCustomButton", {
-                     id: eI.id,
-                     down: !1
-                   });
-                 case "touchButton":
-                   II.pressTouchButton(!1)
- ... (45 more removed lines; see GitHub link above)
+         VV.bi_valid > 8 ? AV(VV, VV.bi_buf) : VV.bi_valid > 0 && (VV.pending_buf[VV.pending++] = VV.bi_buf), VV.bi_buf = 0, VV.bi_valid = 0
+       },
+       DV = (VV, GV, FV, kV) => {
+         const iV = 2 * GV,
+           lV = 2 * FV;
+         return VV[iV] < VV[lV] || VV[iV] === VV[lV] && kV[GV] <= kV[FV]
+       },
+       CV = (VV, GV, FV) => {
+         const kV = VV.heap[FV];
+         let iV = FV << 1;
+         for (; iV <= VV.heap_len && (iV < VV.heap_len && DV(GV, VV.heap[iV + 1], VV.heap[iV], VV.depth) && iV++, !DV(GV, kV, VV.heap[iV], VV.depth));) VV.heap[FV] = VV.heap[iV], FV = iV, iV <<= 1;
+         VV.heap[FV] = kV
+       },
+       UV = (VV, GV, FV) => {
+         let kV, lV, fV, KV, dV = 0;
+         if (0 !== VV.last_lit)
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L393-L412` → after: `L156-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L156-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L156-L208) · [Before (L393-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L393-L412)

```diff
-     var gI = eI(12008);
-     var PI = eI(12633),
-       bI = eI(435),
-       kI = eI(4155),
-       oI = eI(12083),
-       IL = eI(12783);
-     class LL {
-       constructor() {
-         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
-       }
-       lostToPadScreen() {
-         this.regainPending = !0
-       }
-       filter(II, LI) {
-         this.regainPending && (this.regainPending = !1, this.regainedAtMs = LI, this.graceEndsMs = LI + 500);
-         const eI = LI < this.graceEndsMs;
- ... (4 more removed lines; see GitHub link above)
+     let rV = !1;
+     const ZV = (VV, GV, FV, kV) => {
+       TV(VV, 0 + (kV ? 1 : 0), 3), ((VV, GV, FV, kV) => {
+         mV(VV), kV && (AV(VV, FV), AV(VV, ~FV)), VV.pending_buf.set(VV.window.subarray(GV, GV + FV), VV.pending), VV.pending += FV
+       })(VV, GV, FV, !0)
+     };
+     var WV = (VV, GV, FV, kV) => {
+         let lV, fV, KV = 0;
+         VV.level > 0 ? (2 === VV.strm.data_type && (VV.strm.data_type = (VV => {
+           let GV, FV = 4093624447;
+           for (GV = 0; GV <= 31; GV++, FV >>>= 1)
+             if (1 & FV && 0 !== VV.dyn_ltree[2 * GV]) return 0;
+           if (0 !== VV.dyn_ltree[18] || 0 !== VV.dyn_ltree[20] || 0 !== VV.dyn_ltree[26]) return 1;
+           for (GV = 32; GV < iV; GV++)
+             if (0 !== VV.dyn_ltree[2 * GV]) return 1;
+           return 0
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L415-L435` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L222-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L222-L229) · [Before (L415-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L415-L435)

```diff
-     }
-     var eL = eI(12766),
-       AL = eI(12639),
-       XL = eI(12641),
-       aL = eI(12650);
-     class KL {
-       constructor(II) {
-         this.bodies = II, this.gesture = new YI.b, this.zoomBodies = null
-       }
-       update(II, LI, eI, AI, XI) {
-         if (!XI) return this.release(), II.wasPressed(LI);
-         if (null !== this.zoomBodies) return II.isHeld(LI) || this.endZoom(), !1;
-         const aI = this.gesture.update(II.wasPressed(LI), II.isHeld(LI), eI, AI);
-         return "hold" === aI && II.isHeld(LI) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === aI
-       }
-       release() {
- ... (5 more removed lines; see GitHub link above)
+       return iV | lV << 16
+     };
+     const PV = new Uint32Array((() => {
+       let VV, GV = [];
+       for (var FV = 0; FV < 256; FV++) {
+         VV = FV;
+         for (var kV = 0; kV < 8; kV++) VV = 1 & VV ? 3988292384 ^ VV >>> 1 : VV >>> 1;
+         GV[FV] = VV
```

#### 13. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L437-L454` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L231-L239) · [Before (L437-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L437-L454)

```diff
-     }
-     var SL = eI(12524),
-       fL = eI(12587);
-     const GL = () => SL.e[(0, GI.h)().tapHoldTime].wheelMs,
-       uL = () => ((0, MI.d)(), (0, fL.b)("controllerMenuKey")),
-       yL = (II, LI, eI) => new RI((eI => {
-         const AI = II.bodies();
-         return {
-           bodies: AI,
-           press: LI(AI, eI)
-         }
-       }), (II => {
-         let {
-           bodies: LI,
-           press: AI
-         } = II;
- ... (2 more removed lines; see GitHub link above)
+       return GV
+     })());
+     var HV = (VV, GV, FV, kV) => {
+         const iV = PV,
+           lV = kV + FV;
+         VV ^= -1;
+         for (let fV = kV; fV < lV; fV++) VV = VV >>> 8 ^ iV[255 & (VV ^ GV[fV])];
+         return ~VV
+       },
```

#### 14. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L456-L457` → after: `L241-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L241-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L241-L249) · [Before (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L456-L457)

```diff
-         running: !1,
-         latchedAtMs: -1 / 0
+         2: "need dictionary",
+         1: "stream end",
+         0: "",
+         "-1": "file error",
+         "-2": "stream error",
+         "-3": "data error",
+         "-4": "insufficient memory",
+         "-5": "buffer error",
+         "-6": "incompatible version"
```

#### 15. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L459-L680` → after: `L251-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L251-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L251-L279) · [Before (L459-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L459-L680)

```diff
-       HL = II => {
-         const LI = {
-           x: 0,
-           y: 0,
-           magnitude: 0,
-           headingOffset: 0,
-           jumpHeld: !1,
-           jumpPressed: !1,
-           running: !1,
-           sprintHeld: !1
-         };
-         let eI = TL;
-         const aI = new LL,
-           KI = XI.i.subscribe("appManagerUpdated|activeInputDevice", (LI => {
-             II.deviceChanged(LI)
-           }));
- ... (206 more removed lines; see GitHub link above)
+       xV = {
+         Z_NO_FLUSH: 0,
+         Z_PARTIAL_FLUSH: 1,
+         Z_SYNC_FLUSH: 2,
+         Z_FULL_FLUSH: 3,
+         Z_FINISH: 4,
+         Z_BLOCK: 5,
+         Z_TREES: 6,
+         Z_OK: 0,
+         Z_STREAM_END: 1,
+         Z_NEED_DICT: 2,
+         Z_ERRNO: -1,
+         Z_STREAM_ERROR: -2,
+         Z_DATA_ERROR: -3,
+         Z_MEM_ERROR: -4,
+         Z_BUF_ERROR: -5,
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L682-L691` → after: `L281-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L281-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L281-L310) · [Before (L682-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L682-L691)

```diff
-     var vL = eI(2562),
-       cL = eI(43890),
-       JL = eI(7679),
-       BL = eI(7662),
-       hL = eI(43894),
-       pL = eI(41814),
-       zL = eI(7688),
-       dL = eI(43984),
-       CL = eI(4102),
-       wL = eI(4183);
+     const {
+       _tr_init: sV,
+       _tr_stored_block: NV,
+       _tr_flush_block: zV,
+       _tr_tally: bV,
+       _tr_align: hV
+     } = vV, {
+       Z_NO_FLUSH: QV,
+       Z_PARTIAL_FLUSH: VG,
+       Z_FULL_FLUSH: GG,
+       Z_FINISH: FG,
+       Z_BLOCK: kG,
+       Z_OK: iG,
+       Z_STREAM_END: lG,
+       Z_STREAM_ERROR: fG,
+       Z_DATA_ERROR: KG,
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L693-L695` → after: `L312-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L312-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L312-L314) · [Before (L693-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L693-L695)

```diff
-         const LI = zL.e.indexOf(II);
-         if (LI < 0) throw new Error(`No core action "${II}"`);
-         return LI
+         const GV = VV.state;
+         let FV = GV.pending;
+         FV > VV.avail_out && (FV = VV.avail_out), 0 !== FV && (VV.output.set(GV.pending_buf.subarray(GV.pending_out, GV.pending_out + FV), VV.next_out), VV.next_out += FV, GV.pending_out += FV, VV.total_out += FV, VV.avail_out -= FV, GV.pending -= FV, 0 === GV.pending && (GV.pend … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L697-L707` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L316-L317) · [Before (L697-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L697-L707)

```diff
-       UL = mL("primary-fire"),
-       sL = mL("alt-fire"),
-       WL = mL("mid-fire"),
-       FL = mL("jump"),
-       lL = mL("ReloadGun"),
-       nL = mL("SwapCameraZoom"),
-       DL = mL("Zoom"),
-       OL = mL("TouchAction1"),
-       ML = {
-         SpecialAction1: mL("SpecialAction1"),
-         SpecialAction2: mL("SpecialAction2")
+       pG = (VV, GV) => {
+         zV(VV, VV.block_start >= 0 ? VV.block_start : -1, VV.strstart - VV.block_start, GV), VV.block_start = VV.strstart, cG(VV.strm)
```

#### 19. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L710` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L320) · [Before (L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L710)

```diff
-         (0, CL.h)(JL.S.PadAction, II, 0, 0, (0, CL.g)(LI, performance.now()))
+         VV.pending_buf[VV.pending++] = GV
```

#### 20. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L712-L713` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L322-L323) · [Before (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L712-L713)

```diff
-       ZL = II => {
-         NL(II, cL.Dd.Down)
+       BG = (VV, GV) => {
+         VV.pending_buf[VV.pending++] = GV >>> 8 & 255, VV.pending_buf[VV.pending++] = 255 & GV
```

#### 21. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L715-L716` → after: `L325-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L325-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L325-L352) · [Before (L715-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L715-L716)

```diff
-       jL = II => {
-         NL(II, 0)
+       mG = (VV, GV, FV, kV) => {
+         let iV = VV.avail_in;
+         return iV > kV && (iV = kV), 0 === iV ? 0 : (VV.avail_in -= iV, GV.set(VV.input.subarray(VV.next_in, VV.next_in + iV), FV), 1 === VV.state.wrap ? VV.adler = SV(VV.adler, GV, iV, FV) : 2 === VV.state.wrap && (VV.adler = HV(VV.adler, GV, iV, FV)), VV.next_in += iV, VV.total … [truncated]
+       },
+       DG = (VV, GV) => {
+         let FV, kV, iV = VV.max_chain_length,
+           lV = VV.strstart,
+           fV = VV.prev_length,
+           KV = VV.nice_match;
+         const yV = VV.strstart > VV.w_size - YG ? VV.strstart - (VV.w_size - YG) : 0,
+           IV = VV.window,
+           dV = VV.w_mask,
+           XV = VV.prev,
+           MV = VV.strstart + gG;
+         let LV = IV[lV + fV - 1],
+           jV = IV[lV + fV];
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L719` → after: `L355-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L355-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L355-L372) · [Before (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L719)

```diff
-         ZL(II), jL(II)
+         const GV = VV.w_size;
+         let FV, kV, iV, lV, fV;
+         do {
+           if (lV = VV.window_size - VV.lookahead - VV.strstart, VV.strstart >= GV + (GV - YG)) {
+             VV.window.set(VV.window.subarray(GV, GV + GV), 0), VV.match_start -= GV, VV.strstart -= GV, VV.block_start -= GV, kV = VV.hash_size, FV = kV;
+             do {
+               iV = VV.head[--FV], VV.head[FV] = iV >= GV ? iV - GV : 0
+             } while (--kV);
+             kV = GV, FV = kV;
+             do {
+               iV = VV.prev[--FV], VV.prev[FV] = iV >= GV ? iV - GV : 0
+             } while (--kV);
+             lV += GV
+           }
+           if (0 === VV.strm.avail_in) break;
+           if (kV = mG(VV.strm, VV.window, VV.strstart + VV.lookahead, lV), VV.lookahead += kV, VV.lookahead + VV.insert >= 3)
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L721-L723` → after: `L374-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L374-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L374-L392) · [Before (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L721-L723)

```diff
-       iL = () => {
-         const II = (0, pL.l)();
-         return null !== II && void 0 !== II && II.isCoreRunning ? II : null
+       UG = (VV, GV) => {
+         let FV, kV;
+         for (;;) {
+           if (VV.lookahead < YG) {
+             if (CG(VV), VV.lookahead < YG && GV === QV) return 1;
+             if (0 === VV.lookahead) break
+           }
+           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), 0 !== FV && VV.strstart - FV <= VV.w_size - YG && (VV.match_length = DG(VV, FV)),  … [truncated]
+             if (kV = bV(VV, VV.strstart - VV.match_start, VV.match_length - 3), VV.lookahead -= VV.match_length, VV.match_length <= VV.max_lazy_match && VV.lookahead >= 3) {
+               VV.match_length--;
+               do {
+                 VV.strstart++, VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart
+               } while (0 !== --VV.match_length);
+               VV.strstart++
+             } else VV.strstart += VV.match_length, VV.match_length = 0, VV.ins_h = VV.window[VV.strstart], VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 1]);
+           else kV = bV(VV, 0, VV.window[VV.strstart]), VV.lookahead--, VV.strstart++;
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L725-L746` → after: `L394-L422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L394-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L394-L422) · [Before (L725-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L725-L746)

```diff
-       VL = II => cL.u.playerFlags(II.api.apiView, 0),
-       EL = II => null !== II && cL.u.targetBlockId(II.api.apiView, 0) !== cL.md,
-       xL = () => {
-         const II = (0, AI.e)(),
-           LI = new yI;
-         let eI = !1;
-         const XI = (II, LI) => {
-             (0, CL.h)(JL.S.PadLook, cL.Ld.Rate, II, LI, 0)
-           },
-           aI = () => {
-             eI = !1, LI.reset(), XI(0, 0)
-           };
-         return {
-           update: (AI, aI, KI) => {
-             eI || (II.discardPending(), eI = !0);
-             const SI = TI(LI, AI, aI, KI, performance.now());
- ... (6 more removed lines; see GitHub link above)
+       JG = (VV, GV) => {
+         let FV, kV, iV;
+         for (;;) {
+           if (VV.lookahead < YG) {
+             if (CG(VV), VV.lookahead < YG && GV === QV) return 1;
+             if (0 === VV.lookahead) break
+           }
+           if (FV = 0, VV.lookahead >= 3 && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart), VV.prev_length = VV.match_length, VV.prev_match = VV.match_start, VV.match_length  … [truncated]
+             iV = VV.strstart + VV.lookahead - 3, kV = bV(VV, VV.strstart - 1 - VV.prev_match, VV.prev_length - 3), VV.lookahead -= VV.prev_length - 1, VV.prev_length -= 2;
+             do {
+               ++VV.strstart <= iV && (VV.ins_h = TG(VV, VV.ins_h, VV.window[VV.strstart + 3 - 1]), FV = VV.prev[VV.strstart & VV.w_mask] = VV.head[VV.ins_h], VV.head[VV.ins_h] = VV.strstart)
+             } while (0 !== --VV.prev_length);
+             if (VV.match_available = 0, VV.match_length = 2, VV.strstart++, kV && (pG(VV, !1), 0 === VV.strm.avail_out)) return 1
+           } else if (VV.match_available) {
+             if (kV = bV(VV, 0, VV.window[VV.strstart - 1]), kV && pG(VV, !1), VV.strstart++, VV.lookahead--, 0 === VV.strm.avail_out) return 1
+           } else VV.match_available = 1, VV.strstart++, VV.lookahead--
+ ... (13 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L749-L751` → after: `L441-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L441-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L441-L444) · [Before (L749-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L749-L751)

```diff
-       YL = () => {
-         const II = iL();
-         return null !== II && 0 !== (VL(II) & cL.Td.PadSneakToggled)
+       WG = VV => {
+         const GV = ZG(VV);
+         var FV;
+         return GV === iG && ((FV = VV.state).window_size = 2 * FV.w_size, AG(FV.head), FV.max_lazy_match = uG[FV.level].max_lazy, FV.good_match = uG[FV.level].good_length, FV.nice_match = uG[FV.level].nice_length, FV.max_chain_length = uG[FV.level].max_chain, FV.strstart = 0, FV. … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L753-L817` → after: `L446-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L446-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L446-L496) · [Before (L753-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L753-L817)

```diff
-       rL = () => {
-         const II = (II => {
-           const LI = II => function() {
-             return (0, dL.c)(), II(...arguments)
-           };
-           return {
-             primaryFireDown: LI((II => (NL(UL, cL.Dd.Down | (II ? cL.Dd.Repeat : 0)), 0))),
-             primaryFireUp: LI((() => {
-               jL(UL)
-             })),
-             altFireDown: LI((() => (ZL(sL), 0))),
-             altFireUp: LI((() => {
-               jL(sL)
-             })),
-             jumpDown: LI((() => {
-               QL(FL)
- ... (49 more removed lines; see GitHub link above)
+       vG = (VV, GV, FV, kV, iV, lV) => {
+         if (!VV) return fG;
+         let fV = 1;
+         if (GV === IG && (GV = 6), kV < 0 ? (fV = 0, kV = -kV) : kV > 15 && (fV = 2, kV -= 16), iV < 1 || iV > 9 || FV !== eG || kV < 8 || kV > 15 || GV < 0 || GV > 9 || lV < 0 || lV > LG) return tG(VV, fG);
+         8 === kV && (kV = 9);
+         const KV = new rG;
+         return VV.state = KV, KV.strm = VV, KV.wrap = fV, KV.gzhead = null, KV.w_bits = kV, KV.w_size = 1 << KV.w_bits, KV.w_mask = KV.w_size - 1, KV.hash_bits = iV + 7, KV.hash_size = 1 << KV.hash_bits, KV.hash_mask = KV.hash_size - 1, KV.hash_shift = ~~((KV.hash_bits + 3 - 1) / … [truncated]
+       };
+     var SG = {
+       deflateInit: (VV, GV) => vG(VV, GV, eG, 15, 8, jG),
+       deflateInit2: vG,
+       deflateReset: WG,
+       deflateResetKeep: ZG,
+       deflateSetHeader: (VV, GV) => VV && VV.state ? 2 !== VV.state.wrap ? fG : (VV.state.gzhead = GV, iG) : fG,
+       deflate: (VV, GV) => {
+         let FV, kV;
+ ... (35 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L819-L867` → after: `L498-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L498-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L498-L530) · [Before (L819-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L819-L867)

```diff
-             })(eI);
-             null !== (XI = iL()) && void 0 !== XI && XI.padMove(II.x, II.y, II.magnitude, II.headingOffset, (II => cL.Hd.Active | (II.jumpHeld ? cL.Hd.JumpHeld : 0) | (II.jumpPressed ? cL.Hd.JumpPressed : 0) | (II.running ? cL.Hd.Running : 0) | (II.sprintHeld ? cL.Hd.SprintHeld : … [truncated]
-           },
-           stopMoving: () => {
-             var II;
-             LI && (LI = !(null !== (II = iL()) && void 0 !== II && II.padMove(0, 0, 0, 0, 0, 0)), AI(), eI = (0, BL.B)((() => {
-               AI(), (0, eL.g)(YL())
-             })))
-           },
-           uninstall: AI,
-           deviceChanged: II => {
-             var eI;
-             "touch" === II ? ((0, eL.g)(!1), null !== (eI = iL()) && void 0 !== eI && eI.padMove(0, 0, 0, 0, cL.Hd.EndToggle, 0) && (LI = !1)) : "gamepad" === II && (0, eL.g)(YL())
-           },
-           hasPlayer: () => null !== iL(),
-           isPlayerDead: () => {
- ... (33 more removed lines; see GitHub link above)
+               kV = iV.gzindex < iV.gzhead.comment.length ? 255 & iV.gzhead.comment.charCodeAt(iV.gzindex++) : 0, aG(iV, kV)
+             } while (0 !== kV);
+             iV.gzhead.hcrc && iV.pending > FV && (VV.adler = HV(VV.adler, iV.pending_buf, iV.pending - FV, FV)), 0 === kV && (iV.status = wG)
+           } else iV.status = wG;
+         if (iV.status === wG && (iV.gzhead.hcrc ? (iV.pending + 2 > iV.pending_buf_size && cG(VV), iV.pending + 2 <= iV.pending_buf_size && (aG(iV, 255 & VV.adler), aG(iV, VV.adler >> 8 & 255), VV.adler = 0, iV.status = oG)) : iV.status = oG), 0 !== iV.pending) {
+           if (cG(VV), 0 === VV.avail_out) return iV.last_flush = -1, iG
+         } else if (0 === VV.avail_in && qG(GV) <= qG(lV) && GV !== FG) return tG(VV, yG);
+         if (iV.status === OG && 0 !== VV.avail_in) return tG(VV, yG);
+         if (0 !== VV.avail_in || 0 !== iV.lookahead || GV !== QV && iV.status !== OG) {
+           let FV = iV.strategy === XG ? ((VV, GV) => {
+             let FV;
+             for (;;) {
+               if (0 === VV.lookahead && (CG(VV), 0 === VV.lookahead)) {
+                 if (GV === QV) return 1;
+                 break
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L869-L871` → after: `L532-L577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L532-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L532-L577) · [Before (L869-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L869-L871)

```diff
-           },
-           pressTouchButton: II => {
-             II ? ZL(OL) : jL(OL)
+             return VV.insert = 0, GV === FG ? (pG(VV, !0), 0 === VV.strm.avail_out ? 3 : 4) : VV.last_lit && (pG(VV, !1), 0 === VV.strm.avail_out) ? 1 : 2
+           })(iV, GV) : uG[iV.level].func(iV, GV);
+           if (3 !== FV && 4 !== FV || (iV.status = OG), 1 === FV || 3 === FV) return 0 === VV.avail_out && (iV.last_flush = -1), iG;
+           if (2 === FV && (GV === VG ? hV(iV) : GV !== kG && (NV(iV, 0, 0, !1), GV === GG && (AG(iV.head), 0 === iV.lookahead && (iV.strstart = 0, iV.block_start = 0, iV.insert = 0))), cG(VV), 0 === VV.avail_out)) return iV.last_flush = -1, iG
+         }
+         return GV !== FG ? iG : iV.wrap <= 0 ? lG : (2 === iV.wrap ? (aG(iV, 255 & VV.adler), aG(iV, VV.adler >> 8 & 255), aG(iV, VV.adler >> 16 & 255), aG(iV, VV.adler >> 24 & 255), aG(iV, 255 & VV.total_in), aG(iV, VV.total_in >> 8 & 255), aG(iV, VV.total_in >> 16 & 255), aG(iV … [truncated]
+       },
+       deflateEnd: VV => {
+         if (!VV || !VV.state) return fG;
+         const GV = VV.state.status;
+         return 42 !== GV && 69 !== GV && 73 !== GV && 91 !== GV && GV !== wG && GV !== oG && GV !== OG ? tG(VV, fG) : (VV.state = null, GV === oG ? tG(VV, KG) : iG)
+       },
+       deflateSetDictionary: (VV, GV) => {
+         let FV = GV.length;
+         if (!VV || !VV.state) return fG;
+         const kV = VV.state,
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L875-L911` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L582-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L582-L588) · [Before (L875-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L875-L911)

```diff
-       RL = () => {
-         const II = HL(rL()),
-           LI = (() => {
-             let II = null,
-               LI = !1,
-               eI = !1;
-             return fI.c.register({
-               name: "wheel",
-               isActive: () => null !== WI(),
-               peek: () => {
-                 const II = WI();
-                 return II && FI(II) ? null : {
-                   over: "gameplay",
-                   stick: (0, GI.h)().swapSticks ? "right" : "left"
-                 }
-               },
- ... (21 more removed lines; see GitHub link above)
+       nG = VV => {
+         let GV = 0;
+         for (let kV = 0, iV = VV.length; kV < iV; kV++) GV += VV[kV].length;
+         const FV = new Uint8Array(GV);
+         for (let kV = 0, iV = 0, lV = VV.length; kV < lV; kV++) {
+           let GV = VV[kV];
+           FV.set(GV, iV), iV += GV.length
```

#### 30. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L913-L933` → after: `L590-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L590-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L590-L596) · [Before (L913-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L913-L933)

```diff
-       }
-   },
-   43984: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => KI,
-       f: () => aI,
-       h: () => XI
-     });
-     let AI = null;
- 
-     function XI(II) {
-       AI = II
-     }
- 
-     function aI(II) {
-       AI === II && (AI = null)
- ... (5 more removed lines; see GitHub link above)
+         return FV
+       };
+     let xG = !0;
+     try {
+       String.fromCharCode.apply(null, new Uint8Array(1))
+     } catch (Rk) {
+       xG = !1
```

#### 31. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L935-L994` → after: `L598-L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L598-L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L598-L641) · [Before (L935-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L935-L994)

```diff
-   },
-   43901: (II, LI, eI) => {
-     eI.d(LI, {
-       $: () => vI,
-       A: () => mI,
-       E: () => NI,
-       F: () => WI,
-       I: () => UI,
-       L: () => wI,
-       N: () => lI,
-       Q: () => zI,
-       S: () => dI,
-       T: () => JI,
-       W: () => sI,
-       Z: () => DI,
-       bb: () => jI,
- ... (44 more removed lines; see GitHub link above)
+     const sG = new Uint8Array(256);
+     for (let ek = 0; ek < 256; ek++) sG[ek] = ek >= 252 ? 6 : ek >= 248 ? 5 : ek >= 240 ? 4 : ek >= 224 ? 3 : ek >= 192 ? 2 : 1;
+     sG[254] = sG[254] = 1;
+     var NG = VV => {
+         if ("function" === typeof TextEncoder && TextEncoder.prototype.encode) return (new TextEncoder).encode(VV);
+         let GV, FV, kV, iV, lV, fV = VV.length,
+           KV = 0;
+         for (iV = 0; iV < fV; iV++) FV = VV.charCodeAt(iV), 55296 === (64512 & FV) && iV + 1 < fV && (kV = VV.charCodeAt(iV + 1), 56320 === (64512 & kV) && (FV = 65536 + (FV - 55296 << 10) + (kV - 56320), iV++)), KV += FV < 128 ? 1 : FV < 2048 ? 2 : FV < 65536 ? 3 : 4;
+         for (GV = new Uint8Array(KV), lV = 0, iV = 0; lV < KV; iV++) FV = VV.charCodeAt(iV), 55296 === (64512 & FV) && iV + 1 < fV && (kV = VV.charCodeAt(iV + 1), 56320 === (64512 & kV) && (FV = 65536 + (FV - 55296 << 10) + (kV - 56320), iV++)), FV < 128 ? GV[lV++] = FV : FV < 20 … [truncated]
+         return GV
+       },
+       zG = (VV, GV) => {
+         const FV = GV || VV.length;
+         if ("function" === typeof TextDecoder && TextDecoder.prototype.decode) return (new TextDecoder).decode(VV.subarray(0, GV));
+         let kV, iV;
+         const lV = new Array(2 * FV);
+ ... (28 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L996-L999` → after: `L643-L654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L643-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L643-L654) · [Before (L996-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L996-L999)

```diff
- 
-     function aI(II, LI) {
-       return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => LI(II))) : II : Array.from(II, (II => LI(II)))
-     }
+     const QG = Object.prototype.toString,
+       {
+         Z_NO_FLUSH: VF,
+         Z_SYNC_FLUSH: GF,
+         Z_FULL_FLUSH: FF,
+         Z_FINISH: kF,
+         Z_OK: iF,
+         Z_STREAM_END: lF,
+         Z_DEFAULT_COMPRESSION: fF,
+         Z_DEFAULT_STRATEGY: KF,
+         Z_DEFLATED: yF
+       } = xV;
```

#### 33. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1002-L1005` → after: `L657-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L657-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L657-L672) · [Before (L1002-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1002-L1005)

```diff
-       if ("string" !== typeof II) return II;
-       for (let LI = 0; LI < II.length; LI++) {
-         const eI = II.charCodeAt(LI);
-         if (eI >= 55296 && eI <= 57343) return fI.decode(SI.encode(II))
+       this.options = HG({
+         level: fF,
+         method: yF,
+         UX: 16384,
+         windowBits: 15,
+         memLevel: 8,
+         strategy: KF
+       }, VV || {});
+       let GV = this.options;
+       GV.raw && GV.windowBits > 0 ? GV.windowBits = -GV.windowBits : GV.gzip && GV.windowBits > 0 && GV.windowBits < 16 && (GV.windowBits += 16), this.err = 0, this.Nd = "", this.ended = !1, this.chunks = [], this.strm = new hG, this.strm.avail_out = 0;
+       let FV = SG.deflateInit2(this.strm, GV.level, GV.method, GV.windowBits, GV.memLevel, GV.strategy);
+       if (FV !== iF) throw new Error(nV[FV]);
+       if (GV.header && SG.deflateSetHeader(this.strm, GV.header), GV.dictionary) {
+         let VV;
+         if (VV = "string" === typeof GV.dictionary ? NG(GV.dictionary) : "[object ArrayBuffer]" === QG.call(GV.dictionary) ? new Uint8Array(GV.dictionary) : GV.dictionary, FV = SG.deflateSetDictionary(this.strm, VV), FV !== iF) throw new Error(nV[FV]);
+         this._dict_set = !0
```

#### 34. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1082-L1153` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L676-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L676-L679) · [Before (L1082-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1082-L1153)

```diff
-     function UI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.zK)];
-       var LI
-     }
- 
-     function sI(II) {
-       return II
-     }
- 
-     function WI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rK), KI(LI.RK)];
-       var LI
-     }
- 
-     function FI(II) {
-       return KI(II)
- ... (56 more removed lines; see GitHub link above)
+     function dF(VV, GV) {
+       const FV = new IF(GV);
+       if (FV.push(VV, !0), FV.err) throw FV.Nd || nV[FV.err];
+       return FV.result
```

#### 35. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1155-L1168` → after: `L681-L861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L681-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L681-L861) · [Before (L1155-L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1155-L1168)

```diff
-     eI.d(LI, {
-       e: () => KI,
-       h: () => AI,
-       l: () => aI,
-       m: () => XI
-     })
-   },
-   42643: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => SI
-     });
-     var AI = eI(42647),
-       XI = eI(9539);
-     let aI = null;
+     IF.prototype.push = function(VV, GV) {
+       const FV = this.strm,
+         kV = this.options.UX;
+       let iV, lV;
+       if (this.ended) return !1;
+       for (lV = GV === ~~GV ? GV : !0 === GV ? kF : VF, "string" === typeof VV ? FV.input = NG(VV) : "[object ArrayBuffer]" === QG.call(VV) ? FV.input = new Uint8Array(VV) : FV.input = VV, FV.next_in = 0, FV.avail_in = FV.input.length;;)
+         if (0 === FV.avail_out && (FV.output = new Uint8Array(kV), FV.next_out = 0, FV.avail_out = kV), (lV === GF || lV === FF) && FV.avail_out <= 6) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
+         else {
+           if (iV = SG.deflate(FV, lV), iV === lF) return FV.next_out > 0 && this.onData(FV.output.subarray(0, FV.next_out)), iV = SG.deflateEnd(this.strm), this.onEnd(iV), this.ended = !0, iV === iF;
+           if (0 !== FV.avail_out) {
+             if (lV > 0 && FV.next_out > 0) this.onData(FV.output.subarray(0, FV.next_out)), FV.avail_out = 0;
+             else if (0 === FV.avail_in) break
+           } else this.onData(FV.output)
+         } return !0
+     }, IF.prototype.onData = function(VV) {
+       this.chunks.push(VV)
+ ... (165 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1171-L1183` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L864) · [Before (L1171-L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1171-L1183)

```diff
-       if (null !== aI) return aI;
-       const II = [],
-         LI = [],
-         eI = [],
-         KI = [];
-       for (const aI of Object.keys(XI.m))(0, AI.h)(aI) ? II.push(aI) : (0, AI.m)(aI) && LI.push(aI), (0, AI.l)(aI) && eI.push(aI), (aI.includes(" Bed Head") || aI.includes(" Strongbed Head")) && KI.push(aI);
-       return aI = {
-         leafBeds: II,
-         woolBeds: LI,
-         strongBeds: eI,
-         beds: [...II, ...LI, ...eI],
-         bedHeads: KI
-       }, aI
+       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1185-L1187` → after: `L866-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L866-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L866-L905) · [Before (L1185-L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1185-L1187)

```diff
-     const SI = {
-       get leafBeds() {
-         return KI().leafBeds
+     const JF = VV => {
+         if (!VV || !VV.state) return TF;
+         const GV = VV.state;
+         return VV.total_in = VV.total_out = GV.total = 0, VV.Nd = "", GV.wrap && (VV.adler = 1 & GV.wrap), GV.mode = 1, GV.last = 0, GV.havedict = 0, GV.dmax = 32768, GV.head = null, GV.hold = 0, GV.bits = 0, GV.lencode = GV.lendyn = new Int32Array(852), GV.distcode = GV.distdyn  … [truncated]
+       },
+       EF = VV => {
+         if (!VV || !VV.state) return TF;
+         const GV = VV.state;
+         return GV.wsize = 0, GV.whave = 0, GV.wnext = 0, JF(VV)
+       },
+       uF = (VV, GV) => {
+         let FV;
+         if (!VV || !VV.state) return TF;
+         const kV = VV.state;
+         return GV < 0 ? (FV = 0, GV = -GV) : (FV = 1 + (GV >> 4), GV < 48 && (GV &= 15)), GV && (GV < 8 || GV > 15) ? TF : (null !== kV.window && kV.wbits !== GV && (kV.window = null), kV.wrap = FV, kV.wbits = GV, EF(VV))
+       },
+ ... (24 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1189-L1190` → after: `L907-L1292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L907-L1292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L907-L1292) · [Before (L1189-L1190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1189-L1190)

```diff
-       get woolBeds() {
-         return KI().woolBeds
+       PF = (VV, GV, FV, kV) => {
+         let iV;
+         const lV = VV.state;
+         return null === lV.window && (lV.wsize = 1 << lV.wbits, lV.wnext = 0, lV.whave = 0, lV.window = new Uint8Array(lV.wsize)), kV >= lV.wsize ? (lV.window.set(GV.subarray(FV - lV.wsize, FV), 0), lV.wnext = 0, lV.whave = lV.wsize) : (iV = lV.wsize - lV.wnext, iV > kV && (iV =  … [truncated]
+       };
+     var HF = {
+       inflateReset: EF,
+       inflateReset2: uF,
+       inflateResetKeep: JF,
+       inflateInit: VV => rF(VV, 15),
+       inflateInit2: rF,
+       inflate: (VV, GV) => {
+         let FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV, wV, oV, OV, tV, qV, AV = 0;
+         const TV = new Uint8Array(4);
+         let cV, pV;
+         const aV = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
+ ... (370 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1192-L1193` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1294-L1297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L1294-L1297) · [Before (L1192-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1192-L1193)

```diff
-       get strongBeds() {
-         return KI().strongBeds
+       inflateEnd: VV => {
+         if (!VV || !VV.state) return TF;
+         let GV = VV.state;
+         return GV.window && (GV.window = null), VV.state = null, tF
```

#### 40. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1195-L1196` → after: `L1299-L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1299-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L1299-L1302) · [Before (L1195-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1195-L1196)

```diff
-       get beds() {
-         return KI().beds
+       inflateGetHeader: (VV, GV) => {
+         if (!VV || !VV.state) return TF;
+         const FV = VV.state;
+         return 0 === (2 & FV.wrap) ? TF : (FV.head = GV, GV.done = !1, tF)
```

#### 41. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1198-L1199` → after: `L1304-L1307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1304-L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L1304-L1307) · [Before (L1198-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1198-L1199)

```diff
-       get bedHeads() {
-         return KI().bedHeads
+       inflateSetDictionary: (VV, GV) => {
+         const FV = GV.length;
+         let kV, iV, lV;
+         return VV && VV.state ? (kV = VV.state, 0 !== kV.wrap && 11 !== kV.mode ? TF : 11 === kV.mode && (iV = 1, iV = SV(iV, GV, FV, 0), iV !== kV.check) ? cF : (lV = PF(VV, GV, FV, FV), lV ? (kV.mode = 31, pF) : (kV.havedict = 1, tF))) : TF
```

#### 42. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1201` → after: `L1309-L1336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1309-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L1309-L1336) · [Before (L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1201)

```diff
-       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+       inflateInfo: "pako inflate (from Nodeca project)"
+     };
+     var nF = function() {
+       this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1
+     };
+     const xF = Object.prototype.toString,
+       {
+         Z_NO_FLUSH: sF,
+         Z_FINISH: NF,
+         Z_OK: zF,
+         Z_STREAM_END: bF,
+         Z_NEED_DICT: hF,
+         Z_STREAM_ERROR: QF,
+         Z_DATA_ERROR: Vk,
+         Z_MEM_ERROR: Gk
+       } = xV;
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L1203-L1235` → after: `L1338-L1408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L1338-L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/327.js#L1338-L1408) · [Before (L1203-L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/327.js#L1203-L1235)

```diff
-   },
-   42634: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => KI,
-       f: () => XI,
-       g: () => fI,
-       h: () => aI,
-       j: () => GI,
-       m: () => AI,
-       q: () => SI
-     });
-     let AI = function(II) {
-         return II[II.DEFAULT = 0] = "DEFAULT", II[II.BOAT = 1] = "BOAT", II[II.GLIDER = 2] = "GLIDER", II[II.BALLOON = 3] = "BALLOON", II[II.SLEEPING = 4] = "SLEEPING", II[II.RIDING_MOB = 5] = "RIDING_MOB", II[II.CAR = 6] = "CAR", II[II.HOVERCRAFT = 7] = "HOVERCRAFT", II
-       }({}),
-       XI = function(II) {
-         return II[II.WOOD = 0] = "WOOD", II[II.OBSIDIAN = 1] = "OBSIDIAN", II[II.SPEED = 2] = "SPEED", II
- ... (17 more removed lines; see GitHub link above)
+ 
+     function kk(VV, GV) {
+       const FV = new Fk(GV);
+       if (FV.push(VV), FV.err) throw FV.Nd || nV[FV.err];
+       return FV.result
+     }
+     Fk.prototype.push = function(VV, GV) {
+       const FV = this.strm,
+         kV = this.options.UX,
+         iV = this.options.dictionary;
+       let lV, fV, KV;
+       if (this.ended) return !1;
+       for (fV = GV === ~~GV ? GV : !0 === GV ? NF : sF, "[object ArrayBuffer]" === xF.call(VV) ? FV.input = new Uint8Array(VV) : FV.input = VV, FV.next_in = 0, FV.avail_in = FV.input.length;;) {
+         for (0 === FV.avail_out && (FV.output = new Uint8Array(kV), FV.next_out = 0, FV.avail_out = kV), lV = HF.inflate(FV, fV), lV === hF && iV && (lV = HF.inflateSetDictionary(FV, iV), lV === zF ? lV = HF.inflate(FV, fV) : lV === Vk && (lV = hF)); FV.avail_in > 0 && lV === bF  … [truncated]
+         switch (lV) {
+           case QF:
+ ... (55 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/328.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/328.js#L4-L7)

```diff
-   42664: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => vA,
-       ungzip: () => HA
+   42719: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => eV
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L10-L230` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L19-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/328.js#L19-L21) · [Before (L10-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/328.js#L10-L230)

```diff
-     function AI(II) {
-       let LI = II.length;
-       for (; --LI >= 0;) II[LI] = 0
-     }
-     const XI = 256,
-       aI = 286,
-       KI = 30,
-       SI = 15,
-       fI = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
-       GI = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
-       uI = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
-       yI = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
-       TI = new Array(576);
-     AI(TI);
-     const HI = new Array(60);
-     AI(HI);
- ... (205 more removed lines; see GitHub link above)
+     function MV() {
+       var VV;
+       void 0 === XV && (XV = null !== (VV = window.bloxdGiftCardCode) && void 0 !== VV ? VV : null, delete window.bloxdGiftCardCode);
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L433` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/328.js#L26) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/328.js#L433)

```diff
-       this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = JL, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, thi … [truncated]
+       XV = null
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L435-L861` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/328.js#L28-L29) · [Before (L435-L861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/328.js#L435-L861)

```diff
-     const iL = II => {
-         if (!II || !II.state) return CL(II, KL);
-         II.total_in = II.total_out = 0, II.data_type = cL;
-         const LI = II.state;
-         return LI.pending = 0, LI.pending_out = 0, LI.wrap < 0 && (LI.wrap = -LI.wrap), LI.status = LI.wrap ? 42 : zL, II.adler = 2 === LI.wrap ? 0 : 1, LI.last_flush = oI, tI(LI), XL
-       },
-       VL = II => {
-         const LI = iL(II);
-         var eI;
-         return LI === XL && ((eI = II.state).window_size = 2 * eI.w_size, mL(eI.head), eI.max_lazy_match = jL[eI.level].max_lazy, eI.good_match = jL[eI.level].good_length, eI.nice_match = jL[eI.level].nice_length, eI.max_chain_length = jL[eI.level].max_chain, eI.strstart = 0, eI. … [truncated]
-       },
-       EL = (II, LI, eI, AI, XI, aI) => {
-         if (!II) return KL;
-         let KI = 1;
-         if (LI === GL && (LI = 6), AI < 0 ? (KI = 0, AI = -AI) : AI > 15 && (KI = 2, AI -= 16), XI < 1 || XI > 9 || eI !== JL || AI < 8 || AI > 15 || LI < 0 || LI > 9 || aI < 0 || aI > HL) return CL(II, KL);
-         8 === AI && (AI = 9);
- ... (411 more removed lines; see GitHub link above)
+     var jV = FV(39106),
+       RV = FV(1444);
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L864-L1409` → after: `L32-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L32-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/328.js#L32-L59) · [Before (L864-L1409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/328.js#L864-L1409)

```diff
-       this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = … [truncated]
-     }
-     const Ne = II => {
-         if (!II || !II.state) return Ue;
-         const LI = II.state;
-         return II.total_in = II.total_out = LI.total = 0, II.Xy = "", LI.wrap && (II.adler = 1 & LI.wrap), LI.mode = 1, LI.last = 0, LI.havedict = 0, LI.dmax = 32768, LI.head = null, LI.hold = 0, LI.bits = 0, LI.lencode = LI.lendyn = new Int32Array(852), LI.distcode = LI.distdyn  … [truncated]
-       },
-       Ze = II => {
-         if (!II || !II.state) return Ue;
-         const LI = II.state;
-         return LI.wsize = 0, LI.whave = 0, LI.wnext = 0, Ne(II)
-       },
-       je = (II, LI) => {
-         let eI;
-         if (!II || !II.state) return Ue;
-         const AI = II.state;
- ... (530 more removed lines; see GitHub link above)
+       const {
+         t: VV
+       } = (0, lV.D)(), [GV] = (0, kV.useState)(MV);
+       return (0, kV.useEffect)((() => LV), []), (0, RV.jsxs)(yV.b, {
+         children: [(0, RV.jsxs)("main", {
+           className: "GiftCardPageBody GiftCardRedeemPage",
+           children: [(0, RV.jsx)("header", {
+             className: "GiftCardPageHeader",
+             children: (0, RV.jsx)("h1", {
+               className: "FullyFancyText",
+               children: VV("giftCard:heading")
+             })
+           }), (0, RV.jsx)(dV.e, {
+             level: 2,
+             surface: "panel",
+             className: "GiftCardRedeemPanel",
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L17` → after: `L4-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/329.js#L4-L488) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/329.js#L4-L17)

```diff
-   42743: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => JI
-     });
-     eI(42738);
-     var AI = eI(73),
-       XI = eI(1962),
-       aI = eI(1438),
-       KI = eI(1736),
-       SI = eI(1433),
-       fI = eI(7149),
-       GI = eI(1921),
-       uI = eI(1533);
-     let yI;
+   42824: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => IV
+     });
+     var kV = FV(7312);
+     const iV = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function lV(VV) {
+       return new Promise(((GV, FV) => {
+         VV.onsuccess = () => {
+           GV(VV.result)
+         }, VV.onerror = () => {
+           FV(VV.error)
+         }
+       }))
+     }
+ ... (469 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L20-L23` → after: `L491-L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L491-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/329.js#L491-L587) · [Before (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/329.js#L20-L23)

```diff
-       var II;
-       void 0 === yI && (yI = null !== (II = window.bloxdGiftCardCode) && void 0 !== II ? II : null, delete window.bloxdGiftCardCode);
-       return yI
-     }
+       return iV()('(()=>{var VV={11:(VV,GV,FV)=>{function kV(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function iV(VV){return VV instanceof Uint8Array&&(!kV()||!Buffer.isBuffer(VV))}function lV(VV){return VV  … [truncated]
+     }
+     class fV {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = VV, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(VV) {
+         return new Promise(((GV, FV) => {
+           var kV;
+           const iV = null !== (kV = this.worker) && void 0 !== kV ? kV : this.start();
+           if (null === iV) return void FV(this.failure);
+           const lV = this.nextId++;
+           this.waiting.set(lV, {
+             resolve: GV,
+             reject: FV
+ ... (81 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L26-L29` → after: `L590-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L590-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/329.js#L590-L601) · [Before (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/329.js#L26-L29)

```diff
-       yI = null
-     }
-     var vI = eI(39046),
-       cI = eI(1336);
+       const VV = performance.now(),
+         GV = Date.now();
+       return Math.abs(GV - (VV + iV)) > kV && (iV = GV - VV), VV + iV
+     }
+   },
+   42749: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => fV
+     });
+     var kV = FV(42754),
+       iV = FV(42759),
+       lV = FV(1572);
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L33-L59` → after: `L715-L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L715-L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/329.js#L715-L822) · [Before (L33-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/329.js#L33-L59)

```diff
-         t: II
-       } = (0, aI.C)(), [LI] = (0, AI.useState)(TI);
-       return (0, AI.useEffect)((() => HI), []), (0, cI.jsxs)(fI.c, {
-         children: [(0, cI.jsxs)("main", {
-           className: "GiftCardPageBody GiftCardRedeemPage",
-           children: [(0, cI.jsx)("header", {
-             className: "GiftCardPageHeader",
-             children: (0, cI.jsx)("h1", {
-               className: "FullyFancyText",
-               children: II("giftCard:heading")
-             })
-           }), (0, cI.jsx)(uI.b, {
-             level: 2,
-             surface: "panel",
-             className: "GiftCardRedeemPanel",
-             children: (0, cI.jsx)(vI.d, {
- ... (11 more removed lines; see GitHub link above)
+         domSegments: KV,
+         ...yV
+       } = VV.manifest, IV = () => ({
+         ...VV,
+         manifest: {
+           ...yV,
+           videoSegments: [],
+           telemetrySegments: [],
+           games: []
+         },
+         creatorGrants: []
+       }), dV = (0, kV.h)(JSON.stringify(IV())), XV = [];
+       let MV = {
+           request: IV(),
+           items: []
+         },
+ ... (92 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/330.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/330.js#L4)

```diff
-   42848: (II, LI, eI) => {
+   44135: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L6-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/330.js#L6-L29) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/330.js#L6)

```diff
-       d: () => GI
+       A: () => CV,
+       B: () => SV,
+       C: () => mV,
+       G: () => NV,
+       H: () => EV,
+       K: () => ZV,
+       O: () => rV,
+       R: () => yG,
+       T: () => JV,
+       X: () => vV,
+       _: () => WV,
+       ab: () => UV,
+       bb: () => QV,
+       d: () => iG,
+       e: () => bV,
+       fb: () => kG,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L17` → after: `L31-L445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L31-L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/330.js#L31-L445) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/330.js#L8-L17)

```diff
-     var AI = eI(7120);
-     const XI = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
- 
-     function aI(II) {
-       return new Promise(((LI, eI) => {
-         II.onsuccess = () => {
-           LI(II.result)
-         }, II.onerror = () => {
-           eI(II.error)
-         }
+     var kV = FV(1909),
+       iV = FV(1194),
+       lV = FV(27),
+       fV = FV(1690),
+       KV = FV(4268),
+       yV = FV(7735),
+       IV = FV(7847),
+       dV = FV(1016),
+       XV = FV(6453);
+     let MV, LV = !1,
+       jV = !1,
+       RV = !1,
+       eV = !1;
+     const gV = 1300,
+       YV = 3e3;
+     let wV = 0,
+ ... (399 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L22-L821` → after: `L450-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L450-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/330.js#L450-L466) · [Before (L22-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/330.js#L22-L821)

```diff
-       return new Promise(((LI, eI) => {
-         II.oncomplete = () => {
-           LI()
-         }, II.onerror = () => {
-           eI(II.error)
-         }, II.onabort = () => {
-           var LI;
-           eI(null !== (LI = II.error) && void 0 !== LI ? LI : new Error("IndexedDB transaction aborted"))
-         }
-       }))
-     }
- 
-     function SI(II) {
-       return IDBKeyRange.bound([II], [II, []])
-     }
- 
- ... (784 more removed lines; see GitHub link above)
+       return fV(VV)
+     }
+ 
+     function JV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.RX), fV(GV.eX)];
+       var GV
+     }
+ 
+     function EV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [fV(GV.xK), GV.accepted, GV.sK];
+       var GV
+     }
+ 
+     function uV(VV) {
+       return null === (GV = VV) || "object" !== typeof GV ? GV : [GV.sf, GV.Nf, GV.zf];
+       var GV
+ ... (1 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   44082: (II, LI, eI) => {
+   42846: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L26` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L6-L7) · [Before (L6-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L6-L26)

```diff
-       C: () => ZI,
-       E: () => NI,
-       F: () => IL,
-       G: () => VI,
-       H: () => DI,
-       J: () => QI,
-       N: () => jI,
-       P: () => nI,
-       T: () => gI,
-       W: () => tI,
-       Y: () => MI,
-       c: () => PI,
-       d: () => YI,
-       g: () => FI,
-       i: () => bI,
-       m: () => EI,
- ... (5 more removed lines; see GitHub link above)
+       e: () => oI,
+       g: () => NL
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L28-L50` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L9-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L9-L131) · [Before (L28-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L28-L50)

```diff
-     var AI = eI(1784),
-       XI = eI(29),
-       aI = eI(1565),
-       KI = eI(4100),
-       SI = eI(7548),
-       fI = eI(7662),
-       GI = eI(6290);
-     let uI, yI = !1,
-       TI = !1,
-       HI = !1,
-       vI = !1;
-     const cI = 1300,
-       JI = 3e3;
-     let BI = 0,
-       hI = !1,
-       pI = !1,
- ... (7 more removed lines; see GitHub link above)
+     const kV = "0.9.4",
+       iV = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: kV
+       };
+     var lV = iV;
+     const fV = "$early_access_features",
+       KV = "$active_feature_flags",
+       yV = "$feature_flag_details",
+       IV = "$feature_flag_errors",
+       dV = "$feature_flag_evaluated_at",
+       XV = "$feature_flag_request_id",
+       MV = "$minimal_flag_called_events",
+       LV = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L52-L53` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L133-L134) · [Before (L52-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L52-L53)

```diff
-     function WI() {
-       return yI
+     function MF(VV, GV) {
+       return -1 !== VV.indexOf(GV)
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L56-L57` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L143-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L143-L161) · [Before (L56-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L56-L57)

```diff
-     function FI() {
-       return pI
+     function RF(VV) {
+       var GV;
+       const FV = [];
+       return null !== (GV = JSON.stringify(VV, (function(VV, GV) {
+         if ("bigint" == typeof GV) return GV.toString();
+         if ("function" != typeof GV && "symbol" != typeof GV) {
+           if (GV instanceof Error) return {
+             name: GV.name,
+             message: GV.message,
+             stack: GV.stack
+           };
+           if (GV && "object" == typeof GV) {
+             for (; FV.length > 0 && FV[FV.length - 1] !== this;) FV.pop();
+             if (FV.includes(GV)) return "[Circular]";
+             FV.push(GV)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L60-L61` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L190-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L190-L191) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L60-L61)

```diff
-     function lI() {
-       return mI
+     function UF(VV) {
+       return null === VV || "object" != typeof VV
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L64-L65` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L194-L195) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L64-L65)

```diff
-     function nI() {
-       return (0, aI.A)() && !mI
+     function JF(VV, GV) {
+       return {}.toString.call(VV) === `[object ${GV}]`
```

#### 8. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L69-L73` → after: `L199-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L199-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L199-L207) · [Before (L69-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L69-L73)

```diff
-       let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (II !== mI) {
-         mI = II;
-         for (const II of [...sI]) II(mI);
-         LI && tI()
+       switch ({}.toString.call(VV)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return rF(VV, Error)
```

#### 9. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L78-L80` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L212) · [Before (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L78-L80)

```diff
-       return sI.add(II), () => {
-         sI.delete(II)
-       }
+       return "u" > typeof Event && rF(VV, Event)
```

#### 10. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L83-L84` → after: `L215-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L215-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L215-L220) · [Before (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L83-L84)

```diff
-     function MI() {
-       (0, SI.j)(KI.x.Menu, (0, aI.A)() ? 0 : KI.x.Menu)
+     function rF(VV, GV) {
+       try {
+         return VV instanceof GV
+       } catch (VV) {
+         return !1
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L87-L88` → after: `L226-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L226-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L226-L233) · [Before (L87-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L87-L88)

```diff
-     function NI() {
-       pI = !1, zI = 0, MI(), tI()
+     function SF(VV, GV, FV, kV, iV, lV, fV) {
+       try {
+         var KV = VV[lV](fV),
+           yV = KV.value
+       } catch (VV) {
+         return void FV(VV)
+       }
+       KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
```

#### 12. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L92-L93` → after: `L237-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L237-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L237-L251) · [Before (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L92-L93)

```diff
-       return UI.add(II), () => {
-         UI.delete(II)
+       return function() {
+         var GV = this,
+           FV = arguments;
+         return new Promise((function(kV, iV) {
+           var lV = VV.apply(GV, FV);
+ 
+           function fV(VV) {
+             SF(lV, kV, iV, fV, KV, "next", VV)
+           }
+ 
+           function KV(VV) {
+             SF(lV, kV, iV, fV, KV, "throw", VV)
+           }
+           fV(void 0)
+         }))
```

#### 13. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L97-L99` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L274-L275) · [Before (L97-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L97-L99)

```diff
-     function jI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-       TI = !1, II !== yI && (yI = II, vI = !1, clearTimeout(uI), HI = !yI && CI, yI ? (hI = !1, pI = !1, zI = 0) : nI() && !CI && (pI = !0), CI = !1, yI && !nI() && oI(), LL(LI), HI && tI())
+     function sF(VV, GV, FV, kV, iV) {
+       return GV > FV && (kV.warn("min cannot be greater than max."), GV = FV), aF(VV) ? VV > FV ? (kV.warn(" cannot be  greater than max: " + FV + ". Using max value instead."), FV) : GV > VV ? (kV.warn(" cannot be less than min: " + GV + ". Using min value instead."), GV) : VV : … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L103-L106` → after: `L477-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L477-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L477-L485) · [Before (L103-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L103-L106)

```diff
-       wI = II
-     }
- 
-     function iI() {
+       let GV = "";
+       for (let FV = 0; VV.length > FV; FV++) {
+         const kV = VV.charCodeAt(FV);
+         if (55296 > kV || kV > 56319) GV += 56320 > kV || kV > 57343 ? VV[FV] : "\ufffd";
+         else {
+           const kV = VV.charCodeAt(FV + 1);
+           56320 > kV || kV > 57343 ? GV += "\ufffd" : (GV += VV[FV] + VV[FV + 1], FV++)
+         }
+       }
```

#### 15. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L110-L111` → after: `L489-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L489-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L489-L511) · [Before (L110-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L110-L111)

```diff
-     function VI(II) {
-       II !== hI && (hI = II, II || tI())
+     function li(VV, GV) {
+       if (!GV) return VV;
+       let FV = [];
+       try {
+         FV = Object.keys(GV)
+       } catch (VV) {
+         FV = []
+       }
+       for (const kV of FV) {
+         let FV;
+         try {
+           FV = GV[kV]
+         } catch (VV) {
+           FV = ki
+         }
+         Object.defineProperty(VV, kV, {
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L114-L115` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L544-L546) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L114-L115)

```diff
-     function EI() {
-       hI = !1
+     function Ii(VV, GV) {
+       return "string" == typeof(FV = VV) && yi.test(FV) ? VV : GV();
+       var FV
```

#### 17. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L118-L119` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L549-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L549-L559) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L118-L119)

```diff
-     function xI() {
-       TI = !1, vI || !0 !== (0, GI.f)() || (vI = !0, clearTimeout(uI), uI = setTimeout(rI, cI))
+     function di(VV, GV) {
+       const FV = new Error(GV);
+       try {
+         Object.defineProperty(FV, "name", {
+           value: VV,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (VV) {}
+       return FV
```

#### 18. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L122-L123` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L562-L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L562-L563) · [Before (L122-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L122-L123)

```diff
-     function YI() {
-       return (!TI || performance.now() - BI > JI) && (TI = (0, fI.L)().lockPointer(), BI = performance.now()), TI
+     function Xi(VV) {
+       return VV ? VV.split("#")[0] : VV
```

#### 19. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L126-L127` → after: `L566-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L566-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L566-L571) · [Before (L126-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L126-L127)

```diff
-     function rI() {
-       RI() && qI() && YI()
+     function Mi(VV) {
+       try {
+         return VV()
+       } catch (VV) {
+         return
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L130-L131` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L574-L576) · [Before (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L130-L131)

```diff
-     function RI() {
-       return nI() && !yI && !hI && !wI && !(0, AI.j)()
+     function Li(VV, GV) {
+       const FV = setTimeout(VV, GV);
+       return null != FV && FV.unref && (null == FV || FV.unref()), FV
```

#### 21. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L134-L135` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L579-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L579-L580) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L134-L135)

```diff
-     function qI() {
-       return HI && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, GI.c)()
+     function ji(VV, GV, FV) {
+       return Ri.apply(this, arguments)
```

#### 22. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L139` → after: `L584-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L584-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L584-L599) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L139)

```diff
-       nI() ? RI() && !pI && qI() && YI() : yI && !CI && oI()
+       return (Ri = PF((function*(VV, GV, FV) {
+         let kV;
+         try {
+           return yield Promise.race([VV, new Promise(((VV, iV) => {
+             kV = Li((() => {
+               try {
+                 null == FV || FV(), VV()
+               } catch (VV) {
+                 iV(VV)
+               }
+             }), GV)
+           }))])
+         } finally {
+           clearTimeout(kV)
+         }
+       }))).apply(this, arguments)
```

#### 23. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L142-L143` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L602-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L602-L607) · [Before (L142-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L142-L143)

```diff
-     function gI() {
-       pI ? (0, GI.d)() ? kI() : zI = dI : tI()
+     function ei(VV) {
+       return ei = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
+         return typeof VV
+       } : function(VV) {
+         return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
+       }, ei(VV)
```

#### 24. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L146-L147` → after: `L610-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L610-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L610-L628) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L146-L147)

```diff
-     function PI() {
-       zI > 0 && 0 === --zI && kI()
+     function gi(VV, GV, FV) {
+       return (GV = function(VV) {
+         var GV = function(VV) {
+           if ("object" != ei(VV) || !VV) return VV;
+           var GV = VV[Symbol.toPrimitive];
+           if (void 0 !== GV) {
+             var FV = GV.call(VV, "string");
+             if ("object" != ei(FV)) return FV;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(VV)
+         }(VV);
+         return "symbol" == ei(GV) ? GV : GV + ""
+       }(GV)) in VV ? Object.defineProperty(VV, GV, {
+         value: FV,
+         enumerable: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L150-L151` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L631-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L631-L639) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L150-L151)

```diff
-     function bI() {
-       zI = 0
+     function Yi(VV, GV) {
+       var FV = Object.keys(VV);
+       if (Object.getOwnPropertySymbols) {
+         var kV = Object.getOwnPropertySymbols(VV);
+         GV && (kV = kV.filter((function(GV) {
+           return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+         }))), FV.push.apply(FV, kV)
+       }
+       return FV
```

#### 26. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L154-L155` → after: `L642-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L642-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L642-L651) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L154-L155)

```diff
-     function kI() {
-       RI() && !0 === (0, GI.f)() && YI()
+     function wi(VV) {
+       for (var GV = 1; arguments.length > GV; GV++) {
+         var FV = null != arguments[GV] ? arguments[GV] : {};
+         GV % 2 ? Yi(Object(FV), !0).forEach((function(GV) {
+           gi(VV, GV, FV[GV])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(FV)) : Yi(Object(FV)).forEach((function(GV) {
+           Object.defineProperty(VV, GV, Object.getOwnPropertyDescriptor(FV, GV))
+         }))
+       }
+       return VV
```

#### 27. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L158-L159` → after: `L655-L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L655-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L655-L684) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L158-L159)

```diff
-     function oI() {
-       CI = !0, (0, fI.L)().unlockPointer()
+     function Ai(VV) {
+       var GV;
+       const FV = globalThis._posthogChunkIds,
+         kV = globalThis._debugIds;
+       if (!FV && !kV) return;
+       const iV = FV ? Object.keys(FV) : [],
+         lV = kV ? Object.keys(kV) : [];
+       if (qi && Ti(FV, iV, Oi) && Ti(kV, lV, ti)) return qi;
+       Oi = FV ? wi({}, FV) : void 0, ti = kV ? wi({}, kV) : void 0, qi = {}, null !== (GV = oi) && void 0 !== GV || (oi = {});
+       const fV = (GV, FV) => {
+         for (const iV of GV) {
+           const GV = FV[iV];
+           if (!GV) continue;
+           const lV = null == oi ? void 0 : oi[iV];
+           if (lV) {
+             qi[lV] = GV;
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L162-L165` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L687-L688) · [Before (L162-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L162-L165)

```diff
-     function IL() {
-       TI = !1, HI = !1, vI = !1, clearTimeout(uI), hI = !1, wI = !1, pI = !1, zI = 0, CI = !1;
-       const II = yI;
-       yI = !1, II && LL(performance.now())
+     function Ti(VV, GV, FV) {
+       return VV && FV ? GV.length === Object.keys(FV).length && GV.every((GV => VV[GV] === FV[GV])) : VV === FV
```

#### 29. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L169-L170` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L892-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L892-L894) · [Before (L169-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L169-L170)

```diff
-       for (const LI of [...UI]) LI(yI, II);
-       XI.i.zy("pointerLockUpdate", yI)
+       if (!VV || "<anonymous>" === VV) return !1;
+       const GV = ai.exec(VV);
+       return !GV || Bi.includes(GV[1].toLowerCase())
```

#### 30. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L195-L196` → after: `L897-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L897-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L897-L904) · [Before (L195-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L195-L196)

```diff
-     function GI(II) {
-       aI = II
+     function Di(VV, GV, FV, kV, iV) {
+       const lV = {
+         platform: VV,
+         filename: GV,
+         function: "<anonymous>" === FV ? "?" : FV,
+         in_app: mi(GV)
+       };
+       return qF(kV) || (lV.lineno = kV), qF(iV) || (lV.colno = iV), lV
```

#### 31. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L199-L200` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L946-L947) · [Before (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L199-L200)

```diff
-     function uI() {
-       return aI
+     function Si(VV, GV) {
+       return VV.filename === GV.filename && VV.function === GV.function && VV.module === GV.module && VV.lineno === GV.lineno && VV.colno === GV.colno
```

#### 32. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L204` → after: `L951-L966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L951-L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L951-L966) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L204)

```diff
-       KI = II, fI = null === II ? XI : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI
+       for (let GV = 1; 10 >= GV; GV++) {
+         const FV = VV.length - 2 * GV;
+         if (0 > FV) break;
+         let kV = !0;
+         for (let iV = 0; GV > iV; iV++)
+           if (!Si(VV[FV + iV], VV[FV + GV + iV])) {
+             kV = !1;
+             break
+           } if (kV) {
+           for (let kV = 0; GV > kV; kV++) VV[FV + kV] = VV[FV + GV + kV];
+           return VV.length = FV + GV, {
+             start: FV,
+             length: GV
+           }
+         }
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L207-L208` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L969-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L969-L972) · [Before (L207-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L207-L208)

```diff
-     function TI() {
-       return KI
+     function Hi(VV, GV) {
+       const FV = GV.start + GV.length,
+         kV = xi(VV, GV);
+       kV && VV.splice(FV + kV === VV.length ? FV : GV.start, kV)
```

#### 34. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L211-L212` → after: `L975-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L975-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L975-L978) · [Before (L211-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L211-L212)

```diff
-     function HI(II) {
-       SI = II
+     function ni(VV, GV) {
+       let FV = GV.start;
+       for (; FV > 0 && Si(VV[FV - 1], VV[FV - 1 + GV.length]);) FV--;
+       return GV.start - FV
```

#### 35. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L215-L216` → after: `L981-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L981-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L981-L985) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L215-L216)

```diff
-     function vI() {
-       return SI
+     function xi(VV, GV) {
+       const FV = GV.start + GV.length;
+       let kV = FV;
+       for (; VV.length > kV && Si(VV[kV], VV[kV - GV.length]);) kV++;
+       return kV - FV
```

#### 36. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L219-L221` → after: `L988-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L988-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L988-L992) · [Before (L219-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L219-L221)

```diff
-     function cI() {
-       var II, LI;
-       return !0 === (null === (II = KI) || void 0 === II || null === (LI = II.currentViewer) || void 0 === LI ? void 0 : LI.inPlayback)
+     function si(VV, GV) {
+       const FV = GV[0];
+       let kV = VV.length - (FV ? ni(VV, FV) : 0);
+       for (const iV of GV) kV -= xi(VV, iV);
+       return kV
```

#### 37. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L225-L228` → after: `L996-L1120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L996-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L996-L1120) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L225-L228)

```diff
-       let XI = "off";
-       return !0 === (null === II || void 0 === II ? void 0 : II.recording) ? XI = "rec" : LI ? XI = "busy" : !0 === (null === II || void 0 === II ? void 0 : II.clipping) && (XI = "clip"), "off" === XI && 0 === eI ? null : {
-         recState: XI,
-         recorderMiB: Math.round(eI / AI.g)
+       for (let kV = 0; VV.length > kV; kV++) {
+         const iV = VV[(GV + kV) % VV.length],
+           lV = VV[(FV + kV) % VV.length];
+         if (iV !== lV) return lV > iV
+       }
+       return !1
+     }
+     var zi = class {
+         match(VV) {
+           return this.isDOMException(VV) || this.isDOMError(VV)
+         }
+         coerce(VV, GV) {
+           const FV = AF(VV.stack);
+           return {
+             type: this.getType(VV),
+             value: this.getValue(VV),
+ ... (109 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L232-L234` → after: `L1247-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1247-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1247-L1252) · [Before (L232-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L232-L234)

```diff
-     function BI() {
-       var II, LI;
-       return JI(null !== (II = null === (LI = KI) || void 0 === LI ? void 0 : LI.recorder.current) && void 0 !== II ? II : null, fI.busy(), fI.memoryBytes())
+     function Ml(VV) {
+       var GV;
+       return VV ? {
+         enabled: null !== (GV = VV.enabled) && void 0 !== GV ? GV : Xl.enabled,
+         max_bytes: jl(VV.max_bytes, Xl.max_bytes)
+       } : wi({}, Xl)
```

#### 39. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L236-L295` → after: `L1254-L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1254-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1254-L1312) · [Before (L236-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L236-L295)

```diff
-   },
-   43901: (II, LI, eI) => {
-     eI.d(LI, {
-       $: () => vI,
-       A: () => mI,
-       E: () => NI,
-       F: () => WI,
-       I: () => UI,
-       L: () => wI,
-       N: () => lI,
-       Q: () => zI,
-       S: () => dI,
-       T: () => JI,
-       W: () => sI,
-       Z: () => DI,
-       bb: () => jI,
- ... (44 more removed lines; see GitHub link above)
+     var Ll = class {
+       constructor(VV) {
+         this._entries = [], this._totalBytes = 0, this._config = Ml(VV)
+       }
+       setConfig(VV) {
+         this._config = Ml(VV), this._trimToMaxBytes()
+       }
+       add(VV) {
+         const GV = function(VV) {
+           let GV;
+           try {
+             GV = RF(VV)
+           } catch (VV) {
+             return
+           }
+           try {
+ ... (43 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L299` → after: `L1316-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1316-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1316-L1318) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L299)

```diff
-       return !ArrayBuffer.isView(II) || II instanceof DataView ? Array.isArray(II) ? II.map((II => LI(II))) : II : Array.from(II, (II => LI(II)))
+       if (!aF(VV) || 1 / 0 === VV || -1 / 0 === VV) return GV;
+       const FV = Math.floor(VV);
+       return 0 > FV ? GV : FV
```

#### 41. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L303-L308` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1330) · [Before (L303-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L303-L308)

```diff
-       if ("string" !== typeof II) return II;
-       for (let LI = 0; LI < II.length; LI++) {
-         const eI = II.charCodeAt(LI);
-         if (eI >= 55296 && eI <= 57343) return fI.decode(SI.encode(II))
-       }
-       return II
+       return "string" == typeof VV || VV
```

#### 42. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L314` → after: `L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1334) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L314)

```diff
-       return II
+       return "string" == typeof VV ? VV : void 0
```

#### 43. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L318-L319` → after: `L1372-L1396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1372-L1396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1372-L1396) · [Before (L318-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L318-L319)

```diff
-     function yI(II) {
-       return null === II || "object" !== typeof II ? II : [KI(II.policy), KI(II.MS)]
+     function pl() {
+       return pl = PF((function*(VV) {
+         let GV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           FV = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const GV = (new TextEncoder).encode(VV),
+             FV = new globalThis.CompressionStream("gzip"),
+             iV = FV.writable.getWriter(),
+             lV = iV.write(GV).then((() => iV.close())).catch((kV = PF((function*(VV) {
+               try {
+                 yield iV.abort(VV)
+               } catch (VV) {}
+               throw VV
+             })), function(VV) {
+               return kV.apply(this, arguments)
+             })),
+ ... (9 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L322-L323` → after: `L1399-L1414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1399-L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1399-L1414) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L322-L323)

```diff
-     function TI(II) {
-       return null === II || "object" !== typeof II ? II : [aI(II.nL, GI), aI(II.fS, GI)]
+     function al(VV, GV) {
+       if (null == VV) return {};
+       var FV, kV, iV = function(VV, GV) {
+         if (null == VV) return {};
+         var FV = {};
+         for (var kV in VV)
+           if ({}.hasOwnProperty.call(VV, kV)) {
+             if (GV.includes(kV)) continue;
+             FV[kV] = VV[kV]
+           } return FV
+       }(VV, GV);
+       if (Object.getOwnPropertySymbols) {
+         var lV = Object.getOwnPropertySymbols(VV);
+         for (kV = 0; lV.length > kV; kV++) GV.includes(FV = lV[kV]) || {}.propertyIsEnumerable.call(VV, FV) && (iV[FV] = VV[FV])
+       }
+       return iV
```

#### 45. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L327-L328` → after: `L1443-L1445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1443-L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1443-L1445) · [Before (L327-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L327-L328)

```diff
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.Xy), KI(LI.Ky)];
-       var LI
+       return function(VV) {
+         return ul.test(VV)
+       }(VV) || Hl.test(VV) || nl.test(VV)
```

#### 46. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L332-L333` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1449) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L332-L333)

```diff
-       return null === (LI = II) || "object" !== typeof LI ? LI : [LI.id, LI.accepted];
-       var LI
+       return VV.split("&", 129).length > 128
```

#### 47. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L336-L338` → after: `L1452-L1458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1452-L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1452-L1458) · [Before (L336-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L336-L338)

```diff
-     function cI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [LI.rL, KI(LI.RL), LI.qL, KI(LI.PL), LI.Ie, LI.Le, LI.uy, KI(LI.yy), KI(LI.Ty)];
-       var LI
+     function lf(VV, GV, FV) {
+       return Ff(VV) || GV.includes(";") && function(VV) {
+         return VV.split(";").some((VV => Ff(VV.split("=", 1)[0])))
+       }(GV) ? Bl : Wl.test(GV) ? FV ? Xf(GV, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Bl : GV
```

#### 48. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L341-L343` → after: `L1461-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1461-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1461-L1476) · [Before (L341-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L341-L343)

```diff
-     function JI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.GS, GI), LI.uS];
-       var LI
+     function ff(VV, GV) {
+       const FV = new URLSearchParams;
+       let kV = !1,
+         iV = !1;
+       for (const [lV, fV] of new URLSearchParams(VV)) {
+         const VV = Mf(lV),
+           KV = Mf(fV);
+         kV || (kV = VV !== lV || KV !== fV);
+         const yV = lf(VV, KV, GV);
+         kV || (kV = yV !== KV), iV = Ff(VV) || yV !== KV, FV.append(VV, yV)
+       }
+       return {
+         changed: kV,
+         lastFieldSensitive: iV,
+         serialized: FV.toString()
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L346-L348` → after: `L1479-L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1479-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1479-L1488) · [Before (L346-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L346-L348)

```diff
-     function BI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.Iy, (II => KI(II))), KI(LI.Ly), LI.ey];
-       var LI
+     function Kf(VV, GV) {
+       if (!VV.includes("=")) return {
+         value: yf(VV, GV),
+         lastFieldSensitive: !1
+       };
+       const FV = ff(VV, GV);
+       return {
+         value: FV.changed ? FV.serialized : VV,
+         lastFieldSensitive: FV.lastFieldSensitive
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L351-L353` → after: `L1491-L1495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1491-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1491-L1495) · [Before (L351-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L351-L353)

```diff
-     function hI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [aI(LI.zf, GI), KI(LI.df), KI(LI.Cf), LI.wf];
-       var LI
+     function yf(VV, GV) {
+       return GV ? Xf(VV, {
+         allowNestedUrls: !1,
+         stripPunctuation: !0
+       }) : Wl.test(VV) ? Bl : VV
```

#### 51. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L356-L358` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1498-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1498-L1499) · [Before (L356-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L356-L358)

```diff
-     function pI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rI), KI(LI.RI)];
-       var LI
+     function If(VV, GV, FV) {
+       return "#" === VV ? !GV.fragment && (GV.fragment = !0) : "?" === VV && (GV.fragment ? "=" !== FV && !GV.fragmentQuery && (GV.fragmentQuery = !0) : !GV.query && (GV.query = !0))
```

#### 52. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L361-L363` → after: `L1502-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1502-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1502-L1552) · [Before (L361-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L361-L363)

```diff
-     function zI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.py)];
-       var LI
+     function df(VV, GV) {
+       var FV;
+       if (VV.length > 8192 && Sl.test(VV)) return Bl;
+       const {
+         address: kV,
+         suffix: iV
+       } = GV.stripPunctuation ? function(VV) {
+         let GV = VV.length;
+         for (; GV > 0 && ".,;:!?)]}'".includes(VV[GV - 1]);) GV--;
+         return {
+           address: VV.slice(0, GV),
+           suffix: VV.slice(GV)
+         }
+       }(VV) : {
+         address: VV,
+         suffix: ""
+ ... (35 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L366-L367` → after: `L1555-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1555-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1555-L1585) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L366-L367)

```diff
-     function dI(II) {
-       return KI(II)
+     function Xf(VV, GV) {
+       return VV.replace(rl, (FV => function(VV, GV) {
+         const FV = function(VV) {
+           if (!VV.includes("://")) return [];
+           const GV = [...VV.matchAll(Pl)].map((VV => VV.index)),
+             FV = [],
+             kV = {
+               query: !1,
+               fragment: !1,
+               fragmentQuery: !1
+             };
+           let iV = 0,
+             lV = !1,
+             fV = "";
+           for (let KV = 0; VV.length > KV && GV.length > iV; KV++) {
+             GV[iV] === KV && (KV > 0 && "=" !== fV && FV.push(KV), iV++);
+ ... (15 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L371-L372` → after: `L1589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1589) · [Before (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L371-L372)

```diff
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.NS), KI(LI.ZS), KI(LI.policy), KI(LI.MS), aI(LI.jS, (II => KI(II)))];
-       var LI
+       return VV.replace(El, Bl)
```

#### 55. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L376` → after: `L1593-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1593-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1593-L1600) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L376)

```diff
-       return yI(II)
+       let GV = 0,
+         FV = !1;
+       for (let kV = VV.length - 1; kV >= 0; kV--) {
+         let iV = VV.charCodeAt(kV) - 48;
+         if (0 > iV || iV > 9) return !1;
+         FV && (iV *= 2, iV > 9 && (iV -= 9)), GV += iV, FV = !FV
+       }
+       return GV % 10 == 0
```

#### 56. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L380` → after: `L1604-L1619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1604-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1604-L1619) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L380)

```diff
-       return yI(II)
+       const GV = [];
+       for (let lV = Ql.exec(VV); null !== lV; lV = Ql.exec(VV)) GV.push({
+         digits: lV[0],
+         start: lV.index,
+         end: lV.index + lV[0].length
+       });
+       let FV = "",
+         kV = 0,
+         iV = 0;
+       for (; GV.length > iV;) {
+         let lV = "",
+           fV = -1;
+         for (let VV = iV; GV.length > VV && (lV += GV[VV].digits, 19 >= lV.length); VV++) lV.length >= 13 && Lf(lV) && (fV = VV);
+         0 > fV ? iV++ : (FV += VV.slice(kV, GV[iV].start) + Bl, kV = GV[fV].end, iV = fV + 1)
+       }
+       return FV + VV.slice(kV)
```

#### 57. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L383-L385` → after: `L1623-L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1623-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1623-L1631) · [Before (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L383-L385)

```diff
-     function UI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.zK)];
-       var LI
+     function ef(VV, GV) {
+       try {
+         return wf(VV, GV, {
+           ancestors: new WeakSet,
+           remainingNodes: 1e4
+         }, 0)
+       } catch (VV) {
+         return []
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L388-L389` → after: `L1634-L1716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1634-L1716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1634-L1716) · [Before (L388-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L388-L389)

```diff
-     function sI(II) {
-       return II
+     function gf(VV, GV, FV, kV) {
+       if (0 >= FV.remainingNodes) return {
+         stringValue: Fi
+       };
+       if (FV.remainingNodes--, mF(VV)) return {
+         boolValue: VV
+       };
+       if ("bigint" == typeof VV) return function(VV, GV) {
+         const FV = VV.toString(),
+           kV = BigInt("9223372036854775808");
+         return VV >= kV || -kV > VV ? (null == GV || GV.debug(`Attribute ${FV} is outside the int64 range; encoding it as a string`), {
+           stringValue: FV
+         }) : {
+           intValue: FV
+         }
+       }(VV, GV);
+ ... (67 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L392-L394` → after: `L1719-L1734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1719-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1719-L1734) · [Before (L392-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L392-L394)

```diff
-     function WI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.rK), KI(LI.RK)];
-       var LI
+     function Yf(VV, GV, FV, kV) {
+       const iV = [],
+         lV = Math.min(VV.length, 1e3);
+       let fV = 0;
+       for (; lV > fV && FV.remainingNodes > 0; fV++) try {
+         const lV = fV in VV ? VV[fV] : void 0;
+         if (pF(lV)) continue;
+         iV.push(gf(lV, GV, FV, kV))
+       } catch (VV) {
+         iV.push({
+           stringValue: ki
+         })
+       }
+       return VV.length > fV && iV.push({
+         stringValue: Fi
+       }), iV
```

#### 60. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L397-L398` → after: `L1737-L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1737-L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1737-L1764) · [Before (L397-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L397-L398)

```diff
-     function FI(II) {
-       return KI(II)
+     function wf(VV, GV, FV, kV) {
+       const iV = [];
+       for (const lV in VV)
+         if (Rf.call(VV, lV)) {
+           if (!lV) {
+             null == GV || GV.debug("Dropping an attribute with an empty key");
+             continue
+           }
+           if (iV.length >= 1e3 || 0 >= FV.remainingNodes) {
+             null == GV || GV.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
+             break
+           }
+           try {
+             const fV = VV[lV];
+             if (cF(fV) || qF(fV)) continue;
+             iV.push({
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L401-L402` → after: `L1767-L1777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1767-L1777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1767-L1777) · [Before (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L401-L402)

```diff
-     function lI(II) {
-       return TI(II)
+     function of(VV, GV, FV) {
+       return wi(wi(wi(wi({}, li({}, VV.resourceAttributes)), {}, {
+         "service.name": VV.serviceName || "unknown_service"
+       }, VV.environment && {
+         "deployment.environment": VV.environment
+       }), VV.serviceVersion && {
+         "service.version": VV.serviceVersion
+       }), {}, {
+         "telemetry.sdk.name": GV,
+         "telemetry.sdk.version": FV
+       })
```

#### 62. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L405-L406` → after: `L1781-L1785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1781-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1781-L1785) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L405-L406)

```diff
-     function nI(II) {
-       return TI(II)
+     function tf(VV, GV) {
+       const FV = li({}, VV),
+         kV = {};
+       for (const iV of Of)({}).hasOwnProperty.call(FV, iV) && (kV[iV] = FV[iV], delete FV[iV]);
+       return [...ef(FV, GV), ...ef(kV, GV)]
```

#### 63. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L410-L411` → after: `L1830-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1830-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1830-L1834) · [Before (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L410-L411)

```diff
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.oS)];
-       var LI
+       try {
+         return ii(String(VV))
+       } catch (VV) {
+         return ki
+       }
```

#### 64. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L414-L418` → after: `L1837-L1883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1837-L1883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1837-L1883) · [Before (L414-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L414-L418)

```diff
-     function OI(II) {
-       return (uI ??= (0, AI.e)().map((II => II.name)), uI).map((LI => {
-         return "string" === typeof(eI = II[LI]) ? KI(eI) : aI(eI, GI);
-         var eI
-       }))
+     function af(VV, GV, FV, kV) {
+       const iV = VV.level || "info",
+         {
+           text: lV,
+           number: fV
+         } = Af[iV] || Tf,
+         KV = function() {
+           let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
+           return String(VV) + "000000"
+         }(aF(kV) ? kV : void 0),
+         yV = {};
+       GV.distinctId && (yV.posthogDistinctId = GV.distinctId), GV.sessionId && (yV.sessionId = GV.sessionId), GV.windowId && (yV["window.id"] = GV.windowId), pF(GV.sessionStartTimestamp) || (yV.sessionStartTimestamp = String(GV.sessionStartTimestamp)), pF(GV.lastActivityTimestamp … [truncated]
+       const IV = wi({}, yV),
+         dV = VV.attributes;
+       if (dV) {
+         let VV = [];
+ ... (31 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L421-L422` → after: `L1886-L1887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1886-L1887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1886-L1887) · [Before (L421-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L421-L422)

```diff
-     function MI(II) {
-       return KI(II)
+     function Bf(VV, GV, FV) {
+       return of(VV, GV, FV)
```

#### 66. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L425-L427` → after: `L1890-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1890-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1890-L1927) · [Before (L425-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L425-L427)

```diff
-     function NI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.mf), KI(LI.Uf)];
-       var LI
+     function mf(VV, GV, FV, kV) {
+       return {
+         resourceLogs: [{
+           resource: {
+             attributes: tf(GV)
+           },
+           scopeLogs: [{
+             scope: {
+               name: FV,
+               version: kV
+             },
+             logRecords: VV
+           }]
+         }]
+       }
+     }
+ ... (22 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L430-L432` → after: `L1930-L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L1930-L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L1930-L1933) · [Before (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L430-L432)

```diff
-     function ZI(II) {
-       return null === (LI = II) || "object" !== typeof LI ? LI : [KI(LI.FS), LI.accepted, LI.lS];
-       var LI
+     function Uf(VV, GV, FV, kV) {
+       const iV = Math.min(Math.max(0, GV - 1), 6),
+         lV = VV * Math.pow(2, iV);
+       return Math.round((void 0 === kV ? lV : Math.min(lV, Math.max(kV, VV))) * FV)
```

#### 68. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L436-L437` → after: `L2077-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L2077-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/331.js#L2077-L2082) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/331.js#L436-L437)

```diff
-       return null === (LI = II) || "object" !== typeof LI ? LI : [LI.aS, LI.KS, LI.SS];
-       var LI
+       return String(VV) + "000000"
+     }
+ 
+     function rf(VV, GV, FV, kV) {
+       let iV = "";
+       return kV && (iV = Object.keys(kV).sort().map((VV => `${JSON.stringify(VV)}:${JSON.stringify(kV[VV])}`)).join(",")), `${VV}\0${GV}\0${null!=FV?FV:""}\0${iV}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L4-L7)

```diff
-   42868: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => BG,
-       d: () => YH
+   42984: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       playDocsSound: () => yV
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L9-L895` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L8-L12) · [Before (L9-L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L9-L895)

```diff
-     const AI = "0.9.4",
-       XI = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: AI
-       };
-     var aI = XI;
-     const KI = "$early_access_features",
-       SI = "$active_feature_flags",
-       fI = "$feature_flag_details",
-       GI = "$feature_flag_errors",
-       uI = "$feature_flag_evaluated_at",
-       yI = "$feature_flag_request_id",
-       TI = "$minimal_flag_called_events",
-       HI = "$enabled_feature_flags",
- ... (871 more removed lines; see GitHub link above)
+     var kV = FV(7941),
+       iV = FV(13507),
+       lV = FV(1572),
+       fV = FV(13505);
+     const KV = new Map;
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L898-L1368` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L15-L19) · [Before (L898-L1368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L898-L1368)

```diff
-       const aI = {
-         platform: II,
-         filename: LI,
-         function: "<anonymous>" === eI ? "?" : eI,
-         in_app: FX(LI)
-       };
-       return we(AI) || (aI.lineno = AI), we(XI) || (aI.colno = XI), aI
-     }
-     const nX = (II, LI) => {
-         const eI = -1 !== II.indexOf("safari-extension"),
-           AI = -1 !== II.indexOf("safari-web-extension");
-         return eI || AI ? [-1 !== II.indexOf("@") ? II.split("@")[0] : "?", eI ? `safari-extension:${LI}` : `safari-web-extension:${LI}`] : [II, LI]
-       },
-       DX = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       OX = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       MX = /\((\S*)(?::(\d+))(?::(\d+))\)/,
- ... (455 more removed lines; see GitHub link above)
+       let dV, XV = 0;
+       if (GV) dV = new kV.Howl({
+         src: [`${lV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
+         html5: !0,
+         volume: FV
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1370-L1517` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L21-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L21-L32) · [Before (L1370-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1370-L1517)

```diff
-     var wa;
- 
-     function ma() {
-       return ma = Ye((function*(II) {
-         let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           eI = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const LI = (new TextEncoder).encode(II),
-             eI = new globalThis.CompressionStream("gzip"),
-             XI = eI.writable.getWriter(),
-             aI = XI.write(LI).then((() => XI.close())).catch((AI = Ye((function*(II) {
-               try {
-                 yield XI.abort(II)
-               } catch (II) {}
-               throw II
-             })), function(II) {
- ... (132 more removed lines; see GitHub link above)
+       else {
+         const GV = (0, iV.v)(VV);
+         XV = GV.ms / 1e3, dV = KV.get(VV), dV || (dV = new kV.Howl({
+           src: [...GV.src],
+           volume: 1
+         }), KV.set(VV, dV))
+       }
+       const MV = GV ? dV.play() : dV.play(fV.d);
+       (0, fV.f)(dV, FV, MV), yV > 0 && dV.seek(yV, MV);
+       const LV = () => {
+         const VV = dV.duration();
+         return GV || VV > 0 ? VV : XV
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1540-L1686` → after: `L35-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L35-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L35-L48) · [Before (L1540-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1540-L1686)

```diff
-       (aI.username || aI.password) && (aI.username = sa, aI.password = "", GI = !0);
-       const uI = eK(KI, LI.allowNestedUrls);
-       uI.changed && (aI.search = uI.serialized, GI = !0);
-       const yI = AK(fI.head, LI.allowNestedUrls),
-         TI = null === fI.tail ? null : (HI = fI.tail, yI.lastFieldSensitive ? {
-           value: "" === HI ? "" : sa,
-           lastFieldSensitive: !0
-         } : AK(HI, LI.allowNestedUrls));
-       var HI;
-       const vI = null === TI ? yI.value : `${yI.value}?${TI.value}`;
-       vI !== aI.hash.slice(1) && (aI.hash = vI, GI = !0);
-       const cI = SI ? null != TI ? TI : yI : uI;
-       return (GI ? fK(aI.toString()) : AI) + (cI.lastFieldSensitive ? "" : XI)
-     }
- 
-     function SK(II, LI) {
- ... (131 more removed lines; see GitHub link above)
+       const RV = VV => {
+           jV || (jV = !0, dV.off("play", eV, MV), dV.off("end", gV, MV), dV.off("loaderror", wV), dV.off("playerror", YV, MV), GV && dV.unload(), IV.onEnd(VV))
+         },
+         eV = () => {
+           IV.onPlay(LV())
+         },
+         gV = () => {
+           RV(!1)
+         },
+         YV = (GV, FV) => {
+           console.error(`Could not play docs sound ${VV}`, FV), RV(!0)
+         },
+         wV = (FV, kV) => {
+           GV || KV.get(VV) !== dV || (KV.delete(VV), dV.unload()), YV(FV, kV)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1688-L1804` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L50-L52) · [Before (L1688-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1688-L1804)

```diff
-         if (II instanceof Date) {
-           const LI = II.getTime(),
-             eI = Number.isFinite(LI) ? II.toISOString() : String(II);
-           return {
-             stringValue: "string" == typeof eI ? AX(eI) : String(eI)
-           }
-         }
-         eI.ancestors.add(II);
-         try {
-           try {
-             const XI = II.toJSON;
-             if ("function" == typeof XI) return HK(XI.call(II), LI, eI, AI + 1)
-           } catch (II) {}
-           return pe(II) ? {
-             arrayValue: {
-               values: vK(II, LI, eI, AI + 1)
- ... (101 more removed lines; see GitHub link above)
+       return dV.on("play", eV, MV), dV.once("end", gV, MV), dV.once("loaderror", wV), dV.once("playerror", YV, MV), {
+         pause: () => {
+           dV.pause(MV)
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1806-L1808` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L54-L55) · [Before (L1806-L1808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1806-L1808)

```diff
-         debug: {
-           text: "DEBUG",
-           number: 5
+         resume: () => {
+           dV.play(MV)
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1810-L1812` → after: `L57-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L57-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L57-L60) · [Before (L1810-L1812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1810-L1812)

```diff
-         info: {
-           text: "INFO",
-           number: 9
+         seek: VV => {
+           const GV = LV(),
+             FV = Math.max(VV, 0);
+           dV.seek(GV > 0 ? Math.min(FV, GV) : FV, MV)
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1814-L1816` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L62-L64) · [Before (L1814-L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1814-L1816)

```diff
-         warn: {
-           text: "WARN",
-           number: 13
+         Yq: () => {
+           const VV = dV.seek(MV);
+           return "number" === typeof VV ? Math.max(0, VV) : 0
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1818-L1820` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L66-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L66-L68) · [Before (L1818-L1820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1818-L1820)

```diff
-         error: {
-           text: "ERROR",
-           number: 17
+         getDuration: LV,
+         setVolume: VV => {
+           (0, fV.f)(dV, VV, MV)
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L1822-L1824` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L70-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/332.js#L70-L71) · [Before (L1822-L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/332.js#L1822-L1824)

```diff
-         fatal: {
-           text: "FATAL",
-           number: 21
+         stop: () => {
+           jV || (dV.stop(MV), RV(!1))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L12` → after: `L4-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/333.js#L4-L253) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/333.js#L4-L12)

```diff
-   42978: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       playDocsSound: () => fI
-     });
-     var AI = eI(7735),
-       XI = eI(13280),
-       aI = eI(1451),
-       KI = eI(13274);
-     const SI = new Map;
+   43630: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       c: () => IV,
+       g: () => yV
+     });
+     var kV = FV(43419),
+       iV = FV(43335),
+       lV = FV(43573),
+       fV = FV(43453);
+     class KV {
+       get gFV() {
+         return this._isDisposed
+       }
+       constructor(VV, GV, FV) {
+         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (234 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L15-L71` → after: `L256-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L256-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/333.js#L256-L592) · [Before (L15-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/333.js#L15-L71)

```diff
-       let uI, yI = 0;
-       if (LI) uI = new AI.Howl({
-         src: [`${aI.clientSideServerUrls.staticUrl}/sounds/music/${II}.mp3`],
-         html5: !0,
-         volume: eI
-       });
-       else {
-         const LI = (0, XI.u)(II);
-         yI = LI.ms / 1e3, uI = SI.get(II), uI || (uI = new AI.Howl({
-           src: [...LI.src],
-           volume: 1
-         }), SI.set(II, uI))
-       }
-       const TI = LI ? uI.play() : uI.play(KI.c);
-       (0, KI.d)(uI, eI, TI), fI > 0 && uI.seek(fI, TI);
-       const HI = () => {
- ... (41 more removed lines; see GitHub link above)
+       switch (GV) {
+         case 5120:
+           kV && (lV = Math.round(127 * lV)), VV.setInt8(FV, lV);
+           break;
+         case 5121:
+           kV && (lV = Math.round(255 * lV)), VV.setUint8(FV, lV);
+           break;
+         case 5122:
+           kV && (lV = Math.round(32767 * lV)), VV.setInt16(FV, lV, !0);
+           break;
+         case 5123:
+           kV && (lV = Math.round(65535 * lV)), VV.setUint16(FV, lV, !0);
+           break;
+         case 5131:
+           VV.setUint16(FV, (0, iV.j)(lV), !0);
+           break;
+ ... (321 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (137 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L4-L8)

```diff
-   43577: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => SI,
-       g: () => GI,
-       j: () => fI
+   43845: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       default: () => rF
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L10-L32` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L8-L23) · [Before (L10-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L10-L32)

```diff
-     var AI = eI(43386),
-       XI = eI(43305),
-       aI = eI(43522),
-       KI = eI(43428);
-     class SI {
-       get yeI() {
-         return this._isDisposed
-       }
-       constructor(II, LI, eI) {
-         let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           aI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           SI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           fI = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           GI = arguments.length > 7 ? arguments[7] : void 0,
-           uI = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, KI.d)(), II && II.LeI ? this._engine = II.LeI().RJ() : this._engine = II, this._updatable = eI, this._instanced = SI, this._divisor = GI || 1, this._label = uI, LI instanceof AI.b ? (this._data = null, this._buffer = L … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV);
+     const fV = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
+       KV = 3e3;
+ 
+     function yV(VV) {
+       return VV.down && VV.inPlay && !VV.bound
+     }
+ 
+     function IV(VV, GV) {
+       let FV = 0,
+         kV = VV.length;
+       for (; FV < kV;) {
+         const iV = FV + kV >> 1;
+         VV[iV].atMs <= GV ? FV = iV + 1 : kV = iV
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L34-L35` → after: `L25-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L25-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L25-L105) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L34-L35)

```diff
-       isUpdatable() {
-         return this._updatable
+       return FV - 1
+     }
+ 
+     function dV(VV) {
+       let {
+         code: GV,
+         unbound: FV
+       } = VV;
+       return `${GV}:${FV}`
+     }
+ 
+     function XV(VV, GV) {
+       return GV[1] - VV[1] || (VV[0] < GV[0] ? -1 : 1)
+     }
+     const MV = {
+       Mouse1: "Left click",
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L37-L38` → after: `L107-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L107-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L107-L371) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L37-L38)

```diff
-       getData() {
-         return this._data
+     }
+ 
+     function OV(VV) {
+       let {
+         draw: GV,
+         className: FV
+       } = VV;
+       const iV = (0, kV.useRef)(null);
+       return (0, kV.useEffect)((() => {
+         const VV = iV.current,
+           FV = VV.getContext("2d");
+         if (null === GV || null === FV) return;
+         const {
+           clientWidth: kV,
+           clientHeight: lV
+         } = VV, fV = window.devicePixelRatio;
+ ... (249 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L40-L41` → after: `L373-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L373-L380) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L40-L41)

```diff
-       getBuffer() {
-         return this._buffer
+       return FV
+     }
+     class EV {
+       constructor(VV) {
+         this.ranges = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.ranges = JV(VV), this.positionStarts = [];
+         let GV = 0;
+         for (const FV of this.ranges) this.positionStarts.push(GV), GV += FV.endMs - FV.startMs;
+         this.durationMs = GV
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L43-L44` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L382-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L382-L384) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L43-L44)

```diff
-       getStrideSize() {
-         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       get startMs() {
+         var VV, GV;
+         return null !== (VV = null === (GV = this.ranges[0]) || void 0 === GV ? void 0 : GV.startMs) && void 0 !== VV ? VV : 0
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L46-L48` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L386-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L386-L388) · [Before (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L46-L48)

```diff
-       create() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         !II && this._buffer || (II = II || this._data, II && (this._buffer ? this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, II), this._data = II) : this._updatable ? (this._buffer = this._engine.createDynamicVertexBuffer(II, this._label), this._data = II … [truncated]
+       get endMs() {
+         var VV, GV;
+         return null !== (VV = null === (GV = this.ranges.at(-1)) || void 0 === GV ? void 0 : GV.endMs) && void 0 !== VV ? VV : 0
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L50-L55` → after: `L390-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L390-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L390-L393) · [Before (L50-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L50-L55)

```diff
-       _rebuild() {
-         if (this._data) this._buffer = null, this.create(this._data);
-         else {
-           if (!this._buffer) return;
-           if (this._buffer.capacity > 0) return void(this._updatable ? this._buffer = this._engine.createDynamicVertexBuffer(this._buffer.capacity, this._label) : this._buffer = this._engine.createVertexBuffer(this._buffer.capacity, void 0, this._label));
-           XI.b.Warn(`Missing data for buffer "${this._label}" ${this._buffer?"(uniqueId: "+this._buffer.uniqueId+")":""}. Buffer reconstruction failed.`), this._buffer = null
+       toPosition(VV) {
+         for (let GV = 0; GV < this.ranges.length; GV++) {
+           const FV = this.ranges[GV];
+           if (VV < FV.endMs) return this.positionStarts[GV] + Math.max(0, VV - FV.startMs)
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L58-L59` → after: `L397-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L397-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L397-L401) · [Before (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L58-L59)

```diff
-       update(II) {
-         this.create(II)
+       toTime(VV) {
+         const GV = Math.max(0, Math.min(this.durationMs, VV));
+         for (let FV = this.ranges.length - 1; FV >= 0; FV--)
+           if (GV >= this.positionStarts[FV]) return this.ranges[FV].startMs + (GV - this.positionStarts[FV]);
+         return this.startMs
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L61-L63` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L403-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L403-L404) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L61-L63)

```diff
-       updateDirectly(II, LI, eI) {
-         let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, II, AI ? LI : LI * Float32Array.BYTES_PER_ELEMENT, eI ? eI * this.byteStride : void 0), this._data = 0 === LI && void 0 === eI ? II : null)
+       contains(VV) {
+         return this.ranges.some((GV => VV >= GV.startMs && VV < GV.endMs))
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L65-L66` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L406-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L406-L411) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L65-L66)

```diff
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
+       nextPlayableTime(VV) {
+         for (const GV of this.ranges) {
+           if (VV < GV.startMs) return GV.startMs;
+           if (VV < GV.endMs) return VV
+         }
+         return null
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L68-L69` → after: `L413-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L413-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L413-L432) · [Before (L68-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L68-L69)

```diff
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
+     }
+ 
+     function uV(VV) {
+       return [...VV].sort(((VV, GV) => VV.startMs - GV.startMs))
+     }
+ 
+     function rV(VV, GV) {
+       let FV = 1 / 0,
+         kV = -1 / 0;
+       const iV = VV => {
+         FV = Math.min(FV, VV), kV = Math.max(kV, VV)
+       };
+       for (const lV of [...VV.videoSegments, ...VV.telemetryChunks]) iV(lV.startMs), iV(lV.endMs);
+       for (const lV of VV.domEvents) iV(GV.toEpoch(lV.timestamp));
+       return FV < kV ? {
+         startMs: FV,
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L73-L74` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L436-L437) · [Before (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L73-L74)

```diff
-       get yeI() {
-         return this._isDisposed
+       constructor(VV, GV) {
+         this.wallNowMs = GV, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = VV, this.anchorWallMs = GV()
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L76-L77` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L439-L440) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L76-L77)

```diff
-       get instanceDivisor() {
-         return this._instanceDivisor
+       get playing() {
+         return this.playingState
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L79-L81` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L442-L443) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L79-L81)

```diff
-       set instanceDivisor(II) {
-         const LI = 0 != II;
-         this._instanceDivisor = II, LI !== this._instanced && (this._instanced = LI, this._computeHashCode())
+       get speed() {
+         return this.speedState
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L83-L85` → after: `L445-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L445-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L445-L446) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L83-L85)

```diff
-       get _maxVerticesCount() {
-         const II = this.getData();
-         return II ? Array.isArray(II) ? II.length / (this.byteStride / 4) - this.byteOffset / 4 : (II.byteLength - this.byteOffset) / this.byteStride : 0
+       timeMs() {
+         return this.timeAtWall(this.wallNowMs())
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L87-L97` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L448-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L448-L449) · [Before (L87-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L87-L97)

```diff
-       constructor(II, LI, eI, AI, XI, KI, yI, TI, HI, vI) {
-         let cI, JI = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
-           BI = arguments.length > 11 && void 0 !== arguments[11] && arguments[11],
-           hI = arguments.length > 12 && void 0 !== arguments[12] ? arguments[12] : 1,
-           pI = arguments.length > 13 && void 0 !== arguments[13] && arguments[13];
-         if (this._isDisposed = !1, this.engine = II, "object" === typeof AI && null !== AI ? (cI = AI.updatable ?? !1, XI = AI.postponeInternalCreation, KI = AI.stride, yI = AI.instanced, TI = AI.offset, HI = AI.size, vI = AI.type, JI = AI.normalized ?? !1, BI = AI.useBytes ?? !1 … [truncated]
-           const II = this.getData();
-           this.type = II ? uI(II) : fI.FLOAT
-         } else this.type = vI;
-         const zI = (0, aI.r)(this.type);
-         BI ? (this._size = HI || (KI ? KI / zI : GI(eI)), this.byteStride = KI || this._buffer.byteStride || this._size * zI, this.byteOffset = TI || 0) : (this._size = HI || KI || GI(eI), this.byteStride = KI ? KI * zI : this._buffer.byteStride || this._size * zI, this.byteOffse … [truncated]
+       timeAtWall(VV) {
+         return this.playingState ? this.anchorTimeMs + (VV - this.anchorWallMs) * this.speedState : this.anchorTimeMs
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L99-L119` → after: `L451-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L451-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L451-L452) · [Before (L99-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L99-L119)

```diff
-       static _GetTypeHashIndex(II) {
-         switch (II) {
-           case fI.BYTE:
-             return 0;
-           case fI.UNSIGNED_BYTE:
-             return 1;
-           case fI.SHORT:
-             return 2;
-           case fI.UNSIGNED_SHORT:
-             return 3;
-           case fI.INT:
-             return 4;
-           case fI.UNSIGNED_INT:
-             return 5;
-           case fI.FLOAT:
-             return 6;
- ... (5 more removed lines; see GitHub link above)
+       play() {
+         this.reanchor(), this.playingState = !0
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L121-L122` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L454-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L454-L455) · [Before (L121-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L121-L122)

```diff
-       _computeHashCode() {
-         this.hashCode = (fI._GetTypeHashIndex(this.type) | 0) + ((this.normalized ? 1 : 0) << 3) + (this._size - 1 << 4) + ((this._instanced ? 1 : 0) << 6) + (this.byteStride << 12)
+       pause() {
+         this.reanchor(), this.playingState = !1
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L124-L125` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L457-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L457-L458) · [Before (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L124-L125)

```diff
-       _rebuild() {
-         this._buffer?._rebuild()
+       seek(VV) {
+         this.anchorTimeMs = VV, this.anchorWallMs = this.wallNowMs()
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L127-L128` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L460-L461) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L127-L128)

```diff
-       getKind() {
-         return this._kind
+       setSpeed(VV) {
+         this.reanchor(), this.speedState = VV
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L130-L131` → after: `L463-L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L463-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L463-L480) · [Before (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L130-L131)

```diff
-       isUpdatable() {
-         return this._buffer.isUpdatable()
+       reanchor() {
+         const VV = this.wallNowMs();
+         this.anchorTimeMs = this.timeAtWall(VV), this.anchorWallMs = VV
+       }
+     }
+     const WV = "bloxd-clock";
+     class vV {
+       constructor(VV) {
+         this.samples = void 0, this.samples = [];
+         for (const FV of VV) {
+           var GV;
+           const VV = FV.data;
+           FV.type === UV.e.Custom && (null === VV || void 0 === VV ? void 0 : VV.tag) === WV && "number" === typeof(null === (GV = VV.payload) || void 0 === GV ? void 0 : GV.epochMs) && this.samples.push({
+             domMs: FV.timestamp,
+             offsetMs: VV.payload.epochMs - FV.timestamp
+           })
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L133-L134` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L482-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L482-L483) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L133-L134)

```diff
-       getData() {
-         return this._buffer.getData()
+       toEpoch(VV) {
+         return VV + this.offsetAtDom(VV)
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L136-L138` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L485-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L485-L486) · [Before (L136-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L136-L138)

```diff
-       getFloatData(II, LI) {
-         const eI = this.getData();
-         return eI ? (0, aI.n)(eI, this._size, this.type, this.byteOffset, this.byteStride, this.normalized, II, LI) : null
+       toDom(VV) {
+         return VV - this.offsetAtDom(VV)
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L140-L141` → after: `L488-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L488-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L488-L496) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L140-L141)

```diff
-       getBuffer() {
-         return this._buffer.getBuffer()
+       offsetAtDom(VV) {
+         var GV, FV;
+         let kV = 0,
+           iV = this.samples.length - 1;
+         for (; kV < iV;) {
+           const GV = Math.ceil((kV + iV) / 2);
+           this.samples[GV].domMs <= VV ? kV = GV : iV = GV - 1
+         }
+         return null !== (GV = null === (FV = this.samples[kV]) || void 0 === FV ? void 0 : FV.offsetMs) && void 0 !== GV ? GV : 0
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L143-L144` → after: `L498-L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L498-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L498-L560) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L143-L144)

```diff
-       getWrapperBuffer() {
-         return this._buffer
+     }
+     const SV = new Set([UV.g.MouseMove, UV.g.MouseInteraction, UV.g.Scroll, UV.g.Input, UV.g.TouchMove, UV.g.Drag]),
+       PV = "bloxd-active",
+       HV = "player_death",
+       nV = "error",
+       xV = {
+         $exception: "error",
+         [nV]: "error",
+         death: "death",
+         [HV]: "death"
+       };
+ 
+     function sV(VV, GV, FV) {
+       return function(VV, GV) {
+         const FV = [];
+         for (const kV of VV) {
+ ... (47 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L146-L147` → after: `L562-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L562-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L562-L599) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L146-L147)

```diff
-       getStrideSize() {
-         return this.byteStride / (0, aI.r)(this.type)
+     }
+ 
+     function QV(VV) {
+       var GV;
+       return VV.type === UV.e.IncrementalSnapshot && (null === (GV = VV.data) || void 0 === GV ? void 0 : GV.source) === UV.g.Scroll
+     }
+ 
+     function VG(VV, GV, FV) {
+       const kV = [],
+         iV = {},
+         lV = (VV, GV) => {
+           const FV = iV[VV];
+           void 0 !== FV && (kV.push({
+             startMs: FV.sinceMs,
+             endMs: Math.min(GV, FV.sinceMs + 6e4)
+           }), delete iV[VV])
+ ... (22 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L149-L150` → after: `L601-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L601-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L601-L621) · [Before (L149-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L149-L150)

```diff
-       seI() {
-         return this.byteOffset / (0, aI.r)(this.type)
+       return KV(1 / 0), lV("mouse", 1 / 0), lV("touch", 1 / 0), kV.sort(((VV, GV) => VV.startMs - GV.startMs))
+     }
+ 
+     function GG(VV, GV) {
+       const FV = [];
+       for (const fV of VV)
+         if (fV.type === UV.e.Custom) {
+           var kV;
+           const VV = null === (kV = fV.data) || void 0 === kV ? void 0 : kV.tag,
+             iV = void 0 === VV ? void 0 : xV[VV];
+           void 0 !== iV && FV.push({
+             kind: iV,
+             atMs: GV.toEpoch(fV.timestamp)
+           })
+         } else if (fV.type === UV.e.Plugin) {
+         var iV, lV;
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L152-L153` → after: `L623-L657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L623-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L623-L657) · [Before (L152-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L152-L153)

```diff
-       getSize() {
-         return arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? this._size * (0, aI.r)(this.type) : this._size
+       return FV
+     }
+     const FG = 3e6;
+     class kG {
+       constructor(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
+         this.fetchUrls = VV, this.onUrls = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = FV()
+       }
+       get refreshing() {
+         return this.inFlight
+       }
+       request() {
+         if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
+         if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
+         const VV = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
+ ... (19 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L155-L156` → after: `L659-L672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L659-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L659-L672) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L155-L156)

```diff
-       getIsInstanced() {
-         return this._instanced
+     }
+     class iG {
+       constructor(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
+           kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FG;
+         this.source = VV, this.description = GV, this.wallNowMs = FV, this.refreshableAfterMs = kV, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
+       }
+       reset(VV) {
+         this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
+         const GV = this.wallNowMs();
+         for (const FV of VV) this.entries.set(FV.sequence, {
+           urls: FV,
+           fetchedAtWallMs: GV
+         })
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L158-L159` → after: `L674-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L674-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L674-L709) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L158-L159)

```diff
-       getInstanceDivisor() {
-         return this._instanceDivisor
+       get(VV) {
+         const GV = this.getFresh(VV);
+         return null !== GV ? GV : null === this.source || this.unavailable.has(VV) || this.failedFetches > 0 ? "failed" : "pending"
+       }
+       needs(VV) {
+         return null === this.getFresh(VV) && !this.unavailable.has(VV)
+       }
+       request(VV) {
+         if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
+         const GV = VV.filter((VV => this.needs(VV)));
+         GV.length > 0 && this.fetch(this.source, GV.slice(0, this.source.maxSequences))
+       }
+       destroy() {
+         this.destroyed = !0
+       }
+       getFresh(VV) {
+ ... (20 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L161-L162` → after: `L711-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L711-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L711-L751) · [Before (L161-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L161-L162)

```diff
-       create(II) {
-         this._buffer.create(II), this._alignBuffer()
+     }
+     class lG {
+       constructor(VV, GV, FV, kV) {
+         let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
+           fV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : FG;
+         this.load = GV, this.onLoaded = FV, this.onFailed = kV, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = fG([]), this.hidden = [], this.destroyed = !1, this.chunks = [...VV].sort(((VV, GV) => VV.startMs - GV.startMs)).map((VV => ({
+           chunk: VV,
+           status: "idle",
+           attempts: 0,
+           telemetry: null
+         }))), this.urls = new iG(iV, "telemetry URLs", lV, fV), this.urls.reset(IG(VV))
+       }
+       get telemetry() {
+         return this.merged
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L164-L165` → after: `L753-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L753-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L753-L758) · [Before (L164-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L164-L165)

```diff
-       update(II) {
-         this._buffer.update(II), this._alignBuffer()
+       replaceUrls(VV) {
+         this.urls.reset(IG(VV));
+         for (const GV of this.chunks) {
+           const FV = VV.find((VV => VV.startMs === GV.chunk.startMs && VV.endMs === GV.chunk.endMs));
+           void 0 !== FV && (GV.chunk = FV, "failed" === GV.status && (GV.status = "idle"))
+         }
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L167-L169` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L760-L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L760-L761) · [Before (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L167-L169)

```diff
-       updateDirectly(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this._buffer.updateDirectly(II, LI, void 0, eI), this._alignBuffer()
+       destroy() {
+         this.destroyed = !0, this.urls.destroy()
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L171-L172` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L763-L767) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L171-L172)

```diff
-       dispose() {
-         this._ownsBuffer && this._buffer.dispose(), this._isDisposed = !0
+       getUrl(VV) {
+         var GV;
+         if (void 0 === VV.sequence) return null !== (GV = VV.url) && void 0 !== GV ? GV : null;
+         const FV = this.urls.get(VV.sequence);
+         return "string" === typeof FV ? null : FV.url
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L174-L176` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L769-L775) · [Before (L174-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L174-L176)

```diff
-       forEach(II, LI) {
-         (0, aI.h)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, II, this.normalized, ((II, eI) => {
-           for (let AI = 0; AI < this._size; AI++) LI(II[AI], eI + AI)
+       startLoad(VV, GV, FV) {
+         VV.status = "loading", VV.attempts++, this.loading++, FV(GV).then((GV => {
+           this.destroyed || (VV.status = "loaded", VV.telemetry = GV, this.merge(), this.onLoaded())
+         })).catch((GV => {
+           this.destroyed || (console.error(`Failed to load replay telemetry for ${VV.chunk.startMs}-${VV.chunk.endMs}.`, GV), VV.status = VV.attempts < 2 ? "idle" : "failed", this.onFailed())
+         })).finally((() => {
+           this.loading--
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L179-L203` → after: `L778-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L778-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L778-L814) · [Before (L179-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L179-L203)

```diff
-       _alignBuffer() {}
-     }
- 
-     function GI(II) {
-       switch (II) {
-         case fI.UVKind:
-         case fI.UV2Kind:
-         case fI.UV3Kind:
-         case fI.UV4Kind:
-         case fI.UV5Kind:
-         case fI.UV6Kind:
-           return 2;
-         case fI.NormalKind:
-         case fI.PositionKind:
-           return 3;
-         case fI.ColorKind:
- ... (9 more removed lines; see GitHub link above)
+       merge() {
+         const VV = function(VV) {
+           const GV = [];
+           let FV = !1;
+           for (const kV of VV) {
+             const VV = GV.at(-1);
+             if (null === kV.telemetry) {
+               FV = !1;
+               continue
+             }
+             const iV = KG(kV.telemetry, kV.chunk);
+             void 0 !== VV && FV && kV.chunk.startMs <= VV.endMs + 1e3 ? (VV.telemetry.push(iV), VV.endMs = kV.chunk.endMs) : (GV.push({
+               telemetry: [iV],
+               endMs: kV.chunk.endMs
+             }), FV = !0)
+           }
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L208` → after: `L819-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L819-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L819-L826) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L208)

```diff
-       return II instanceof Int8Array ? fI.BYTE : II instanceof Uint8Array ? fI.UNSIGNED_BYTE : II instanceof Int16Array ? fI.SHORT : II instanceof Uint16Array ? fI.UNSIGNED_SHORT : II instanceof Int32Array ? fI.INT : II instanceof Uint32Array ? fI.UNSIGNED_INT : fI.FLOAT
+       return {
+         inputRecorded: VV.some((VV => VV.keys.length > 0)),
+         frames: VV.flatMap((VV => VV.frames)),
+         states: VV.flatMap((VV => VV.states)),
+         events: VV.flatMap((VV => VV.events)),
+         actions: VV.flatMap((VV => VV.actions)),
+         keys: VV.flatMap((VV => VV.keys))
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L224-L251` → after: `L829-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L829-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L829-L838) · [Before (L224-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L224-L251)

```diff
-     function aI(II, LI, eI, AI) {
-       switch (LI) {
-         case 5120: {
-           let LI = II.getInt8(eI);
-           return AI && (LI = Math.max(LI / 127, -1)), LI
-         }
-         case 5121: {
-           let LI = II.getUint8(eI);
-           return AI && (LI /= 255), LI
-         }
-         case 5122: {
-           let LI = II.getInt16(eI, !0);
-           return AI && (LI = Math.max(LI / 32767, -1)), LI
-         }
-         case 5123: {
-           let LI = II.getUint16(eI, !0);
- ... (12 more removed lines; see GitHub link above)
+     function KG(VV, GV) {
+       const {
+         actions: FV
+       } = VV;
+       return !VV.inputRecorded || FV.length > 0 && FV[0].atMs <= GV.startMs + 1 ? VV : {
+         ...VV,
+         actions: [{
+           atMs: GV.startMs,
+           bits: 0
+         }, ...FV]
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L255-L282` → after: `L842-L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L842-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L842-L849) · [Before (L255-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L255-L282)

```diff
-     function KI(II, LI, eI, AI, aI) {
-       switch (LI) {
-         case 5120:
-           AI && (aI = Math.round(127 * aI)), II.setInt8(eI, aI);
-           break;
-         case 5121:
-           AI && (aI = Math.round(255 * aI)), II.setUint8(eI, aI);
-           break;
-         case 5122:
-           AI && (aI = Math.round(32767 * aI)), II.setInt16(eI, aI, !0);
-           break;
-         case 5123:
-           AI && (aI = Math.round(65535 * aI)), II.setUint16(eI, aI, !0);
-           break;
-         case 5131:
-           II.setUint16(eI, (0, XI.h)(aI), !0);
- ... (12 more removed lines; see GitHub link above)
+     function yG(VV, GV) {
+       const FV = VV.actions.at(-1);
+       return void 0 === FV || 0 === FV.bits ? VV : {
+         ...VV,
+         actions: [...VV.actions, {
+           atMs: GV,
+           bits: 0
+         }]
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L287-L301` → after: `L854-L863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L854-L863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L854-L863) · [Before (L287-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L287-L301)

```diff
-       switch (II) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${II}'`)
-       }
+       return VV.flatMap((VV => {
+         let {
+           sequence: GV,
+           url: FV
+         } = VV;
+         return void 0 === GV || void 0 === FV ? [] : [{
+           sequence: GV,
+           url: FV
+         }]
+       }))
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L304-L325` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L866-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L866-L867) · [Before (L304-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L304-L325)

```diff
-     function fI(II, LI, eI, AI, XI, fI, GI, uI) {
-       const yI = new Array(AI),
-         TI = new Array(AI);
-       if (II instanceof Array) {
-         let XI = LI / 4;
-         const aI = eI / 4;
-         for (let LI = 0; LI < fI; LI += AI) {
-           for (let LI = 0; LI < AI; LI++) yI[LI] = TI[LI] = II[XI + LI];
-           uI(TI, LI);
-           for (let LI = 0; LI < AI; LI++) yI[LI] !== TI[LI] && (II[XI + LI] = TI[LI]);
-           XI += aI
-         }
-       } else {
-         const HI = ArrayBuffer.isView(II) ? new DataView(II.buffer, II.byteOffset, II.byteLength) : new DataView(II),
-           vI = SI(XI);
-         for (let II = 0; II < fI; II += AI) {
- ... (6 more removed lines; see GitHub link above)
+     function dG(VV, GV) {
+       return VV < GV.startMs ? GV.startMs - VV : VV > GV.endMs ? 2 * (VV - GV.endMs) : 0
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L327-L335` → after: `L869-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L869-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L869-L873) · [Before (L327-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L327-L335)

```diff
- 
-     function GI(II, LI, eI, XI, aI, KI, GI, uI) {
-       const yI = LI * SI(eI),
-         TI = GI * LI;
-       if (5126 !== eI || aI !== yI) {
-         const AI = new Float32Array(TI);
-         return fI(II, XI, aI, LI, eI, TI, KI, ((II, eI) => {
-           for (let XI = 0; XI < LI; XI++) AI[eI + XI] = II[XI]
-         })), AI
+     class XG {
+       constructor(VV, GV, FV, kV) {
+         this.data = VV, this.domClock = GV, this.timeline = FV, this.options = kV, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new lG(VV.telemetryChunks, kV.loadTelemetryChunk, (() => … [truncated]
+           this.rebuild()
+         }), kV.onTelemetryFailed, kV.telemetryUrls), this.rebuild()
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L337-L346` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L875-L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L875-L876) · [Before (L337-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L337-L346)

```diff
-       if (!(II instanceof Array || II instanceof Float32Array) || 0 !== XI || II.length !== TI) {
-         if (II instanceof Array) {
-           const LI = XI / 4;
-           return II.slice(LI, LI + TI)
-         }
-         if (ArrayBuffer.isView(II)) {
-           const LI = II.byteOffset + XI;
-           return 0 !== (3 & LI) && (AI.b.Warn("Float array must be aligned to 4-bytes border"), uI = !0), uI ? new Float32Array(II.buffer.slice(LI, LI + TI * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(II.buffer, LI, TI)
-         }
-         return new Float32Array(II, XI, TI)
+       get markers() {
+         return this.markerList
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L348-L387` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L878-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L878-L879) · [Before (L348-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L348-L387)

```diff
-       return uI ? II.slice() : II
-     }
- 
-     function uI(II, LI, eI, XI, aI, KI, GI) {
-       const uI = SI(eI),
-         yI = function(II) {
-           switch (II) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
- ... (24 more removed lines; see GitHub link above)
+       get inactiveRanges() {
+         return this.inactiveRangeList
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L389-L400` → after: `L881-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L881-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L881-L960) · [Before (L389-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L389-L400)

```diff
-       let HI, vI = XI;
-       ArrayBuffer.isView(II) ? (HI = II.buffer, vI += II.byteOffset) : HI = II;
-       if (vI + (KI - 1) * aI + LI * uI > HI.byteLength) throw new Error("Last accessed byte is out of bounds.");
-       const cI = LI * uI;
-       if (aI < cI) throw new Error("Byte stride cannot be smaller than the component's byte size.");
-       if (aI !== cI) {
-         const II = new yI(TI),
-           eI = new Uint8Array(HI, vI),
-           AI = new Uint8Array(II.buffer),
-           XI = LI * uI;
-         for (let LI = 0, SI = 0, fI = 0; LI < KI; LI++, SI += aI, fI += XI) AI.set(eI.subarray(SI, SI + XI), fI);
-         return II
+       get videoGaps() {
+         return this.videoGapRanges
+       }
+       get frames() {
+         return this.telemetry.telemetry.frames
+       }
+       get input() {
+         return this.telemetry.telemetry
+       }
+       get telemetryChunksLoaded() {
+         return this.telemetry.loadedCount
+       }
+       update(VV, GV) {
+         this.telemetry.update(VV, this.timeline, GV)
+       }
+       replaceTelemetryUrls(VV) {
+ ... (64 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L427-L430` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L965) · [Before (L427-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L427-L430)

```diff
-       const LI = II.buffer;
-       if (LI instanceof ArrayBuffer) return II;
-       const eI = new ArrayBuffer(II.byteLength);
-       return new Uint8Array(eI).set(new Uint8Array(LI, II.byteOffset, II.byteLength)), eI
+       return GV => VV >= GV.startMs && VV < GV.endMs
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L442` → after: `L969-L978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L969-L978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L969-L978) · [Before (L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L442)

```diff
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = AI._Counter++
+         this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
+           handler: (VV, GV, FV) => {
+             let {
+               replayer: kV
+             } = FV;
+             this.record(VV), GV && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
+               this.settleQueued = !1, this.settle(kV)
+             })))
+           }
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L444-L31168` → after: `L980-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L980-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L980-L990) · [Before (L444-L31168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L444-L31168)

```diff
-     }
-     AI._Counter = 0
-   },
-   43638: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => cI
-     });
-     var AI = eI(43470),
-       XI = eI(43475),
-       aI = eI(43554),
-       KI = eI(43281),
-       SI = eI(43439),
-       fI = eI(43647),
-       GI = eI(43305),
-       uI = eI(43336),
-       yI = eI(43650),
- ... (30709 more removed lines; see GitHub link above)
+       settle(VV) {
+         const GV = VV.iframe.contentDocument;
+         if (null === GV || void 0 === GV || !GV.documentElement.classList.contains("rrweb-paused")) return;
+         const FV = VV.getMetaData().startTime + VV.getCurrentTime();
+         ! function(VV, GV, FV, kV) {
+           for (const iV of VV) {
+             const VV = iV.effect,
+               lV = FV.get(GV.getId(VV.target)),
+               fV = void 0 === lV ? 1 / 0 : kV - lV,
+               KV = Math.min(Math.max(fV, Number(iV.currentTime)), Number(VV.getComputedTiming().endTime));
+             Number.isFinite(KV) && (iV.currentTime = KV)
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31170-L31179` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L992) · [Before (L31170-L31179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31170-L31179)

```diff
-         }
-       }
-       updateTransformMatrix(II) {
-         const LI = this.activeCamera;
-         if (LI)
-           if (LI._renderingMultiview) {
-             const eI = LI._rigCameras[0],
-               AI = LI._rigCameras[1];
-             this.setTransformMatrix(eI.getViewMatrix(), eI.getProjectionMatrix(II), AI.getViewMatrix(), AI.getProjectionMatrix(II))
-           } else this.setTransformMatrix(LI.getViewMatrix(), LI.getProjectionMatrix(II))
+         }(GV.getAnimations(), VV.getMirror(), this.addedAt, FV)
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31181-L31222` → after: `L994-L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L994-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L994-L998) · [Before (L31181-L31222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31181-L31222)

```diff
-       _bindFrameBuffer(II) {
-         let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         this._useCurrentFrameBuffer || (II && II._multiviewTexture ? II._multiviewTexture._bindFrameBuffer() : II && II.outputRenderTarget ? II.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
-       }
-       _clearFrameBuffer(II) {
-         if (II && II._multiviewTexture);
-         else if (II && II.outputRenderTarget && !II._renderingMultiview) {
-           const LI = II.outputRenderTarget;
-           LI.onClearObservable.hasObservers() ? LI.onClearObservable.notifyObservers(this._engine) : LI.skipInitialClear || II.isRightCamera || (this.autoClear && this._engine.clear(LI.clearColor || this._clearColor, !LI._cleared, !0, !0), LI._cleared = !0)
-         } else this._defaultFrameBufferCleared ? this._engine.clear(null, !1, !0, !0) : (this._defaultFrameBufferCleared = !0, this._clear())
-       }
-       _renderForCamera(II, LI) {
-         let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         if (II && II._skipRendering) return;
-         const XI = this._engine;
-         if (this._activeCamera = II, !this.activeCamera) throw new Error("Active camera not set");
- ... (26 more removed lines; see GitHub link above)
+       record(VV) {
+         if (VV.type === UV.e.FullSnapshot) this.addedAt.clear();
+         else if (VV.type === UV.e.IncrementalSnapshot && VV.data.source === UV.g.Mutation) {
+           for (const {
+               id: GV
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31224-L31230` → after: `L1000-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1000-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1000-L1002) · [Before (L31224-L31230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31224-L31230)

```diff
-             LI && II && (LI.renderList.data = II, LI.renderList.length = II.length), AI.i.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
-           }
-           if (this._cameraDrawRenderTargetStage.length > 0) {
-             const LI = this.getBoundingBoxRenderer?.();
-             LI && !II && (II = LI.renderList.length > 0 ? LI.renderList.data.slice() : [], II.length = LI.renderList.length);
-             for (let II = 0, eI = this._cameraDrawRenderTargetStage; II < eI.length; II++) {
-               aI = eI[II].action(this.activeCamera) || aI
+             of VV.data.removes) this.addedAt.delete(GV);
+           for (const {
+               node: GV
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31232-L31248` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1004) · [Before (L31232-L31248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31232-L31248)

```diff
-             LI && II && (LI.renderList.data = II, LI.renderList.length = II.length)
-           }
-           this._intermediateRendering = !1
-         }
-         aI && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || II._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
-         for (let AI = 0, SI = this._beforeCameraDrawStage; AI < SI.length; AI++) {
-           SI[AI].action(this.activeCamera)
-         }
-         this.onBeforeDrawPhaseObservable.notifyObservers(this);
-         const KI = XI.snapshotRendering && 1 === XI.snapshotRenderingMode;
-         KI && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !KI), this.onAfterDrawPhaseObservable.notifyObservers(this);
-         for (let AI = 0, SI = this._afterCameraDrawStage; AI < SI.length; AI++) {
-           SI[AI].action(this.activeCamera)
-         }
-         if (this.postProcessManager && !II._multiviewTexture) {
-           const LI = II.outputRenderTarget ? II.outputRenderTarget.renderTarget : void 0;
- ... (1 more removed lines; see GitHub link above)
+             of VV.data.adds) this.addedAt.set(GV.id, VV.timestamp)
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31255-L31263` → after: `L1007-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1007-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1007-L1031) · [Before (L31255-L31263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31255-L31263)

```diff
-       _processSubCameras(II) {
-         let LI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (0 === II.cameraRigMode || II._renderingMultiview) return II._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(II, void 0, LI), void this.onAfterRenderCameraObservable.notifyObservers(II);
-         if (II._useMultiviewToSingleView) this._renderMultiviewToSingleView(II);
-         else {
-           this.onBeforeCameraRenderObservable.notifyObservers(II);
-           for (let LI = 0; LI < II._rigCameras.length; LI++) this._renderForCamera(II._rigCameras[LI], II)
-         }
-         this._activeCamera = II, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(II)
+     }
+     const jG = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
+       RG = new Set(["srcset", "imagesrcset"]),
+       eG = new Set(["to", "from", "by", "values"]),
+       gG = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
+       YG = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
+       wG = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
+       oG = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
+       OG = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
+       tG = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
+       qG = /^data:image\/(?!svg)/i,
+       AG = "about:invalid";
+ 
+     function TG(VV, GV) {
+       let {
+         hosts: FV
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31265-L31282` → after: `L1033-L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1033-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1033-L1060) · [Before (L31265-L31282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31265-L31282)

```diff
-       _checkIntersections() {
-         for (let II = 0; II < this._meshesForIntersections.length; II++) {
-           const LI = this._meshesForIntersections.data[II];
-           if (LI.actionManager)
-             for (let II = 0; LI.actionManager && II < LI.actionManager.actions.length; II++) {
-               const eI = LI.actionManager.actions[II];
-               if (12 === eI.trigger || 13 === eI.trigger) {
-                 const II = eI.getTriggerParameter(),
-                   AI = II.mesh ? II.mesh : II,
-                   XI = AI.oeI(LI, II.usePreciseIntersection),
-                   aI = LI._intersectionsInProgress.indexOf(AI);
-                 XI && -1 === aI ? 12 === eI.trigger ? (eI._executeCurrent(vI.CreateNew(LI, void 0, AI)), LI._intersectionsInProgress.push(AI)) : 13 === eI.trigger && LI._intersectionsInProgress.push(AI) : !XI && aI > -1 && (13 === eI.trigger && eI._executeCurrent(vI.CreateNew(LI, … [truncated]
-                   const LI = II.mesh ? II.mesh : II;
-                   return AI === LI
-                 })) && 13 !== eI.trigger || LI._intersectionsInProgress.splice(aI, 1))
-               }
- ... (2 more removed lines; see GitHub link above)
+       return "data:" === lV.protocol ? kV ? "text/css" !== iV.slice(5).split(/[,;]/)[0].trim().toLowerCase() : qG.test(iV) : "blob:" === lV.protocol || ("http:" === lV.protocol || "https:" === lV.protocol) && FV.some((VV => lV.hostname === VV || lV.hostname.endsWith(`.${VV}`)))
+     }
+ 
+     function cG(VV, GV) {
+       return VV.replace(YG, (function(VV) {
+         for (var FV = arguments.length, kV = new Array(FV > 1 ? FV - 1 : 0), iV = 1; iV < FV; iV++) kV[iV - 1] = arguments[iV];
+         if (TG(kV.slice(0, 7).find((VV => "string" === typeof VV)), GV, !0)) return VV;
+         const lV = VV.slice(0, 4).toLowerCase();
+         return "url(" === lV ? `url("${AG}")` : "@imp" === lV ? `@import "${AG}"` : `"${AG}"`
+       }))
+     }
+ 
+     function pG(VV) {
+       return OG.test(VV.replace(YG, '""'))
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31284-L31298` → after: `L1062-L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1062-L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1062-L1091) · [Before (L31284-L31298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31284-L31298)

```diff
-       _advancePhysicsEngineStep(II) {}
-       _animate(II) {}
-       animate() {
-         if (this._engine.isDeterministicLockStep()) {
-           let II = Math.max(ae.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ae.MaxDeltaTime)) + this._timeAccumulator;
-           const LI = this._engine.getTimeStep(),
-             eI = 1e3 / LI / 1e3;
-           let AI = 0;
-           const XI = this._engine.getLockstepMaxSteps();
-           let aI = Math.floor(II / LI);
-           for (aI = Math.min(aI, XI); II > 0 && AI < aI;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = LI * eI, this._animate(LI), this.onAfterAnimationsObservable.notifyObservers(this), this.fAI && this._advancePhysicsEngineStep(LI), this.onAfterStep … [truncated]
-           this._timeAccumulator = II < 0 ? 0 : II
-         } else {
-           const II = this.useConstantAnimationDeltaTime ? 16 : Math.max(ae.MinDeltaTime, Math.min(this._engine.getDeltaTime(), ae.MaxDeltaTime));
-           this._animationRatio = .06 * II, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.fAI && this._advancePhysicsEngineStep(II)
+       return GV
+     }
+ 
+     function BG(VV, GV) {
+       const FV = cG(VV, GV);
+       if (pG(FV) || "open" === aG(FV)) return "";
+       if (!FV.includes("\\")) return FV;
+       const kV = function(VV) {
+         return VV.replace(oG, ((VV, GV, FV) => void 0 !== GV ? String.fromCodePoint(Math.min(parseInt(GV, 16), 1114111)) : null !== FV && void 0 !== FV ? FV : ""))
+       }(FV);
+       return cG(kV, GV) !== kV || pG(kV) ? "" : FV
+     }
+ 
+     function mG(VV, GV) {
+       const FV = wG.test(VV) ? BG(VV, GV) : VV;
+       return FV.split("/* rr_split */").every((VV => "between" === aG(VV))) ? FV : ""
+ ... (14 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31301-L31308` → after: `L1095-L1106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1095-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1095-L1106) · [Before (L31301-L31308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31301-L31308)

```diff
-       _clear() {
-         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
-       }
-       _checkCameraRenderTarget(II) {
-         if (II?.outputRenderTarget && !II?.isRigCamera && (II.outputRenderTarget._cleared = !1), II?.rigCameras?.length)
-           for (let LI = 0; LI < II.rigCameras.length; ++LI) {
-             const eI = II.rigCameras[LI].outputRenderTarget;
-             eI && (eI._cleared = !1)
+       if (Array.isArray(GV)) return GV.map((VV => DG("", VV, FV)));
+       if (null !== GV && "object" === typeof GV) {
+         const kV = "style" === VV.toLowerCase(),
+           iV = {};
+         for (const [VV, fV] of Object.entries(GV)) iV[VV] = DG(kV ? "" : VV, fV, FV);
+         const {
+           id: lV
+         } = iV;
+         if ("number" === typeof lV && FV.styleTextIds.has(lV))
+           for (const VV of ["textContent", "value"]) {
+             const GV = iV[VV];
+             "string" === typeof GV && (iV[VV] = mG(GV, FV))
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31311-L31327` → after: `L1110-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1110-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1110-L1124) · [Before (L31311-L31327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31311-L31327)

```diff
-       resetDrawCache(II) {
-         if (this.meshes)
-           for (const LI of this.meshes) LI.resetDrawCache(II)
-       }
-       _renderWithFrameGraph() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           LI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.activeCamera = null, this.activeCameras = null, II)
-           for (const eI of this.cameras)
-             if (eI.update(), 0 !== eI.cameraRigMode)
-               for (let II = 0; II < eI._rigCameras.length; II++) eI._rigCameras[II].update();
-         this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++;
-         try {
-           this._renderWithFrameGraphAfterBeforeRender(LI)
-         } finally {
-           this._renderingMeshEvaluationDepth--
- ... (1 more removed lines; see GitHub link above)
+       return GV
+     }
+ 
+     function CG(VV, GV) {
+       const FV = (VV, kV) => {
+         if (null === VV || "object" !== typeof VV) return;
+         const iV = VV;
+         if (GV(iV, kV), Array.isArray(iV.childNodes))
+           for (const GV of iV.childNodes) FV(GV, iV.id)
+       };
+       for (const kV of VV) {
+         const VV = kV.data;
+         if (kV.type === UV.e.FullSnapshot) FV(null === VV || void 0 === VV ? void 0 : VV.node, null);
+         else if (kV.type === UV.e.IncrementalSnapshot && Array.isArray(null === VV || void 0 === VV ? void 0 : VV.adds))
+           for (const GV of VV.adds) FV(null === GV || void 0 === GV ? void 0 : GV.node, null === GV || void 0 === GV ? void 0 : GV.parentId)
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31329-L31339` → after: `L1126-L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1126-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1126-L1144) · [Before (L31329-L31339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31329-L31339)

```diff
-       _renderWithFrameGraphAfterBeforeRender(II) {
-         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
-         const LI = this._frameGraph?.findMainCamera() ?? null;
-         if (this.renderTargetsEnabled) {
-           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), AI.i.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
-           for (let II = 0; II < this._renderTargets.length; II++) {
-             const eI = this._renderTargets.data[II],
-               AI = eI.activeCamera || LI;
-             this._renderRenderTarget(eI, AI, !0, this.dumpNextRenderTargets)
-           }
-           AI.i.EndPerformanceCounter("Custom render targets", this._renderTargets.length > 0), this._renderId++
+     }
+ 
+     function UG(VV) {
+       const GV = new Set,
+         FV = [];
+       CG(VV, ((VV, kV) => {
+         let {
+           id: iV,
+           tagName: lV
+         } = VV;
+         "number" === typeof iV && ("string" === typeof lV && "style" === lV.toLowerCase() && GV.add(iV), FV.push({
+           id: iV,
+           parentId: kV
+         }))
+       }));
+       const kV = new Set;
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31341-L31343` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1146-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1146-L1160) · [Before (L31341-L31343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31341-L31343)

```diff
-         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
-         for (let eI = 0, AI = this._beforeClearStage; eI < AI.length; eI++) {
-           AI[eI].action()
+         of FV) "number" === typeof lV && GV.has(lV) && kV.add(iV);
+       return kV
+     }
+     const JG = {
+         coarse: {
+           pointer: "coarse",
+           "any-pointer": "coarse",
+           hover: "none",
+           "any-hover": "none"
+         },
+         fine: {
+           pointer: "fine",
+           "any-pointer": "fine",
+           hover: "hover",
+           "any-hover": "hover"
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31345-L31371` → after: `L1162-L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1162-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1162-L1197) · [Before (L31345-L31371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31345-L31371)

```diff
-         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
-         else {
-           const LI = this.getActiveMeshCandidates(),
-             eI = LI.length;
-           if (this._activeMeshesFrozen) {
-             if (!this._skipEvaluateActiveMeshesCompletely)
-               for (let II = 0; II < eI; II++) {
-                 const eI = LI.data[II];
-                 eI._internalAbstractMeshDataInfo._wasActiveLastFrame && eI.computeWorldMatrix()
-               }
-             if (this.particlesEnabled) {
-               const II = this._activeParticleSystems.length;
-               for (let LI = 0; LI < II; LI++) this._activeParticleSystems.data[LI].animate()
-             }
-           } else {
-             this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
- ... (11 more removed lines; see GitHub link above)
+       },
+       EG = {
+         pointer: ["none", "coarse", "fine"],
+         "any-pointer": ["none", "coarse", "fine"],
+         hover: ["none", "hover"],
+         "any-hover": ["none", "hover"]
+       },
+       uG = "(min-width: 0px)",
+       rG = "(not (min-width: 0px))",
+       ZG = /@media\b[^{;]*/gi,
+       WG = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
+       vG = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
+       SG = new Set(["_cssText", "rule", "replace", "replaceSync"]);
+ 
+     function PG(VV) {
+       const GV = VV.attributes,
+ ... (20 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31376-L31383` → after: `L1200-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1200-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1200-L1218) · [Before (L31376-L31383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31376-L31383)

```diff
-       _renderRenderTarget(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         if (this._intermediateRendering = !0, II._shouldRender()) {
-           if (this._renderId++, this.activeCamera = LI, !this.activeCamera) throw new Error("Active camera not set");
-           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), II.render(eI, AI)
-         }
-         this._intermediateRendering = !1
+       return FV
+     }
+ 
+     function nG(VV, GV, FV) {
+       var kV;
+       if ("string" === typeof VV) {
+         if (!GV) return VV;
+         const kV = function(VV) {
+           return VV.replace(vG, "$1-webkit-mask-clip: $3; $2")
+         }(VV);
+         return null === FV.pointer ? kV : function(VV, GV) {
+           return VV.replace(ZG, (VV => VV.replace(WG, ((VV, FV, kV) => {
+             const iV = FV.toLowerCase(),
+               lV = JG[GV][iV];
+             if (void 0 === kV) return "none" === lV ? rG : uG;
+             const fV = kV.toLowerCase();
+ ... (3 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31385-L31394` → after: `L1220-L1226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1220-L1226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1220-L1226) · [Before (L31385-L31394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31385-L31394)

```diff
-       render() {
-         let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-           LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.yeI) return;
-         const eI = this._renderingMeshEvaluationDepth;
-         try {
-           this._renderFrame(II, LI)
-         } finally {
-           this._renderingMeshEvaluationDepth = eI
-         }
+       if (Array.isArray(VV)) {
+         let GV = !1;
+         const kV = VV.map((VV => {
+           const kV = nG(VV, !1, FV);
+           return GV ||= kV !== VV, kV
+         }));
+         return GV ? kV : VV
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31396-L31420` → after: `L1228-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1228-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1228-L1237) · [Before (L31396-L31420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31396-L31420)

```diff
-       _renderFrame(II, LI) {
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), JI.b.LeI = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCame … [truncated]
-           for (const eI of this.activeCameras) this._checkCameraRenderTarget(eI);
-         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
-         for (let eI = 0, AI = this._beforeCameraUpdateStage; eI < AI.length; eI++) {
-           AI[eI].action()
-         }
-         if (II)
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let eI = 0; eI < this.activeCameras.length; eI++) {
-               const II = this.activeCameras[eI];
-               if (II.update(), 0 !== II.cameraRigMode)
-                 for (let LI = 0; LI < II._rigCameras.length; LI++) II._rigCameras[LI].update()
-             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
-               for (let eI = 0; eI < this.activeCamera._rigCameras.length; eI++) this.activeCamera._rigCameras[eI].update();
-         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(II, LI);
- ... (9 more removed lines; see GitHub link above)
+       if (null === VV || "object" !== typeof VV) return VV;
+       const iV = function(VV, GV) {
+           const FV = VV.attributes,
+             kV = PG(VV),
+             iV = null !== kV && void 0 === (null === FV || void 0 === FV ? void 0 : FV._cssText) ? GV.sheets.get(kV) : void 0;
+           return void 0 === iV ? VV : {
+             ...VV,
+             attributes: {
+               ...FV,
+               _cssText: iV
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31424-L31450` → after: `L1240-L1250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1240-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1240-L1250) · [Before (L31424-L31450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31424-L31450)

```diff
-           this._engine.currentRenderPassId = II?.renderPassId ?? 0, this.activeCamera = II, this._activeCamera && 22 !== this._activeCamera.cameraRigMode && !this.prePass && this._bindFrameBuffer(this._activeCamera, !1), this.onAfterRenderTargetsRenderObservable.notifyObservers(t … [truncated]
-           for (let LI = 0, eI = this._beforeClearStage; LI < eI.length; LI++) {
-             eI[LI].action()
-           }
-           this._clearFrameBuffer(this.activeCamera);
-           for (let LI = 0, eI = this._gatherRenderTargetsStage; LI < eI.length; LI++) {
-             eI[LI].action(this._renderTargets)
-           }
-           if (this.activeCameras && this.activeCameras.length > 0)
-             for (let LI = 0; LI < this.activeCameras.length; LI++) this._processSubCameras(this.activeCameras[LI], LI > 0);
-           else {
-             if (!this.activeCamera) throw new Error("No camera defined");
-             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
-           }
-         }
-         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
- ... (11 more removed lines; see GitHub link above)
+         }(VV, FV),
+         {
+           id: lV
+         } = iV,
+         fV = "number" === typeof lV && FV.styleTextIds.has(lV);
+       let KV = null;
+       for (const [yV, IV] of Object.entries(iV)) {
+         const VV = nG(IV, SG.has(yV) || fV && ("textContent" === yV || "value" === yV), FV);
+         VV !== IV && (KV ??= {
+           ...iV
+         }, KV[yV] = VV)
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31452-L31453` → after: `L1252-L1284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1252-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1252-L1284) · [Before (L31452-L31453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31452-L31453)

```diff
-       freezeMaterials() {
-         for (let II = 0; II < this.materials.length; II++) this.materials[II].freeze()
+       return null !== (kV = KV) && void 0 !== kV ? kV : iV
+     }
+     const xG = "brv-styles",
+       sG = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".b … [truncated]
+       NG = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv- … [truncated]
+     class zG {
+       static create(VV, GV, FV, kV, iV, lV, fV, KV) {
+         if (!GV.some((VV => VV.type === UV.e.FullSnapshot))) return null;
+         const yV = function(VV, GV) {
+           const FV = {
+             sheets: HG(VV),
+             styleTextIds: UG(VV),
+             pointer: GV
+           };
+           return VV.map((VV => {
+             if (VV.type !== UV.e.FullSnapshot && VV.type !== UV.e.IncrementalSnapshot) return VV;
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31455-L31456` → after: `L1286-L1309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1286-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1286-L1309) · [Before (L31455-L31456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31455-L31456)

```diff
-       unfreezeMaterials() {
-         for (let II = 0; II < this.materials.length; II++) this.materials[II].unfreeze()
+       constructor(VV, GV, FV, kV, iV, lV) {
+         var fV, KV, yV, IV;
+         this.domClock = FV, this.canvasSelectors = kV, this.videoLayer = iV, this.replayer = void 0, this.pausedAnimations = new LG, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (fV = n … [truncated]
+           root: VV,
+           speed: 1,
+           skipInactive: !1,
+           mouseTail: !1,
+           showWarning: !1,
+           triggerFocus: !1,
+           pauseAnimation: !0,
+           plugins: [this.pausedAnimations.plugin],
+           insertStyleRules: sG
+         }), this.replayer.on("resize", (VV => {
+           const {
+             width: GV,
+             height: FV
+ ... (8 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31458-L31493` → after: `L1311-L1313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1311-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1311-L1313) · [Before (L31458-L31493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31458-L31493)

```diff
-       dispose() {
-         if (this.yeI) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
-           for (const II of this._activeAnimatables) II.onAnimationEndObservable.clear(), II.onAnimationEnd = null;
-           this.stopAllAnimations()
-         }
-         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
-         const II = this._activeRequests.slice();
-         for (const aI of II) aI.abort();
-         this._activeRequests.length = 0;
-         try {
-           this.XeI.notifyObservers(this)
-         } catch (XI) {
-           Ie.b.Error("An error occurred while calling onDisposeObservable!", XI)
-         }
-         this.detachControl();
- ... (20 more removed lines; see GitHub link above)
+       sync(VV, GV) {
+         const FV = this.domOffsetAt(VV);
+         GV ? this.replayer.play(FV) : this.replayer.pause(FV), this.lastDomCheckMs = performance.now()
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31495-L31499` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1315-L1316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1315-L1316) · [Before (L31495-L31499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31495-L31499)

```diff
-       _disposeList(II, LI) {
-         const eI = II.slice(0);
-         LI = LI ?? (II => II.dispose());
-         for (const AI of eI) LI(AI);
-         II.length = 0
+       update(VV, GV, FV) {
+         FV - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = FV, this.placeVideoOverCanvas()), GV && FV - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = FV, this.checkDrift(VV))
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31501-L31502` → after: `L1318-L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1318-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1318-L1321) · [Before (L31501-L31502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31501-L31502)

```diff
-       get yeI() {
-         return this._isDisposed
+       setSpeed(VV) {
+         this.replayer.setConfig({
+           speed: VV
+         })
```

#### 71. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31504-L31508` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1323-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1323-L1324) · [Before (L31504-L31508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31504-L31508)

```diff
-       clearCachedVertexData() {
-         for (let II = 0; II < this.meshes.length; II++) {
-           const LI = this.meshes[II].geometry;
-           LI && LI.clearCachedData()
-         }
+       invalidateCanvasRect() {
+         this.lastCanvasRectMs = -1 / 0
```

#### 72. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31510-L31513` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1326-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1326-L1327) · [Before (L31510-L31513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31510-L31513)

```diff
-       cleanCachedTextureBuffer() {
-         for (const II of this.textures) {
-           II._buffer && (II._buffer = null)
-         }
+       destroy() {
+         this.replayer.destroy()
```

#### 73. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31515-L31533` → after: `L1329-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1329-L1330) · [Before (L31515-L31533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31515-L31533)

```diff
-       getWorldExtends(II) {
-         const LI = new uI.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-           eI = new uI.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-         II = II || (() => !0);
-         const AI = this.meshes.filter(II);
-         for (const XI of AI) {
-           if (XI.computeWorldMatrix(!0), !XI.SeI || 0 === XI.SeI.length || XI.infiniteDistance) continue;
-           const II = XI.getBoundingInfo(),
-             AI = II.boundingBox.minimumWorld,
-             aI = II.boundingBox.maximumWorld;
-           uI.l.CheckExtends(AI, LI, eI), uI.l.CheckExtends(aI, LI, eI)
-         }
-         return LI.x === Number.MAX_VALUE ? {
-           min: uI.l.Zero(),
-           max: uI.l.Zero()
-         } : {
- ... (3 more removed lines; see GitHub link above)
+       domOffsetAt(VV) {
+         return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(VV)) - this.firstDomMs)
```

#### 74. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31535-L31536` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1332-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1332-L1334) · [Before (L31535-L31536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31535-L31536)

```diff
-       createPickingRay(II, LI, eI, AI) {
-         throw (0, dI.j)("Ray")
+       checkDrift(VV) {
+         const GV = this.domOffsetAt(VV);
+         GV >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - GV) > 400 && this.replayer.play(GV)
```

#### 75. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31538-L31539` → after: `L1336-L1346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1336-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1336-L1346) · [Before (L31538-L31539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31538-L31539)

```diff
-       createPickingRayToRef(II, LI, eI, AI, XI) {
-         throw (0, dI.j)("Ray")
+       placeVideoOverCanvas() {
+         const VV = this.replayer.iframe.contentDocument,
+           GV = null === VV ? null : function(VV, GV) {
+             for (const FV of GV) {
+               const GV = VV.querySelector(FV);
+               if (null !== GV) return GV
+             }
+             return null
+           }(VV, this.canvasSelectors),
+           FV = this.videoLayer.element;
+         null !== GV ? (FV.previousSibling !== GV && GV.after(FV), FV.style.display = "", FV.style.left = `${GV.offsetLeft}px`, FV.style.top = `${GV.offsetTop}px`, FV.style.width = `${GV.offsetWidth}px`, FV.style.height = `${GV.offsetHeight}px`) : FV.style.display = "none"
```

#### 76. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31541-L31542` → after: `L1348-L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1348-L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1348-L1357) · [Before (L31541-L31542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31541-L31542)

```diff
-       createPickingRayInCameraSpace(II, LI, eI) {
-         throw (0, dI.j)("Ray")
+     }
+     const bG = {
+       width: 1280,
+       height: 720
+     };
+     class hG {
+       constructor(VV, GV) {
+         this.root = VV, this.onViewportChanged = GV, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", VV.appendChild(this.element), this.resizeObserver = new ResizeObserv … [truncated]
+           this.fit()
+         })), this.resizeObserver.observe(VV)
```

#### 77. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31544-L31545` → after: `L1359-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1359-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1359-L1361) · [Before (L31544-L31545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31544-L31545)

```diff
-       createPickingRayInCameraSpaceToRef(II, LI, eI, AI) {
-         throw (0, dI.j)("Ray")
+       setViewport(VV) {
+         var GV;
+         null === VV || VV.width <= 0 || VV.height <= 0 || VV.width === (null === (GV = this.viewport) || void 0 === GV ? void 0 : GV.width) && VV.height === this.viewport.height || (this.viewport = VV, this.element.style.width = `${VV.width}px`, this.element.style.height = `${VV. … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31547-L31549` → after: `L1363-L1364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1363-L1364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1363-L1364) · [Before (L31547-L31549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31547-L31549)

```diff
-       Xv(II, LI, eI, AI, XI, aI) {
-         const KI = (0, dI.j)("Ray", !0);
-         return KI && Ie.b.Warn(KI), new HI.c
+       destroy() {
+         this.resizeObserver.disconnect(), this.element.remove()
```

#### 79. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31551-L31553` → after: `L1366-L1373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1366-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1366-L1373) · [Before (L31551-L31553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31551-L31553)

```diff
-       pickWithBoundingInfo(II, LI, eI, AI, XI) {
-         const aI = (0, dI.j)("Ray", !0);
-         return aI && Ie.b.Warn(aI), new HI.c
+       fit() {
+         var VV;
+         const GV = null !== (VV = this.viewport) && void 0 !== VV ? VV : bG,
+           FV = this.root.getBoundingClientRect(),
+           kV = Math.min(FV.width / GV.width, FV.height / GV.height),
+           iV = (FV.width - GV.width * kV) / 2,
+           lV = (FV.height - GV.height * kV) / 2;
+         this.element.style.transform = `translate(${iV}px, ${lV}px) scale(${kV})`
```

#### 80. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31555-L31556` → after: `L1375-L1380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1375-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1375-L1380) · [Before (L31555-L31556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31555-L31556)

```diff
-       pickWithRay(II, LI, eI, AI) {
-         throw (0, dI.j)("Ray")
+     }
+     class QG {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FG;
+         this.urls = void 0, this.urls = new iG(VV, "video URLs", GV, FV)
```

#### 81. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31558-L31559` → after: `L1382-L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1382-L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1382-L1394) · [Before (L31558-L31559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31558-L31559)

```diff
-       multiPick(II, LI, eI, AI, XI) {
-         throw (0, dI.j)("Ray")
+       reset(VV) {
+         this.urls.reset(VV.flatMap((VV => {
+           var GV;
+           return null !== (GV = function(VV) {
+             return "url" in VV ? null === VV.url ? null : {
+               sequence: VV.sequence,
+               url: VV.url
+             } : void 0 === VV.partUrls ? null : {
+               sequence: VV.sequence,
+               partUrls: VV.partUrls
+             }
+           }(VV)) && void 0 !== GV ? GV : []
+         })))
```

#### 82. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31561-L31562` → after: `L1396-L1397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1396-L1397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1396-L1397) · [Before (L31561-L31562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31561-L31562)

```diff
-       multiPickWithRay(II, LI, eI) {
-         throw (0, dI.j)("Ray")
+       get(VV) {
+         return this.urls.get(VV)
```

#### 83. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31564-L31565` → after: `L1399-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1399-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1399-L1402) · [Before (L31564-L31565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31564-L31565)

```diff
-       setPointerOverMesh(II, LI, eI) {
-         this._inputManager.setPointerOverMesh(II, LI, eI)
+       update(VV, GV, FV) {
+         this.urls.request(function(VV, GV, FV, kV) {
+           return VV.filter((VV => VV.endMs > GV && VV.startMs < GV + FV && kV(VV.sequence))).map((VV => VV.sequence))
+         }(VV, GV, 12e4 * Math.max(1, FV), (VV => this.urls.needs(VV))))
```

#### 84. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31567-L31568` → after: `L1404-L1405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1404-L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1404-L1405) · [Before (L31567-L31568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31567-L31568)

```diff
-       getPointerOverMesh() {
-         return this._inputManager.getPointerOverMesh()
+       destroy() {
+         this.urls.destroy()
```

#### 85. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31570-L31577` → after: `L1407-L1489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1407-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1407-L1489) · [Before (L31570-L31577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31570-L31577)

```diff
-       _rebuildGeometries() {
-         for (const II of this.geometries) II._rebuild();
-         for (const II of this.meshes) II._rebuild();
-         this.postProcessManager && this.postProcessManager._rebuild();
-         for (const II of this._components) II.rebuild();
-         for (const II of this.GeI) II.rebuild();
-         if (this.spriteManagers)
-           for (const II of this.spriteManagers) II.rebuild()
+     }
+     async function VF(VV, GV, FV) {
+       const kV = [];
+       let iV = VV.length,
+         lV = 0;
+       return await Promise.all(Array.from({
+         length: Math.min(3, VV.length)
+       }, (() => (async () => {
+         for (; lV < iV;) {
+           const KV = lV++;
+           try {
+             kV[KV] = await GV(VV[KV], FV)
+           } catch (fV) {
+             if (FV.aborted) throw fV;
+             console.warn(`Replay video part ${KV} failed to load; playing the parts before it.`, fV), iV = Math.min(iV, KV)
+           }
+ ... (67 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31579-L31581` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1491-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1491-L1492) · [Before (L31579-L31581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31579-L31581)

```diff
-       _rebuildTextures() {
-         for (const II of this.textures) II._rebuild(!0);
-         this.markAllMaterialsAsDirty(1)
+       remember(VV, GV) {
+         this.blobs.delete(VV), this.blobs.set(VV, GV), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
```

#### 87. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31583-L31588` → after: `L1494-L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1494-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1494-L1522) · [Before (L31583-L31588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31583-L31588)

```diff
-       _getByTags(II, LI, eI) {
-         if (void 0 === LI) return II;
-         const AI = [];
-         for (const XI in II) {
-           const aI = II[XI];
-           GI.e && GI.e.MatchesQuery(aI, LI) && (!eI || eI(aI)) && AI.push(aI)
+     }
+ 
+     function iF(VV, GV) {
+       return `${VV}/${GV}`
+     }
+ 
+     function lF(VV) {
+       const GV = function(VV) {
+         return VV.map(((GV, FV) => {
+           const kV = VV[FV + 1];
+           return void 0 === kV ? GV.endMs : Math.min(GV.endMs, kV.startMs)
+         }))
+       }(VV);
+       return VV.map(((VV, FV) => ({
+         ...VV,
+         endMs: GV[FV]
+ ... (13 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31592-L31593` → after: `L1525-L1560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1525-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1525-L1560) · [Before (L31592-L31593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31592-L31593)

```diff
-       getMeshesByTags(II, LI) {
-         return this._getByTags(this.meshes, II, LI)
+       return null
+     }
+ 
+     function KF(VV, GV) {
+       return (GV - VV.startMs) / 1e3
+     }
+ 
+     function yF(VV) {
+       return Math.max(.4, .1 * VV)
+     }
+ 
+     function IF(VV) {
+       return Math.max(.0625, Math.min(16, VV))
+     }
+     class dF {
+       constructor(VV, GV, FV, kV, iV, lV, fV) {
+ ... (20 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31595-L31596` → after: `L1562-L1564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1562-L1564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1562-L1564) · [Before (L31595-L31596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31595-L31596)

```diff
-       getCamerasByTags(II, LI) {
-         return this._getByTags(this.cameras, II, LI)
+       failedAt(VV) {
+         const GV = fF(this.segments, VV);
+         return null !== GV && this.failed.has(GV.sequence)
```

#### 90. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31598-L31599` → after: `L1566-L1568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1566-L1568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1566-L1568) · [Before (L31598-L31599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31598-L31599)

```diff
-       getLightsByTags(II, LI) {
-         return this._getByTags(this.lights, II, LI)
+       replaceSegments(VV, GV) {
+         for (const FV of this.slots.values()) this.release(FV);
+         this.slots.clear(), this.failed.clear(), this.segments = lF(VV), this.segmentUrls.reset(this.segments), this.still = GV
```

#### 91. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31601-L31602` → after: `L1570-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1570-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1570-L1590) · [Before (L31601-L31602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31601-L31602)

```diff
-       getMaterialByTags(II, LI) {
-         return this._getByTags(this.materials, II, LI).concat(this._getByTags(this.multiMaterials, II, LI))
+       update(VV) {
+         var GV, FV;
+         this.segmentUrls.update(this.segments, VV, this.clock.speed);
+         const kV = fF(this.segments, VV),
+           iV = function(VV, GV) {
+             const FV = VV.find((VV => VV.startMs > GV));
+             return void 0 === FV ? null : FV.startMs - GV <= ("parts" in FV ? 15e3 : 8e3) ? FV : null
+           }(this.segments, VV);
+         this.evictExcept([kV, iV, null !== (GV = null === (FV = this.shown) || void 0 === FV ? void 0 : FV.segment) && void 0 !== GV ? GV : null]), null !== iV && this.getSlot(iV), this.showStill(null === kV ? function(VV, GV, FV) {
+           if (null === GV) return null;
+           const kV = VV.at(-1);
+           return void 0 === kV ? FV >= GV.atMs - 1e4 ? GV : null : FV >= kV.endMs && Math.abs(GV.atMs - kV.endMs) <= 1e4 ? GV : null
+         }(this.segments, this.still, VV) : null);
+         const lV = null === kV ? null : this.getSlot(kV);
+         if (null !== lV) {
+           this.sync(lV, KF(lV.segment, VV)), lV.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !lV.video.seeking && this.show(lV);
+ ... (5 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31604-L31605` → after: `L1592-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1592-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1592-L1606) · [Before (L31604-L31605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31604-L31605)

```diff
-       getTransformNodesByTags(II, LI) {
-         return this._getByTags(this.transformNodes, II, LI)
+       getSyncStats() {
+         const {
+           frames: VV,
+           sumAbsDriftMs: GV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: kV,
+           seeks: iV
+         } = this.stats;
+         return {
+           frames: VV,
+           meanAbsDriftMs: 0 === VV ? 0 : GV / VV,
+           maxAbsDriftMs: FV,
+           withinOneFrame: 0 === VV ? 1 : kV / VV,
+           seeks: iV
+         }
```

#### 93. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31607-L31611` → after: `L1608-L1615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1608-L1615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1608-L1615) · [Before (L31607-L31611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31607-L31611)

```diff
-       setRenderingOrder(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-         this._renderingManager.setRenderingOrder(II, LI, eI, AI)
+       resetSyncStats() {
+         this.stats = {
+           frames: 0,
+           sumAbsDriftMs: 0,
+           maxAbsDriftMs: 0,
+           withinOneFrame: 0,
+           seeks: 0
+         }
```

#### 94. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31613-L31616` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1617-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1617-L1618) · [Before (L31613-L31616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31613-L31616)

```diff
-       setRenderingAutoClearDepthStencil(II, LI) {
-         let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
-           AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         this._renderingManager.setRenderingAutoClearDepthStencil(II, LI, eI, AI)
+       noteClockJump() {
+         this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
```

#### 95. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31618-L31619` → after: `L1620-L1622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1620-L1622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1620-L1622) · [Before (L31618-L31619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31618-L31619)

```diff
-       getAutoClearDepthStencilSetup(II) {
-         return this._renderingManager.getAutoClearDepthStencilSetup(II)
+       destroy() {
+         for (const VV of this.slots.values()) this.release(VV);
+         this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
```

#### 96. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31621-L31622` → after: `L1624-L1708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1624-L1708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1624-L1708) · [Before (L31621-L31622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31621-L31622)

```diff
-       _forceBlockMaterialDirtyMechanism(II) {
-         this._blockMaterialDirtyMechanism = II
+       sync(VV, GV) {
+         const {
+           video: FV
+         } = VV;
+         if (FV.seeking) return;
+         const {
+           playing: kV,
+           speed: iV
+         } = this.clock, lV = kV && iV < 16, fV = function(VV) {
+           let {
+             targetS: GV,
+             currentS: FV,
+             playing: kV,
+             speed: iV,
+             frameDurationS: lV
+           } = VV;
+ ... (69 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31624-L31625` → after: `L1710-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1710-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1710-L1711) · [Before (L31624-L31625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31624-L31625)

```diff
-       get blockMaterialDirtyMechanism() {
-         return this._blockMaterialDirtyMechanism
+       playBlob(VV, GV) {
+         VV.objectUrl = URL.createObjectURL(GV), VV.video.src = VV.objectUrl
```

#### 98. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31627-L31628` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1713-L1714) · [Before (L31627-L31628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31627-L31628)

```diff
-       set blockMaterialDirtyMechanism(II) {
-         this._blockMaterialDirtyMechanism !== II && (this._blockMaterialDirtyMechanism = II, II || this.markAllMaterialsAsDirty(127))
+       markFailed(VV) {
+         this.failed.add(VV.sequence), this.onLoadFailed()
```

#### 99. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31630-L31632` → after: `L1716-L1720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1716-L1720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1716-L1720) · [Before (L31630-L31632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31630-L31632)

```diff
-       markAllMaterialsAsDirty(II, LI) {
-         if (!this._blockMaterialDirtyMechanism)
-           for (const eI of this.materials) LI && !LI(eI) || eI.deI(II)
+       showStill(VV) {
+         const GV = null !== VV && VV.url !== this.failedStillUrl ? VV : null;
+         null !== GV && this.stillImage.getAttribute("src") !== GV.url && (this.stillImage.src = GV.url);
+         const FV = null !== GV && this.stillImage.complete && this.stillImage.naturalWidth > 0;
+         FV !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", FV), this.stillShown = FV)
```

#### 100. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31634-L31638` → after: `L1722-L1724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1722-L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1722-L1724) · [Before (L31634-L31638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31634-L31638)

```diff
-       _loadFile(II, LI, eI, AI, XI, aI, KI) {
-         const SI = (0, gI.h)(II, LI, eI, AI ? this.offlineProvider : void 0, XI, aI, KI);
-         return this._activeRequests.push(SI), SI.onCompleteObservable.add((II => {
-           this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
-         })), SI
+       show(VV) {
+         var GV;
+         this.shown !== VV && (null === (GV = this.shown) || void 0 === GV || GV.video.classList.remove("brv-video-shown"), null === VV || void 0 === VV || VV.video.classList.add("brv-video-shown"), this.shown = VV)
```

#### 101. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31640-L31647` → after: `L1726-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1726-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1726-L1727) · [Before (L31640-L31647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31640-L31647)

```diff
-       async _loadFileAsync(II, LI, eI, AI, XI) {
-         return await new Promise(((aI, KI) => {
-           this._loadFile(II, (II => {
-             aI(II)
-           }), LI, eI, AI, ((II, LI) => {
-             KI(LI)
-           }), XI)
-         }))
+       evictExcept(VV) {
+         for (const [GV, FV] of this.slots) VV.includes(FV.segment) || (this.release(FV), this.slots.delete(GV))
```

#### 102. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31649-L31663` → after: `L1729-L1730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1729-L1730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1729-L1730) · [Before (L31649-L31663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31649-L31663)

```diff
-       async _loadDelayedFileAsync(II, LI, eI) {
-         this._delayedFileRequests || (this._delayedFileRequests = new Map);
-         const AI = `${II}|${LI?"binary":"string"}`;
-         let XI = this._delayedFileRequests.get(AI);
-         if (!XI) {
-           XI = LI ? this._loadFileAsync(II, void 0, eI, !0) : this._loadFileAsync(II, void 0, eI, !1);
-           const aI = XI;
-           (async () => {
-             try {
-               await aI
-             } catch {}
-             this._delayedFileRequests?.delete(AI)
-           })(), this._delayedFileRequests.set(AI, XI)
-         }
-         return await XI
+       release(VV) {
+         this.shown === VV && (this.shown = null), VV.abort.abort(), VV.video.pause(), VV.video.removeAttribute("src"), VV.video.load(), VV.video.remove(), null !== VV.objectUrl && URL.revokeObjectURL(VV.objectUrl)
```

#### 103. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31665-L31669` → after: `L1732-L1756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1732-L1756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1732-L1756) · [Before (L31665-L31669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31665-L31669)

```diff
-       _requestFile(II, LI, eI, AI, XI, aI, KI) {
-         const SI = (0, gI.q)(II, LI, eI, AI ? this.offlineProvider : void 0, XI, aI, KI);
-         return this._activeRequests.push(SI), SI.onCompleteObservable.add((II => {
-           this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
-         })), SI
+       watchFrames(VV) {
+         const {
+           video: GV
+         } = VV;
+         if ("function" !== typeof GV.requestVideoFrameCallback) return;
+         const FV = (kV, iV) => {
+           if (!this.slots.has(VV.segment.sequence)) return;
+           const lV = GV.ownerDocument.defaultView,
+             fV = null === lV ? 0 : lV.performance.timeOrigin - performance.timeOrigin,
+             KV = KF(VV.segment, this.clock.timeAtWall(iV.expectedDisplayTime + fV)),
+             yV = this.lastPresented,
+             IV = this.wallNowMs() - this.lastSeekWallMs > 1e3;
+           if (null !== yV && yV.slot === VV && IV && this.clock.playing && iV.mediaTime > yV.mediaTimeS) {
+             const VV = Math.abs(function(VV, GV, FV) {
+               return FV < VV ? 1e3 * (FV - VV) : 1e3 * Math.max(0, FV - GV)
+             }(yV.mediaTimeS, iV.mediaTime, yV.clockMediaTimeS));
+ ... (9 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31671-L31678` → after: `L1758-L1795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1758-L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1758-L1795) · [Before (L31671-L31678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31671-L31678)

```diff
-       async _requestFileAsync(II, LI, eI, AI, XI) {
-         return await new Promise(((aI, KI) => {
-           this._requestFile(II, (II => {
-             aI(II)
-           }), LI, eI, AI, (II => {
-             KI(II)
-           }), XI)
-         }))
+     }
+     const XF = 1 / 30,
+       MF = ["#noa-canvas", "#noa-container"];
+     class LF {
+       constructor(VV, GV) {
+         var FV, kV, iV, lV, fV, KV, yV, IV;
+         let dV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0,  … [truncated]
+           this.frame = requestAnimationFrame(this.PX);
+           const VV = performance.now();
+           this.applySkips();
+           const GV = this.clock.timeMs();
+           this.annotations.update(GV, this.clock.speed), this.videoLayer.update(GV), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(GV)) : this.domLayer.update(GV, this.clock.playing, VV);
+           const FV = this.getState();
+           (null === this.lastState || function(VV, GV) {
+             return Object.keys(VV).some((FV => "positionMs" === FV ? Math.floor(VV.positionMs / 1e3) !== Math.floor(GV.positionMs / 1e3) : VV[FV] !== GV[FV]))
+ ... (22 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31680-L31684` → after: `L1797-L1798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1797-L1798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1797-L1798) · [Before (L31680-L31684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31680-L31684)

```diff
-       _readFile(II, LI, eI, AI, XI) {
-         const aI = (0, gI.k)(II, LI, eI, AI, XI);
-         return this._activeRequests.push(aI), aI.onCompleteObservable.add((II => {
-           this._activeRequests.splice(this._activeRequests.indexOf(II), 1)
-         })), aI
+       get markers() {
+         return this.annotations.markers
```

#### 106. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31686-L31693` → after: `L1800-L1801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1800-L1801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1800-L1801) · [Before (L31686-L31693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31686-L31693)

```diff
-       async _readFileAsync(II, LI, eI) {
-         return await new Promise(((AI, XI) => {
-           this._readFile(II, (II => {
-             AI(II)
-           }), LI, eI, (II => {
-             XI(II)
-           }))
-         }))
+       get inactiveRanges() {
+         return this.annotations.inactiveRanges
```

#### 107. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31695-L31696` → after: `L1803-L1804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1803-L1804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1803-L1804) · [Before (L31695-L31696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31695-L31696)

```diff
-       getPerfCollector() {
-         throw (0, dI.j)("performanceViewerSceneExtension")
+       get videoGaps() {
+         return this.annotations.videoGaps
```

#### 108. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31698-L31699` → after: `L1806-L1807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1806-L1807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1806-L1807) · [Before (L31698-L31699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31698-L31699)

```diff
-       setActiveCameraByID(II) {
-         return this.setActiveCameraById(II)
+       get frames() {
+         return this.annotations.frames
```

#### 109. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31701-L31702` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1809-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1809-L1810) · [Before (L31701-L31702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31701-L31702)

```diff
-       getMaterialByID(II) {
-         return this.getMaterialById(II)
+       get input() {
+         return this.annotations.input
```

#### 110. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31704-L31705` → after: `L1812-L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1812-L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1812-L1815) · [Before (L31704-L31705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31704-L31705)

```diff
-       getLastMaterialByID(II) {
-         return this.getLastMaterialById(II)
+       subscribe(VV) {
+         return this.listeners.add(VV), VV(this.getState()), () => {
+           this.listeners.delete(VV)
+         }
```

#### 111. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31707-L31708` → after: `L1817-L1828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1817-L1828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1817-L1828) · [Before (L31707-L31708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31707-L31708)

```diff
-       getTextureByUniqueID(II) {
-         return this.getTextureByUniqueId(II)
+       getState() {
+         const VV = this.clock.timeMs();
+         return {
+           positionMs: this.timeline.toPosition(VV),
+           durationMs: this.timeline.durationMs,
+           playing: this.clock.playing,
+           speed: this.clock.speed,
+           skipInactive: this.skipInactive,
+           ended: this.ended,
+           notice: this.getNotice(VV),
+           telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
+         }
```

#### 112. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31710-L31711` → after: `L1830-L1831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1830-L1831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1830-L1831) · [Before (L31710-L31711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31710-L31711)

```diff
-       getCameraByID(II) {
-         return this.getCameraById(II)
+       getPositionMs() {
+         return this.timeline.toPosition(this.clock.timeMs())
```

#### 113. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31713-L31714` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1833-L1834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1833-L1834) · [Before (L31713-L31714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31713-L31714)

```diff
-       getCameraByUniqueID(II) {
-         return this.getCameraByUniqueId(II)
+       getSyncStats() {
+         return this.videoLayer.getSyncStats()
```

#### 114. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31716-L31717` → after: `L1836-L1837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1836-L1837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1836-L1837) · [Before (L31716-L31717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31716-L31717)

```diff
-       getBoneByID(II) {
-         return this.getBoneById(II)
+       resetSyncStats() {
+         this.videoLayer.resetSyncStats()
```

#### 115. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31719-L31720` → after: `L1839-L1840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1839-L1840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1839-L1840) · [Before (L31719-L31720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31719-L31720)

```diff
-       getLightByID(II) {
-         return this.getLightById(II)
+       play() {
+         this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
```

#### 116. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31722-L31723` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1842-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1842-L1843) · [Before (L31722-L31723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31722-L31723)

```diff
-       getLightByUniqueID(II) {
-         return this.getLightByUniqueId(II)
+       pause() {
+         this.clock.pause(), this.syncDom(), this.emit()
```

#### 117. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31725-L31726` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1845-L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1845-L1846) · [Before (L31725-L31726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31725-L31726)

```diff
-       getParticleSystemByID(II) {
-         return this.getParticleSystemById(II)
+       togglePlay() {
+         this.clock.playing ? this.pause() : this.play()
```

#### 118. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31728-L31729` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1848-L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1848-L1849) · [Before (L31728-L31729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31728-L31729)

```diff
-       getGeometryByID(II) {
-         return this.getGeometryById(II)
+       seekToPosition(VV) {
+         this.seekToTime(this.timeline.toTime(VV))
```

#### 119. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31731-L31732` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1851-L1852) · [Before (L31731-L31732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31731-L31732)

```diff
-       getMeshByID(II) {
-         return this.getMeshById(II)
+       seekBy(VV) {
+         this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + VV)
```

#### 120. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31734-L31735` → after: `L1854-L1855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1854-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1854-L1855) · [Before (L31734-L31735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31734-L31735)

```diff
-       getMeshByUniqueID(II) {
-         return this.getMeshByUniqueId(II)
+       stepFrame(VV) {
+         this.clock.pause(), this.seekBy(VV * XF * 1e3)
```

#### 121. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31737-L31738` → after: `L1857-L1859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1857-L1859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1857-L1859) · [Before (L31737-L31738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31737-L31738)

```diff
-       getLastMeshByID(II) {
-         return this.getLastMeshById(II)
+       setSpeed(VV) {
+         var GV;
+         this.clock.setSpeed(VV), null === (GV = this.domLayer) || void 0 === GV || GV.setSpeed(VV), this.emit()
```

#### 122. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31740-L31741` → after: `L1861-L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1861-L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1861-L1862) · [Before (L31740-L31741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31740-L31741)

```diff
-       getMeshesByID(II) {
-         return this.getMeshesById(II)
+       setSkipInactive(VV) {
+         this.skipInactive = VV, this.emit()
```

#### 123. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31743-L31744` → after: `L1864-L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1864-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1864-L1867) · [Before (L31743-L31744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31743-L31744)

```diff
-       getTransformNodeByID(II) {
-         return this.getTransformNodeById(II)
+       goToChapter(VV) {
+         const GV = this.clock.timeMs(),
+           FV = 1 === VV ? this.chapters.find((VV => VV.startMs > GV + 500)) : this.chapters.findLast((VV => VV.startMs < GV - 2e3));
+         void 0 !== FV && this.seekToTime(FV.startMs)
```

#### 124. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31746-L31747` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1869-L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1869-L1871) · [Before (L31746-L31747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31746-L31747)

```diff
-       getTransformNodeByUniqueID(II) {
-         return this.getTransformNodeByUniqueId(II)
+       destroy() {
+         var VV;
+         cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (VV = this.domLayer) || void 0 === VV || VV.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
```

#### 125. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31749-L31750` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1873-L1874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1873-L1874) · [Before (L31749-L31750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31749-L31750)

```diff
-       getTransformNodesByID(II) {
-         return this.getTransformNodesById(II)
+       getNotice(VV) {
+         return this.annotations.isHiddenAt(VV) ? "tabHidden" : this.videoLayer.failedAt(VV) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(VV) ? "videoGap" : null : "nothingToShow"
```

#### 126. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31752-L31753` → after: `L1876-L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1876-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1876-L1891) · [Before (L31752-L31753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31752-L31753)

```diff
-       getNodeByID(II) {
-         return this.getNodeById(II)
+       applySkips() {
+         var VV;
+         if (!this.clock.playing) return;
+         const GV = this.clock.timeMs(),
+           FV = this.timeline.nextPlayableTime(GV);
+         if (null === FV) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
+         const kV = this.skipInactive ? this.annotations.inactiveRanges.find((VV => FV >= VV.startMs && FV < VV.endMs - 500)) : void 0,
+           iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.endMs) && void 0 !== VV ? VV : FV;
+         iV !== GV && this.seekToTime(iV)
+       }
+       seekToTime(VV) {
+         this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, VV))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
+       }
+       syncDom() {
+         var VV;
+         null === (VV = this.domLayer) || void 0 === VV || VV.sync(this.clock.timeMs(), this.clock.playing)
```

#### 127. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31755-L31756` → after: `L1893-L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1893-L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1893-L1894) · [Before (L31755-L31756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31755-L31756)

```diff
-       getLastEntryByID(II) {
-         return this.getLastEntryById(II)
+       emit() {
+         this.emitState(this.getState())
```

#### 128. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31758-L31759` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1896-L1898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1896-L1898) · [Before (L31758-L31759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31758-L31759)

```diff
-       getLastSkeletonByID(II) {
-         return this.getLastSkeletonById(II)
+       emitState(VV) {
+         this.lastState = VV;
+         for (const GV of this.listeners) GV(VV)
```

#### 129. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31762-L31763` → after: `L1901-L1902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1901-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1901-L1902) · [Before (L31762-L31763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31762-L31763)

```diff
-     ae.FOGMODE_NONE = 0, ae.FOGMODE_EXP = 1, ae.FOGMODE_EXP2 = 2, ae.FOGMODE_LINEAR = 3, ae.MinDeltaTime = 1, ae.MaxDeltaTime = 1e3, ae._OriginalDefaultMaterialFactory = ae.DefaultMaterialFactory;
-     let Ke = !1;
+     const jF = 2500,
+       RF = 5;
```

#### 130. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31765-L31786` → after: `L1904-L1976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1904-L1976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1904-L1976) · [Before (L31765-L31786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31765-L31786)

```diff
-     function Se() {
-       Ke || (Ke = !0, (0, Le.c)("BABYLON.Scene", ae))
-     }(oI = ae.prototype).sortActiveAnimatables ?? (oI.sortActiveAnimatables = (0, dI.g)("Scene", "sortActiveAnimatables")), (IL = ae.prototype).beginWeightedAnimation ?? (IL.beginWeightedAnimation = (0, dI.g)("Scene", "beginWeightedAnimation")), (LL = ae.prototype).beginAnimation … [truncated]
-   },
-   43596: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => AI,
-       c: () => XI
-     });
-     class AI {}
-     AI.NAME_EFFECTLAYER = "EffectLayer", AI.NAME_LAYER = "Layer", AI.NAME_LENSFLARESYSTEM = "LensFlareSystem", AI.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", AI.NAME_PARTICLESYSTEM = "ParticleSystem", AI.NAME_GAMEPAD = "Gamepad", AI.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
-     class XI extends Array {
-       constructor(II) {
-         super(...II)
-       }
-       static Create() {
- ... (6 more removed lines; see GitHub link above)
+     function eF(VV) {
+       let {
+         label: GV,
+         held: FV,
+         wide: kV = !1
+       } = VV;
+       return (0, eV.jsx)("span", {
+         className: `brv-key${FV?" brv-key-held":""}${kV?" brv-key-wide":""}`,
+         children: GV
+       })
+     }
+     const gF = [{
+       action: "primary",
+       className: "brv-mouse-left"
+     }, {
+       action: "middle",
+ ... (57 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31788-L31791` → after: `L1978-L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1978-L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L1978-L2082) · [Before (L31788-L31791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31788-L31791)

```diff
-         this.splice(XI, 0, {
-           index: II,
-           component: LI,
-           action: eI.bind(LI)
+       }), [VV]), GV
+     }
+ 
+     function wF(VV) {
+       let {
+         controller: GV,
+         labels: FV
+       } = VV;
+       const {
+         bits: kV,
+         presses: iV
+       } = YF(GV), lV = VV => function(VV, GV) {
+         return 0 !== (VV & 1 << fV.indexOf(GV))
+       }(kV, VV);
+       return (0, eV.jsxs)("div", {
+         className: "brv-input",
+ ... (89 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L31793-L31796` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/334.js#L2084) · [Before (L31793-L31796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/334.js#L31793-L31796)

```diff
-       }
-       clear() {
-         this.length = 0
-       }
+       })
```
