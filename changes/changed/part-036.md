# Changed — Bundle Modifications Report (Part 036 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `36 / 199` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 035](part-035.md) · [Part 037 →](part-037.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L92-L115` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L196-L201) · [Before (L92-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L92-L115)

```diff
-       const LI = (0, KI.E)(),
-         eI = function(II, LI) {
-           return {
-             sampleCount: II.antiAliasing ? 4 : 1,
-             n: (0, KI.v)(II.pixelScale, LI),
-             pixelated: (0, KI.u)(II.pixelSmoothing)
-           }
-         }(XI.e.get("clientEscMenuOptions"), LI);
-       return eI.sampleCount > 1 && (0, fI.e)() && (eI.sampleCount = 1), eI.n = null !== (II = (0, fI.p)()) && void 0 !== II ? II : eI.n, AI.h.includes((0, uI.getSoftwareRenderer)()) && (eI.sampleCount = 1, eI.n = Math.max(eI.n, (0, KI.v)(yI.t.pixelScale, LI))), eI
-     }
-     let HI = null,
-       vI = null;
-     const cI = new Set;
-     let JI = null;
- 
-     function BI() {
- ... (8 more removed lines; see GitHub link above)
+       null === (VV = kV) || void 0 === VV || VV()
+     }
+   },
+   44152: (VV, GV, FV) => {
+     function kV(VV, GV) {
+       if (!Object.prototype.hasOwnProperty.call(VV, GV)) throw new TypeError("attempted to use private field on non-instance");
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L118-L455` → after: `L204-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L204-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/345.js#L204-L215) · [Before (L118-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/345.js#L118-L455)

```diff
- 
-     function pI(II) {
-       const LI = (0, KI.i)(),
-         [eI, AI] = hI().size(LI);
-       return (0, KI.g)(eI, AI, LI, II.n)
-     }
- 
-     function zI(II) {
-       var LI, eI, AI, XI;
-       const aI = (0, KI.i)(),
-         [fI, GI] = hI().size(aI);
-       if (fI <= 0 || GI <= 0) return null;
-       const uI = (0, KI.g)(fI, GI, aI, TI().n);
-       return (0, KI.d)(II, uI), II.style.left = `${null!==(LI=null===(eI=JI)||void 0===eI?void 0:eI.rect.left)&&void 0!==LI?LI:0}px`, II.style.top = `${null!==(AI=null===(XI=JI)||void 0===XI?void 0:XI.rect.top)&&void 0!==AI?AI:0}px`, (0, SI.wb)(II.style, JI), uI
-     }
- 
- ... (322 more removed lines; see GitHub link above)
+     FV.d(GV, {
+       e: () => kV
+     })
+   },
+   44155: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => iV
+     });
+     var kV = 0;
+ 
+     function iV(VV) {
+       return "__private_" + kV++ + "_" + VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L4-L96` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/346.js#L4) · [Before (L4-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/346.js#L4-L96)

```diff
-   44111: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI
-     });
-     var AI = eI(1800),
-       XI = eI(844);
- 
-     function aI() {
-       return Date.now() - performance.now()
-     }
-     class KI {
-       constructor() {
-         this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = aI(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null … [truncated]
-           for (const LI of II) this.viewChanges.push([LI.time, LI.isIntersecting]);
-           this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
-         }, this.onHeartbeat = () => {
- ... (77 more removed lines; see GitHub link above)
+   44293: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L99-L181` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/346.js#L7) · [Before (L99-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/346.js#L99-L181)

```diff
-       g: () => aI
-     });
-     let AI = Number.NEGATIVE_INFINITY;
- 
-     function XI() {
-       AI = performance.now()
-     }
- 
-     function aI(II, LI) {
-       return LI - AI <= II
-     }
-   },
-   44105: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => AI
-     });
- ... (67 more removed lines; see GitHub link above)
+       g: () => yV,
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L184-L197` → after: `L10-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L10-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/346.js#L10-L144) · [Before (L184-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/346.js#L184-L197)

```diff
-     let AI = null;
- 
-     function XI(II) {
-       AI = II
-     }
- 
-     function aI(II) {
-       AI === II && (AI = null)
-     }
- 
-     function KI() {
-       var II;
-       null === (II = AI) || void 0 === II || II()
-     }
+     var kV = FV(2653),
+       iV = FV(1692),
+       lV = FV(43966),
+       fV = FV(43970),
+       KV = FV(43980);
+     const yV = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(VV) {
+         const GV = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const kV of VV.tV) {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L199-L210` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/346.js#L146-L148) · [Before (L199-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/346.js#L199-L210)

```diff
-   44115: (II, LI, eI) => {
-     function AI(II, LI) {
-       if (!Object.prototype.hasOwnProperty.call(II, LI)) throw new TypeError("attempted to use private field on non-instance");
-       return II
-     }
-     eI.d(LI, {
-       e: () => AI
-     })
-   },
-   44121: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => XI
+   55260: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       packetTapSource: () => MV
```

#### 5. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L212-L215` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L150-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/346.js#L150-L274) · [Before (L212-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/346.js#L212-L215)

```diff
-     var AI = 0;
- 
-     function XI(II) {
-       return "__private_" + AI++ + "_" + II
+     var kV = FV(2674),
+       iV = FV(43945),
+       lV = FV(7847),
+       fV = FV(44293),
+       KV = FV(41823),
+       yV = FV(21),
+       IV = (FV(1837), FV(42346), FV(7861));
+ 
+     function dV(VV) {
+       const GV = VV.host(),
+         FV = [],
+         kV = [NaN, NaN, NaN];
+       let lV = Number.MAX_SAFE_INTEGER,
+         fV = !1;
+       if (null !== GV && void 0 !== GV && GV.isCoreRunning)
+         if (GV.api.readPosition(GV.api.localId, kV)) {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L4-L9) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L4-L8)

```diff
-   44271: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI,
-       c: () => fI,
-       d: () => uI
+   44347: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       iconPackKib: () => MV,
+       loadIconPack: () => yV,
+       packedBlockTexture: () => dV,
+       packedItemSprite: () => XV
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L10-L72` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L11-L15) · [Before (L10-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L10-L72)

```diff
-     var AI = eI(2538),
-       XI = eI(1570),
-       aI = eI(43921),
-       KI = eI(43926),
-       SI = eI(43942);
-     const fI = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(II) {
-         const LI = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const AI of II.jA) {
- ... (47 more removed lines; see GitHub link above)
+     let kV = null,
+       iV = null,
+       lV = null;
+     const fV = new Map,
+       KV = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L74-L80` → after: `L17-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L17-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L17-L43) · [Before (L74-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L74-L80)

```diff
-     function uI(II) {
-       return GI[II]
-     }
-     const yI = new XI.d;
- 
-     function TI(II) {
-       return yI.add(II)
+     function yV() {
+       const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return lV ??= (async () => {
+         const GV = await fetch(`${FV.p}${VV}`, {
+           priority: "low"
+         });
+         if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
+         const lV = await GV.blob(),
+           fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           KV = JSON.parse(await lV.slice(4, 4 + fV).text());
+         let yV = 4 + fV;
+         const IV = VV => {
+             const GV = new Map;
+             for (const [FV, kV] of VV) GV.set(FV, {
+               start: yV,
+               end: yV + kV
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L83-L156` → after: `L46-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L46-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L46-L56) · [Before (L83-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L83-L156)

```diff
-     function HI(II) {
-       yI.callEach(II, "a roster listener")
-     }(0, SI.n)(aI._, (II => {
-       const LI = (0, KI.c)(aI._, II);
-       if (void 0 === LI) return;
-       const eI = LI.jA.some((II => {
-           let {
-             QA: LI,
-             iA: eI
-           } = II;
-           return null !== eI && fI.has(LI) && fI.getName(LI) !== eI
-         })),
-         {
-           added: XI,
-           removed: SI,
-           settingChanges: GI
- ... (58 more removed lines; see GitHub link above)
+     function IV(VV, GV, FV) {
+       if (null === FV) return null;
+       const lV = `${VV}/${GV}`;
+       if (null === kV || null === iV) return KV.add(lV), FV;
+       const yV = fV.get(lV);
+       if (void 0 !== yV) return yV;
+       const IV = iV[VV].get(GV);
+       if (void 0 === IV || KV.has(lV)) return FV;
+       const dV = URL.createObjectURL(kV.slice(IV.start, IV.end, "image/png"));
+       return fV.set(lV, dV), dV
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L158-L191` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L58-L59) · [Before (L158-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L158-L191)

```diff
-     function uI(II) {
-       const LI = II.host(),
-         eI = [],
-         AI = [NaN, NaN, NaN];
-       let aI = Number.MAX_SAFE_INTEGER,
-         KI = !1;
-       if (null !== LI && void 0 !== LI && LI.isCoreRunning)
-         if (LI.api.readPosition(LI.api.localId, AI)) {
-           KI = LI.chunks.isLoaded(AI[0], AI[1], AI[2]);
-           const II = LI.api.apiView;
-           aI = Math.max(Math.abs(XI.u.localVel(II, 0, 0)), Math.abs(XI.u.localVel(II, 0, 1)), Math.abs(XI.u.localVel(II, 0, 2))), KI || eI.push("the player's chunk isn't stored")
-         } else eI.push("the local player hasn't spawned");
-       else eI.push("no game session");
-       const SI = II.header();
-       let uI = !0;
-       if (II.rendererBound()) {
- ... (18 more removed lines; see GitHub link above)
+     function dV(VV, GV) {
+       return IV("blocks", VV, GV)
```

#### 6. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L203-L274` → after: `L62-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L62-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/347.js#L62-L67) · [Before (L203-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/347.js#L203-L274)

```diff
-     function TI(II) {
-       const LI = () => {
-           const II = (0, SI.l)();
-           return null !== II && void 0 !== II && II.isCoreRunning ? II : null
-         },
-         eI = [0, 0, 0];
-       return {
-         loadState: () => {
-           const eI = uI({
-               host: SI.l,
-               ...II
-             }),
-             AI = LI(),
-             [aI, KI, fI] = eI.playerPosition;
-           let GI = 0;
-           if (AI && Number.isFinite(aI) && Number.isFinite(KI) && Number.isFinite(fI))
- ... (56 more removed lines; see GitHub link above)
+     function XV(VV, GV) {
+       return IV("items", VV, GV)
+     }
+ 
+     function MV() {
+       return null === kV ? 0 : Math.round(kV.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L4-L9)

```diff
-   44315: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       iconPackKib: () => TI,
-       loadIconPack: () => fI,
-       packedBlockTexture: () => uI,
-       packedItemSprite: () => yI
+   44526: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => ZG
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L11-L15` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L8-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L8-L26) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L11-L15)

```diff
-     let AI = null,
-       XI = null,
-       aI = null;
-     const KI = new Map,
-       SI = new Set;
+     var kV = FV(76),
+       iV = FV(89),
+       lV = FV(1414),
+       fV = FV.n(lV),
+       KV = FV(4500),
+       yV = FV(41970),
+       IV = FV(1565),
+       dV = FV(39069),
+       XV = FV(7080),
+       MV = FV(44528),
+       LV = FV(44458),
+       jV = FV(1979),
+       RV = FV(1878),
+       eV = FV(1897),
+       gV = FV(44531),
+       YV = FV(44450),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L17-L21` → after: `L28-L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L28-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L28-L1083) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L17-L21)

```diff
-     function fI() {
-       const II = "static/media/iconpack.9b4697e6c1340f86.bin";
-       return aI ??= (async () => {
-         const LI = await fetch(`${eI.p}${II}`, {
-           priority: "low"
+     function tV(VV, GV) {
+       return null !== GV && VV.achName.toLowerCase() === GV.toLowerCase()
+     }
+     var qV = FV(5580),
+       AV = FV(4973),
+       TV = FV(1472),
+       cV = FV(2235),
+       pV = FV(44537),
+       aV = FV(1444);
+ 
+     function BV(VV) {
+       let {
+         friends: GV,
+         achievementKey: FV,
+         companion: iV
+       } = VV;
+ ... (1040 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L23-L34` → after: `L1085-L1208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1085-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1085-L1208) · [Before (L23-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L23-L34)

```diff
-         if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
-         const aI = await LI.blob(),
-           KI = new DataView(await aI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           SI = JSON.parse(await aI.slice(4, 4 + KI).text());
-         let fI = 4 + KI;
-         const GI = II => {
-             const LI = new Map;
-             for (const [eI, AI] of II) LI.set(eI, {
-               start: fI,
-               end: fI + AI
-             }), fI += AI;
-             return LI
+         (0, kV.useEffect)((() => {
+           const GV = VV.current;
+           if (null === GV) return;
+           const FV = new AbortController,
+             {
+               signal: kV
+             } = FV;
+           return GV.addEventListener("scroll", (() => {
+             fV.current.lastScrollAt = performance.now()
+           }), {
+             passive: !0,
+             signal: kV
+           }), GV.addEventListener("pointercancel", (() => {
+             fV.current.swiped = !0
+           }), {
+             signal: kV
+ ... (108 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L36-L43` → after: `L1210-L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1210-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1210-L1224) · [Before (L36-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L36-L43)

```diff
-           uI = GI(SI.blocks),
-           yI = GI(SI.items);
-         if (fI !== aI.size) throw new Error(`its header lists ${fI} bytes of its ${aI.size}`);
-         return AI = aI, XI = {
-           blocks: uI,
-           items: yI
-         }, !0
-       })().catch((II => (aI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), aI
+           dragged: "showcase" === (null === iV || void 0 === iV ? void 0 : iV.from) && iV.index === VV,
+           target: null !== RV(VV),
+           over: fV === VV
+         }),
+         row: () => null === GV ? {} : {
+           [wG]: TG("row"),
+           onDragOver: VV => {
+             VV.stopPropagation(), KV(null)
+           },
+           onDrop: VV => {
+             VV.stopPropagation()
+           }
+         },
+         off: () => null === GV ? {} : eV("off")
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L46-L55` → after: `L1231-L1523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1231-L1523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1231-L1523) · [Before (L46-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L46-L55)

```diff
-     function GI(II, LI, eI) {
-       if (null === eI) return null;
-       const aI = `${II}/${LI}`;
-       if (null === AI || null === XI) return SI.add(aI), eI;
-       const fI = KI.get(aI);
-       if (void 0 !== fI) return fI;
-       const GI = XI[II].get(LI);
-       if (void 0 === GI || SI.has(aI)) return eI;
-       const uI = URL.createObjectURL(AI.slice(GI.start, GI.end, "image/png"));
-       return KI.set(aI, uI), uI
+     function rG(VV, GV) {
+       return GV.offsetHeight + (parseFloat(getComputedStyle(VV).rowGap) || 0)
+     }
+ 
+     function ZG(VV) {
+       let {
+         snapshot: GV,
+         context: FV,
+         openOnKey: lV = null,
+         tabsInMenuBar: jV
+       } = VV;
+       const {
+         t: RV
+       } = (0, IV.D)(), [eV, gV] = (0, kV.useState)(null), YV = (0, kV.useRef)(null), wV = (0, kV.useRef)(null), oV = (0, kV.useRef)(null), OV = (0, kV.useRef)(null), tV = (0, kV.useRef)(null), qV = (0, kV.useRef)(null), AV = (0, JV.p)(GV.shown.sets), TV = (0, kV.useMemo)((() => ( … [truncated]
+         const [FV, iV] = (0, kV.useState)(null), lV = GV && !1 !== FV, {
+           cabinet: fV,
+ ... (277 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L59` → after: `L1862-L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1862-L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1862-L1912) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L59)

```diff
-       return GI("blocks", II, LI)
+       let FV = 0;
+       for (const lV in VV.unlocks) {
+         var iV;
+         (null === (iV = (0, kV.n)(lV)) || void 0 === iV ? void 0 : iV.scope) === GV && FV++
+       }
+       return FV
+     }
+ 
+     function lV(VV) {
+       const {
+         creatorSet: GV
+       } = VV, FV = [];
+       if (GV) {
+         const {
+           scope: lV,
+           name: fV
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L63` → after: `L1916-L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1916-L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1916-L1922) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L63)

```diff
-       return GI("items", II, LI)
+       const FV = (0, kV.n)(GV);
+       if (!FV || !(0, kV.j)(FV.scope)) return null;
+       const [iV] = lV(VV), fV = null !== iV && void 0 !== iV && iV.current && iV.scope === FV.scope ? iV.achievements.find((VV => VV.key === GV)) : void 0;
+       return fV ? {
+         ...fV,
+         gameName: iV.name
+       } : null
```

#### 9. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L67` → after: `L1937-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L1937-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/348.js#L1937-L2202) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/348.js#L67)

```diff
-       return null === AI ? 0 : Math.round(AI.size / 1024)
+       const {
+         userContext: VV,
+         isUserContextUpdating: GV
+       } = (0, lV.e)(), [FV, yV] = (0, kV.useState)(null);
+       return (0, kV.useEffect)((() => {
+         if (GV) return;
+         let FV = !0;
+         return yV(null),
+           function(VV, GV) {
+             var FV;
+             if ((null === (FV = KV) || void 0 === FV ? void 0 : FV.userContext) === VV && GV - KV.requestedAtMs < fV) return KV.response;
+             const kV = iV.e.makeSocialApiRequest("/social/get-friends-achievements", VV, {}),
+               lV = {
+                 userContext: VV,
+                 response: kV,
+                 requestedAtMs: GV
+ ... (250 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L4-L6)

```diff
-   44465: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => iL
+   44549: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       AchievementsMenuBody: () => cV,
+       AchievementsTabLabel: () => oV,
+       AchievementsTabShown: () => AV,
+       default: () => tV
```

#### 2. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L8-L178` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L11-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L11-L34) · [Before (L8-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L8-L178)

```diff
-     var AI = eI(73),
-       XI = eI(97),
-       aI = eI(1309),
-       KI = eI.n(aI),
-       SI = eI(4335),
-       fI = eI(41970),
-       GI = eI(1438),
-       uI = eI(39005),
-       yI = eI(6877),
-       TI = eI(44467),
-       HI = eI(44418),
-       vI = eI(1853),
-       cI = eI(1745),
-       JI = eI(1771),
-       BI = eI(44469),
-       hI = eI(44401),
- ... (155 more removed lines; see GitHub link above)
+     FV(41924);
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(1422),
+       fV = FV(1565),
+       KV = FV(1996),
+       yV = FV(44411),
+       IV = FV(44403),
+       dV = FV(44526),
+       XV = FV(44531),
+       MV = FV(44489),
+       LV = FV(44537),
+       jV = FV(44506),
+       RV = FV(41979),
+       eV = FV(44556),
+       gV = FV(39062),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L183-L203` → after: `L39-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L39-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L39-L46) · [Before (L183-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L183-L203)

```diff
-       } = (0, GI.C)(), pI = (0, HI.C)(LI, aI), zI = (0, HI.x)(LI, pI), dI = null === pI.unlockedAt, CI = (0, iI.k)(TI, pI), wI = dI ? pI : LI.next, mI = null === wI || null === wI.countsIn || wI.hidden ? null : (0, iI.h)(TI, wI.countsIn, wI.scope, wI.countsInMaxPerMinute), UI = X … [truncated]
-         after: OI
-       } = (0, yI.g)(nI, "y", pI.key), ZI = (0, AI.useRef)(!0);
-       return (0, AI.useEffect)((() => {
-         var II;
-         null === aI || ZI.current || (null === (II = DI.current) || void 0 === II || II.focus());
-         ZI.current = !1
-       }), [aI]), (0, FI.jsxs)(VI.b, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         ref: nI,
-         className: KI()("AchievementCabinetDetail", (0, hI.e)(pI.difficulty), {
-           MoreBelow: OI
-         }),
-         children: [(0, FI.jsx)(vI.N, {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), {
+         claimable: yV
+       } = (0, IV.d)(), dV = (0, IV.e)(), XV = (0, RV.usePlayerAchievements)(dV ? null : jV.f), MV = (0, jV.i)("loaded" === XV.status ? XV.response : null, null), LV = dV ? yV.length : null !== (GV = null === (FV = MV.snapshot) || void 0 === FV ? void 0 : FV.claimable.length) && v … [truncated]
+       return (0, YV.jsxs)(YV.Fragment, {
+         children: [(0, YV.jsx)("span", {
+           className: kV,
+           children: (0, YV.jsx)("span", {
+             children: lV(iV ? "achievements:tabShort" : "achievements:tab")
```

#### 4. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L205-L260` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L48-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L48-L52) · [Before (L205-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L205-L260)

```diff
-         }), (0, FI.jsxs)("div", {
-           ref: DI,
-           className: "AchievementCabinetDetailHead",
-           tabIndex: -1,
-           children: [(0, FI.jsx)(MI.d, {
-             className: "AchievementCabinetDetailIcon",
-             scope: pI.scope,
-             id: pI.id,
-             locked: dI,
-             hidden: pI.hidden
-           }), (0, FI.jsxs)("div", {
-             className: "AchievementCabinetDetailHeading",
-             children: [(0, FI.jsx)("span", {
-               className: "AchievementCabinetDetailTitle",
-               children: (0, iI.C)(TI, pI)
-             }), (0, FI.jsxs)("span", {
- ... (40 more removed lines; see GitHub link above)
+         }), LV > 0 && (0, YV.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": lV("achievements:toClaim", {
+             count: LV.toLocaleString(eV)
```

#### 5. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L262-L356` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L54) · [Before (L262-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L262-L356)

```diff
-           children: [XI.claims && (0, FI.jsx)(BI.e, {
-             badge: LI,
-             claims: XI.claims,
-             className: "AchievementCabinetDetailAction",
-             failedClassName: "AchievementCabinetDetailActionFailed"
-           }), null !== LI.face.unlockedAt && XI.saveShowcase && (0, FI.jsx)(RI, {
-             badge: LI,
-             snapshot: eI,
-             save: XI.saveShowcase
-           })]
-         }), zI.length > 0 && (0, FI.jsx)("ol", {
-           className: "AchievementCabinetTiers",
-           children: zI.map((II => (0, FI.jsx)("li", {
-             children: (0, FI.jsx)(YI, {
-               view: II,
-               next: II === LI.next,
- ... (79 more removed lines; see GitHub link above)
+           children: LV > wV ? `${wV.toLocaleString(eV)}+` : LV.toLocaleString(eV)
```

#### 6. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L361-L380` → after: `L69-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L69-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L69-L93) · [Before (L361-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L361-L380)

```diff
-     function rI(II) {
-       let {
-         text: LI
-       } = II;
-       return (0, FI.jsx)(cI.c, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, FI.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: LI
-         }),
-         children: (0, FI.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
-           "aria-label": LI,
- ... (4 more removed lines; see GitHub link above)
+     function tV() {
+       const VV = (0, IV.d)(),
+         GV = !0 === VV.hidden;
+       (0, kV.useEffect)((() => {
+         GV && lV.f.openPage(iV.j.SETTINGS)
+       }), [GV]);
+       const FV = (0, IV.e)(),
+         fV = (0, LV.h)(),
+         [yV] = (0, kV.useState)(eV.f);
+       (0, kV.useEffect)((() => {
+         (0, KV.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, eV.c)()
+       }), []);
+       const dV = (0, RV.usePlayerAchievements)(FV ? null : jV.f),
+         XV = (0, jV.i)("loaded" === dV.status ? dV.response : null, jV.b);
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L386-L388` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L99) · [Before (L386-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L386-L388)

```diff
-         badge: LI,
-         snapshot: eI,
-         save: XI
+         failed: GV
```

#### 8. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L392-L534` → after: `L103-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L103-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L103-L112) · [Before (L392-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L392-L534)

```diff
-       } = (0, GI.C)(), [KI, SI] = (0, AI.useState)(!1), uI = (0, ZI.e)(), [yI, TI] = (0, AI.useState)(null), BI = II => (0, HI.c)(LI, II), hI = eI.showcase.some(BI), pI = !hI && eI.showcase.length >= fI.i;
-       return (0, FI.jsxs)(FI.Fragment, {
-         children: [(0, FI.jsx)(cI.c, {
-           tooltipInner: aI("achievements:showcaseFull"),
-           hideTooltip: !pI,
-           children: (0, FI.jsxs)(vI.W, {
-             className: "AchievementCabinetDetailAction",
-             active: hI,
-             disabled: pI || KI || uI,
-             onClick: () => {
-               const II = LI.face.key;
-               SI(!0), TI(null), XI(hI ? eI.showcase.filter((II => !BI(II))) : [...eI.showcase, II]).catch((LI => {
-                 console.warn("Couldn't save the achievement showcase", LI), TI(II)
-               })).finally((() => {
-                 SI(!1)
-               }))
- ... (127 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, YV.jsx)(gV.c, {
+         className: "AchievementsMenu",
+         children: (0, YV.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, YV.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: GV && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: FV("achievements:loadFailed")
```

#### 9. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L580-L662` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L115) · [Before (L580-L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L580-L662)

```diff
-         }), LI.map((II => {
-           var LI;
-           let {
-             set: fI,
-             badges: GI
-           } = II;
-           return (0, FI.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [fI && (0, FI.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, iI.x)(KI, fI.scope)
-             }), (0, FI.jsx)(VI.b, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: GI.map((II => {
- ... (67 more removed lines; see GitHub link above)
+         })
```

#### 10. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L668-L669` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L121) · [Before (L668-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L668-L669)

```diff
-         direction: LI,
-         onClick: eI
+         children: GV
```

#### 11. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L672-L684` → after: `L124-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L124-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L124-L127) · [Before (L672-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L672-L684)

```diff
-         t: AI
-       } = (0, GI.C)();
-       return (0, FI.jsx)("button", {
-         type: "button",
-         className: KI()("AchievementSetPickerArrow", LI < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": AI(LI < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: II => {
-           eI(LI, II.currentTarget)
-         },
-         children: (0, FI.jsx)(JI.d, {
-           name: LI < 0 ? "caret-left" : "caret-right"
-         })
+         hidden: FV
+       } = (0, IV.d)();
+       return !0 === FV ? null : (0, YV.jsx)(YV.Fragment, {
+         children: GV
```

#### 12. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L687-L1232` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L130-L131) · [Before (L687-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L687-L1232)

```diff
-     var AL = eI(44477);
-     const XL = "Held";
- 
-     function aL(II) {
-       return II.classList.contains(XL)
-     }
- 
-     function KL(II) {
-       II.classList.remove(XL), II.style.flexBasis = ""
-     }
- 
-     function SL(II, LI, eI) {
-       const AI = function(II, LI, eI) {
-         const AI = II.scrollHeight - LI.offsetHeight - eI;
-         return II.scrollTop + II.clientHeight - AI
-       }(II, LI, eI);
- ... (530 more removed lines; see GitHub link above)
+     async function TV(VV) {
+       if (!yV.achievementClientState.setShowcase(VV)) throw new Error("The showcase request wasn't sent")
```

#### 13. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1238` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L137-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L137-L140) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1238)

```diff
-         context: eI,
+         canChange: FV,
+         saveShowcase: kV = (FV ? TV : null),
+         claims: iV = (FV ? OV : null),
+         friends: lV,
```

#### 14. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1240` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L142) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1240)

```diff
-         tabsInMenuBar: vI
+         tabsInMenuBar: yV = !0
```

#### 15. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1244-L1417` → after: `L146-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L146-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L146-L155) · [Before (L1244-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1244-L1417)

```diff
-       } = (0, GI.C)(), [JI, BI] = (0, AI.useState)(null), hI = (0, AI.useRef)(null), pI = (0, AI.useRef)(null), zI = (0, AI.useRef)(null), dI = (0, AI.useRef)(null), CI = (0, AI.useRef)(null), wI = (0, AI.useRef)(null), mI = (0, NI.r)(LI.shown.sets), UI = (0, AI.useMemo)((() => ( … [truncated]
-         const [eI, XI] = (0, AI.useState)(null), aI = LI && !1 !== eI, {
-           cabinet: KI,
-           column: SI,
-           showcase: fI,
-           shelves: GI
-         } = II;
-         (0, AI.useLayoutEffect)((() => {
-           const II = KI.current,
-             LI = SI.current,
-             eI = fI.current;
-           if (null === II || null === LI || null === eI) return;
-           const AI = () => {
-             const AI = window.matchMedia(ML).matches ? II.clientHeight * NL : 0;
-             XI(LI.clientHeight - AI - QL(LI, eI) >= ZL)
-           };
- ... (158 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), jV = {
+         claims: iV,
+         saveShowcase: kV,
+         rarities: (0, IV.c)(),
+         friends: lV
+       };
+       return (0, YV.jsx)(gV.c, {
+         className: "AchievementsMenu",
+         children: (0, YV.jsxs)("div", {
+           className: "AchievementsMenuInner",
```

#### 16. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1419-L1476` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L157-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L157-L171) · [Before (L1419-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1419-L1476)

```diff
-             ...QI.off(),
-             ref: zI,
-             className: "AchievementCabinetShelvesColumn",
-             children: [lI && TL, (0, FI.jsx)("div", {
-               ...GL.scrollerProps,
-               onScroll: () => {
-                 eL.onShelvesScroll(), GL.scrollerProps.onScroll()
-               },
-               ref: hI,
-               className: KI()("AchievementCabinetShelves", {
-                 MoreBelow: DI
-               }),
-               children: (0, FI.jsxs)("div", {
-                 ref: pI,
-                 className: "AchievementCabinetShelvesInner",
-                 children: [vI && (0, FI.jsx)(uI.e, {
- ... (42 more removed lines; see GitHub link above)
+             className: "AchievementsMenuHeader",
+             children: [(0, YV.jsx)(MV.d, {
+               level: GV.level,
+               wide: !0
+             }), iV && (0, YV.jsx)(XV.b, {
+               snapshot: GV,
+               claims: iV,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !GV.hasRecord && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: LV("achievements:noRecordYet")
+             }), !FV && 0 === GV.claimable.length && GV.unclaimed.length > 0 && (0, YV.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: LV("achievements:readOnly")
```

#### 17. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1478-L1479` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L173) · [Before (L1478-L1479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1478-L1479)

```diff
-           }), KL && (0, FI.jsx)(EI, {
-             badge: KL,
+           }), (0, YV.jsx)(dV.b, {
```

#### 18. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1482-L1770` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L176-L177) · [Before (L1482-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1482-L1770)

```diff
-             shownKey: (null === rI || void 0 === rI ? void 0 : rI.badgeKey) === KL.key ? rI.tierKey : null,
-             onShowTier: II => {
-               RI({
-                 badgeKey: KL.key,
-                 tierKey: II
-               })
-             },
-             onClose: () => {
-               eL.closing(), tI(!1)
-             },
-             nowMs: mI
-           }, KL.key)]
-         })]
-       })
-     }
-   },
- ... (273 more removed lines; see GitHub link above)
+             openOnKey: KV,
+             tabsInMenuBar: yV
```

#### 19. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1772` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L179) · [Before (L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1772)

```diff
-         })]
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1776-L1811` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L183) · [Before (L1776-L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1776-L1811)

```diff
-   44444: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => fI
-     });
-     const AI = 64;
-     var XI = eI(1905),
-       aI = eI(1374),
-       KI = eI(5236),
-       SI = eI(41975);
-     async function fI(II) {
-       const LI = await aI.userContextManager.getCurrentUserContext(),
-         eI = [];
-       try {
-         for (let aI = 0; aI < II.length; aI += AI) {
-           const SI = {
-               achKeys: II.slice(aI, aI + AI)
- ... (20 more removed lines; see GitHub link above)
+   44556: (VV, GV, FV) => {
```

#### 21. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1814-L1856` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L186) · [Before (L1814-L1856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1814-L1856)

```diff
-       e: () => uI
-     });
-     var AI = eI(73),
-       XI = eI(1905),
-       aI = eI(1374),
-       KI = eI(41975);
-     let SI = 0;
-     const fI = new Set;
- 
-     function GI(II) {
-       SI = II;
-       for (const LI of fI) LI()
-     }
- 
-     function uI() {
-       const [II, LI] = (0, AI.useState)(SI > 0);
- ... (27 more removed lines; see GitHub link above)
+       f: () => fV,
```

#### 22. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1859-L1933` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L189) · [Before (L1859-L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1859-L1933)

```diff
-     var AI = eI(4328);
- 
-     function XI(II, LI) {
-       let eI = 0;
-       for (const aI in II.unlocks) {
-         var XI;
-         (null === (XI = (0, AI.l)(aI)) || void 0 === XI ? void 0 : XI.scope) === LI && eI++
-       }
-       return eI
-     }
- 
-     function aI(II) {
-       const {
-         creatorSet: LI
-       } = II, eI = [];
-       if (LI) {
- ... (59 more removed lines; see GitHub link above)
+     const kV = 5e3;
```

#### 23. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1936-L1992` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L192) · [Before (L1936-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1936-L1992)

```diff
-     function fI() {
-       const {
-         userContext: II,
-         isUserContextUpdating: LI
-       } = (0, aI.d)(), [eI, fI] = (0, AI.useState)(null);
-       return (0, AI.useEffect)((() => {
-         if (LI) return;
-         let eI = !0;
-         return fI(null),
-           function(II, LI) {
-             var eI;
-             if ((null === (eI = SI) || void 0 === eI ? void 0 : eI.userContext) === II && LI - SI.requestedAtMs < KI) return SI.response;
-             const AI = XI.b.makeSocialApiRequest("/social/get-friends-achievements", II, {}),
-               aI = {
-                 userContext: II,
-                 response: AI,
- ... (41 more removed lines; see GitHub link above)
+     function lV(VV) {
```

#### 24. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L1994-L2089` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L194-L195) · [Before (L1994-L2089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L1994-L2089)

```diff
-         achAll: !0
-       };
- 
-     function TI(II, LI) {
-       const [eI, KI] = (0, AI.useState)(null), SI = (0, AI.useRef)(II);
-       (0, AI.useEffect)((() => {
-         SI.current = II
-       }), [II]);
-       const uI = (0, GI.b)(),
-         yI = (0, AI.useMemo)((() => {
-           var LI;
-           if (null === II || void 0 === II || !II.achView || !II.achAll) return null;
-           const AI = (null === eI || void 0 === eI ? void 0 : eI.over) === II ? eI : null,
-             KI = null === (LI = II.achOwnClaimable) || void 0 === LI ? void 0 : LI.filter((II => !(null !== AI && void 0 !== AI && AI.claimed.includes(II))));
-           let SI;
-           if (KI && II.achOwnAll) SI = function(II, LI, eI, AI) {
- ... (80 more removed lines; see GitHub link above)
+         key: VV,
+         atMs: performance.now()
```

#### 25. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2102-L2105` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L200) · [Before (L2102-L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L2102-L2105)

```diff
-       const [II, LI] = (0, AI.useState)(aI.r);
-       return (0, AI.useEffect)((() => (0, XI.d)((() => {
-         LI((0, aI.r)())
-       }))), []), II
+       return iV && performance.now() - iV.atMs < kV ? iV.key : null
```

#### 26. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L2114-L2202` → after: `L203-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/349.js#L203-L204) · [Before (L2114-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/349.js#L2114-L2202)

```diff
-     function XI(II) {
-       let {
-         pages: LI,
-         bodyRef: eI,
-         innerRef: XI,
-         tabsRef: aI,
-         mountedCount: KI,
-         lastMounted: SI,
-         placeFocused: fI
-       } = II;
-       const GI = (0, AI.useRef)(new Map),
-         [uI, yI] = (0, AI.useState)(null),
-         TI = (0, AI.useRef)(uI),
-         HI = (0, AI.useRef)(0),
-         [vI, cI] = (0, AI.useState)(LI[0]),
-         JI = null !== uI && void 0 !== uI ? uI : LI.includes(vI) ? vI : LI[0],
- ... (73 more removed lines; see GitHub link above)
+     function KV() {
+       iV = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   44486: (II, LI, eI) => {
+   44564: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L6) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       AchievementsMenuBody: () => sI,
-       AchievementsTabLabel: () => zI,
-       AchievementsTabShown: () => mI,
-       default: () => CI
+       BloxdInformation: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L8-L16) · [Before (L11-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L11-L28)

```diff
-     eI(41922);
-     var AI = eI(73),
-       XI = eI(435),
-       aI = eI(1315),
-       KI = eI(1438),
-       SI = eI(1887),
-       fI = eI(44371),
-       GI = eI(44369),
-       uI = eI(44465),
-       yI = eI(44469),
-       TI = eI(44438),
-       HI = eI(44471),
-       vI = eI(44448),
-       cI = eI(41975),
-       JI = eI(44491),
-       BI = eI(39001),
- ... (2 more removed lines; see GitHub link above)
+     var kV = FV(1565),
+       iV = FV(76),
+       lV = FV(116),
+       fV = FV(1979),
+       KV = FV(862),
+       yV = FV(1897),
+       IV = FV(1444);
+     const dV = (0, iV.lazy)((() => Promise.all([FV.e(191), FV.e(706)]).then((() => FV(10293))))),
+       XV = (0, iV.lazy)((() => FV.e(194).then((() => FV(10310)))));
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L30-L46` → after: `L18-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L18-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L18-L39) · [Before (L30-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L30-L46)

```diff
-     function zI(II) {
-       var LI, eI;
-       let {
-         nameClassName: AI,
-         short: XI = !1
-       } = II;
-       const {
-         t: aI,
-         selectedLanguage: SI
-       } = (0, KI.C)(), {
-         claimable: fI
-       } = (0, GI.f)(), uI = (0, GI.g)(), yI = (0, cI.usePlayerAchievements)(uI ? null : vI.g), TI = (0, vI.h)("loaded" === yI.status ? yI.response : null, null), HI = uI ? fI.length : null !== (LI = null === (eI = TI.snapshot) || void 0 === eI ? void 0 : eI.claimable.length) && v … [truncated]
-       return (0, hI.jsxs)(hI.Fragment, {
-         children: [(0, hI.jsx)("span", {
-           className: AI,
-           children: (0, hI.jsx)("span", {
- ... (1 more removed lines; see GitHub link above)
+     function MV() {
+       return (0, IV.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, IV.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, IV.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, IV.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, IV.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, IV.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L48-L54` → after: `L41-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L41-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L41-L78) · [Before (L48-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L48-L54)

```diff
-         }), HI > 0 && (0, hI.jsx)("span", {
-           className: "AchievementsTabCount",
-           role: "img",
-           "aria-label": aI("achievements:toClaim", {
-             count: HI.toLocaleString(JI)
-           }),
-           children: HI > pI ? `${pI.toLocaleString(JI)}+` : HI.toLocaleString(JI)
+         }), (0, IV.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, IV.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, IV.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, IV.jsx)("p", {
+           children: (0, IV.jsx)("b", {
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L103-L112` → after: `L86-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L86-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L86-L141) · [Before (L103-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L103-L112)

```diff
-       } = (0, KI.C)();
-       return (0, hI.jsx)(BI.b, {
-         className: "AchievementsMenu",
-         children: (0, hI.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, hI.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: LI && (0, hI.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: eI("achievements:loadFailed")
+       } = (0, kV.D)(), [GV, FV] = (0, iV.useState)("partnersAndCredits"), LV = {
+         partnersAndCredits: {
+           title: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits"),
+           content: (0, IV.jsxs)(IV.Fragment, {
+             children: [(0, IV.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: lV.featureFlags.usePartnerLinks ? VV("homePage:partnersAndCredits") : VV("homePage:credits")
+             }), lV.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: VV("homePage:bloxdIngameRules"),
+           content: (0, IV.jsxs)(IV.Fragment, {
+             children: [(0, IV.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: VV("homePage:bloxdIngameRules")
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L114-L115` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L143-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/350.js#L143-L150) · [Before (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/350.js#L114-L115)

```diff
-           })
-         })
+           })]
+         }), (0, IV.jsx)("div", {
+           className: "BloxdInformationContentWrapper",
+           children: LV[GV].content
+         }), (0, IV.jsxs)("div", {
+           className: "BloxdInformationText",
+           children: ["SiteUsed: ", KV.siteUsed, " | SubSiteUsed: ", KV.subsiteUsed]
+         })]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   44497: (II, LI, eI) => {
+   44568: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/351.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/351.js#L6)

```diff
-       BloxdInformation: () => HI
+       blankPhotoCode: () => yV,
+       reportBlankPhoto: () => IV
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L16` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/351.js#L9-L13) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/351.js#L8-L16)

```diff
-     var AI = eI(1438),
-       XI = eI(73),
-       aI = eI(121),
-       KI = eI(1853),
-       SI = eI(813),
-       fI = eI(1771),
-       GI = eI(1336);
-     const uI = (0, XI.lazy)((() => Promise.all([eI.e(190), eI.e(707)]).then((() => eI(10024))))),
-       yI = (0, XI.lazy)((() => eI.e(193).then((() => eI(10036)))));
+     var kV = FV(2461),
+       iV = FV(1695),
+       lV = FV(116),
+       fV = FV(997),
+       KV = FV(6889);
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L18-L80` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/351.js#L15-L16) · [Before (L18-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/351.js#L18-L80)

```diff
-     function TI() {
-       return (0, GI.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, GI.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, GI.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, GI.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, GI.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, GI.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function yV(VV, GV, FV, kV, iV) {
+       return `${VV}-${GV}-${null===FV?"noloss":FV>=kV?"loss_photo":`loss_${(0,KV.j)(kV-FV)}`}-${iV}`
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L83-L151` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/351.js#L19-L24) · [Before (L83-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/351.js#L83-L151)

```diff
-     function HI() {
-       const {
-         t: II
-       } = (0, AI.C)(), [LI, eI] = (0, XI.useState)("partnersAndCredits"), HI = {
-         partnersAndCredits: {
-           title: aI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits"),
-           content: (0, GI.jsxs)(GI.Fragment, {
-             children: [(0, GI.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: aI.featureFlags.usePartnerLinks ? II("homePage:partnersAndCredits") : II("homePage:credits")
-             }), aI.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: II("homePage:bloxdIngameRules"),
-           content: (0, GI.jsxs)(GI.Fragment, {
- ... (53 more removed lines; see GitHub link above)
+     function IV(VV, GV, FV, KV) {
+       var IV, dV;
+       const XV = (0, lV.getOperatingSystem)(),
+         MV = "ios" === XV ? `ios_${(0,fV.e)()}` : XV,
+         LV = yV(null !== (IV = null === (dV = (0, iV.jb)().gameRender()) || void 0 === dV ? void 0 : dV.renderer) && void 0 !== IV ? IV : "unknown", MV, KV, FV, GV);
+       (0, kV.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${VV} times on ${(0,lV.getBrowserName)()}, then ${GV}`), LV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   44502: (II, LI, eI) => {
+   45202: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/352.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/352.js#L6-L7)

```diff
-       blankPhotoCode: () => fI,
-       reportBlankPhoto: () => GI
+       RESET_AFTER_PICK_MS: () => tV,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => RV,
+       chromiumMajorOf: () => YV,
+       pageGpuClass: () => wV,
+       resetStaleWebGpuOff: () => OV,
+       scheduleWebGpuOffReset: () => AV,
+       webGpuOffResetSkip: () => gV
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L13` → after: `L14-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L14-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/352.js#L14-L41) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/352.js#L9-L13)

```diff
-     var AI = eI(2337),
-       XI = eI(1576),
-       aI = eI(121),
-       KI = eI(946),
-       SI = eI(6705);
+     var kV = FV(481),
+       iV = FV(2316),
+       lV = FV(983),
+       fV = FV(116),
+       KV = FV(862),
+       yV = FV(829),
+       IV = FV(831),
+       dV = FV(36),
+       XV = FV(817),
+       MV = FV(1072),
+       LV = FV(1066),
+       jV = FV(41648);
+     const RV = {
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L16` → after: `L43-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L43-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/352.js#L43-L69) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/352.js#L15-L16)

```diff
-     function fI(II, LI, eI, AI, XI) {
-       return `${II}-${LI}-${null===eI?"noloss":eI>=AI?"loss_photo":`loss_${(0,SI.f)(AI-eI)}`}-${XI}`
+     function gV(VV) {
+       if (VV.override()) return "override";
+       if (VV.heldBack()) return "webgl_holdback";
+       const GV = VV.os();
+       if ("ios" === GV) return "ios";
+       if ("windows" === GV) {
+         const GV = VV.chromiumMajor();
+         if (null !== GV && GV <= eV) return "win_old_chromium"
+       }
+       if (!0 === VV.stored(XV.Q)) return "intel_gen9";
+       const FV = VV.stored(XV.R);
+       if (!0 === FV || VV.oldIntelSeen()) return "old_intel";
+       const kV = VV.stored(XV.N);
+       if ("string" === typeof kV || !0 === kV) return "gpu_class_verdict";
+       if (!0 === VV.stored(XV.U)) return "webgl_family";
+       const iV = VV.gpuClass();
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L19-L24` → after: `L72-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L72-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/352.js#L72-L154) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/352.js#L19-L24)

```diff
-     function GI(II, LI, eI, SI) {
-       var GI, uI;
-       const yI = (0, aI.getOperatingSystem)(),
-         TI = "ios" === yI ? `ios_${(0,KI.e)()}` : yI,
-         HI = fI(null !== (GI = null === (uI = (0, XI.lb)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== GI ? GI : "unknown", TI, SI, eI, LI);
-       (0, AI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,aI.getBrowserName)()}, then ${LI}`), HI)
+     function YV(VV, GV) {
+       const FV = null === GV || void 0 === GV ? void 0 : GV.find((VV => {
+         let {
+           brand: GV
+         } = VV;
+         return "Chromium" === GV
+       }));
+       if (void 0 !== FV) {
+         const VV = Number.parseInt(FV.version, 10);
+         return Number.isFinite(VV) ? VV : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(VV)) return null;
+       const kV = /\bChrome\/(\d+)/.exec(VV);
+       return null === kV ? null : Number.parseInt(kV[1], 10)
+     }
+ 
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   45149: (II, LI, eI) => {
+   54048: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/353.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/353.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => CI,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => cI,
-       chromiumMajorOf: () => hI,
-       pageGpuClass: () => pI,
-       resetStaleWebGpuOff: () => dI,
-       scheduleWebGpuOffReset: () => mI,
-       webGpuOffResetSkip: () => BI
+       default: () => kV
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L27-L154` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/353.js#L9-L63) · [Before (L27-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/353.js#L27-L154)

```diff
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         uu: "skip:gpu_class",
-         windows_intel_unprobed: "skip:windows_intel_unprobed",
-         windows_qualcomm: "skip:windows_qualcomm",
-         vega_igpu: "skip:vega_igpu",
-         unread: "skip:unread"
-       },
-       JI = 134;
- 
- ... (112 more removed lines; see GitHub link above)
+       welcome: FV.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: FV.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: FV.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: FV.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: FV.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: FV.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: FV.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: FV.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: FV.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: FV.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: FV.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: FV.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: FV.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: FV.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: FV.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: FV.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/354.js#L4)

```diff
-   54278: (II, LI, eI) => {
+   54398: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/354.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/354.js#L6)

```diff
-       default: () => AI
+       harnessPackFiles: () => fV,
+       harnessPresetPack: () => KV
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L9-L63` → after: `L17-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L17-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/354.js#L17-L67) · [Before (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/354.js#L9-L63)

```diff
-       welcome: eI.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: eI.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: eI.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: eI.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: eI.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: eI.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: eI.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: eI.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: eI.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: eI.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: eI.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: eI.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: eI.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: eI.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: eI.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: eI.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+       water: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       sway: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       crack: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+       vivid: () => iV(Promise.resolve().then((function() {
+         var VV = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw VV.code = "MODULE_NOT_FOUND", VV
+       }))),
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   54614: (II, LI, eI) => {
+   54406: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/355.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       harnessPackFiles: () => KI,
-       harnessPresetPack: () => SI
+       checkShaderPackPreset: () => iV,
+       parseShaderPack: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L52` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/355.js#L9) · [Before (L9-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/355.js#L9-L52)

```diff
-     const AI = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function XI(II) {
-       return [{
-         path: "pack.wgsl",
-         source: (await II).default
-       }]
-     }
-     const aI = {
-       water: () => XI(Promise.resolve().then((function() {
-         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw II.code = "MODULE_NOT_FOUND", II
-       }))),
-       sway: () => XI(Promise.resolve().then((function() {
-         var II = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw II.code = "MODULE_NOT_FOUND", II
-       }))),
- ... (28 more removed lines; see GitHub link above)
+     var kV = FV(5841);
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L55-L58` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/355.js#L12-L15) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/355.js#L55-L58)

```diff
-       return "swizzle" === II ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: AI
-       }]) : aI[II]()
+       if (!VV.has("shaderPackPreset")) return;
+       if (null === (0, kV.s)(VV)) throw new Error(`Unknown shaderPackPreset "${VV.get("shaderPackPreset")}" - use ${kV.b.join(", ")}`);
+       const GV = (0, kV.k)(VV);
+       if (void 0 !== GV) throw new Error(`shaderPackPreset= runs its own pack: drop ${GV}`)
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L60-L67` → after: `L17-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L17-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/355.js#L17-L35) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/355.js#L60-L67)

```diff
-     async function SI() {
-       const [{
-         checkShaderPackPreset: II
-       }, {
-         loadShaderPackPreset: LI,
-         toStoredPreset: AI
-       }] = await Promise.all([eI.e(356).then((() => eI(54616))), eI.e(197).then((() => eI(10140)))]);
-       return II(new URLSearchParams(location.search)), AI(await LI("low"), null, "low")
+ 
+     function lV(VV) {
+       var GV;
+       const FV = VV.get("shaderPackUrl"),
+         iV = null !== (GV = VV.get("shaderPackMode")) && void 0 !== GV ? GV : "strict";
+       if (null === FV) {
+         if (VV.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
+       }
+       if ("lite" !== VV.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (! function(VV) {
+           return "strict" === VV || "allow" === VV
+         }(iV)) throw new Error(`Unknown shaderPackMode "${iV}" - use strict or allow`);
+       const lV = (0, kV.n)(VV);
+       if (void 0 !== lV) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${lV.trim()}`);
+       return {
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   54616: (II, LI, eI) => {
+   54445: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L6-L7)

```diff
-       checkShaderPackPreset: () => XI,
-       parseShaderPack: () => aI
+       default: () => kk
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L9` → after: `L8-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L8-L458) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L9)

```diff
-     var AI = eI(5700);
+     var kV = FV(54454),
+       iV = FV(54494),
+       lV = FV(54498),
+       fV = FV(76),
+       KV = FV(89),
+       yV = FV(54516),
+       IV = FV(54522),
+       dV = FV(7818),
+       XV = FV(54524),
+       MV = FV(2605),
+       LV = FV(54531),
+       jV = FV(54545),
+       RV = FV.n(jV),
+       eV = FV(54504),
+       gV = FV(54512),
+       YV = FV(1988),
+ ... (435 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L12-L15` → after: `L461-L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L461-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L461-L474) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L12-L15)

```diff
-       if (!II.has("shaderPackPreset")) return;
-       if (null === (0, AI.l)(II)) throw new Error(`Unknown shaderPackPreset "${II.get("shaderPackPreset")}" - use ${AI.b.join(", ")}`);
-       const LI = (0, AI.g)(II);
-       if (void 0 !== LI) throw new Error(`shaderPackPreset= runs its own pack: drop ${LI}`)
+       var GV;
+       return JSON.stringify(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.map((VV => {
+         let {
+           callback: GV,
+           state: FV,
+           runs: kV,
+           errors: iV,
+           ms: lV,
+           fresh: fV,
+           perSecond: KV,
+           agoMs: yV
+         } = VV;
+         return [GV, FV, kV, iV, jG(lV), fV, LG(KV), null === yV ? null : RG(yV)]
+       }))) && void 0 !== GV ? GV : null)
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L20-L24` → after: `L479-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L479-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L479-L628) · [Before (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L20-L24)

```diff
-       const eI = II.get("shaderPackUrl"),
-         XI = null !== (LI = II.get("shaderPackMode")) && void 0 !== LI ? LI : "strict";
-       if (null === eI) {
-         if (II.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
+       let {
+         source: FV,
+         now: kV
+       } = VV;
+       const {
+         activity: iV,
+         runs: lV
+       } = FV.getState();
+       return null === iV || "notStarted" === (null === (GV = (0, IG.h)(lV)) || void 0 === GV ? void 0 : GV.verdict) ? null : function(VV, GV) {
+         const FV = Math.max(1, VV.windowMs / 1e3);
+         return VV.callbacks.filter((VV => {
+           let {
+             callback: GV
+           } = VV;
+           return GV !== XG.i
+         })).map((VV => {
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L26-L31` → after: `L630-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L630-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L630-L935) · [Before (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L26-L31)

```diff
-       if ("lite" !== II.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on Lite only");
-       if (! function(II) {
-           return "strict" === II || "allow" === II
-         }(XI)) throw new Error(`Unknown shaderPackMode "${XI}" - use strict or allow`);
-       const aI = (0, AI.j)(II);
-       if (void 0 !== aI) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${aI.trim()}`);
+       return aV.d.set(yV, !0)
+     }
+ 
+     function uG(VV) {
+       return pV.F.define({
+         create: GV => EG(GV, VV),
+         update: (GV, FV) => FV.state.field(aG) !== FV.startState.field(aG, !1) || FV.docChanged || (0, rV.ib)(FV.state) !== (0, rV.ib)(FV.startState) ? EG(FV.state, VV) : GV,
+         provide: VV => aV.l.ZF.from(VV)
+       })
+     }
+     var rG = FV(54490);
+     const ZG = "#e45649",
+       WG = "#383a42",
+       vG = "#696c77",
+       SG = "#986801",
+       PG = "#e5e5e6",
+ ... (290 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L33-L34` → after: `L937-L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L937-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/356.js#L937-L939) · [Before (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/356.js#L33-L34)

```diff
-         url: eI,
-         mode: XI
+         line: VV.slice(0, lV).split("\n").length,
+         index: lV,
+         end: lV + iV[0][0].length
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L4-L12) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   54672: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       default: () => AA
+   54454: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => CG,
+       f: () => AG,
+       i: () => YG,
+       k: () => yV,
+       n: () => UG,
+       p: () => IV,
+       t: () => MG
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L51` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L14-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L14-L19) · [Before (L8-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L8-L51)

```diff
-     var AI = eI(54676),
-       XI = eI(54713),
-       aI = eI(54715),
-       KI = eI(73),
-       SI = eI(97),
-       fI = eI(54737),
-       GI = eI(54741),
-       uI = eI(7643),
-       yI = eI(54748),
-       TI = eI(2492),
-       HI = eI(54757),
-       vI = eI(54767),
-       cI = eI.n(vI),
-       JI = eI(54723),
-       BI = eI(54728),
-       hI = eI(1864),
- ... (28 more removed lines; see GitHub link above)
+     var kV = FV(54460),
+       iV = FV(54467),
+       lV = FV(54480);
+     class fV {
+       constructor(VV, GV, FV, kV) {
+         this.state = VV, this.pos = GV, this.explicit = FV, this.view = kV, this.abortListeners = [], this.abortOnDocChange = !1
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L53-L61` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L21-L29) · [Before (L53-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L53-L61)

```diff
-       toDOM() {
-         const II = document.createElement("span");
-         II.className = "cm-remote-cursor-wrapper", II.style.borderLeftColor = this.colour;
-         const LI = document.createElement("span");
-         if (LI.className = "cm-remote-cursor", LI.style.borderLeftColor = this.colour, II.appendChild(LI), this.showName) {
-           const LI = document.createElement("span");
-           LI.className = "cm-remote-cursor-name", LI.style.backgroundColor = this.colour, LI.textContent = this.playerName, II.appendChild(LI)
-         }
-         return II
+       tokenBefore(VV) {
+         let GV = (0, lV.ib)(this.state).resolveInner(this.pos, -1);
+         for (; GV && VV.indexOf(GV.name) < 0;) GV = GV.parent;
+         return GV ? {
+           from: GV.from,
+           to: this.pos,
+           text: this.state.sliceDoc(GV.from, this.pos),
+           type: GV.type
+         } : null
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L63-L64` → after: `L31-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L31-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L31-L40) · [Before (L63-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L63-L64)

```diff
-       eq(II) {
-         return this.colour === II.colour && this.playerName === II.playerName && this.showName === II.showName
+       matchBefore(VV) {
+         let GV = this.state.doc.lineAt(this.pos),
+           FV = Math.max(GV.from, this.pos - 250),
+           kV = GV.text.slice(FV - GV.from, this.pos - GV.from),
+           iV = kV.search(MV(VV, !1));
+         return iV < 0 ? null : {
+           from: FV + iV,
+           to: this.pos,
+           text: kV.slice(iV)
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L66-L67` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L42-L43) · [Before (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L66-L67)

```diff
-       get estimatedHeight() {
-         return -1
+       get aborted() {
+         return null == this.abortListeners
```

#### 6. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L69-L70` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L45-L46) · [Before (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L69-L70)

```diff
-       ignoreEvent() {
-         return !0
+       addEventListener(VV, GV, FV) {
+         "abort" == VV && this.abortListeners && (this.abortListeners.push(GV), FV && FV.onDocChange && (this.abortOnDocChange = !0))
```

#### 7. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L176` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L51-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L51-L53) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L176)

```diff
-       return II.field(kI)
+       let GV = Object.keys(VV).join(""),
+         FV = /\w/.test(GV);
+       return FV && (GV = GV.replace(/\w/g, "")), `[${FV?"\\w":""}${GV.replace(/[^\w\s]/g,"\\$&")}]`
```

#### 8. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L213-L238` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L56-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L56-L64) · [Before (L213-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L213-L238)

```diff
-     function aL(II, LI) {
-       const eI = (0, KI.useRef)(null);
-       (0, KI.useEffect)((() => {
-         var II;
-         (null === (II = eI.current) || void 0 === II ? void 0 : II.path) !== LI && (eI.current = null)
-       }), [LI]);
-       const AI = II => {
-         var AI;
-         const XI = eI.current;
-         if (null === II || void 0 === II || !II.dom.isConnected || !XI || XI.path !== LI) return;
-         eI.current = null;
-         const {
-           my: KI
-         } = XI;
-         if (KI && null !== KI.text && performance.now() - KI.at < XL) {
-           const LI = function(II, LI) {
- ... (10 more removed lines; see GitHub link above)
+     function yV(VV) {
+       let GV = VV.map((VV => "string" == typeof VV ? {
+           label: VV
+         } : VV)),
+         [FV, kV] = GV.every((VV => /^\w+$/.test(VV.label))) ? [/\w*$/, /\w+$/] : function(VV) {
+           let GV = Object.create(null),
+             FV = Object.create(null);
+           for (let {
+               label: iV
```

#### 9. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L240-L284` → after: `L66-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L66-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L66-L79) · [Before (L240-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L240-L284)

```diff
-           }(II.state.doc.toString(), KI.text);
-           null !== LI && II.dispatch({
-             changes: LI,
-             userEvent: KI.placed ? "input" : void 0
-           })
-         }
-         const {
-           doc: SI
-         } = II.state, fI = SI.line(Math.min(Math.max(XI.line, 1), SI.lines)), GI = fI.from + Math.min(null !== (AI = XI.column) && void 0 !== AI ? AI : 0, fI.length), uI = [aI.d.scrollIntoView(GI, {
-           y: "center"
-         }), ...KI ? [] : [LL.of(fI.from)]];
-         II.dispatch({
-           selection: {
-             anchor: GI
-           },
-           effects: uI,
- ... (29 more removed lines; see GitHub link above)
+             of VV) {
+             GV[iV[0]] = !0;
+             for (let VV = 1; VV < iV.length; VV++) FV[iV[VV]] = !0
+           }
+           let kV = KV(GV) + KV(FV) + "*$";
+           return [new RegExp("^" + kV), new RegExp(kV)]
+         }(GV);
+       return VV => {
+         let iV = VV.matchBefore(kV);
+         return iV || VV.explicit ? {
+           from: iV ? iV.from : VV.pos,
+           options: GV,
+           validFor: FV
+         } : null
```

#### 10. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L291-L343` → after: `L84-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L84-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L84-L90) · [Before (L291-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L291-L343)

```diff
-       const {
-         t: eI
-       } = (0, SL.C)();
-       (0, wI.i)("CodeEditorInsertText", (AI => {
-         let {
-           text: XI,
-           focus: aI
-         } = AI;
-         const KI = II.current,
-           SI = null !== KI && void 0 !== KI && KI.dom.isConnected ? function(II, LI) {
-             if (!IL(II)) return null;
-             const {
-               from: eI,
-               to: AI
-             } = II.selection.main, XI = eI + LI.length;
-             return {
- ... (37 more removed lines; see GitHub link above)
+       return FV => {
+         for (let GV = (0, lV.ib)(FV.state).resolveInner(FV.pos, -1); GV; GV = GV.parent) {
+           if (VV.indexOf(GV.name) > -1) return null;
+           if (GV.type.isTop) break
+         }
+         return GV(FV)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L345-L352` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L92-L94) · [Before (L345-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L345-L352)

```diff
-     var GL = eI(42598);
- 
-     function uL(II, LI) {
-       var eI;
-       if ("ExportDeclaration" === II.name) {
-         var AI;
-         const eI = null !== (AI = II.getChild("FunctionDeclaration")) && void 0 !== AI ? AI : II.getChild("VariableDeclaration");
-         return eI ? uL(eI, LI) : []
+     class dV {
+       constructor(VV, GV, FV, kV) {
+         this.completion = VV, this.source = GV, this.match = FV, this.score = kV
```

#### 12. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L362` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L99) · [Before (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L362)

```diff
-       return II >= 10 ? 5 * Math.round(II / 5) : Math.max(1, Math.round(II))
+       return VV.selection.main.from
```

#### 13. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L365-L366` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L102-L107) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L365-L366)

```diff
-     function vL(II) {
-       return II < 10 ? Math.round(10 * II) / 10 : II < 1e3 ? Math.round(II) : 100 * Math.round(II / 100)
+     function MV(VV, GV) {
+       var FV;
+       let {
+         source: kV
+       } = VV, iV = GV && "^" != kV[0], lV = "$" != kV[kV.length - 1];
+       return iV || lV ? new RegExp(`${iV?"^":""}(?:${kV})${lV?"$":""}`, null !== (FV = VV.flags) && void 0 !== FV ? FV : VV.ignoreCase ? "i" : "") : VV
```

#### 14. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L369-L376` → after: `L111-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L111-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L111-L131) · [Before (L369-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L369-L376)

```diff
-     function cL(II) {
-       const LI = Math.floor(II / 1e3);
-       return LI < 60 ? {
-         unit: "s",
-         count: LI
-       } : {
-         unit: "min",
-         count: Math.floor(LI / 60)
+     function jV(VV, GV, FV, iV) {
+       let {
+         main: lV
+       } = VV.selection, fV = FV - lV.from, KV = iV - lV.from;
+       return {
+         ...VV.changeByRange((yV => {
+           if (yV != lV && FV != iV && VV.sliceDoc(yV.from + fV, yV.from + KV) != VV.sliceDoc(FV, iV)) return {
+             range: yV
+           };
+           let IV = VV.toText(GV);
+           return {
+             changes: {
+               from: yV.from + fV,
+               to: iV == lV.from ? yV.to : yV.from + KV,
+               insert: IV
+             },
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L379-L380` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L134) · [Before (L379-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L379-L380)

```diff
-     var JL = eI(9361),
-       BL = eI(1493);
+     const RV = new WeakMap;
```

#### 16. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L382-L383` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L136-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L136-L139) · [Before (L382-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L382-L383)

```diff
-     function hL(II, LI) {
-       return (0, SL.y)(BL.i.get().getCurrentLanguageCode(), II, LI)
+     function eV(VV) {
+       if (!Array.isArray(VV)) return VV;
+       let GV = RV.get(VV);
+       return GV || RV.set(VV, GV = yV(VV)), GV
```

#### 17. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L385-L387` → after: `L141-L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L141-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L141-L215) · [Before (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L385-L387)

```diff
- 
-     function pL() {
-       return BL.i.get().getCurrentLanguageCode() === BL.e.ENGLISH ? JL.k : new Map
+     const gV = kV.C.define(),
+       YV = kV.C.define();
+     class wV {
+       constructor(VV) {
+         this.pattern = VV, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
+         for (let GV = 0; GV < VV.length;) {
+           let FV = (0, kV.R)(VV, GV),
+             iV = (0, kV.T)(FV);
+           this.chars.push(FV);
+           let lV = VV.slice(GV, GV + iV),
+             fV = lV.toUpperCase();
+           this.folded.push((0, kV.R)(fV == lV ? lV.toLowerCase() : fV, 0)), GV += iV
+         }
+         this.astral = VV.length != this.chars.length
+       }
+       ret(VV, GV) {
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L389-L401` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L217-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L217-L226) · [Before (L389-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L389-L401)

```diff
- 
-     function zL(II, LI) {
-       let {
-         agoMs: eI
-       } = II;
-       if (null === eI || eI < 1e3) return LI("codeEditorWhatRan:justNow");
-       const {
-         unit: AI,
-         count: XI
-       } = cL(eI);
-       return LI("s" === AI ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
-         count: String(XI)
-       })
+     class oV {
+       constructor(VV) {
+         this.pattern = VV, this.matched = [], this.score = 0, this.folded = VV.toLowerCase()
+       }
+       match(VV) {
+         if (VV.length < this.pattern.length) return null;
+         let GV = VV.slice(0, this.pattern.length),
+           FV = GV == this.pattern ? 0 : GV.toLowerCase() == this.folded ? -200 : null;
+         return null == FV ? null : (this.matched = [0, GV.length], this.score = FV + (VV.length == this.pattern.length ? 0 : -100), this)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L403-L409` → after: `L228-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L228-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L228-L255) · [Before (L403-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L403-L409)

```diff
- 
-     function dL(II, LI) {
-       let {
-         errors: eI
-       } = II;
-       return 1 === eI ? LI("codeEditorConsole:activityErrorsOne") : LI("codeEditorConsole:activityErrors", {
-         count: String(eI)
+     const OV = kV.p.define({
+       combine: VV => (0, kV.U)(VV, {
+         activateOnTyping: !0,
+         activateOnCompletion: () => !1,
+         activateOnTypingDelay: 100,
+         selectOnOpen: !0,
+         override: null,
+         closeOnBlur: !0,
+         maxRenderedOptions: 100,
+         defaultKeymap: !0,
+         tooltipClass: () => "",
+         optionClass: () => "",
+         aboveCursor: !1,
+         icons: !0,
+         addToOptions: [],
+         positionInfo: qV,
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L411` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L257) · [Before (L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L411)

```diff
-     }
+     });
```

#### 21. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L414-L422` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L260) · [Before (L414-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L414-L422)

```diff
-       let {
-         ms: eI
-       } = II;
-       const AI = vL(eI);
-       return AI < 1e3 ? LI("codeEditorWhatRan:msTotal", {
-         ms: String(AI)
-       }) : LI("codeEditorWhatRan:secondsTotal", {
-         seconds: (AI / 1e3).toFixed(1)
-       })
+       return VV ? GV ? VV + " " + GV : VV : GV
```

#### 22. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L425-L440` → after: `L263-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L263-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L263-L281) · [Before (L425-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L425-L440)

```diff
-     function wL(II, LI) {
-       let eI;
-       return "waiting" === II.state ? LI("codeEditorWhatRan:notYet") : (eI = "running" === II.state ? LI("codeEditorWhatRan:running", {
-         count: String(HL(II.perSecond))
-       }) : 1 === II.runs ? LI("codeEditorWhatRan:ranOnce", {
-         ago: zL(II, LI)
-       }) : LI("codeEditorWhatRan:ranTimes", {
-         count: String(II.runs),
-         ago: zL(II, LI)
-       }), eI = LI("codeEditorWhatRan:withTotal", {
-         label: eI,
-         total: CL(II, LI)
-       }), II.errors > 0 ? LI("codeEditorWhatRan:withErrors", {
-         label: eI,
-         errors: dL(II, LI)
-       }) : eI)
+     function qV(VV, GV, FV, kV, lV, fV) {
+       let KV, yV, IV = VV.textDirection == iV.h.RTL,
+         dV = IV,
+         XV = !1,
+         MV = "top",
+         LV = GV.left - lV.left,
+         jV = lV.right - GV.right,
+         RV = kV.right - kV.left,
+         eV = kV.bottom - kV.top;
+       if (dV && LV < Math.min(RV, jV) ? dV = !1 : !dV && jV < Math.min(RV, LV) && (dV = !0), RV <= (dV ? LV : jV)) KV = Math.max(lV.top, Math.min(FV.top, lV.bottom - eV)) - GV.top, yV = Math.min(400, dV ? LV : jV);
+       else {
+         XV = !0, yV = Math.min(400, (IV ? GV.right : lV.right - GV.left) - 30);
+         let VV = lV.bottom - GV.bottom;
+         VV >= eV || VV > GV.top ? KV = FV.bottom - GV.top : (MV = "bottom", KV = GV.bottom - FV.top)
+       }
+       return {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L444-L456` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L286-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L286-L294) · [Before (L444-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L444-L456)

```diff
-       const AI = eI.get(II);
-       return void 0 === AI ? LI("codeEditorWhatRan:waitsForUnknown") : LI("codeEditorWhatRan:waitsFor", {
-         when: AI
-       })
-     }
-     const UL = 1e3,
-       sL = 3e3,
-       WL = WI.F.define(),
-       FL = WI.J.define({
-         create: () => null,
-         update(II, LI) {
-           for (const eI of LI.effects) eI.is(WL) && (II = eI.value);
-           return II
+       if (VV <= FV) return {
+         from: 0,
+         to: VV
+       };
+       if (GV < 0 && (GV = 0), GV <= VV >> 1) {
+         let VV = Math.floor(GV / FV);
+         return {
+           from: VV * FV,
+           to: (VV + 1) * FV
```

#### 24. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L458-L474` → after: `L296-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L296-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L296-L301) · [Before (L458-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L458-L474)

```diff
-       });
- 
-     function lL(II) {
-       var LI;
-       return JSON.stringify(null !== (LI = null === II || void 0 === II ? void 0 : II.map((II => {
-         let {
-           callback: LI,
-           state: eI,
-           runs: AI,
-           errors: XI,
-           ms: aI,
-           fresh: KI,
-           perSecond: SI,
-           agoMs: fI
-         } = II;
-         return [LI, eI, AI, XI, vL(aI), KI, HL(SI), null === fI ? null : cL(fI)]
- ... (1 more removed lines; see GitHub link above)
+       }
+       let kV = Math.floor((VV - GV) / FV);
+       return {
+         from: VV - (kV + 1) * FV,
+         to: VV - kV * FV
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L476-L494` → after: `L303-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L303-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L303-L348) · [Before (L476-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L476-L494)

```diff
- 
-     function nL(II) {
-       var LI;
-       let {
-         source: eI,
-         now: AI
-       } = II;
-       const {
-         activity: XI,
-         runs: aI
-       } = eI.getState();
-       return null === XI || "notStarted" === (null === (LI = (0, GL.k)(aI)) || void 0 === LI ? void 0 : LI.verdict) ? null : function(II, LI) {
-         const eI = Math.max(1, II.windowMs / 1e3);
-         return II.callbacks.filter((II => {
-           let {
-             callback: LI
- ... (3 more removed lines; see GitHub link above)
+     class cV {
+       constructor(VV, GV, FV) {
+         this.view = VV, this.stateField = GV, this.applyCompletion = FV, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
+           read: () => this.measureInfo(),
+           write: VV => this.placeInfo(VV),
+           key: this
+         }, this.space = null, this.currentClass = "";
+         let kV = VV.state.field(GV),
+           {
+             options: iV,
+             selected: lV
+           } = kV.open,
+           fV = VV.state.facet(OV);
+         this.optionContent = function(VV) {
+           let GV = VV.addToOptions.slice();
+           return VV.icons && GV.push({
+ ... (30 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L496-L514` → after: `L350-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L350-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L350-L358) · [Before (L496-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L496-L514)

```diff
-             callback: AI,
-             runs: XI,
-             recentRuns: aI,
-             errors: KI,
-             ms: SI,
-             lastRanAt: fI
-           } = II;
-           const GI = null === fI ? null : Math.max(0, LI - fI),
-             uI = aI / eI;
-           let yI = "waiting";
-           return null !== GI && (yI = uI > 1 ? "running" : "ran"), {
-             callback: AI,
-             state: yI,
-             runs: XI,
-             errors: KI,
-             ms: SI,
- ... (3 more removed lines; see GitHub link above)
+             options: kV
+           } = VV.state.field(GV).open;
+           for (let GV, iV = FV.target; iV && iV != this.dom; iV = iV.parentNode)
+             if ("LI" == iV.nodeName && (GV = /-(\d+)$/.exec(iV.id)) && +GV[1] < kV.length) return this.applyCompletion(VV, kV[+GV[1]]), void FV.preventDefault();
+           if (FV.target == this.list) {
+             let GV = this.list.classList.contains("cm-completionListIncompleteTop") && FV.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && FV.clientY > this.list.lastChild.getBo … [truncated]
+             null != GV && (VV.dispatch({
+               effects: AV.of(GV)
+             }), FV.preventDefault())
```

#### 27. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L517-L527` → after: `L374-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L374-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L374-L385) · [Before (L517-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L517-L527)

```diff
-       }(XI, AI())
-     }
- 
-     function DL(II) {
-       return FI.o.fromClass(class {
-         constructor(LI) {
-           this.view = LI, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = lL(LI.state.field(FL)), this.unsubscribe = II.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), UL)
+       }
+       update(VV) {
+         var GV;
+         let FV = VV.state.field(this.stateField),
+           kV = VV.startState.field(this.stateField);
+         if (this.updateTooltipClass(VV.state), FV != kV) {
+           let {
+             options: iV,
+             selected: lV,
+             disabled: fV
+           } = FV.open;
+           kV.open && kV.open.options == iV || (this.range = TV(iV.length, lV, VV.state.facet(OV).maxRenderedOptions), this.showOptions(iV, FV.id)), this.updateSel(), fV != (null === (GV = kV.open) || void 0 === GV ? void 0 : GV.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L529-L536` → after: `L387-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L387-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L387-L393) · [Before (L529-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L529-L536)

```diff
-         refresh() {
-           let LI = nL(II);
-           const eI = this.view.state.field(FL);
-           null === LI && null !== eI ? (this.clearedAt ??= II.now(), II.now() - this.clearedAt < sL && (LI = eI)) : this.clearedAt = null;
-           const AI = lL(LI);
-           AI !== this.shown && (this.shown = AI, this.view.dispatch({
-             effects: WL.of(LI)
-           }))
+       }
+       updateTooltipClass(VV) {
+         let GV = this.tooltipClass(VV);
+         if (GV != this.currentClass) {
+           for (let VV of this.currentClass.split(" ")) VV && this.dom.classList.remove(VV);
+           for (let VV of GV.split(" ")) VV && this.dom.classList.add(VV);
+           this.currentClass = GV
```

#### 29. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L538-L539` → after: `L395-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L395-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L395-L416) · [Before (L538-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L538-L539)

```diff
-         destroy() {
-           this.unsubscribe(), window.clearInterval(this.clock)
+       }
+       positioned(VV) {
+         this.space = VV, this.info && this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSel() {
+         let VV = this.view.state.field(this.stateField),
+           GV = VV.open;
+         (GV.selected > -1 && GV.selected < this.range.from || GV.selected >= this.range.to) && (this.range = TV(GV.options.length, GV.selected, this.view.state.facet(OV).maxRenderedOptions), this.showOptions(GV.options, VV.id));
+         let FV = this.updateSelectedOption(GV.selected);
+         if (FV) {
+           this.destroyInfo();
+           let {
+             completion: kV
+           } = GV.options[GV.selected], {
+             info: lV
+           } = kV;
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L547-L548` → after: `L419-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L419-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L419-L430) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L547-L548)

```diff
-       eq(II) {
-         return II.text === this.text && II.className === this.className
+       addInfoPane(VV, GV) {
+         this.destroyInfo();
+         let FV = this.info = document.createElement("div");
+         if (FV.className = "cm-tooltip cm-completionInfo", FV.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != VV.nodeType) FV.appendChild(VV), this.infoDestroy = null;
+         else {
+           let {
+             dom: GV,
+             destroy: kV
+           } = VV;
+           FV.appendChild(GV), this.infoDestroy = kV || null
+         }
+         this.dom.appendChild(FV), this.view.requestMeasure(this.placeInfoReq)
```

#### 31. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L550-L552` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L432-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L432-L440) · [Before (L550-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L550-L552)

```diff
-       toDOM() {
-         const II = document.createElement("span");
-         return II.className = this.className, II.textContent = this.text, II
+       updateSelectedOption(VV) {
+         let GV = null;
+         for (let FV = this.list.firstChild, kV = this.range.from; FV; FV = FV.nextSibling, kV++) "LI" == FV.nodeName && FV.id ? kV == VV ? FV.hasAttribute("aria-selected") || (FV.setAttribute("aria-selected", "true"), GV = FV) : FV.hasAttribute("aria-selected") && (FV.removeAttri … [truncated]
+         return GV && function(VV, GV) {
+           let FV = VV.getBoundingClientRect(),
+             kV = GV.getBoundingClientRect(),
+             iV = FV.height / VV.offsetHeight;
+           kV.top < FV.top ? VV.scrollTop -= (FV.top - kV.top) / iV : kV.bottom > FV.bottom && (VV.scrollTop += (kV.bottom - FV.bottom) / iV)
+         }(this.list, GV), GV
```

#### 32. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L554-L557` → after: `L442-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L442-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L442-L458) · [Before (L554-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L554-L557)

```diff
-     }
-     class ML extends FI.r {
-       constructor(II, LI) {
-         super(), this.title = II, this.text = LI
+       measureInfo() {
+         let VV = this.dom.querySelector("[aria-selected]");
+         if (!VV || !this.info) return null;
+         let GV = this.dom.getBoundingClientRect(),
+           FV = this.info.getBoundingClientRect(),
+           kV = VV.getBoundingClientRect(),
+           iV = this.space;
+         if (!iV) {
+           let VV = this.dom.ownerDocument.documentElement;
+           iV = {
+             left: 0,
+             top: 0,
+             right: VV.clientWidth,
+             bottom: VV.clientHeight
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L559-L560` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L460-L461) · [Before (L559-L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L559-L560)

```diff
-       eq(II) {
-         return II.title === this.title && II.text === this.text
+       placeInfo(VV) {
+         this.info && (VV ? (VV.style && (this.info.style.cssText = VV.style), this.info.className = "cm-tooltip cm-completionInfo " + (VV.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 34. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L562-L566` → after: `L463-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L463-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L463-L499) · [Before (L562-L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L562-L566)

```diff
-       toDOM() {
-         const II = document.createElement("div");
-         II.className = "WhatRanWaitingBox";
-         const LI = document.createElement("strong");
-         return LI.textContent = this.title, II.append(LI, ` ${this.text}`), II
+       createListBox(VV, GV, FV) {
+         const kV = document.createElement("ul");
+         kV.id = GV, kV.setAttribute("role", "listbox"), kV.setAttribute("aria-expanded", "true"), kV.setAttribute("aria-label", this.view.state.phrase("Completions")), kV.addEventListener("mousedown", (VV => {
+           VV.target == kV && VV.preventDefault()
+         }));
+         let iV = null;
+         for (let lV = FV.from; lV < FV.to; lV++) {
+           let {
+             completion: fV,
+             match: KV
+           } = VV[lV], {
+             section: yV
+           } = fV;
+           if (yV) {
+             let VV = "string" == typeof yV ? yV : yV.name;
+             if (VV != iV && (lV > FV.from || 0 == FV.from))
+ ... (21 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L570-L576` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L503-L504) · [Before (L570-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L570-L576)

```diff
-     function NL(II) {
-       let {
-         state: LI,
-         fresh: eI,
-         errors: AI
-       } = II;
-       return `WhatRan-${LI}${eI?" WhatRanFresh":""}${AI>0?" WhatRanErrors":""}`
+     function pV(VV, GV) {
+       return FV => new cV(FV, VV, GV)
```

#### 36. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L579-L605` → after: `L507-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L507-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L507-L585) · [Before (L579-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L579-L605)

```diff
-     function ZL(II, LI) {
-       let {
-         translate: eI,
-         plainWords: AI
-       } = LI;
-       const XI = II.field(FL);
-       if (null === XI) return FI.d.none;
-       const aI = new Map(XI.map((II => [II.callback, II]))),
-         KI = (LI, eI) => II.sliceDoc(LI, eI),
-         SI = AI(),
-         fI = [];
-       for (const {
-           callback: GI,
-           from: uI,
-           to: yI
-         }
- ... (11 more removed lines; see GitHub link above)
+     function aV(VV) {
+       return 100 * (VV.boost || 0) + (VV.apply ? 10 : 0) + (VV.info ? 5 : 0) + (VV.type ? 1 : 0)
+     }
+     class BV {
+       constructor(VV, GV, FV, kV, iV, lV) {
+         this.options = VV, this.attrs = GV, this.tooltip = FV, this.timestamp = kV, this.selected = iV, this.disabled = lV
+       }
+       setSelected(VV, GV) {
+         return VV == this.selected || VV >= this.options.length ? this : new BV(this.options, UV(GV, VV), this.tooltip, this.timestamp, VV, this.disabled)
+       }
+       static build(VV, GV, FV, kV, iV, lV) {
+         if (kV && !lV && VV.some((VV => VV.isPending))) return kV.setDisabled();
+         let fV = function(VV, GV) {
+           let FV = [],
+             kV = null,
+             iV = null,
+ ... (63 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L630` → after: `L594-L740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L594-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L594-L740) · [Before (L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L630)

```diff
-       return FI.d.set(fI, !0)
+       map(VV) {
+         return new BV(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: VV.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
+       }
+       setDisabled() {
+         return new BV(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
+       }
+     }
+     class mV {
+       constructor(VV, GV, FV) {
+         this.active = VV, this.id = GV, this.open = FV
+       }
+       static start() {
+         return new mV(JV, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
+ ... (131 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L634-L638` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L745-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L745-L757) · [Before (L634-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L634-L638)

```diff
-       return WI.J.define({
-         create: LI => ZL(LI, II),
-         update: (LI, eI) => eI.state.field(FL) !== eI.startState.field(FL, !1) || eI.docChanged || (0, QI.Bb)(eI.state) !== (0, QI.Bb)(eI.startState) ? ZL(eI.state, II) : LI,
-         provide: II => FI.i.Oe.from(II)
-       })
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return FV => {
+         let kV = FV.state.field(WV, !1);
+         if (!kV || !kV.open || kV.open.disabled || Date.now() - kV.open.timestamp < FV.state.facet(OV).interactionDelay) return !1;
+         let lV, fV = 1;
+         "page" == GV && (lV = (0, iV.L)(FV, kV.open.tooltip)) && (fV = Math.max(2, Math.floor(lV.dom.offsetHeight / lV.dom.querySelector("li").offsetHeight) - 1));
+         let {
+           length: KV
+         } = kV.open.options, yV = kV.open.selected > -1 ? kV.open.selected + fV * (VV ? 1 : -1) : VV ? 0 : KV - 1;
+         return yV < 0 ? yV = "page" == GV ? 0 : KV - 1 : yV >= KV && (yV = "page" == GV ? KV - 1 : 0), FV.dispatch({
+           effects: AV.of(yV)
+         }), !0
+       }
```

#### 39. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L640-L652` → after: `L759-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L759-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L759-L910) · [Before (L640-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L640-L652)

```diff
-     var QL = eI(54711);
-     const iL = "#e45649",
-       VL = "#383a42",
-       EL = "#696c77",
-       xL = "#986801",
-       YL = "#e5e5e6",
-       rL = "#fafafa",
-       RL = "#eaeaeb",
-       qL = "#526fff",
-       tL = FI.i.theme({
-         "&": {
-           color: VL,
-           backgroundColor: rL
+     const HV = VV => !!VV.state.field(WV, !1) && (VV.dispatch({
+       effects: gV.of(!0)
+     }), !0);
+     class nV {
+       constructor(VV, GV) {
+         this.active = VV, this.context = GV, this.time = Date.now(), this.updates = [], this.done = void 0
+       }
+     }
+     const xV = iV.s.fromClass(class {
+         constructor(VV) {
+           this.view = VV, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
+           for (let GV of VV.state.field(WV).active) GV.isPending && this.startQuery(GV)
+         }
+         update(VV) {
+           let GV = VV.state.field(WV),
+             FV = VV.state.facet(OV);
+ ... (136 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L654-L655` → after: `L912-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L912-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L912-L914) · [Before (L654-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L654-L655)

```diff
-         ".cm-content": {
-           caretColor: qL
+         "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
+           background: "#17c",
+           color: "white"
```

#### 41. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L657-L658` → after: `L916-L917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L916-L917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L916-L917) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L657-L658)

```diff
-         ".cm-cursor, .cm-dropCursor": {
-           borderLeftColor: qL
+         "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
+           background: "#777"
```

#### 42. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L660-L661` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L919-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L919-L921) · [Before (L660-L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L660-L661)

```diff
-         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
-           backgroundColor: "#d7d8de"
+         "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
+           background: "#347",
+           color: "white"
```

#### 43. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L663-L665` → after: `L923-L924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L923-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L923-L924) · [Before (L663-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L663-L665)

```diff
-         ".cm-panels": {
-           backgroundColor: "#f0f0f1",
-           color: VL
+         "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
+           background: "#444"
```

#### 44. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L667-L668` → after: `L926-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L926-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L926-L930) · [Before (L667-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L667-L668)

```diff
-         ".cm-panels.cm-panels-top": {
-           borderBottom: "2px solid #d4d4d6"
+         ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
+           content: '"\xb7\xb7\xb7"',
+           opacity: .5,
+           display: "block",
+           textAlign: "center"
```

#### 45. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L670-L671` → after: `L932-L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L932-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L932-L938) · [Before (L670-L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L670-L671)

```diff
-         ".cm-panels.cm-panels-bottom": {
-           borderTop: "2px solid #d4d4d6"
+         ".cm-tooltip.cm-completionInfo": {
+           position: "absolute",
+           padding: "3px 9px",
+           width: "max-content",
+           maxWidth: "400px",
+           boxSizing: "border-box",
+           whiteSpace: "pre-line"
```

#### 46. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L673-L675` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L940-L941) · [Before (L673-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L673-L675)

```diff
-         ".cm-searchMatch": {
-           backgroundColor: "#72a1ff40",
-           outline: "1px solid #457dff"
+         ".cm-completionInfo.cm-completionInfo-left": {
+           right: "100%"
```

#### 47. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L677-L678` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L943-L944) · [Before (L677-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L677-L678)

```diff
-         ".cm-searchMatch.cm-searchMatch-selected": {
-           backgroundColor: "#6199ff2f"
+         ".cm-completionInfo.cm-completionInfo-right": {
+           left: "100%"
```

#### 48. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L680-L681` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L946-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L946-L947) · [Before (L680-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L680-L681)

```diff
-         ".cm-activeLine": {
-           backgroundColor: "#383a420a"
+         ".cm-completionInfo.cm-completionInfo-left-narrow": {
+           right: "30px"
```

#### 49. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L683-L684` → after: `L949-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L949-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L949-L950) · [Before (L683-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L683-L684)

```diff
-         ".cm-selectionMatch": {
-           backgroundColor: "#50a14f26"
+         ".cm-completionInfo.cm-completionInfo-right-narrow": {
+           left: "30px"
```

#### 50. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L686-L687` → after: `L952-L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L952-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L952-L953) · [Before (L686-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L686-L687)

```diff
-         "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
-           backgroundColor: "#4078f233"
+         "&light .cm-snippetField": {
+           backgroundColor: "#00000022"
```

#### 51. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L689-L692` → after: `L955-L956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L955-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L955-L956) · [Before (L689-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L689-L692)

```diff
-         ".cm-gutters": {
-           backgroundColor: rL,
-           color: EL,
-           border: "none"
+         "&dark .cm-snippetField": {
+           backgroundColor: "#ffffff22"
```

#### 52. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L694-L695` → after: `L958-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L958-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L958-L964) · [Before (L694-L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L694-L695)

```diff
-         ".cm-activeLineGutter": {
-           backgroundColor: YL
+         ".cm-snippetFieldPosition": {
+           verticalAlign: "text-top",
+           width: 0,
+           height: "1.15em",
+           display: "inline-block",
+           margin: "0 -0.7px -.7em",
+           borderLeft: "1.4px dotted #888"
```

#### 53. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L697-L700` → after: `L966-L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L966-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L966-L967) · [Before (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L697-L700)

```diff
-         ".cm-foldPlaceholder": {
-           backgroundColor: "transparent",
-           border: "none",
-           color: "#555"
+         ".cm-completionMatchedText": {
+           textDecoration: "underline"
```

#### 54. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L702-L704` → after: `L969-L971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L969-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L969-L971) · [Before (L702-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L702-L704)

```diff
-         ".cm-tooltip": {
-           border: "none",
-           backgroundColor: RL
+         ".cm-completionDetail": {
+           marginLeft: "0.5em",
+           fontStyle: "italic"
```

#### 55. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L706-L708` → after: `L973-L980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L973-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L973-L980) · [Before (L706-L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L706-L708)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:before": {
-           borderTopColor: "transparent",
-           borderBottomColor: "transparent"
+         ".cm-completionIcon": {
+           fontSize: "90%",
+           width: ".8em",
+           display: "inline-block",
+           textAlign: "center",
+           paddingRight: ".6em",
+           opacity: "0.6",
+           boxSizing: "content-box"
```

#### 56. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L710-L712` → after: `L982-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L982-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L982-L985) · [Before (L710-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L710-L712)

```diff
-         ".cm-tooltip .cm-tooltip-arrow:after": {
-           borderTopColor: RL,
-           borderBottomColor: RL
+         ".cm-completionIcon-function, .cm-completionIcon-method": {
+           "&:after": {
+             content: "'\u0192'"
+           }
```

#### 57. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L714-L717` → after: `L987-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L987-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L987-L1036) · [Before (L714-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L714-L717)

```diff
-         ".cm-tooltip-autocomplete": {
-           "& > ul > li[aria-selected]": {
-             backgroundColor: YL,
-             color: VL
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+         ".cm-completionIcon-constant": {
+ ... (34 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L720-L782` → after: `L1039-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1039-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1039-L1071) · [Before (L720-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L720-L782)

```diff
-       }, {
-         dark: !1
-       }),
-       gL = QI.e.define([{
-         tag: QL.i.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [QL.i.name, QL.i.deleted, QL.i.character, QL.i.propertyName, QL.i.macroName],
-         color: iL
-       }, {
-         tag: [QL.i.function(QL.i.variableName), QL.i.labelName],
-         color: "#4078f2"
-       }, {
-         tag: [QL.i.color, QL.i.constant(QL.i.name), QL.i.standard(QL.i.name)],
-         color: xL
-       }, {
- ... (47 more removed lines; see GitHub link above)
+       });
+     class bV {
+       constructor(VV, GV, FV, kV) {
+         this.field = VV, this.line = GV, this.from = FV, this.to = kV
+       }
+     }
+     class hV {
+       constructor(VV, GV, FV) {
+         this.field = VV, this.from = GV, this.to = FV
+       }
+       map(VV) {
+         let GV = VV.mapPos(this.from, -1, kV.q.TrackDel),
+           FV = VV.mapPos(this.to, 1, kV.q.TrackDel);
+         return null == GV || null == FV ? null : new hV(this.field, GV, FV)
+       }
+     }
+ ... (17 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L784-L808` → after: `L1073-L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1073-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1073-L1076) · [Before (L784-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L784-L808)

```diff
-       }),
-       Le = [{
-         action: "explain",
-         label: "Explain this"
-       }, {
-         action: "fix",
-         label: "Fix this"
-       }, {
-         action: "change",
-         label: "Change this\u2026"
-       }];
- 
-     function ee(II, LI) {
-       return [Ie, aI.q.fromClass(class {
-         constructor(II) {
-           this.view = II, this.onDown = II => {
- ... (9 more removed lines; see GitHub link above)
+         let KV = this.fieldPositions.map((VV => new hV(VV.field, kV[VV.line] + VV.from, kV[VV.line] + VV.to)));
+         return {
+           text: FV,
+           ranges: KV
```

#### 60. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L810-L848` → after: `L1078-L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1078-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1078-L1097) · [Before (L810-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L810-L848)

```diff
-         destroy() {
-           this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
-         }
-       }), aI.x.compute(["selection", Ie], (eI => function(II, LI, eI) {
-         const AI = II.selection.main;
-         return AI.empty || II.field(Ie) || II.sliceDoc(AI.from, AI.to).trim().length < 2 ? null : {
-           pos: AI.from,
-           above: !0,
-           create: II => {
-             const AI = document.createElement("div");
-             AI.className = "CodeSelectionActions", AI.setAttribute("role", "toolbar"), AI.setAttribute("aria-label", "AI Helper: picked code");
-             for (const {
-                 action: XI,
-                 label: aI
-               }
-               of Le) {
- ... (23 more removed lines; see GitHub link above)
+       }
+       static parse(VV) {
+         let GV, FV = [],
+           kV = [],
+           iV = [];
+         for (let lV of VV.split(/\r\n?|\n/)) {
+           for (; GV = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(lV);) {
+             let VV = GV[1] ? +GV[1] : null,
+               fV = GV[2] || GV[3] || "",
+               KV = -1,
+               yV = fV.replace(/\\[{}]/g, (VV => VV[1]));
+             for (let GV = 0; GV < FV.length; GV++)(null != VV ? FV[GV].seq == VV : yV && FV[GV].name == yV) && (KV = GV);
+             if (KV < 0) {
+               let GV = 0;
+               for (; GV < FV.length && (null == VV || null != FV[GV].seq && FV[GV].seq < VV);) GV++;
+               FV.splice(GV, 0, {
+ ... (4 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L852` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1110-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1110-L1111) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L852)

```diff
-       }(eI, II, LI)))]
+         return new QV(kV, iV)
+       }
```

#### 62. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L854-L860` → after: `L1113-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1113-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1113-L1158) · [Before (L854-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L854-L860)

```diff
-     var Ae = eI(42596);
-     const Xe = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       ae = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
+     let VG = iV.d.widget({
+         widget: new class extends iV.w {
+           toDOM() {
+             let VV = document.createElement("span");
+             return VV.className = "cm-snippetFieldPosition", VV
+           }
+           ignoreEvent() {
+             return !1
+           }
+         }
+       }),
+       GG = iV.d.mark({
+         class: "cm-snippetField"
+       });
+     class FG {
+       constructor(VV, GV) {
+ ... (30 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L863-L878` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1161) · [Before (L863-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L863-L878)

```diff
-       const eI = II[LI];
-       let AI = "",
-         XI = !1,
-         aI = LI + 1;
-       for (; aI < II.length && II[aI] !== eI && ("`" === eI || "\n" !== II[aI]);)
-         if ("\\" !== II[aI]) "`" === eI && "$" === II[aI] && "{" === II[aI + 1] && (XI = !0), XI || (AI += II[aI]), aI++;
-         else {
-           var KI;
-           const LI = null !== (KI = II[aI + 1]) && void 0 !== KI ? KI : "";
-           var SI;
-           XI || (AI += null !== (SI = ae[LI]) && void 0 !== SI ? SI : LI), aI += 2
-         } return {
-         end: aI + 1,
-         text: AI,
-         dynamic: XI
-       }
+       return kV.k.create(VV.filter((VV => VV.field == GV)).map((VV => kV.k.range(VV.from, VV.to))))
```

#### 64. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L882-L918` → after: `L1165-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1165-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1165-L1184) · [Before (L882-L918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L882-L918)

```diff
-       const LI = [],
-         eI = new Map,
-         AI = [];
-       let XI = 1,
-         aI = 0;
-       for (; aI < II.length;) {
-         const SI = II[aI];
-         if ("\n" === SI) XI++, aI++;
-         else if ("/" === SI && "/" === II[aI + 1]) aI = II.indexOf("\n", aI), aI = -1 === aI ? II.length : aI;
-         else if ("/" === SI && "*" === II[aI + 1]) {
-           const LI = II.indexOf("*/", aI + 2),
-             eI = -1 === LI ? II.length : LI + 2;
-           XI += II.slice(aI, eI).split("\n").length - 1, aI = eI
-         } else if ("'" === SI || '"' === SI || "`" === SI) {
-           const {
-             end: LI
- ... (21 more removed lines; see GitHub link above)
+       let GV = QV.parse(VV);
+       return (VV, FV, iV, lV) => {
+         let {
+           text: fV,
+           ranges: KV
+         } = GV.instantiate(VV.state, iV), {
+           main: yV
+         } = VV.state.selection, IV = {
+           changes: {
+             from: iV,
+             to: lV == yV.from ? yV.to : lV,
+             insert: kV.J.of(fV)
+           },
+           scrollIntoView: !0,
+           annotations: FV ? [LV.of(FV), kV.N.userEvent.of("input.complete")] : void 0
+         };
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L921-L924` → after: `L1188-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1188-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1188-L1203) · [Before (L921-L924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L921-L924)

```diff
-       return {
-         code: II,
-         logCalls: LI,
-         closingBrace: eI
+     }
+ 
+     function yG(VV) {
+       return GV => {
+         let {
+           state: FV,
+           dispatch: kV
+         } = GV, iV = FV.field(lG, !1);
+         if (!iV || VV < 0 && 0 == iV.active) return !1;
+         let lV = iV.active + VV,
+           fV = VV > 0 && !iV.ranges.some((GV => GV.field == lV + VV));
+         return kV(FV.update({
+           selection: fG(iV.ranges, lV),
+           effects: kG.of(fV ? null : new FG(iV.ranges, lV)),
+           scrollIntoView: !0
+         })), !0
```

#### 66. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L937-L939` → after: `L1229-L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1229-L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1229-L1245) · [Before (L937-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L937-L939)

```diff
-         line: II.slice(0, aI).split("\n").length,
-         index: aI,
-         end: aI + XI[0][0].length
+         ...GV,
+         apply: KG(VV)
+       }
+     }
+     const LG = iV.l.domEventHandlers({
+       mousedown(VV, GV) {
+         let FV, kV = GV.state.field(lG, !1);
+         if (!kV || null == (FV = GV.posAtCoords({
+             x: VV.clientX,
+             y: VV.clientY
+           }))) return !1;
+         let iV = kV.ranges.find((VV => VV.from <= FV && VV.to >= FV));
+         return !(!iV || iV.field == kV.active) && (GV.dispatch({
+           selection: fG(kV.ranges, iV.field),
+           effects: kG.of(kV.ranges.some((VV => VV.field > iV.field)) ? new FG(kV.ranges, iV.field) : null),
+           scrollIntoView: !0
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L943-L945` → after: `L1282-L1285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1282-L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1282-L1285) · [Before (L943-L945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L943-L945)

```diff
-     function Ge(II, LI) {
-       var eI;
-       return null === (eI = fe(II, LI)) || void 0 === eI ? void 0 : eI.line
+     function oG(VV) {
+       for (let GV = 0; GV < 16; GV += 2)
+         if (wG.charCodeAt(GV) == VV) return wG.charAt(GV + 1);
+       return (0, kV.gb)(VV < 128 ? VV : VV + 1)
```

#### 68. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L949-L956` → after: `L1289-L1340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1289-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1289-L1340) · [Before (L949-L956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L949-L956)

```diff
-       const eI = fe(II.code, LI);
-       if (!eI) return;
-       const AI = II.code.indexOf("\n", II.code.indexOf("\n", eI.end) + 1),
-         XI = -1 === AI ? II.code.length : AI;
-       for (const [aI, KI] of II.closingBrace)
-         if (aI >= eI.end && aI < XI) return {
-           from: aI,
-           to: KI
+       return VV.languageDataAt("closeBrackets", GV)[0] || jG
+     }
+     const tG = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       qG = iV.l.inputHandler.of(((VV, GV, FV, iV) => {
+         if ((tG ? VV.composing : VV.compositionStarted) || VV.state.readOnly) return !1;
+         let lV = VV.state.selection.main;
+         if (iV.length > 2 || 2 == iV.length && 1 == (0, kV.T)((0, kV.R)(iV, 0)) || GV != lV.from || FV != lV.to) return !1;
+         let fV = function(VV, GV) {
+           let FV = OG(VV, VV.selection.main.head),
+             iV = FV.brackets || jG.brackets;
+           for (let lV of iV) {
+             let fV = oG((0, kV.R)(lV, 0));
+             if (GV == lV) return fV == lV ? BG(VV, lV, iV.indexOf(lV + lV + lV) > -1, FV) : pG(VV, lV, fV, FV.before || jG.before);
+             if (GV == fV && TG(VV, VV.selection.main.from)) return aG(VV, lV, fV)
+           }
+           return null
+ ... (36 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L961-L973` → after: `L1357-L1385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1357-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1357-L1385) · [Before (L961-L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L961-L973)

```diff
-       const XI = new Map;
-       for (const KI of new Set([...AI, eI])) {
-         const LI = ue(II, KI);
-         LI && XI.set(KI, LI)
-       }
-       if (eI !== yL.k && !XI.has(eI)) return;
-       const aI = II.logCalls.filter((II => {
-         if (null !== II.literal && !LI.startsWith(`"${II.literal}`)) return !1;
-         for (const [LI, AI] of XI)
-           if (LI !== eI && II.pos > AI.from && II.pos < AI.to) return !1;
-         return !0
-       }));
-       return 1 === aI.length ? aI[0].line : void 0
+       let lV = null,
+         fV = VV.changeByRange((fV => {
+           if (!fV.empty) return {
+             changes: [{
+               insert: GV,
+               from: fV.from
+             }, {
+               insert: FV,
+               from: fV.to
+             }],
+             effects: RG.of(fV.to + GV.length),
+             range: kV.k.range(fV.anchor + GV.length, fV.head + GV.length)
+           };
+           let KV = cG(VV.doc, fV.head);
+           return !KV || /\s/.test(KV) || iV.indexOf(KV) > -1 ? {
+             changes: {
+ ... (13 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L976-L979` → after: `L1388-L1487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1388-L1487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1388-L1487) · [Before (L976-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L976-L979)

```diff
-     function Te(II) {
-       var LI;
-       const eI = II.runs.at(-1);
-       return "pending" === (null === eI || void 0 === eI ? void 0 : eI.verdict) ? null : null !== (LI = null === eI || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : 0
+     function aG(VV, GV, FV) {
+       let iV = null,
+         lV = VV.changeByRange((GV => GV.empty && cG(VV.doc, GV.head) == FV ? {
+           changes: {
+             from: GV.head,
+             to: GV.head + FV.length,
+             insert: FV
+           },
+           range: kV.k.cursor(GV.head + FV.length)
+         } : iV = {
+           range: GV
+         }));
+       return iV ? null : VV.update(lV, {
+         scrollIntoView: !0,
+         userEvent: "input.type"
+       })
+ ... (84 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L983` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1491-L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1491-L1492) · [Before (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L983)

```diff
-       return "notStarted" === II.kind || "notStarted" !== (null === LI || void 0 === LI ? void 0 : LI.verdict) && ("error" === II.kind || "log" === II.kind)
+       let FV = (0, lV.ib)(VV).resolveInner(GV + 1);
+       return FV.parent && FV.from == GV
```

#### 72. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L987-L1000` → after: `L1496-L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1496-L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1496-L1500) · [Before (L987-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L987-L1000)

```diff
-       const AI = (0, yL.q)(II.kind);
-       return {
-         line: LI,
-         kind: AI ? "error" : "log",
-         anchor: eI,
-         ...void 0 !== II.callback ? {
-           callback: II.callback
-         } : {},
-         text: AI ? (0, Ae.d)(II.text).text : II.text,
-         raw: II.text,
-         count: II.count,
-         lastAt: II.lastAt,
-         emptyValue: AI && /\b(?:undefined|null)\b/.test(II.text),
-         entryIds: [II.id]
+       let iV = VV.charCategorizer(GV);
+       if (iV(VV.sliceDoc(GV - 1, GV)) != kV.h.Word) return GV;
+       for (let lV of FV) {
+         let FV = GV - lV.length;
+         if (VV.sliceDoc(FV, GV) == lV && iV(VV.sliceDoc(FV - 1, FV)) != kV.h.Word) return FV
```

#### 73. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1004-L1005` → after: `L1505-L1507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1505-L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1505-L1507) · [Before (L1004-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1004-L1005)

```diff
-     function ce(II) {
-       return ("error" === II.kind ? 2 : 0) + ("line" === II.anchor ? 1 : 0)
+     function CG() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [NV, WV, OV.of(VV), xV, JG, zV]
```

#### 74. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1007-L1033` → after: `L1509-L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1509-L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1509-L1524) · [Before (L1007-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1007-L1033)

```diff
- 
-     function Je(II, LI, eI, AI) {
-       var XI;
-       const aI = II.runs.at(-1),
-         KI = null !== (XI = null === aI || void 0 === aI ? void 0 : aI.callbacks) && void 0 !== XI ? XI : [],
-         SI = new Map,
-         fI = II => {
-           const LI = SI.get(II.line);
-           SI.set(II.line, LI ? function(II, LI) {
-             const [eI, AI] = ce(LI) > ce(II) || ce(LI) === ce(II) && LI.lastAt >= II.lastAt ? [LI, II] : [II, LI];
-             return {
-               ...eI,
-               count: eI.kind === AI.kind ? eI.count + AI.count : eI.count,
-               lastAt: Math.max(eI.lastAt, AI.lastAt),
-               entryIds: [...eI.entryIds, ...AI.entryIds]
-             }
- ... (11 more removed lines; see GitHub link above)
+     const UG = [{
+         key: "Ctrl-Space",
+         run: HV
+       }, {
+         mac: "Alt-`",
+         run: HV
+       }, {
+         mac: "Alt-i",
+         run: HV
+       }, {
+         key: "Escape",
+         run: VV => {
+           let GV = VV.state.field(WV, !1);
+           return !(!GV || !GV.active.some((VV => 0 != VV.state))) && (VV.dispatch({
+             effects: YV.of(null)
+           }), !0)
```

#### 75. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1035-L1041` → after: `L1526-L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1526-L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1526-L1542) · [Before (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1035-L1041)

```diff
-         const II = uI.codeBlock && LI === bL.b ? yL.k : uI.callback;
-         if (void 0 === II) continue;
-         if ("log" === uI.kind) {
-           GI ??= Se(eI);
-           const LI = ye(GI, uI.text, II, KI);
-           void 0 !== LI && fI(ve(uI, LI, "line"));
-           continue
+       }, {
+         key: "ArrowDown",
+         run: PV(!0)
+       }, {
+         key: "ArrowUp",
+         run: PV(!1)
+       }, {
+         key: "PageDown",
+         run: PV(!0, "page")
+       }, {
+         key: "PageUp",
+         run: PV(!1, "page")
+       }, {
+         key: "Enter",
+         run: VV => {
+           let GV = VV.state.field(WV, !1);
+ ... (1 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1043-L1044` → after: `L1544-L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1544-L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1544-L1562) · [Before (L1043-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1043-L1044)

```diff
-         const XI = II === yL.k ? void 0 : Ge(eI, II);
-         void 0 !== XI && fI(ve(uI, XI, "callback"))
+       }],
+       JG = kV.u.highest(iV.bb.computeN([OV], (VV => VV.facet(OV).defaultKeymap ? [UG] : [])))
+   },
+   54599: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => IV,
+       f: () => MV,
+       j: () => dV,
+       k: () => XV
+     });
+     var kV = FV(54460);
+     class iV {
+       constructor(VV, GV, FV, kV) {
+         this.origin = VV, this.changes = GV, this.effects = FV, this.clientID = kV
+       }
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1049-L1050` → after: `L1591-L1595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1591-L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1591-L1595) · [Before (L1049-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1049-L1050)

```diff
-     function Be(II, LI) {
-       return (0, SL.y)(BL.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${II}`, LI)
+     function IV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [yV, fV.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, VV))]
```

#### 78. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1053-L1055` → after: `L1598-L1627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1598-L1627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1598-L1627) · [Before (L1053-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1053-L1055)

```diff
-     function he(II, LI, eI) {
-       const AI = document.createElement(II);
-       return AI.className = LI, eI.appendChild(AI), AI
+     function dV(VV, GV) {
+       let {
+         version: FV,
+         unconfirmed: IV
+       } = VV.field(yV), {
+         clientID: dV
+       } = VV.facet(fV);
+       FV += GV.length;
+       let XV = [],
+         MV = null,
+         LV = 0;
+       for (let iV of GV) {
+         let VV = LV < IV.length ? IV[LV] : null;
+         VV && VV.clientID == iV.clientID ? (MV && (MV = MV.map(VV.changes, !0)), XV = kV.C.mapEffects(XV, iV.changes), LV++) : (XV = kV.C.mapEffects(XV, iV.changes), iV.effects && (XV = XV.concat(iV.effects)), MV = MV ? MV.compose(iV.changes) : iV.changes)
+       }
+       if (LV && (IV = IV.slice(LV)), IV.length && (MV && (IV = IV.map((VV => {
+ ... (14 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1085-L1104` → after: `L1630-L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1630-L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1630-L1631) · [Before (L1085-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1085-L1104)

```diff
-     function Ue(II, LI, eI) {
-       return LI.notes.flatMap((AI => {
-         const XI = function(II, LI, eI) {
-           if (eI < 1 || eI > II.lines) return null;
-           const {
-             from: AI,
-             to: XI
-           } = II.line(eI);
-           return {
-             pos: LI.mapPos(AI, 1),
-             stale: !1 !== LI.touchesRange(AI, XI)
-           }
-         }(LI.ran, LI.changes, AI.line);
-         return XI ? [{
-           ...AI,
-           path: II,
- ... (4 more removed lines; see GitHub link above)
+     function XV(VV) {
+       return VV.field(yV).unconfirmed
```

#### 80. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1108-L1117` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1635) · [Before (L1108-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1108-L1117)

```diff
-       return JSON.stringify(II.map((II => {
-         let {
-           line: LI,
-           kind: eI,
-           anchor: AI,
-           count: XI,
-           text: aI
-         } = II;
-         return [LI, eI, AI, XI, aI]
-       })))
+       return VV.field(yV).version
```

#### 81. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1119-L1121` → after: `L1637-L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1637-L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1637-L1647) · [Before (L1119-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1119-L1121)

```diff
-     class We extends FI.r {
-       constructor(II, LI) {
-         super(), this.note = II, this.toggle = LI
+   },
+   54494: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => RG
+     });
+     var kV = FV(54484);
+     class iV {
+       constructor(VV, GV, FV, kV, iV, lV, fV, KV, yV) {
+         let IV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
+           dV = arguments.length > 10 ? arguments[10] : void 0;
+         this.p = VV, this.stack = GV, this.state = FV, this.reducePos = kV, this.pos = iV, this.score = lV, this.buffer = fV, this.bufferBase = KV, this.curContext = yV, this.lookAhead = IV, this.parent = dV
```

#### 82. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1123-L1125` → after: `L1649-L1650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1649-L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1649-L1650) · [Before (L1123-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1123-L1125)

```diff
-       eq(II) {
-         const [LI, eI] = [this.note, II.note];
-         return LI.line === eI.line && LI.kind === eI.kind && LI.anchor === eI.anchor && LI.text === eI.text && LI.count === eI.count && LI.stale === eI.stale
+       toString() {
+         return `[${this.stack.filter(((VV,GV)=>GV%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
```

#### 83. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1127-L1143` → after: `L1652-L1655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1652-L1655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1652-L1655) · [Before (L1127-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1127-L1143)

```diff
-       toDOM() {
-         const {
-           note: II
-         } = this, LI = document.createElement("span");
-         LI.className = `cm-codeNoteChip cm-codeNote-${II.kind}`, LI.classList.toggle("cm-codeNoteSomewhere", "callback" === II.anchor), LI.classList.toggle("cm-codeNoteStale", II.stale), LI.setAttribute("role", "button"), LI.title = II.text;
-         const eI = document.createElement("span");
-         if (eI.className = "cm-codeNoteChipText", eI.textContent = function(II) {
-             return "log" === II.kind ? II.text : (0, Ae.d)(II.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
-           }(II), LI.appendChild(eI), II.count > 1) {
-           const eI = document.createElement("span");
-           eI.className = "cm-codeNoteChipCount", eI.textContent = `\xd7${II.count}`, LI.appendChild(eI)
-         }
-         return LI.addEventListener("mousedown", (II => {
-           II.preventDefault()
-         })), LI.addEventListener("click", (() => {
-           this.toggle(II.line)
- ... (1 more removed lines; see GitHub link above)
+       static start(VV, GV) {
+         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           kV = VV.parser.context;
+         return new iV(VV, [], GV, FV, FV, 0, [], 0, kV ? new lV(kV, kV.start) : null, 0, null)
```

#### 84. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1145-L1148` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1657-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1657-L1658) · [Before (L1145-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1145-L1148)

```diff
-     }
-     class Fe extends FI.l {
-       constructor(II) {
-         super(), this.note = II
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 85. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1150-L1152` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1660-L1661) · [Before (L1150-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1150-L1152)

```diff
-       eq(II) {
-         var LI, eI, AI, XI, aI, KI;
-         return (null === (LI = this.note) || void 0 === LI ? void 0 : LI.kind) === (null === (eI = II.note) || void 0 === eI ? void 0 : eI.kind) && (null === (AI = this.note) || void 0 === AI ? void 0 : AI.anchor) === (null === (XI = II.note) || void 0 === XI ? void 0 : XI.anchor … [truncated]
+       pushState(VV, GV) {
+         this.stack.push(this.state, GV, this.bufferBase + this.buffer.length), this.state = VV
```

#### 86. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1154-L1155` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1663-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1663-L1666) · [Before (L1154-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1154-L1155)

```diff
-       toDOM() {
-         const II = document.createElement("span"),
+       reduce(VV) {
+         var GV;
+         let FV = VV >> 19,
+           kV = 65535 & VV,
```

#### 87. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1157-L1159` → after: `L1668-L1689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1668-L1689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1668-L1689) · [Before (L1157-L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1157-L1159)

```diff
-             note: LI
-           } = this;
-         return II.className = LI ? `cm-codeNoteDot cm-codeNote-${LI.kind}` : "cm-codeNoteDot", II.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === LI || void 0 === LI ? void 0 : LI.anchor)), II.classList.toggle("cm-codeNoteStale", !0 === (null === LI || void 0 == … [truncated]
+             parser: iV
+           } = this.p,
+           lV = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           fV = iV.dynamicPrecedence(kV);
+         if (fV && (this.score += fV), 0 == FV) return this.pushState(iV.getGoto(this.state, kV, !0), this.reducePos), kV < iV.minRepeatTerm && this.storeNode(kV, this.reducePos, this.reducePos, lV ? 8 : 4, !0), void this.reduceContext(kV, this.reducePos);
+         let KV = this.stack.length - 3 * (FV - 1) - (262144 & VV ? 6 : 0),
+           yV = KV ? this.stack[KV - 2] : this.p.ranges[0].from,
+           IV = this.reducePos - yV;
+         IV >= 2e3 && !(null === (GV = this.p.parser.nodeSet.types[kV]) || void 0 === GV ? void 0 : GV.isAnonymous) && (yV == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = IV) : this.p.lastBigReductionSize < IV && (this.p.bigReductionCou … [truncated]
+         let dV = KV ? this.stack[KV - 1] : 0,
+           XV = this.bufferBase + this.buffer.length - dV;
+         if (kV < iV.minRepeatTerm || 131072 & VV) {
+           let VV = iV.stateFlag(this.state, 1) ? this.pos : this.reducePos;
+           this.storeNode(kV, yV, VV, XV + 4, !0)
+         }
+         if (262144 & VV) this.state = this.stack[KV];
+ ... (6 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1161-L1259` → after: `L1691-L1711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1691-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1691-L1711) · [Before (L1161-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1161-L1259)

```diff
-     }
- 
-     function le(II, LI, eI) {
-       var AI;
-       if (!LI.errors && !LI.logs) return [];
-       const XI = null !== (AI = Ce.get(eI)) && void 0 !== AI ? AI : new Map;
-       Ce.set(eI, XI);
-       const aI = WI.J.define({
-           create(AI) {
-             const aI = eI.getState(),
-               KI = Te(aI),
-               SI = XI.get(II),
-               fI = {
-                 ran: AI.doc,
-                 changes: WI.ChangeSet.empty(AI.doc.length),
-                 lostEdits: !1
- ... (83 more removed lines; see GitHub link above)
+       storeNode(VV, GV, FV) {
+         let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
+           iV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if (0 == VV && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
+           let VV = this,
+             kV = this.buffer.length;
+           if (0 == kV && VV.parent && (kV = VV.bufferBase - VV.parent.bufferBase, VV = VV.parent), kV > 0 && 0 == VV.buffer[kV - 4] && VV.buffer[kV - 1] > -1) {
+             if (GV == FV) return;
+             if (VV.buffer[kV - 2] >= GV) return void(VV.buffer[kV - 2] = FV)
+           }
+         }
+         if (iV && this.pos != FV) {
+           let iV = this.buffer.length;
+           if (iV > 0 && (0 != this.buffer[iV - 4] || this.buffer[iV - 1] < 0)) {
+             let VV = !1;
+             for (let GV = iV; GV > 0 && this.buffer[GV - 2] > FV; GV -= 4)
+ ... (5 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1261` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1713-L1714) · [Before (L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1261)

```diff
-         }, KI.set(II, LI)), LI
+           this.buffer[iV] = VV, this.buffer[iV + 1] = GV, this.buffer[iV + 2] = FV, this.buffer[iV + 3] = kV
+         } else this.buffer.push(VV, GV, FV, kV)
```

#### 90. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1263-L1272` → after: `L1716-L1755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1716-L1755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1716-L1755) · [Before (L1263-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1263-L1272)

```diff
-       const fI = FI.o.fromClass(class {
-         constructor(II) {
-           this.view = II, this.Oe = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = II => {
-             const LI = this.view.state.field(aI).openLine;
-             this.view.dispatch({
-               effects: me.of(LI === II ? null : II)
-             })
-           }, this.Oe = this.chips(), this.unsubscribe = eI.subscribe((() => {
-             this.schedule()
-           }))
+       shift(VV, GV, FV, kV) {
+         if (131072 & VV) this.pushState(65535 & VV, this.pos);
+         else if (0 == (262144 & VV)) {
+           let iV = VV,
+             {
+               parser: lV
+             } = this.p;
+           this.pos = kV;
+           let fV = lV.stateFlag(iV, 1);
+           !fV && (kV > FV || GV <= lV.maxNode) && (this.reducePos = kV), this.pushState(iV, fV ? FV : Math.min(FV, this.reducePos)), this.shiftContext(GV, FV), GV <= lV.maxNode && this.buffer.push(GV, FV, kV, 4)
+         } else this.pos = kV, this.shiftContext(GV, FV), GV <= this.p.parser.maxNode && this.buffer.push(GV, FV, kV, 4)
+       }
+       apply(VV, GV, FV, kV) {
+         65536 & VV ? this.reduce(VV) : this.shift(VV, GV, FV, kV)
+       }
+       useNode(VV, GV) {
+ ... (24 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1274-L1276` → after: `L1757-L1769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1757-L1769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1757-L1769) · [Before (L1274-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1274-L1276)

```diff
-         update(LI) {
-           const eI = LI.state.field(aI);
-           (LI.docChanged || LI.viewportChanged || LI.startState.field(aI) !== eI) && (this.Oe = this.chips()), LI.docChanged && this.schedule(), XI.set(II, eI)
+       }
+       recoverByInsert(VV) {
+         if (this.stack.length >= 300) return [];
+         let GV = this.p.parser.nextStates(this.state);
+         if (GV.length > 8 || this.stack.length >= 120) {
+           let FV = [];
+           for (let kV, iV = 0; iV < GV.length; iV += 2)(kV = GV[iV + 1]) != this.state && this.p.parser.hasAction(kV, VV) && FV.push(GV[iV], kV);
+           if (this.stack.length < 120)
+             for (let VV = 0; FV.length < 8 && VV < GV.length; VV += 2) {
+               let kV = GV[VV + 1];
+               FV.some(((VV, GV) => 1 & GV && VV == kV)) || FV.push(GV[VV], kV)
+             }
+           GV = FV
```

#### 92. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1278-L1280` → after: `L1771-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1771-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1771-L1776) · [Before (L1278-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1278-L1280)

```diff
-         destroy() {
-           var II;
-           window.clearTimeout(null !== (II = this.timer) && void 0 !== II ? II : void 0), this.unsubscribe()
+         let FV = [];
+         for (let kV = 0; kV < GV.length && FV.length < 4; kV += 2) {
+           let VV = GV[kV + 1];
+           if (VV == this.state) continue;
+           let iV = this.split();
+           iV.pushState(VV, this.pos), iV.storeNode(0, iV.pos, iV.pos, 4, !0), iV.shiftContext(GV[kV], this.pos), iV.reducePos = this.pos, iV.score -= 200, FV.push(iV)
```

#### 93. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1282-L1344` → after: `L1778-L1792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1778-L1792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1778-L1792) · [Before (L1282-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1282-L1344)

```diff
-         chips() {
-           const {
-             state: II
-           } = this.view, LI = [... function(II, LI, eI) {
-             const AI = II.filter(LI).sort(((II, LI) => ce(LI) - ce(II) || II.line - LI.line));
-             return new Set(AI.slice(0, eI))
-           }(II.field(aI).placed, (LI => {
-             const {
-               from: eI,
-               to: AI
-             } = II.doc.line(LI.lineNow);
-             return this.view.gLI.some((II => II.from <= AI && II.to >= eI))
-           }), ze)].map((LI => FI.d.widget({
-             widget: new We(LI, this.toggle),
-             side: 1
-           }).range(II.doc.line(LI.lineNow).to)));
- ... (47 more removed lines; see GitHub link above)
+         return FV
+       }
+       forceReduce() {
+         let {
+           parser: VV
+         } = this.p, GV = VV.stateSlot(this.state, 5);
+         if (0 == (65536 & GV)) return !1;
+         if (!VV.validAction(this.state, GV)) {
+           let FV = GV >> 19,
+             kV = 65535 & GV,
+             iV = this.stack.length - 3 * FV;
+           if (iV < 0 || VV.getGoto(this.stack[iV], kV, !1) < 0) {
+             let VV = this.findForcedReduction();
+             if (null == VV) return !1;
+             GV = VV
```

#### 94. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1347-L1411` → after: `L1796-L1814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1796-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1796-L1814) · [Before (L1347-L1411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1347-L1411)

```diff
-       })]
-     }
-     var ne = eI(42577);
- 
-     function De(II, LI, eI) {
-       const AI = eI || "\n",
-         XI = II.getSourceFile(LI);
-       (null === XI || void 0 === XI ? void 0 : XI.text) !== AI && (XI && II.deleteFile(LI), II.createFile(LI, AI))
-     }
-     const Oe = new WeakMap;
- 
-     function Me(II, LI) {
-       let eI;
-       const AI = new Map;
-       return XI => {
-         var aI, KI, SI;
- ... (49 more removed lines; see GitHub link above)
+         return this.reducePos = this.pos, this.reduce(GV), !0
+       }
+       findForcedReduction() {
+         let {
+           parser: VV
+         } = this.p, GV = [], FV = (kV, iV) => {
+           if (!GV.includes(kV)) return GV.push(kV), VV.allActions(kV, (GV => {
+             if (393216 & GV);
+             else if (65536 & GV) {
+               let FV = (GV >> 19) - iV;
+               if (FV > 1) {
+                 let kV = 65535 & GV,
+                   iV = this.stack.length - 3 * FV;
+                 if (iV >= 0 && VV.getGoto(this.stack[iV], kV, !1) >= 0) return FV << 19 | 65536 | kV
+               }
+             } else {
+ ... (3 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1416-L1428` → after: `L1875-L1877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1875-L1877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1875-L1877) · [Before (L1416-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1416-L1428)

```diff
-     const Ne = {
-       position: 80,
-       render(II) {
-         const LI = Oe.get(II);
-         if (!LI) return null;
-         const eI = document.createElement("span");
-         return eI.className = "cm-completionDetail", eI.textContent = LI.knownType.get(LI.typeKey) || "\xa0", LI.whenVisible(eI, (() => {
-           const II = LI.details();
-           if (II) {
-             const AI = cI().displayPartsToString(II.displayParts);
-             LI.knownType.set(LI.typeKey, AI), eI.textContent = AI || "\xa0"
-           }
-         })), eI
+     class lV {
+       constructor(VV, GV) {
+         this.tracker = VV, this.context = GV, this.hash = VV.strict ? VV.hash(GV) : 0
```

#### 96. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1430` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1879) · [Before (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1430)

```diff
-     };
+     }
```

#### 97. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1432-L1440` → after: `L1881-L1882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1881-L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1881-L1882) · [Before (L1432-L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1432-L1440)

```diff
-       constructor() {
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((II => {
-           for (const AI of II) {
-             var LI, eI;
-             if (AI.isIntersecting) null === (LI = this.observer) || void 0 === LI || LI.unobserve(AI.target), null === (eI = this.callbacks.get(AI.target)) || void 0 === eI || eI()
-           }
-         })), this.whenVisible = (II, LI) => {
-           this.observer ? (this.callbacks.set(II, LI), this.observer.observe(II)) : LI()
-         }
+       constructor(VV) {
+         this.start = VV, this.state = VV.state, this.stack = VV.stack, this.base = this.stack.length
```

#### 98. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1442-L1444` → after: `L1884-L1920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1884-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1884-L1920) · [Before (L1442-L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1442-L1444)

```diff
-       disconnect() {
-         var II;
-         null === (II = this.observer) || void 0 === II || II.disconnect()
+       reduce(VV) {
+         let GV = 65535 & VV,
+           FV = VV >> 19;
+         0 == FV ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (FV - 1);
+         let kV = this.start.p.parser.getGoto(this.stack[this.base - 3], GV, !0);
+         this.state = kV
+       }
+     }
+     class KV {
+       constructor(VV, GV, FV) {
+         this.stack = VV, this.pos = GV, this.index = FV, this.buffer = VV.buffer, 0 == this.index && this.maybeNext()
+       }
+       static create(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.bufferBase + VV.buffer.length;
+         return new KV(VV, GV, GV - VV.bufferBase)
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1459-L1472` → after: `L1925-L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1925-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1925-L1968) · [Before (L1459-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1459-L1472)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- 
-       function eI(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const AI = [];
-         for (const XI of II) {
-           let II;
-           II = "punctuation" === XI.kind ? Ve.text : "parameterName" === XI.kind ? Ve.parameterName : LI, AI.push({
-             str: XI.text,
-             style: {
-               color: II,
-               opacity: eI ? .5 : void 0
-             }
-           })
+       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof VV) return VV;
+       let FV = null;
+       for (let kV = 0, iV = 0; kV < VV.length;) {
+         let lV = 0;
+         for (;;) {
+           let GV = VV.charCodeAt(kV++),
+             FV = !1;
+           if (126 == GV) {
+             lV = 65535;
+             break
+           }
+           GV >= 92 && GV--, GV >= 34 && GV--;
+           let iV = GV - 32;
+           if (iV >= 46 && (iV -= 46, FV = !0), lV += iV, FV) break;
+           lV *= 46
+ ... (28 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1476-L1481` → after: `L1972-L2047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR1972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L1972-L2047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L1972-L2047) · [Before (L1476-L1481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1476-L1481)

```diff
-       const AI = [];
-       if (AI.push(...eI(II.prefixDisplayParts, Ve.text)), II.parameters.length > 0) {
-         AI.push("\n");
-         for (let XI = 0; XI < II.parameters.length; XI++) {
-           const aI = II.parameters[XI];
-           AI.push("\t"), AI.push(...eI(aI.displayParts, Ve.parameter, null !== LI && XI !== LI)), AI.push("\n")
+       clipPos(VV) {
+         if (VV >= this.range.from && VV < this.range.to) return VV;
+         for (let GV of this.ranges)
+           if (GV.to > VV) return Math.max(VV, GV.from);
+         return this.end
+       }
+       peek(VV) {
+         let GV, FV, kV = this.chunkOff + VV;
+         if (kV >= 0 && kV < this.chunk.length) GV = this.pos + VV, FV = this.chunk.charCodeAt(kV);
+         else {
+           let kV = this.resolveOffset(VV, 1);
+           if (null == kV) return -1;
+           if (GV = kV, GV >= this.chunk2Pos && GV < this.chunk2Pos + this.chunk2.length) FV = this.chunk2.charCodeAt(GV - this.chunk2Pos);
+           else {
+             let VV = this.rangeIndex,
+               kV = this.range;
+ ... (60 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1486-L1495` → after: `L2052-L2061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2052-L2061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2052-L2061) · [Before (L1486-L1495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1486-L1495)

```diff
-     var xe = function(II) {
-       return II[II.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", II[II.DuplicateIdentifier = 2300] = "DuplicateIdentifier", II
-     }(xe || {});
-     const Ye = new Set([xe.DuplicateIdentifier]),
-       re = new Set([xe.VariableDefinedElsewhere]),
-       Re = new Set([]),
-       qe = "/index.js";
- 
-     function te(II) {
-       return "/" + II
+     class MV {
+       constructor(VV, GV) {
+         this.data = VV, this.id = GV
+       }
+       token(VV, GV) {
+         let {
+           parser: FV
+         } = GV.p;
+         RV(this.data, VV, GV, this.id, FV.data, FV.tokenPrecTable)
+       }
```

#### 102. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1497-L1499` → after: `L2063-L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2063-L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2063-L2080) · [Before (L1497-L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1497-L1499)

```diff
- 
-     function ge(II) {
-       return !!II && ((0, dI.t)(II) || (0, dI.q)(II))
+     MV.prototype.contextual = MV.prototype.fallback = MV.prototype.extend = !1;
+     class LV {
+       constructor(VV, GV, FV) {
+         this.precTable = GV, this.elseToken = FV, this.data = "string" == typeof VV ? yV(VV) : VV
+       }
+       token(VV, GV) {
+         let FV = VV.pos,
+           kV = 0;
+         for (;;) {
+           let FV = VV.next < 0,
+             iV = VV.resolveOffset(1, 1);
+           if (RV(this.data, VV, GV, 0, this.data, this.precTable), VV.token.value > -1) break;
+           if (null == this.elseToken) return;
+           if (FV || kV++, null == iV) break;
+           VV.reset(iV, VV.token)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1501-L1510` → after: `L2082-L2086`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2082-L2086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2082-L2086) · [Before (L1501-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1501-L1510)

```diff
- 
-     function Pe(II, LI, eI) {
-       return () => {
-         let AI = [...LI.languageService.getSemanticDiagnostics(eI), ...LI.languageService.getSyntacticDiagnostics(eI)];
-         return AI = AI.filter((II => !(0, mI.G)(II.start) && !(0, mI.G)(II.length) && !Ye.has(II.code))), II || (AI = AI.filter((II => !re.has(II.code)))), AI.map((II => ({
-           from: II.start,
-           to: II.start + II.length,
-           message: "string" === typeof II.messageText ? II.messageText : II.messageText.messageText,
-           severity: Re.has(II.code) ? "warning" : "error"
-         })))
+     LV.prototype.contextual = MV.prototype.fallback = MV.prototype.extend = !1;
+     class jV {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.token = VV, this.contextual = !!GV.contextual, this.fallback = !!GV.fallback, this.extend = !!GV.extend
```

#### 104. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1514-L1528` → after: `L2090-L2121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2090-L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2090-L2121) · [Before (L1514-L1528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1514-L1528)

```diff
-     function be(II) {
-       return LI => {
-         const eI = document.createElement("div");
-         eI.className = "CodeEditorTooltip";
-         let AI = !1;
-         return queueMicrotask((() => {
-           AI || (SI.render((0, je.jsx)(TI.b, {
-             text: II
-           }), eI), LI.requestMeasure())
-         })), {
-           dom: eI,
-           destroy() {
-             AI = !0, queueMicrotask((() => {
-               SI.unmountComponentAtNode(eI)
-             }))
+     function RV(VV, GV, FV, kV, iV, lV) {
+       let fV = 0,
+         KV = 1 << kV,
+         {
+           dialect: yV
+         } = FV.p.parser;
+       VV: for (; 0 != (KV & VV[fV]);) {
+         let FV = VV[fV + 1];
+         for (let XV = fV + 3; XV < FV; XV += 2)
+           if ((VV[XV + 1] & KV) > 0) {
+             let FV = VV[XV];
+             if (yV.allows(FV) && (-1 == GV.token.value || GV.token.value == FV || gV(FV, GV.token.value, iV, lV))) {
+               GV.acceptToken(FV);
+               break
+             }
+           } let kV = GV.next,
+ ... (16 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1535-L1601` → after: `L2130-L2165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2130-L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2130-L2165) · [Before (L1535-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1535-L1601)

```diff
-       return AI => {
-         var XI;
-         if (!LI) return [];
-         const aI = null === (XI = AI.selection.cT[0]) || void 0 === XI ? void 0 : XI.head;
-         if (void 0 === aI) return [];
-         const KI = II.languageService.getSignatureHelpItems(eI, aI, {});
-         if (!KI || !KI.items.length) return [];
-         const SI = KI.applicableSpan.start - KI.items[0].prefixDisplayParts.map((II => II.text)).join("").length,
-           fI = KI.applicableSpan.start,
-           GI = AI.doc.lineAt(aI),
-           uI = GI.from,
-           yI = Math.min(GI.to, aI);
-         let TI, HI;
-         return SI < uI ? (TI = uI, HI = yI) : (TI = SI, HI = fI), [{
-           pos: TI,
-           end: HI,
- ... (51 more removed lines; see GitHub link above)
+       for (let kV, iV = GV; 65535 != (kV = VV[iV]); iV++)
+         if (kV == FV) return iV - GV;
+       return -1
+     }
+ 
+     function gV(VV, GV, FV, kV) {
+       let iV = eV(FV, kV, GV);
+       return iV < 0 || eV(FV, kV, VV) < iV
+     }
+     const YV = "undefined" != typeof process && {
+       NODE_ENV: "production",
+       PUBLIC_URL: "",
+       WDS_SOCKET_HOST: void 0,
+       WDS_SOCKET_PATH: void 0,
+       WDS_SOCKET_PORT: void 0,
+       FAST_REFRESH: !0,
+ ... (20 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1603-L1609` → after: `L2167-L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2167-L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2167-L2202) · [Before (L1603-L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1603-L1609)

```diff
-         });
-         if (aI.documentation) {
-           fI.push("\n\n");
-           for (const II of aI.documentation) fI.push({
-             str: II.text,
-             style: {
-               color: Ve.docs
+     }
+     class OV {
+       constructor(VV, GV) {
+         this.fragments = VV, this.nodeSet = GV, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
+       }
+       nextFragment() {
+         let VV = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (VV) {
+           for (this.safeFrom = VV.openStart ? oV(VV.tree, VV.from + VV.offset, 1) - VV.offset : VV.from, this.safeTo = VV.openEnd ? oV(VV.tree, VV.to + VV.offset, -1) - VV.offset : VV.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(VV.tree), this.start.push(-VV.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(VV) {
+         if (VV < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= VV;) this.nextFragment();
+         if (!this.fragment) return null;
+ ... (20 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1611` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2204-L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2204-L2205) · [Before (L1611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1611)

```diff
-           })
+             this.index[GV]++, fV + lV.length >= Math.max(this.safeFrom, VV) && (this.trees.push(lV), this.start.push(fV), this.index.push(0))
+           } else this.index[GV]++, this.nextStart = fV + lV.length
```

#### 108. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1621-L1815` → after: `L2209-L2231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2209-L2231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2209-L2231) · [Before (L1621-L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1621-L1815)

```diff
-     const IA = {
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
- ... (179 more removed lines; see GitHub link above)
+     class tV {
+       constructor(VV, GV) {
+         this.stream = GV, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = VV.tokenizers.map((VV => new IV))
+       }
+       getActions(VV) {
+         let GV = 0,
+           FV = null,
+           {
+             parser: kV
+           } = VV.p,
+           {
+             tokenizers: iV
+           } = kV,
+           lV = kV.stateSlot(VV.state, 3),
+           fV = VV.curContext ? VV.curContext.hash : 0,
+           KV = 0;
+ ... (7 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1817-L1843` → after: `L2233-L2258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2233-L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2233-L2258) · [Before (L1817-L1843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1817-L1843)

```diff
-         }), De(II, OL, KI), SI(KI))
-       }));
-       const ZL = (0, KI.useMemo)((() => {
-         if (!uL) return [];
-         const {
-           Vy: II,
-           fsMap: eI
-         } = uL;
-         ! function(II, LI, eI, AI) {
-           if (II.getSourceFile(eI)) return;
-           const XI = AI || "\n";
-           LI.set(eI, XI), II.createFile(eI, XI)
-         }(II, eI, OL, (IL ? UL.current : mL.current) || "\n");
-         const KI = LI && ge(IL ? null !== LL && void 0 !== LL ? LL : "index.ts" : kI),
-           SI = [(0, XI.b)({
-             jsx: !1,
- ... (11 more removed lines; see GitHub link above)
+         }
+         for (; this.actions.length > GV;) this.actions.pop();
+         return KV && VV.setLookAhead(KV), FV || VV.pos != this.stream.end || (FV = new IV, FV.value = VV.p.parser.eofTerm, FV.start = FV.end = VV.pos, GV = this.addActions(VV, FV.value, FV.end, GV)), this.mainToken = FV, this.actions
+       }
+       getMainToken(VV) {
+         if (this.mainToken) return this.mainToken;
+         let GV = new IV,
+           {
+             pos: FV,
+             p: kV
+           } = VV;
+         return GV.start = FV, GV.end = Math.min(FV + 1, kV.stream.end), GV.value = FV == kV.stream.end ? kV.parser.eofTerm : 0, GV
+       }
+       updateCachedToken(VV, GV, FV) {
+         let kV = this.stream.clipPos(FV.pos);
+         if (GV.token(this.stream.reset(kV, VV), FV), VV.value > -1) {
+ ... (10 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1845-L1867` → after: `L2260-L2282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2260-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2260-L2282) · [Before (L1845-L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1845-L1867)

```diff
-             update(II) {
-               (II.docChanged || II.viewportChanged) && this.scheduleParse()
-             }
-             destroy() {
-               null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
-             }
-             scheduleParse() {
-               null === this.timeout && (this.timeout = setTimeout((() => {
-                 this.timeout = null;
-                 const II = this.view.viewport.to;
-                 (0, QI.xb)(this.view.state, II) || (0, QI.W)(this.view, II, iI) || this.scheduleParse()
-               }), VI))
-             }
-           }), ...oI, ...AL, aI.d.lineWrapping, aI.o.define({
-             create: ke(II, RI, OL),
-             update(LI, eI) {
- ... (7 more removed lines; see GitHub link above)
+         } else VV.value = 0, VV.end = this.stream.clipPos(kV + 1)
+       }
+       putAction(VV, GV, FV, kV) {
+         for (let iV = 0; iV < kV; iV += 3)
+           if (this.actions[iV] == VV) return kV;
+         return this.actions[kV++] = VV, this.actions[kV++] = GV, this.actions[kV++] = FV, kV
+       }
+       addActions(VV, GV, FV, kV) {
+         let {
+           state: iV
+         } = VV, {
+           parser: lV
+         } = VV.p, {
+           data: fV
+         } = lV;
+         for (let KV = 0; KV < 2; KV++)
+ ... (7 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1869-L1875` → after: `L2284-L2318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2284-L2318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2284-L2318) · [Before (L1869-L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1869-L1875)

```diff
-             update(II) {
-               const LI = II.view.dom.querySelector(".cm-search");
-               if (LI !== this.searchPanel) {
-                 if (this.searchPanel = LI, !this.searchPanel) return;
-                 this.searchPanel.addEventListener("keydown", (II => {
-                   "Escape" === II.key && (0, JI.d)(this.view), II.stopPropagation()
-                 }))
+             fV[VV] == GV && (kV = this.putAction(aV(fV, VV + 1), GV, FV, kV))
+           }
+         return kV
+       }
+     }
+     class qV {
+       constructor(VV, GV, FV, kV) {
+         this.parser = VV, this.input = GV, this.ranges = kV, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new  … [truncated]
+         let {
+           from: lV
+         } = kV[0];
+         this.stacks = [iV.start(this, VV.top[0], lV)], this.fragments = FV.length && this.stream.end - lV > 4 * VV.bufferLength ? new OV(FV, VV.nodeSet) : null
+       }
+       get parsedPos() {
+         return this.minStackPos
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L1878-L2004` → after: `L2321-L2354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2321-L2354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2321-L2354) · [Before (L1878-L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L1878-L2004)

```diff
-           })];
-         var fI;
-         LI && !IL && lL && SI.push((fI = {
-           source: MI.h,
-           now: Date.now,
-           translate: hL,
-           plainWords: pL
-         }, [FL.init((() => nL(fI))), DL(fI), jL(fI)])), KL && !IL && SI.push(ee(LI ? null !== kI && void 0 !== kI ? kI : zI.d : bL.b, SL)), GL && !IL && SI.push(le(LI ? null !== kI && void 0 !== kI ? kI : zI.d : bL.b, {
-           errors: sL,
-           logs: WL
-         }, GL));
-         const GI = BL.current;
-         if (GI && !IL) {
-           SI.push(... function(II, LI, eI, AI, XI) {
-             let aI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-             const KI = (0, dI.C)(eI),
- ... (111 more removed lines; see GitHub link above)
+             break
+           }
+         }
+         if (!iV.length) {
+           let GV = VV && function(VV) {
+             let GV = null;
+             for (let FV of VV) {
+               let VV = FV.p.stoppedAt;
+               (FV.pos == FV.p.stream.end || null != VV && FV.pos > VV) && FV.p.parser.stateFlag(FV.state, 2) && (!GV || GV.score < FV.score) && (GV = FV)
+             }
+             return GV
+           }(VV);
+           if (GV) return YV && console.log("Finish with " + this.stackID(GV)), this.stackToTree(GV);
+           if (this.parser.strict) throw YV && VV && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + kV);
+           this.recovering || (this.recovering = 5)
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2006-L2011` → after: `L2356-L3163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L2356-L3163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L2356-L3163) · [Before (L2006-L2011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2006-L2011)

```diff
-               });
-             return [(0, sI.b)({
-               startVersion: II,
-               clientID: LI
-             }), SI]
-           }(TL, HL, GI.docKey, GI.httpConfig, (II => {
+                 iV.splice(FV--, 1)
+               }
+             }
+           }
+           iV.length > 12 && (iV.sort(((VV, GV) => GV.score - VV.score)), iV.splice(12, iV.length - 12))
+         }
+         this.minStackPos = iV[0].pos;
+         for (let lV = 1; lV < iV.length; lV++) iV[lV].pos < this.minStackPos && (this.minStackPos = iV[lV].pos);
+         return null
+       }
+       stopAt(VV) {
+         if (null != this.stoppedAt && this.stoppedAt < VV) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = VV
+       }
+       advanceStack(VV, GV, FV) {
+         let iV = VV.pos,
+ ... (792 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2013-L2031` → after: `L3165-L3175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR3165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L3165-L3175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L3165-L3175) · [Before (L2013-L2031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2013-L2031)

```diff
-             null === (LI = cL.current) || void 0 === LI || LI.call(cL, II)
-           }), TI));
-           const II = function(II, LI) {
-             const eI = (0, dI.C)(II);
-             return {
-               extensions: [tI],
-               connect(II) {
-                 if (LI) {
-                   const eI = LI.map((II => xI.of({
-                     playerId: II.playerId,
-                     playerName: II.playerName,
-                     colour: II.colour,
-                     anchor: II.anchor,
-                     head: II.head,
-                     lastMoved: Date.now()
-                   })));
- ... (3 more removed lines; see GitHub link above)
+             let FV, {
+                 head: iV
+               } = VV,
+               lV = (0, nV.ib)(fV).resolveInner(iV - 1, -1);
+             if ("JSXStartTag" == lV.name && (lV = lV.parent), fV.doc.sliceString(iV - 1, iV) != kV || "JSXAttributeValue" == lV.name && lV.to > iV);
+             else {
+               if (">" == kV && "JSXFragmentTag" == lV.name) return {
+                 range: VV,
+                 changes: {
+                   from: iV,
+                   insert: "</>"
```

#### 115. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2033-L2053` → after: `L3177-L3187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR3177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L3177-L3187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L3177-L3187) · [Before (L2033-L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2033-L2053)

```diff
-                 const AI = DI.i.subscribe("codeCollab", (LI => {
-                     if (LI.docKey === eI)
-                       if (LI.type === dI.i.RemoteCursor) II.dispatch({
-                         effects: xI.of({
-                           playerId: LI.playerId,
-                           playerName: LI.playerName,
-                           colour: LI.colour,
-                           anchor: LI.anchor,
-                           head: LI.head,
-                           lastMoved: Date.now()
-                         })
-                       });
-                       else if (LI.type === dI.i.Presence) {
-                       const eI = JSON.parse(LI.peers),
-                         AI = new Set(eI.map((II => II.playerId))),
-                         XI = II.state.field(tI),
- ... (5 more removed lines; see GitHub link above)
+               };
+               if ("/" == kV && "JSXStartCloseTag" == lV.name) {
+                 let VV = lV.parent,
+                   kV = VV.parent;
+                 if (kV && VV.from == iV - 2 && ((FV = eG(fV.doc, kV.firstChild, iV)) || "JSXFragmentTag" == (null === (GV = kV.firstChild) || void 0 === GV ? void 0 : GV.name))) {
+                   let VV = `${FV}>`;
+                   return {
+                     range: xV.k.cursor(iV + VV.length, -1),
+                     changes: {
+                       from: iV,
+                       insert: VV
```

#### 116. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2055-L2062` → after: `L3189-L3204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR3189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L3189-L3204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L3189-L3204) · [Before (L2055-L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2055-L2062)

```diff
-                   })),
-                   XI = setInterval((() => {
-                     II.dom.isConnected ? II.dispatch({
-                       effects: rI.of(Date.now())
-                     }) : clearInterval(XI)
-                   }), EI);
-                 return () => {
-                   DI.i.unsubscribe(AI), clearInterval(XI)
+                   }
+                 }
+               } else if (">" == kV) {
+                 let GV = function(VV) {
+                   for (;;) {
+                     if ("JSXOpenTag" == VV.name || "JSXSelfClosingTag" == VV.name || "JSXFragmentTag" == VV.name) return VV;
+                     if ("JSXEscape" == VV.name || !VV.parent) return null;
+                     VV = VV.parent
+                   }
+                 }(lV);
+                 if (GV && "JSXOpenTag" == GV.name && !/^\/?>|^<\//.test(fV.doc.sliceString(iV, iV + 2)) && (FV = eG(fV.doc, GV, iV))) return {
+                   range: VV,
+                   changes: {
+                     from: iV,
+                     insert: `</${FV}>`
+                   }
```

#### 117. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2066-L2084` → after: `L3208-L3373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR3208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L3208-L3373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L3208-L3373) · [Before (L2066-L2084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2066-L2084)

```diff
-           }(GI.docKey, GI.existingCursors);
-           SI.push(...II.extensions), CL.current = II.connect
-         } else CL.current = null;
-         return SI
-       }), [LI, uL, RI, TL, HL, OL, kI, IL, LL, TI, KL, SL, sL, WL, lL, GL]);
-       if (!uL || !gI && !IL) return (0, je.jsx)("div", {
-         className: "CodeEditorContent",
-         children: (0, je.jsx)(hI.e, {})
-       });
-       const QL = IL ? `plugin-${IL}-${null!==LL&&void 0!==LL?LL:"index.ts"}` : gI ? `collab-${gI.clientID}` : `local-${LI}`;
-       return (0, je.jsx)(aI.t, {
-         value: IL ? null !== eL && void 0 !== eL ? eL : "" : eI,
-         onChange: SI,
-         extensions: ZL,
-         className: "CodeEditorContent",
-         theme: qI ? PL : "dark",
- ... (3 more removed lines; see GitHub link above)
+             return {
+               range: VV
+             }
+           }));
+         return !KV.changes.empty && (VV.dispatch([lV, fV.update(KV, {
+           userEvent: "input.complete",
+           scrollIntoView: !0
+         })]), !0)
+       }))
+   },
+   54480: (VV, GV, FV) => {
+     FV.d(GV, {
+       $: () => XV,
+       B: () => YG,
+       E: () => zV,
+       H: () => IG,
+ ... (150 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L2086-L2088` → after: `L3375-L17227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR3375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L3375-L17227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/357.js#L3375-L17227) · [Before (L2086-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/357.js#L2086-L2088)

```diff
-           JL.current = II, zL.current = null !== (LI = null === gI || void 0 === gI ? void 0 : gI.clientID) && void 0 !== LI ? LI : null, NL(II), dL.current && dL.current(), CL.current && (dL.current = CL.current(II))
-         }
-       }, QL)
+           let iV = null === (kV = VV.field(MV.state, !1)) || void 0 === kV ? void 0 : kV.context;
+           if (!iV) return null;
+           let lV = iV.viewport;
+           iV.updateViewport({
+             from: 0,
+             to: GV
+           });
+           let fV = iV.isDone(GV) || iV.work(FV, GV) ? iV.tree : null;
+           return iV.updateViewport(lV), fV
+         }(VV.state, GV, FV);
+       return kV != RV(VV.state) && VV.dispatch({}), !!kV
+     }
+     class YV {
+       constructor(VV) {
+         this.doc = VV, this.cursorPos = 0, this.string = "", this.cursor = VV.iter()
+       }
+ ... (13837 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (208 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   54676: (II, LI, eI) => {
+   54460: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L6-L8) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L6-L8)

```diff
-       c: () => OL,
-       f: () => mL,
-       g: () => hL,
+       b: () => YG,
+       e: () => DV,
+       ChangeSet: () => CV,
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L10-L12` → after: `L10-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L10-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L10-L28) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L10-L12)

```diff
-       j: () => ML,
-       l: () => GI,
-       n: () => TL
+       k: () => vV,
+       n: () => UG,
+       p: () => HV,
+       q: () => mV,
+       u: () => iG,
+       z: () => vG,
+       y: () => SG,
+       B: () => EG,
+       C: () => OG,
+       F: () => hV,
+       J: () => RV,
+       N: () => tG,
+       R: () => cV,
+       T: () => aV,
+       U: () => JG,
+       Y: () => VF,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L39` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L30-L40) · [Before (L14-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14-L39)

```diff
-     var AI = eI(54678),
-       XI = eI(54685),
-       aI = eI(54700);
-     class KI {
-       constructor(II, LI, eI, AI) {
-         this.state = II, this.pos = LI, this.explicit = eI, this.view = AI, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(II) {
-         let LI = (0, aI.Bb)(this.state).resolveInner(this.pos, -1);
-         for (; LI && II.indexOf(LI.name) < 0;) LI = LI.parent;
-         return LI ? {
-           from: LI.from,
-           to: this.pos,
-           text: this.state.sliceDoc(LI.from, this.pos),
-           type: LI.type
-         } : null
- ... (10 more removed lines; see GitHub link above)
+     let kV = [],
+       iV = [];
+ 
+     function lV(VV) {
+       if (VV < 768) return !1;
+       for (let GV = 0, FV = kV.length;;) {
+         let lV = GV + FV >> 1;
+         if (VV < kV[lV]) FV = lV;
+         else {
+           if (!(VV >= iV[lV])) return !0;
+           GV = lV + 1
```

#### 5. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L41-L46` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L42) · [Before (L41-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L41-L46)

```diff
-       }
-       get aborted() {
-         return null == this.abortListeners
-       }
-       addEventListener(II, LI, eI) {
-         "abort" == II && this.abortListeners && (this.abortListeners.push(LI), eI && eI.onDocChange && (this.abortOnDocChange = !0))
+         if (GV == FV) return !1
```

#### 6. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L51-L54` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L47-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L47-L52) · [Before (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L51-L54)

```diff
-       let LI = Object.keys(II).join(""),
-         eI = /\w/.test(LI);
-       return eI && (LI = LI.replace(/\w/g, "")), `[${eI?"\\w":""}${LI.replace(/[^\w\s]/g,"\\$&")}]`
-     }
+       return VV >= 127462 && VV <= 127487
+     }(() => {
+       let VV = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let GV = 0, FV = 0; GV < VV.length; GV++)(GV % 2 ? iV : kV).push(FV += VV[GV])
+     })();
+     const KV = 8205;
```

#### 7. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L56-L80` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L54-L55) · [Before (L56-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L56-L80)

```diff
-     function fI(II) {
-       let LI = II.map((II => "string" == typeof II ? {
-           label: II
-         } : II)),
-         [eI, AI] = LI.every((II => /^\w+$/.test(II.label))) ? [/\w*$/, /\w+$/] : function(II) {
-           let LI = Object.create(null),
-             eI = Object.create(null);
-           for (let {
-               label: XI
-             }
-             of II) {
-             LI[XI[0]] = !0;
-             for (let II = 1; II < XI.length; II++) eI[XI[II]] = !0
-           }
-           let AI = SI(LI) + SI(eI) + "*$";
-           return [new RegExp("^" + AI), new RegExp(AI)]
- ... (9 more removed lines; see GitHub link above)
+     function yV(VV, GV) {
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? IV : dV)(VV, GV, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 8. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L83-L87` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L58-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L58-L73) · [Before (L83-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L83-L87)

```diff
-     function GI(II, LI) {
-       return eI => {
-         for (let LI = (0, aI.Bb)(eI.state).resolveInner(eI.pos, -1); LI; LI = LI.parent) {
-           if (II.indexOf(LI.name) > -1) return null;
-           if (LI.type.isTop) break
+     function IV(VV, GV, FV) {
+       if (GV == VV.length) return GV;
+       GV && MV(VV.charCodeAt(GV)) && LV(VV.charCodeAt(GV - 1)) && GV--;
+       let kV = XV(VV, GV);
+       for (GV += jV(kV); GV < VV.length;) {
+         let iV = XV(VV, GV);
+         if (kV == KV || iV == KV || FV && lV(iV)) GV += jV(iV), kV = iV;
+         else {
+           if (!fV(iV)) break;
+           {
+             let FV = 0,
+               kV = GV - 2;
+             for (; kV >= 0 && fV(XV(VV, kV));) FV++, kV -= 2;
+             if (FV % 2 == 0) break;
+             GV += 2
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L92-L94` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L78-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L78-L83) · [Before (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L92-L94)

```diff
-     class uI {
-       constructor(II, LI, eI, AI) {
-         this.completion = II, this.source = LI, this.match = eI, this.score = AI
+ 
+     function dV(VV, GV, FV) {
+       for (; GV > 0;) {
+         let kV = IV(VV, GV - 2, FV);
+         if (kV < GV) return kV;
+         GV--
```

#### 10. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L98-L99` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L88-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L88-L92) · [Before (L98-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L98-L99)

```diff
-     function yI(II) {
-       return II.selection.main.from
+     function XV(VV, GV) {
+       let FV = VV.charCodeAt(GV);
+       if (!LV(FV) || GV + 1 == VV.length) return FV;
+       let kV = VV.charCodeAt(GV + 1);
+       return MV(kV) ? kV - 56320 + (FV - 55296 << 10) + 65536 : FV
```

#### 11. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L102-L107` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L95-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L95-L96) · [Before (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L102-L107)

```diff
-     function TI(II, LI) {
-       var eI;
-       let {
-         source: AI
-       } = II, XI = LI && "^" != AI[0], aI = "$" != AI[AI.length - 1];
-       return XI || aI ? new RegExp(`${XI?"^":""}(?:${AI})${aI?"$":""}`, null !== (eI = II.flags) && void 0 !== eI ? eI : II.ignoreCase ? "i" : "") : II
+     function MV(VV) {
+       return VV >= 56320 && VV < 57344
```

#### 12. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L111-L132` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L99-L100) · [Before (L111-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L111-L132)

```diff
-     function vI(II, LI, eI, XI) {
-       let {
-         main: aI
-       } = II.selection, KI = eI - aI.from, SI = XI - aI.from;
-       return {
-         ...II.changeByRange((fI => {
-           if (fI != aI && eI != XI && II.sliceDoc(fI.from + KI, fI.from + SI) != II.sliceDoc(eI, XI)) return {
-             range: fI
-           };
-           let GI = II.toText(LI);
-           return {
-             changes: {
-               from: fI.from + KI,
-               to: XI == aI.from ? fI.to : fI.from + SI,
-               insert: GI
-             },
- ... (6 more removed lines; see GitHub link above)
+     function LV(VV) {
+       return VV >= 55296 && VV < 56320
```

#### 13. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L137-L139` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L104) · [Before (L137-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L137-L139)

```diff
-       if (!Array.isArray(II)) return II;
-       let LI = cI.get(II);
-       return LI || cI.set(II, LI = fI(II)), LI
+       return VV < 65536 ? 1 : 2
```

#### 14. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L144-L154` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L107-L109) · [Before (L144-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L144-L154)

```diff
-       constructor(II) {
-         this.pattern = II, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let LI = 0; LI < II.length;) {
-           let eI = (0, AI.O)(II, LI),
-             XI = (0, AI.R)(eI);
-           this.chars.push(eI);
-           let aI = II.slice(LI, LI + XI),
-             KI = aI.toUpperCase();
-           this.folded.push((0, AI.O)(KI == aI ? aI.toLowerCase() : KI, 0)), LI += XI
-         }
-         this.astral = II.length != this.chars.length
+       lineAt(VV) {
+         if (VV < 0 || VV > this.length) throw new RangeError(`Invalid position ${VV} in document of length ${this.length}`);
+         return this.lineInner(VV, !1, 1, 0)
```

#### 15. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L156-L157` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L111-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L111-L113) · [Before (L156-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L156-L157)

```diff
-       ret(II, LI) {
-         return this.score = II, this.matched = LI, this
+       line(VV) {
+         if (VV < 1 || VV > this.lines) throw new RangeError(`Invalid line number ${VV} in ${this.lines}-line document`);
+         return this.lineInner(VV, !0, 1, 0)
```

#### 16. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L159-L205` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L115-L118) · [Before (L159-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L159-L205)

```diff
-       match(II) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (II.length < this.pattern.length) return null;
-         let {
-           chars: LI,
-           folded: eI,
-           any: XI,
-           precise: aI,
-           byWord: KI
-         } = this;
-         if (1 == LI.length) {
-           let XI = (0, AI.O)(II, 0),
-             aI = (0, AI.R)(XI),
-             KI = aI == II.length ? 0 : -100;
-           if (XI == LI[0]);
-           else {
- ... (31 more removed lines; see GitHub link above)
+       replace(VV, GV, FV) {
+         [VV, GV] = AV(this, VV, GV);
+         let kV = [];
+         return this.decompose(0, VV, kV, 2), FV.length && FV.decompose(0, FV.length, kV, 3), this.decompose(GV, this.length, kV, 1), gV.from(kV, this.length - (GV - VV) + FV.length)
```

#### 17. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L207-L214` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L120-L121) · [Before (L207-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L207-L214)

```diff
-       result(II, LI, eI) {
-         let XI = [],
-           aI = 0;
-         for (let KI of LI) {
-           let II = KI + (this.astral ? (0, AI.R)((0, AI.O)(eI, KI)) : 1);
-           aI && XI[aI - 1] == KI ? XI[aI - 1] = II : (XI[aI++] = KI, XI[aI++] = II)
-         }
-         return this.ret(II - eI.length, XI)
+       append(VV) {
+         return this.replace(this.length, this.length, VV)
```

#### 18. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L216-L219` → after: `L123-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L123-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L123-L127) · [Before (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L216-L219)

```diff
-     }
-     class zI {
-       constructor(II) {
-         this.pattern = II, this.matched = [], this.score = 0, this.folded = II.toLowerCase()
+       slice(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         [VV, GV] = AV(this, VV, GV);
+         let FV = [];
+         return this.decompose(VV, GV, FV, 0), gV.from(FV, GV - VV)
```

#### 19. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L221-L225` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L129-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L129-L139) · [Before (L221-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L221-L225)

```diff
-       match(II) {
-         if (II.length < this.pattern.length) return null;
-         let LI = II.slice(0, this.pattern.length),
-           eI = LI == this.pattern ? 0 : LI.toLowerCase() == this.folded ? -200 : null;
-         return null == eI ? null : (this.matched = [0, LI.length], this.score = eI + (II.length == this.pattern.length ? 0 : -100), this)
+       eq(VV) {
+         if (VV == this) return !0;
+         if (VV.length != this.length || VV.lines != this.lines) return !1;
+         let GV = this.scanIdentical(VV, 1),
+           FV = this.length - this.scanIdentical(VV, -1),
+           kV = new oV(this),
+           iV = new oV(VV);
+         for (let lV = GV, fV = GV;;) {
+           if (kV.next(lV), iV.next(lV), lV = 0, kV.lineBreak != iV.lineBreak || kV.done != iV.done || kV.value != iV.value) return !1;
+           if (fV += kV.value.length, kV.done || fV >= FV) return !0
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L227-L276` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L141-L142) · [Before (L227-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L227-L276)

```diff
-     }
-     const dI = AI.t.define({
-       combine: II => (0, AI.V)(II, {
-         activateOnTyping: !0,
-         activateOnCompletion: () => !1,
-         activateOnTypingDelay: 100,
-         selectOnOpen: !0,
-         override: null,
-         closeOnBlur: !0,
-         maxRenderedOptions: 100,
-         defaultKeymap: !0,
-         tooltipClass: () => "",
-         optionClass: () => "",
-         aboveCursor: !1,
-         icons: !0,
-         addToOptions: [],
- ... (34 more removed lines; see GitHub link above)
+       iter() {
+         return new oV(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
```

#### 21. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L278-L280` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L144-L146) · [Before (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L278-L280)

```diff
-       return {
-         style: `${TI}: ${SI/((LI.bottom-LI.top)/KI.offsetHeight)}px; max-width: ${fI/((LI.right-LI.left)/KI.offsetWidth)}px`,
-         class: "cm-completionInfo-" + (yI ? GI ? "left-narrow" : "right-narrow" : uI ? "left" : "right")
+       iterRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
+         return new OV(this, VV, GV)
```

#### 22. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L282-L294` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L148-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L148-L154) · [Before (L282-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L282-L294)

```diff
-     }
-     const mI = AI.F.define();
- 
-     function UI(II, LI, eI) {
-       if (II <= eI) return {
-         from: 0,
-         to: II
-       };
-       if (LI < 0 && (LI = 0), LI <= II >> 1) {
-         let II = Math.floor(LI / eI);
-         return {
-           from: II * eI,
-           to: (II + 1) * eI
+       iterLines(VV, GV) {
+         let FV;
+         if (null == VV) FV = this.iter();
+         else {
+           null == GV && (GV = this.lines + 1);
+           let kV = this.line(VV).from;
+           FV = this.iterRange(kV, Math.max(kV, GV == this.lines + 1 ? this.length : GV <= 1 ? 0 : this.line(GV - 1).to))
```

#### 23. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L297-L300` → after: `L158-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L158-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L158-L168) · [Before (L297-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L297-L300)

```diff
-       let AI = Math.floor((II - LI) / eI);
-       return {
-         from: II - (AI + 1) * eI,
-         to: II - AI * eI
+       toString() {
+         return this.sliceString(0)
+       }
+       toJSON() {
+         let VV = [];
+         return this.flatten(VV), VV
+       }
+       constructor() {}
+       static of (VV) {
+         if (0 == VV.length) throw new RangeError("A document must have at least one line");
+         return 1 != VV.length || VV[0] ? VV.length <= 32 ? new eV(VV) : gV.from(eV.split(VV, [])) : RV.empty
```

#### 24. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L303-L365` → after: `L171-L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L171-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L171-L178) · [Before (L303-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L303-L365)

```diff
-     class sI {
-       constructor(II, LI, eI) {
-         this.view = II, this.stateField = LI, this.applyCompletion = eI, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
-           read: () => this.measureInfo(),
-           write: II => this.placeInfo(II),
-           key: this
-         }, this.space = null, this.currentClass = "";
-         let AI = II.state.field(LI),
-           {
-             options: XI,
-             selected: aI
-           } = AI.open,
-           KI = II.state.facet(dI);
-         this.optionContent = function(II) {
-           let LI = II.addToOptions.slice();
-           return II.icons && LI.push({
- ... (47 more removed lines; see GitHub link above)
+     class eV extends RV {
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(VV) {
+           let GV = -1;
+           for (let FV of VV) GV += FV.length + 1;
+           return GV
+         }(VV);
+         super(), this.text = VV, this.length = GV
```

#### 25. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L367-L368` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L180-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L180-L181) · [Before (L367-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L367-L368)

```diff
-       mount() {
-         this.updateSel()
+       get lines() {
+         return this.text.length
```

#### 26. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L370-L373` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L183-L184) · [Before (L370-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L370-L373)

```diff
-       showOptions(II, LI) {
-         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(II, LI, this.range)), this.list.addEventListener("scroll", (() => {
-           this.info && this.view.requestMeasure(this.placeInfoReq)
-         }))
+       get children() {
+         return null
```

#### 27. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L375-L385` → after: `L186-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L186-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L186-L191) · [Before (L375-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L375-L385)

```diff
-       update(II) {
-         var LI;
-         let eI = II.state.field(this.stateField),
-           AI = II.startState.field(this.stateField);
-         if (this.updateTooltipClass(II.state), eI != AI) {
-           let {
-             options: XI,
-             selected: aI,
-             disabled: KI
-           } = eI.open;
-           AI.open && AI.open.options == XI || (this.range = UI(XI.length, aI, II.state.facet(dI).maxRenderedOptions), this.showOptions(XI, eI.id)), this.updateSel(), KI != (null === (LI = AI.open) || void 0 === LI ? void 0 : LI.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
+       lineInner(VV, GV, FV, kV) {
+         for (let iV = 0;; iV++) {
+           let lV = this.text[iV],
+             fV = kV + lV.length;
+           if ((GV ? FV : fV) >= VV) return new qV(kV, fV, FV, lV);
+           kV = fV + 1, FV++
```

#### 28. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L388-L393` → after: `L194-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L194-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L194-L221) · [Before (L388-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L388-L393)

```diff
-       updateTooltipClass(II) {
-         let LI = this.tooltipClass(II);
-         if (LI != this.currentClass) {
-           for (let II of this.currentClass.split(" ")) II && this.dom.classList.remove(II);
-           for (let II of LI.split(" ")) II && this.dom.classList.add(II);
-           this.currentClass = LI
+       decompose(VV, GV, FV, kV) {
+         let iV = VV <= 0 && GV >= this.length ? this : new eV(wV(this.text, VV, GV), Math.min(GV, this.length) - Math.max(0, VV));
+         if (1 & kV) {
+           let VV = FV.pop(),
+             GV = YV(iV.text, VV.text.slice(), 0, iV.length);
+           if (GV.length <= 32) FV.push(new eV(GV, VV.length + iV.length));
+           else {
+             let VV = GV.length >> 1;
+             FV.push(new eV(GV.slice(0, VV)), new eV(GV.slice(VV)))
+           }
+         } else FV.push(iV)
+       }
+       replace(VV, GV, FV) {
+         if (!(FV instanceof eV)) return super.replace(VV, GV, FV);
+         [VV, GV] = AV(this, VV, GV);
+         let kV = YV(this.text, YV(FV.text, wV(this.text, 0, VV)), GV),
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L396-L397` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L225-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L225-L226) · [Before (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L396-L397)

```diff
-       positioned(II) {
-         this.space = II, this.info && this.view.requestMeasure(this.placeInfoReq)
+       flatten(VV) {
+         for (let GV of this.text) VV.push(GV)
```

#### 30. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L399-L417` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L228-L229) · [Before (L399-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L399-L417)

```diff
-       updateSel() {
-         let II = this.view.state.field(this.stateField),
-           LI = II.open;
-         (LI.selected > -1 && LI.selected < this.range.from || LI.selected >= this.range.to) && (this.range = UI(LI.options.length, LI.selected, this.view.state.facet(dI).maxRenderedOptions), this.showOptions(LI.options, II.id));
-         let eI = this.updateSelectedOption(LI.selected);
-         if (eI) {
-           this.destroyInfo();
-           let {
-             completion: AI
-           } = LI.options[LI.selected], {
-             info: aI
-           } = AI;
-           if (!aI) return;
-           let KI = "string" === typeof aI ? document.createTextNode(aI) : aI(AI);
-           if (!KI) return;
-           "then" in KI ? KI.then((LI => {
- ... (3 more removed lines; see GitHub link above)
+       scanIdentical() {
+         return 0
```

#### 31. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L419-L430` → after: `L231-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L231-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L231-L241) · [Before (L419-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L419-L430)

```diff
-       addInfoPane(II, LI) {
-         this.destroyInfo();
-         let eI = this.info = document.createElement("div");
-         if (eI.className = "cm-tooltip cm-completionInfo", eI.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != II.nodeType) eI.appendChild(II), this.infoDestroy = null;
-         else {
-           let {
-             dom: LI,
-             destroy: AI
-           } = II;
-           eI.appendChild(LI), this.infoDestroy = AI || null
-         }
-         this.dom.appendChild(eI), this.view.requestMeasure(this.placeInfoReq)
+       static split(VV, GV) {
+         let FV = [],
+           kV = -1;
+         for (let iV of VV) FV.push(iV), kV += iV.length + 1, 32 == FV.length && (GV.push(new eV(FV, kV)), FV = [], kV = -1);
+         return kV > -1 && GV.push(new eV(FV, kV)), GV
+       }
+     }
+     class gV extends RV {
+       constructor(VV, GV) {
+         super(), this.children = VV, this.length = GV, this.lines = 0;
+         for (let FV of VV) this.lines += FV.lines
```

#### 32. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L432-L440` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L243-L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L243-L250) · [Before (L432-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L432-L440)

```diff
-       updateSelectedOption(II) {
-         let LI = null;
-         for (let eI = this.list.firstChild, AI = this.range.from; eI; eI = eI.nextSibling, AI++) "LI" == eI.nodeName && eI.id ? AI == II ? eI.hasAttribute("aria-selected") || (eI.setAttribute("aria-selected", "true"), LI = eI) : eI.hasAttribute("aria-selected") && (eI.removeAttri … [truncated]
-         return LI && function(II, LI) {
-           let eI = II.getBoundingClientRect(),
-             AI = LI.getBoundingClientRect(),
-             XI = eI.height / II.offsetHeight;
-           AI.top < eI.top ? II.scrollTop -= (eI.top - AI.top) / XI : AI.bottom > eI.bottom && (II.scrollTop += (AI.bottom - eI.bottom) / XI)
-         }(this.list, LI), LI
+       lineInner(VV, GV, FV, kV) {
+         for (let iV = 0;; iV++) {
+           let lV = this.children[iV],
+             fV = kV + lV.length,
+             KV = FV + lV.lines - 1;
+           if ((GV ? KV : fV) >= VV) return lV.lineInner(VV, GV, FV, kV);
+           kV = fV + 1, FV = KV + 1
+         }
```

#### 33. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L442-L455` → after: `L252-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L252-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L252-L258) · [Before (L442-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L442-L455)

```diff
-       measureInfo() {
-         let II = this.dom.querySelector("[aria-selected]");
-         if (!II || !this.info) return null;
-         let LI = this.dom.getBoundingClientRect(),
-           eI = this.info.getBoundingClientRect(),
-           AI = II.getBoundingClientRect(),
-           XI = this.space;
-         if (!XI) {
-           let II = this.dom.ownerDocument.documentElement;
-           XI = {
-             left: 0,
-             top: 0,
-             right: II.clientWidth,
-             bottom: II.clientHeight
+       decompose(VV, GV, FV, kV) {
+         for (let iV = 0, lV = 0; lV <= GV && iV < this.children.length; iV++) {
+           let fV = this.children[iV],
+             KV = lV + fV.length;
+           if (VV <= KV && GV >= lV) {
+             let iV = kV & ((lV <= VV ? 1 : 0) | (KV >= GV ? 2 : 0));
+             lV >= VV && KV <= GV && !iV ? FV.push(fV) : fV.decompose(VV - lV, GV - lV, FV, iV)
```

#### 34. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L463-L481` → after: `L263-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L263-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L263-L273) · [Before (L463-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L463-L481)

```diff
-       createListBox(II, LI, eI) {
-         const AI = document.createElement("ul");
-         AI.id = LI, AI.setAttribute("role", "listbox"), AI.setAttribute("aria-expanded", "true"), AI.setAttribute("aria-label", this.view.state.phrase("Completions")), AI.addEventListener("mousedown", (II => {
-           II.target == AI && II.preventDefault()
-         }));
-         let XI = null;
-         for (let aI = eI.from; aI < eI.to; aI++) {
-           let {
-             completion: KI,
-             match: SI
-           } = II[aI], {
-             section: fI
-           } = KI;
-           if (fI) {
-             let II = "string" == typeof fI ? fI : fI.name;
-             if (II != XI && (aI > eI.from || 0 == eI.from))
- ... (3 more removed lines; see GitHub link above)
+       replace(VV, GV, FV) {
+         if ([VV, GV] = AV(this, VV, GV), FV.lines < this.lines)
+           for (let kV = 0, iV = 0; kV < this.children.length; kV++) {
+             let lV = this.children[kV],
+               fV = iV + lV.length;
+             if (VV >= iV && GV <= fV) {
+               let KV = lV.replace(VV - iV, GV - iV, FV),
+                 yV = this.lines - lV.lines + KV.lines;
+               if (KV.lines < yV >> 4 && KV.lines > yV >> 6) {
+                 let iV = this.children.slice();
+                 return iV[kV] = KV, new gV(iV, this.length - (GV - VV) + FV.length)
```

#### 35. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L484-L491` → after: `L279-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L279-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L279-L289) · [Before (L484-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L484-L491)

```diff
-           const GI = AI.appendChild(document.createElement("li"));
-           GI.id = LI + "-" + aI, GI.setAttribute("role", "option");
-           let uI = this.optionClass(KI);
-           uI && (GI.className = uI);
-           for (let II of this.optionContent) {
-             let LI = II(KI, this.view.state, this.view, SI);
-             LI && GI.appendChild(LI)
-           }
+         return super.replace(VV, GV, FV)
+       }
+       sliceString(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
+         [VV, GV] = AV(this, VV, GV);
+         let kV = "";
+         for (let iV = 0, lV = 0; iV < this.children.length && lV <= GV; iV++) {
+           let fV = this.children[iV],
+             KV = lV + fV.length;
+           lV > VV && iV && (kV += FV), VV < KV && GV > lV && (kV += fV.sliceString(VV - lV, GV - lV, FV)), lV = KV + 1
```

#### 36. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L493` → after: `L291-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L291-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L291-L294) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L493)

```diff
-         return eI.from && AI.classList.add("cm-completionListIncompleteTop"), eI.to < II.length && AI.classList.add("cm-completionListIncompleteBottom"), AI
+         return kV
+       }
+       flatten(VV) {
+         for (let GV of this.children) GV.flatten(VV)
```

#### 37. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L495-L496` → after: `L296-L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L296-L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L296-L306) · [Before (L495-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L495-L496)

```diff
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
+       scanIdentical(VV, GV) {
+         if (!(VV instanceof gV)) return 0;
+         let FV = 0,
+           [kV, iV, lV, fV] = GV > 0 ? [0, 0, this.children.length, VV.children.length] : [this.children.length - 1, VV.children.length - 1, -1, -1];
+         for (;; kV += GV, iV += GV) {
+           if (kV == lV || iV == fV) return FV;
+           let KV = this.children[kV],
+             yV = VV.children[iV];
+           if (KV != yV) return FV + KV.scanIdentical(yV, GV);
+           FV += KV.length + 1
+         }
```

#### 38. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L498-L499` → after: `L308-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L308-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L308-L336) · [Before (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L498-L499)

```diff
-       destroy() {
-         this.destroyInfo()
+       static from(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV.reduce(((VV, GV) => VV + GV.length + 1), -1),
+           FV = 0;
+         for (let MV of VV) FV += MV.lines;
+         if (FV < 32) {
+           let FV = [];
+           for (let GV of VV) GV.flatten(FV);
+           return new eV(FV, GV)
+         }
+         let kV = Math.max(32, FV >> 5),
+           iV = kV << 1,
+           lV = kV >> 1,
+           fV = [],
+           KV = 0,
+           yV = -1,
+           IV = [];
+ ... (13 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L504` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L341-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L341-L348) · [Before (L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L504)

```diff
-       return eI => new sI(eI, II, LI)
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
+       for (let iV = 0, lV = 0, fV = !0; lV < VV.length && iV <= kV; lV++) {
+         let KV = VV[lV],
+           yV = iV + KV.length;
+         yV >= FV && (yV > kV && (KV = KV.slice(0, kV - iV)), iV < FV && (KV = KV.slice(FV - iV)), fV ? (GV[GV.length - 1] += KV, fV = !1) : GV.push(KV)), iV = yV + 1
+       }
+       return GV
```

#### 40. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L507-L508` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L351-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L351-L352) · [Before (L507-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L507-L508)

```diff
-     function FI(II) {
-       return 100 * (II.boost || 0) + (II.apply ? 10 : 0) + (II.info ? 5 : 0) + (II.type ? 1 : 0)
+     function wV(VV, GV, FV) {
+       return YV(VV, [""], GV, FV)
```

#### 41. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L511-L574` → after: `L356-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L356-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L356-L379) · [Before (L511-L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L511-L574)

```diff
-       constructor(II, LI, eI, AI, XI, aI) {
-         this.options = II, this.attrs = LI, this.tooltip = eI, this.timestamp = AI, this.selected = XI, this.disabled = aI
-       }
-       setSelected(II, LI) {
-         return II == this.selected || II >= this.options.length ? this : new lI(this.options, MI(LI, II), this.tooltip, this.timestamp, II, this.disabled)
-       }
-       static build(II, LI, eI, AI, XI, aI) {
-         if (AI && !aI && II.some((II => II.isPending))) return AI.setDisabled();
-         let KI = function(II, LI) {
-           let eI = [],
-             AI = null,
-             XI = null,
-             aI = II => {
-               eI.push(II);
-               let {
-                 section: LI
- ... (48 more removed lines; see GitHub link above)
+       constructor(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         this.dir = GV, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [VV], this.offsets = [GV > 0 ? 1 : (VV instanceof eV ? VV.text.length : VV.children.length) << 1]
+       }
+       nextInner(VV, GV) {
+         for (this.done = this.lineBreak = !1;;) {
+           let FV = this.nodes.length - 1,
+             kV = this.nodes[FV],
+             iV = this.offsets[FV],
+             lV = iV >> 1,
+             fV = kV instanceof eV ? kV.text.length : kV.children.length;
+           if (lV == (GV > 0 ? fV : 0)) {
+             if (0 == FV) return this.done = !0, this.value = "", this;
+             GV > 0 && this.offsets[FV - 1]++, this.nodes.pop(), this.offsets.pop()
+           } else if ((1 & iV) == (GV > 0 ? 0 : 1)) {
+             if (this.offsets[FV] += GV, 0 == VV) return this.lineBreak = !0, this.value = "\n", this;
+ ... (8 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L594-L601` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L383-L385) · [Before (L594-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L594-L601)

```diff
-       map(II) {
-         return new lI(this.options, this.attrs, {
-           ...this.tooltip,
-           pos: II.mapPos(this.tooltip.pos)
-         }, this.timestamp, this.selected, this.disabled)
-       }
-       setDisabled() {
-         return new lI(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return VV < 0 && (this.nextInner(-VV, -this.dir), VV = this.value.length), this.nextInner(VV, this.dir)
```

#### 43. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L606` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L390) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L606)

```diff
-         this.active = II, this.id = LI, this.open = eI
+         this.value = "", this.done = !1, this.cursor = new oV(VV, GV > FV ? -1 : 1), this.pos = GV > FV ? VV.length : 0, this.from = Math.min(GV, FV), this.to = Math.max(GV, FV)
```

#### 44. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L608-L611` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L392-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L392-L396) · [Before (L608-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L608-L611)

```diff
-       static start() {
-         return new nI(NI, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
-       }
-       update(II) {
+       nextInner(VV, GV) {
+         if (GV < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
+         VV += Math.max(0, GV < 0 ? this.pos - this.to : this.from - this.pos);
+         let FV = GV < 0 ? this.pos - this.from : this.to - this.pos;
+         VV > FV && (VV = FV), FV -= VV;
```

#### 45. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L613-L633` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L398-L400) · [Before (L613-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L613-L633)

```diff
-           state: LI
-         } = II, eI = LI.facet(dI), AI = (eI.override || LI.languageDataAt("autocomplete", yI(LI)).map(JI)).map((LI => (this.active.find((II => II.source == LI)) || new jI(LI, this.active.some((II => 0 != II.state)) ? 1 : 0)).update(II, eI)));
-         AI.length == this.active.length && AI.every(((II, LI) => II == this.active[LI])) && (AI = this.active);
-         let XI = this.open,
-           aI = II.effects.some((II => II.is(iI)));
-         XI && II.docChanged && (XI = XI.map(II.changes)), II.selection || AI.some((LI => LI.hasResult() && II.changes.touchesRange(LI.from, LI.to))) || ! function(II, LI) {
-           if (II == LI) return !0;
-           for (let eI = 0, AI = 0;;) {
-             for (; eI < II.length && !II[eI].hasResult();) eI++;
-             for (; AI < LI.length && !LI[AI].hasResult();) AI++;
-             let XI = eI == II.length,
-               aI = AI == LI.length;
-             if (XI || aI) return XI == aI;
-             if (II[eI++].result != LI[AI++].result) return !1
-           }
-         }(AI, this.active) || aI ? XI = lI.build(AI, LI, this.id, XI, eI, aI) : XI && XI.disabled && !AI.some((II => II.isPending)) && (XI = null), !XI && AI.every((II => !II.isPending)) && AI.some((II => II.hasResult())) && (AI = AI.map((II => II.hasResult() ? new jI(II.source,  … [truncated]
- ... (5 more removed lines; see GitHub link above)
+           value: kV
+         } = this.cursor.next(VV);
+         return this.pos += (kV.length + VV) * GV, this.value = kV.length <= FV ? kV : GV < 0 ? kV.slice(kV.length - FV) : kV.slice(0, FV), this.done = !this.value, this
```

#### 46. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L635-L636` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L402-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L402-L404) · [Before (L635-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L635-L636)

```diff
-       get attrs() {
-         return this.open ? this.open.attrs : this.active.length ? DI : OI
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return VV < 0 ? VV = Math.max(VV, this.from - this.pos) : VV > 0 && (VV = Math.min(VV, this.to - this.pos)), this.nextInner(VV, this.cursor.dir)
```

#### 47. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L638-L657` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L406-L407) · [Before (L638-L657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L638-L657)

```diff
-     }
-     const DI = {
-         "aria-autocomplete": "list"
-       },
-       OI = {};
- 
-     function MI(II, LI) {
-       let eI = {
-         "aria-autocomplete": "list",
-         "aria-haspopup": "listbox",
-         "aria-controls": II
-       };
-       return LI > -1 && (eI["aria-activedescendant"] = II + "-" + LI), eI
-     }
-     const NI = [];
- 
- ... (4 more removed lines; see GitHub link above)
+       get lineBreak() {
+         return this.cursor.lineBreak && "" != this.value
```

#### 48. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L663-L685` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L411-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L411-L412) · [Before (L663-L685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L663-L685)

```diff
-       constructor(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.source = II, this.state = LI, this.explicit = eI
-       }
-       hasResult() {
-         return !1
-       }
-       get isPending() {
-         return 1 == this.state
-       }
-       update(II, LI) {
-         let eI = ZI(II, LI),
-           AI = this;
-         (8 & eI || 16 & eI && this.touches(II)) && (AI = new jI(AI.source, 0)), 4 & eI && 0 == AI.state && (AI = new jI(this.source, 1)), AI = AI.updateFor(II, eI);
-         for (let XI of II.effects)
-           if (XI.is(BI)) AI = new jI(AI.source, 1, XI.value);
- ... (7 more removed lines; see GitHub link above)
+       constructor(VV) {
+         this.inner = VV, this.afterBreak = !0, this.value = "", this.done = !1
```

#### 49. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L687-L688` → after: `L414-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L414-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L414-L421) · [Before (L687-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L687-L688)

```diff
-       map(II) {
-         return this
+       next() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           {
+             done: GV,
+             lineBreak: FV,
+             value: kV
+           } = this.inner.next(VV);
+         return GV && this.afterBreak ? (this.value = "", this.afterBreak = !1) : GV ? (this.done = !0, this.value = "") : FV ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = kV, this.afterBreak = !1), this
```

#### 50. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L690-L691` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L423-L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L423-L424) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L690-L691)

```diff
-       touches(II) {
-         return II.changes.touchesRange(yI(II.state))
+       get lineBreak() {
+         return !1
```

#### 51. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L694-L719` → after: `L427-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L427-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L427-L434) · [Before (L694-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L694-L719)

```diff
-     class QI extends jI {
-       constructor(II, LI, eI, AI, XI, aI) {
-         super(II, 3, LI), this.limit = eI, this.result = AI, this.from = XI, this.to = aI
-       }
-       hasResult() {
-         return !0
-       }
-       updateFor(II, LI) {
-         var eI;
-         if (!(3 & LI)) return this.map(II.changes);
-         let AI = this.result;
-         AI.map && !II.changes.empty && (AI = AI.map(AI, II.changes));
-         let XI = II.changes.mapPos(this.from),
-           aI = II.changes.mapPos(this.to, 1),
-           SI = yI(II.state);
-         if (SI > aI || !AI || 2 & LI && (yI(II.startState) == this.from || SI < this.limit)) return new jI(this.source, 4 & LI ? 1 : 0);
- ... (10 more removed lines; see GitHub link above)
+     "undefined" != typeof Symbol && (RV.prototype[Symbol.iterator] = function() {
+       return this.iter()
+     }, oV.prototype[Symbol.iterator] = OV.prototype[Symbol.iterator] = tV.prototype[Symbol.iterator] = function() {
+       return this
+     });
+     class qV {
+       constructor(VV, GV, FV, kV) {
+         this.from = VV, this.to = GV, this.number = FV, this.text = kV
```

#### 52. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L721-L722` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L436-L437) · [Before (L721-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L721-L722)

```diff
-       touches(II) {
-         return II.changes.touchesRange(this.from, this.to)
+       get length() {
+         return this.to - this.from
```

#### 53. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L725-L732` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L440-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L440-L443) · [Before (L725-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L725-L732)

```diff
-     const iI = AI.F.define({
-         map: (II, LI) => II.map((II => II.map(LI)))
-       }),
-       VI = AI.J.define({
-         create: () => nI.start(),
-         update: (II, LI) => II.update(LI),
-         provide: II => [XI.nb.from(II, (II => II.tooltip)), XI.i.contentAttributes.from(II, (II => II.attrs))]
-       });
+ 
+     function AV(VV, GV, FV) {
+       return [GV = Math.max(0, Math.min(VV.length, GV)), Math.max(GV, Math.min(VV.length, FV))]
+     }
```

#### 54. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L735-L740` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L446) · [Before (L735-L740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L735-L740)

```diff
-       const eI = LI.completion.apply || LI.completion.label;
-       let AI = II.state.field(VI).active.find((II => II.source == LI.source));
-       return AI instanceof QI && ("string" == typeof eI ? II.dispatch({
-         ...vI(II.state, eI, AI.from, AI.to),
-         annotations: HI.of(LI.completion)
-       }) : eI(II, LI.completion, AI.from, AI.to), !0)
+       return yV(VV, GV, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
```

#### 55. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L744-L14266` → after: `L449-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L449-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L449-L456) · [Before (L744-L14266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L744-L14266)

```diff
-     function YI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return eI => {
-         let AI = eI.state.field(VI, !1);
-         if (!AI || !AI.open || AI.open.disabled || Date.now() - AI.open.timestamp < eI.state.facet(dI).interactionDelay) return !1;
-         let aI, KI = 1;
-         "page" == LI && (aI = (0, XI.D)(eI, AI.open.tooltip)) && (KI = Math.max(2, Math.floor(aI.dom.offsetHeight / aI.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: SI
-         } = AI.open.options, fI = AI.open.selected > -1 ? AI.open.selected + KI * (II ? 1 : -1) : II ? 0 : SI - 1;
-         return fI < 0 ? fI = "page" == LI ? 0 : SI - 1 : fI >= SI && (fI = "page" == LI ? SI - 1 : 0), eI.dispatch({
-           effects: mI.of(fI)
-         }), !0
-       }
-     }
-     const rI = II => !!II.state.field(VI, !1) && (II.dispatch({
- ... (13507 more removed lines; see GitHub link above)
+     function cV(VV, GV) {
+       let FV = VV.charCodeAt(GV);
+       if (!((kV = FV) >= 55296 && kV < 56320) || GV + 1 == VV.length) return FV;
+       var kV;
+       let iV = VV.charCodeAt(GV + 1);
+       return function(VV) {
+         return VV >= 56320 && VV < 57344
+       }(iV) ? iV - 56320 + (FV - 55296 << 10) + 65536 : FV
```

#### 56. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14269-L14283` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L459-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L459-L460) · [Before (L14269-L14283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14269-L14283)

```diff
-     function BI(II, LI, eI, AI) {
-       switch (II) {
-         case -2:
-           return eI < LI;
-         case -1:
-           return AI >= LI && eI < LI;
-         case 0:
-           return eI < LI && AI > LI;
-         case 1:
-           return eI <= LI && AI > LI;
-         case 2:
-           return AI > LI;
-         case 4:
-           return !0
-       }
+     function pV(VV) {
+       return VV <= 65535 ? String.fromCharCode(VV) : (VV -= 65536, String.fromCharCode(55296 + (VV >> 10), 56320 + (1023 & VV)))
```

#### 57. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14286-L14299` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L463-L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L463-L464) · [Before (L14286-L14299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14286-L14299)

```diff
-     function hI(II, LI, eI, AI) {
-       for (var XI; II.from == II.to || (eI < 1 ? II.from >= LI : II.from > LI) || (eI > -1 ? II.to <= LI : II.to < LI);) {
-         let LI = !AI && II instanceof zI && II.index < 0 ? null : II.parent;
-         if (!LI) return II;
-         II = LI
-       }
-       let aI = AI ? 0 : HI.IgnoreOverlays;
-       if (AI)
-         for (let KI = II, SI = KI.parent; SI; KI = SI, SI = KI.parent) KI instanceof zI && KI.index < 0 && (null === (XI = SI.enter(LI, eI, aI)) || void 0 === XI ? void 0 : XI.from) != KI.from && (II = SI);
-       for (;;) {
-         let AI = II.enter(LI, eI, aI);
-         if (!AI) return II;
-         II = AI
-       }
+     function aV(VV) {
+       return VV < 65536 ? 1 : 2
```

#### 58. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14302-L14316` → after: `L471-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L471-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L471-L472) · [Before (L14302-L14316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14302-L14316)

```diff
-       cursor() {
-         return new WI(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
-       }
-       getChild(II) {
-         let LI = dI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
-         return LI.length ? LI[0] : null
-       }
-       getChildren(II) {
-         return dI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
-       }
-       resolve(II) {
-         return hI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
-       }
-       resolveInner(II) {
-         return hI(this, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
+       constructor(VV) {
+         this.sections = VV
```

#### 59. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14318-L14319` → after: `L474-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L474-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L474-L477) · [Before (L14318-L14319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14318-L14319)

```diff
-       matchContext(II) {
-         return CI(this.parent, II)
+       get length() {
+         let VV = 0;
+         for (let GV = 0; GV < this.sections.length; GV += 2) VV += this.sections[GV];
+         return VV
```

#### 60. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14321-L14327` → after: `L479-L483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L479-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L479-L483) · [Before (L14321-L14327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14321-L14327)

```diff
-       enterUnfinishedNodesBefore(II) {
-         let LI = this.childBefore(II),
-           eI = this;
-         for (; LI;) {
-           let II = LI.lastChild;
-           if (!II || II.to != LI.to) break;
-           II.type.isError && II.from == II.to ? (eI = LI, LI = II.prevSibling) : LI = II
+       get newLength() {
+         let VV = 0;
+         for (let GV = 0; GV < this.sections.length; GV += 2) {
+           let FV = this.sections[GV + 1];
+           VV += FV < 0 ? this.sections[GV] : FV
```

#### 61. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14331-L14349` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L487-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L487-L488) · [Before (L14331-L14349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14331-L14349)

```diff
-       get node() {
-         return this
-       }
-       get next() {
-         return this.parent
-       }
-     }
-     class zI extends pI {
-       constructor(II, LI, eI, AI) {
-         super(), this._tree = II, this.from = LI, this.index = eI, this._parent = AI
-       }
-       get type() {
-         return this._tree.type
-       }
-       get name() {
-         return this._tree.type.name
- ... (3 more removed lines; see GitHub link above)
+       get empty() {
+         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
```

#### 62. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14351-L14373` → after: `L490-L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L490-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L490-L494) · [Before (L14351-L14373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14351-L14373)

```diff
-       nextChild(II, LI, eI, AI) {
-         let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         for (let aI = this;;) {
-           for (let {
-               children: KI,
-               positions: fI
-             } = aI._tree, GI = LI > 0 ? KI.length : -1; II != GI; II += LI) {
-             let GI, uI = KI[II],
-               yI = fI[II] + aI.from;
-             if (XI & HI.EnterBracketed && uI instanceof vI && (GI = SI.get(uI)) && !GI.overlay && GI.bracketed && eI >= yI && eI <= yI + uI.length || BI(AI, eI, yI, yI + uI.length))
-               if (uI instanceof JI) {
-                 if (XI & HI.ExcludeBuffers) continue;
-                 let KI = uI.findChild(0, uI.buffer.length, LI, eI - yI, AI);
-                 if (KI > -1) return new mI(new wI(aI, uI, II, yI), null, KI)
-               } else if (XI & HI.IncludeAnonymous || !uI.type.isAnonymous || FI(uI)) {
-               let KI;
- ... (7 more removed lines; see GitHub link above)
+       iterGaps(VV) {
+         for (let GV = 0, FV = 0, kV = 0; GV < this.sections.length;) {
+           let iV = this.sections[GV++],
+             lV = this.sections[GV++];
+           lV < 0 ? (VV(FV, kV, iV), kV += iV) : kV += lV, FV += iV
```

#### 63. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14376-L14380` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L497-L498) · [Before (L14376-L14380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14376-L14380)

```diff
-       get firstChild() {
-         return this.nextChild(0, 1, 0, 4)
-       }
-       get lastChild() {
-         return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
+       iterChangedRanges(VV) {
+         EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 64. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14382-L14383` → after: `L500-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L500-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L500-L507) · [Before (L14382-L14383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14382-L14383)

```diff
-       childAfter(II) {
-         return this.nextChild(0, 1, II, 2)
+       get invertedDesc() {
+         let VV = [];
+         for (let GV = 0; GV < this.sections.length;) {
+           let FV = this.sections[GV++],
+             kV = this.sections[GV++];
+           kV < 0 ? VV.push(FV, kV) : VV.push(kV, FV)
+         }
+         return new DV(VV)
```

#### 65. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14385-L14386` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L509-L510) · [Before (L14385-L14386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14385-L14386)

```diff
-       childBefore(II) {
-         return this.nextChild(this._tree.children.length - 1, -1, II, -2)
+       composeDesc(VV) {
+         return this.empty ? VV : VV.empty ? this : rV(this, VV)
```

#### 66. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14388-L14389` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L512-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L512-L514) · [Before (L14388-L14389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14388-L14389)

```diff
-       prop(II) {
-         return this._tree.prop(II)
+       mapDesc(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return VV.empty ? this : uV(this, VV, GV)
```

#### 67. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14391-L14401` → after: `L516-L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L516-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L516-L533) · [Before (L14391-L14401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14391-L14401)

```diff
-       enter(II, LI) {
-         let eI, AI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (!(AI & HI.IgnoreOverlays) && (eI = SI.get(this._tree)) && eI.overlay) {
-           let XI = II - this.from,
-             aI = AI & HI.EnterBracketed && eI.bracketed;
-           for (let {
-               from: II,
-               to: AI
-             }
-             of eI.overlay)
-             if ((LI > 0 || aI ? II <= XI : II < XI) && (LI < 0 || aI ? AI >= XI : AI > XI)) return new zI(eI.tree, eI.overlay[0].from + this.from, -1, this)
+       mapPos(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
+           FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mV.Simple,
+           kV = 0,
+           iV = 0;
+         for (let lV = 0; lV < this.sections.length;) {
+           let fV = this.sections[lV++],
+             KV = this.sections[lV++],
+             yV = kV + fV;
+           if (KV < 0) {
+             if (yV > VV) return iV + (VV - kV);
+             iV += fV
+           } else {
+             if (FV != mV.Simple && yV >= VV && (FV == mV.TrackDel && kV < VV && yV > VV || FV == mV.TrackBefore && kV < VV || FV == mV.TrackAfter && yV > VV)) return null;
+             if (yV > VV || yV == VV && GV < 0 && !fV) return VV == kV || GV < 0 ? iV : iV + KV;
+             iV += KV
+ ... (2 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14403-L14407` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L535) · [Before (L14403-L14407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14403-L14407)

```diff
-         return this.nextChild(0, 1, II, LI, AI)
-       }
-       nextSignificantParent() {
-         let II = this;
-         for (; II.type.isAnonymous && II._parent;) II = II._parent;
+         if (VV > kV) throw new RangeError(`Position ${VV} is out of range for changeset of length ${kV}`);
```

#### 69. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14410-L14423` → after: `L538-L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L538-L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L538-L545) · [Before (L14410-L14423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14410-L14423)

```diff
-       get parent() {
-         return this._parent ? this._parent.nextSignificantParent() : null
-       }
-       get nextSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
-       }
-       get prevSibling() {
-         return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
-       }
-       get tree() {
-         return this._tree
-       }
-       toTree() {
-         return this._tree
+       touchesRange(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
+         for (let FV = 0, kV = 0; FV < this.sections.length && kV <= GV;) {
+           let iV = kV + this.sections[FV++];
+           if (this.sections[FV++] >= 0 && kV <= GV && iV >= VV) return !(kV < VV && iV > GV) || "cover";
+           kV = iV
+         }
+         return !1
```

#### 70. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14426` → after: `L548-L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L548-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L548-L554) · [Before (L14426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14426)

```diff
-         return this._tree.toString()
+         let VV = "";
+         for (let GV = 0; GV < this.sections.length;) {
+           let FV = this.sections[GV++],
+             kV = this.sections[GV++];
+           VV += (VV ? " " : "") + FV + (kV >= 0 ? ":" + kV : "")
+         }
+         return VV
```

#### 71. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14428-L14439` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L556-L557) · [Before (L14428-L14439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14428-L14439)

```diff
-     }
- 
-     function dI(II, LI, eI, AI) {
-       let XI = II.cursor(),
-         aI = [];
-       if (!XI.firstChild()) return aI;
-       if (null != eI)
-         for (let KI = !1; !KI;)
-           if (KI = XI.type.is(eI), !XI.nextSibling()) return aI;
-       for (;;) {
-         if (null != AI && XI.type.is(AI)) return aI;
-         if (XI.type.is(LI) && aI.push(XI.node), !XI.nextSibling()) return null == AI ? aI : []
+       toJSON() {
+         return this.sections
```

#### 72. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14441-L14450` → after: `L559-L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L559-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L559-L561) · [Before (L14441-L14450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14441-L14450)

```diff
-     }
- 
-     function CI(II, LI) {
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI.length - 1;
-       for (let AI = II; eI >= 0; AI = AI.parent) {
-         if (!AI) return !1;
-         if (!AI.type.isAnonymous) {
-           if (LI[eI] && LI[eI] != AI.name) return !1;
-           eI--
-         }
+       static fromJSON(VV) {
+         if (!Array.isArray(VV) || VV.length % 2 || VV.some((VV => "number" != typeof VV))) throw new RangeError("Invalid JSON representation of ChangeDesc");
+         return new DV(VV)
```

#### 73. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14452-L14456` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L563-L564) · [Before (L14452-L14456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14452-L14456)

```diff
-       return !0
-     }
-     class wI {
-       constructor(II, LI, eI, AI) {
-         this.parent = II, this.buffer = LI, this.index = eI, this.start = AI
+       static create(VV) {
+         return new DV(VV)
```

#### 74. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14460-L14488` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L568-L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L568-L569) · [Before (L14460-L14488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14460-L14488)

```diff
-       get name() {
-         return this.type.name
-       }
-       get from() {
-         return this.context.start + this.context.buffer.buffer[this.index + 1]
-       }
-       get to() {
-         return this.context.start + this.context.buffer.buffer[this.index + 2]
-       }
-       constructor(II, LI, eI) {
-         super(), this.context = II, this._parent = LI, this.index = eI, this.type = II.buffer.set.types[II.buffer.buffer[eI]]
-       }
-       child(II, LI, eI) {
-         let {
-           buffer: AI
-         } = this.context, XI = AI.findChild(this.index + 4, AI.buffer[this.index + 3], II, LI - this.context.start, eI);
- ... (13 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         super(VV), this.inserted = GV
```

#### 75. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14490-L14491` → after: `L571-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L571-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L571-L573) · [Before (L14490-L14491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14490-L14491)

```diff
-       prop(II) {
-         return this.type.prop(II)
+       apply(VV) {
+         if (this.length != VV.length) throw new RangeError("Applying change set to a document with the wrong length");
+         return EV(this, ((GV, FV, kV, iV, lV) => VV = VV.replace(kV, kV + (FV - GV), lV)), !1), VV
```

#### 76. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14493-L14498` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L575-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L575-L576) · [Before (L14493-L14498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14493-L14498)

```diff
-       enter(II, LI) {
-         if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & HI.ExcludeBuffers) return null;
-         let {
-           buffer: eI
-         } = this.context, AI = eI.findChild(this.index + 4, eI.buffer[this.index + 3], LI > 0 ? 1 : -1, II - this.context.start, LI);
-         return AI < 0 ? null : new mI(this.context, this, AI)
+       mapDesc(VV) {
+         return uV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
```

#### 77. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14500-L14501` → after: `L578-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L578-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L578-L592) · [Before (L14500-L14501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14500-L14501)

```diff
-       get parent() {
-         return this._parent || this.context.parent.nextSignificantParent()
+       invert(VV) {
+         let GV = this.sections.slice(),
+           FV = [];
+         for (let kV = 0, iV = 0; kV < GV.length; kV += 2) {
+           let lV = GV[kV],
+             fV = GV[kV + 1];
+           if (fV >= 0) {
+             GV[kV] = fV, GV[kV + 1] = lV;
+             let KV = kV >> 1;
+             for (; FV.length < KV;) FV.push(RV.empty);
+             FV.push(lV ? VV.slice(iV, iV + lV) : RV.empty)
+           }
+           iV += lV
+         }
+         return new CV(GV, FV)
```

#### 78. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14503-L14504` → after: `L594-L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L594-L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L594-L595) · [Before (L14503-L14504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14503-L14504)

```diff
-       externalSibling(II) {
-         return this._parent ? null : this.context.parent.nextChild(this.context.index + II, II, 0, 4)
+       compose(VV) {
+         return this.empty ? VV : VV.empty ? this : rV(this, VV, !0)
```

#### 79. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14506-L14510` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L597-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L597-L599) · [Before (L14506-L14510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14506-L14510)

```diff
-       get nextSibling() {
-         let {
-           buffer: II
-         } = this.context, LI = II.buffer[this.index + 3];
-         return LI < (this._parent ? II.buffer[this._parent.index + 3] : II.buffer.length) ? new mI(this.context, this._parent, LI) : this.externalSibling(1)
+       map(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return VV.empty ? this : uV(this, VV, GV, !0)
```

#### 80. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14512-L14516` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L601-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L601-L602) · [Before (L14512-L14516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14512-L14516)

```diff
-       get prevSibling() {
-         let {
-           buffer: II
-         } = this.context, LI = this._parent ? this._parent.index + 4 : 0;
-         return this.index == LI ? this.externalSibling(-1) : new mI(this.context, this._parent, II.findChild(LI, this.index, -1, 0, 4))
+       iterChanges(VV) {
+         EV(this, VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
```

#### 81. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14518-L14519` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L604-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L604-L605) · [Before (L14518-L14519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14518-L14519)

```diff
-       get tree() {
-         return null
+       get desc() {
+         return DV.create(this.sections)
```

#### 82. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14521` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L607) · [Before (L14521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14521)

```diff
-       toTree() {
+       filter(VV) {
```

#### 83. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14524-L14570` → after: `L610-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L610-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L610-L626) · [Before (L14524-L14570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14524-L14570)

```diff
-           {
-             buffer: eI
-           } = this.context,
-           AI = this.index + 4,
-           XI = eI.buffer[this.index + 3];
-         if (XI > AI) {
-           let aI = eI.buffer[this.index + 1];
-           II.push(eI.slice(AI, XI, aI)), LI.push(0)
-         }
-         return new vI(this.type, II, LI, this.to - this.from)
-       }
-       toString() {
-         return this.context.buffer.childString(this.index)
-       }
-     }
- 
- ... (31 more removed lines; see GitHub link above)
+           kV = [],
+           iV = new ZV(this);
+         VV: for (let lV = 0, fV = 0;;) {
+           let KV = lV == VV.length ? 1e9 : VV[lV++];
+           for (; fV < KV || fV == KV && 0 == iV.len;) {
+             if (iV.done) break VV;
+             let VV = Math.min(iV.len, KV - fV);
+             UV(kV, VV, -1);
+             let lV = -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0;
+             UV(GV, VV, lV), lV > 0 && JV(FV, GV, iV.text), iV.forward(VV), fV += VV
+           }
+           let yV = VV[lV++];
+           for (; fV < yV;) {
+             if (iV.done) break VV;
+             let VV = Math.min(iV.len, yV - fV);
+             UV(GV, VV, -1), UV(kV, VV, -1 == iV.ins ? -1 : 0 == iV.off ? iV.ins : 0), iV.forward(VV), fV += VV
+ ... (1 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14572-L14629` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L628-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L628-L630) · [Before (L14572-L14629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14572-L14629)

```diff
-       }
-       yieldNode(II) {
-         return !!II && (this._tree = II, this.type = II.type, this.from = II.from, this.to = II.to, !0)
-       }
-       yieldBuf(II, LI) {
-         this.index = II;
-         let {
-           start: eI,
-           buffer: AI
-         } = this.buffer;
-         return this.type = LI || AI.set.types[AI.buffer[II]], this.from = eI + AI.buffer[II + 1], this.to = eI + AI.buffer[II + 2], !0
-       }
-       yield(II) {
-         return !!II && (II instanceof zI ? (this.buffer = null, this.yieldNode(II)) : (this.buffer = II.context, this.yieldBuf(II.index, II.type)))
-       }
-       toString() {
- ... (42 more removed lines; see GitHub link above)
+         return {
+           changes: new CV(GV, FV),
+           filtered: DV.create(kV)
```

#### 85. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L14669-L14673` → after: `L633-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L633-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/358.js#L633-L638) · [Before (L14669-L14673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/358.js#L14669-L14673)

```diff
-       move(II, LI) {
-         if (LI && this.enterChild(II, 0, 4)) return !0;
-         for (;;) {
-           if (this.sibling(II)) return !0;
-           if (this.atLastNode(II) || !this.parent()) return !1
+       toJSON() {
+         let VV = [];
+         for (let GV = 0; GV < this.sections.length; GV += 2) {
+           let FV = this.sections[GV],
+             kV = this.sections[GV + 1];
+           kV < 0 ? VV.push(FV) : 0 == kV ? VV.push([FV]) : VV.push([FV].concat(this.inserted[GV >> 1].toJSON()))
```
