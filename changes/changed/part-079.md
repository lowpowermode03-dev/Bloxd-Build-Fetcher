# Changed — Bundle Modifications Report (Part 079 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `79 / 199` (**383** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 078](part-078.md) · [Part 080 →](part-080.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (239 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1088) · [Before (L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1088)

```diff
-       })), (0, YI.p)(CL("GPUAdapter"), "requestDevice", (II => function() {
+       })), (0, PV.k)(tG("GPUAdapter"), "requestDevice", (VV => function() {
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090-L1092` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092) · [Before (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092)

```diff
-         return (0, YI.m)(II, this, eI).then((II => (function(II) {
-           CI(`WebGPU device features ${wL(II.features)}`), CI(`WebGPU device limits ${mL(II.limits,TL)}`), II.addEventListener("uncapturederror", (II => {
-             if (BL.uncaptured < YI.e) {
+         return (0, PV.h)(VV, this, FV).then((VV => (function(VV) {
+           tV(`WebGPU device features ${qG(VV.features)}`), tV(`WebGPU device limits ${AG(VV.limits,MG)}`), VV.addEventListener("uncapturederror", (VV => {
+             if (gG.uncaptured < PV.c) {
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1096) · [Before (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1096)

```diff
-               CI(`WebGPU uncaptured ${null!==(LI=null===XI||void 0===XI||null===(eI=XI.constructor)||void 0===eI?void 0:eI.name)&&void 0!==LI?LI:"error"}: ${mI(String(null!==(AI=null===XI||void 0===XI?void 0:XI.message)&&void 0!==AI?AI:""),600)}`)
+               tV(`WebGPU uncaptured ${null!==(GV=null===iV||void 0===iV||null===(FV=iV.constructor)||void 0===FV?void 0:FV.name)&&void 0!==GV?GV:"error"}: ${AV(String(null!==(kV=null===iV||void 0===iV?void 0:iV.message)&&void 0!==kV?kV:""),600)}`)
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-             CI(`WebGPU device lost (${String(II.reason)}): ${mI(String(null!==(LI=II.message)&&void 0!==LI?LI:""),600)}`)
+             tV(`WebGPU device lost (${String(VV.reason)}): ${AV(String(null!==(GV=VV.message)&&void 0!==GV?GV:""),600)}`)
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1105) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1105)

```diff
-           throw CI(`WebGPU requestDevice failed: ${String(II)}`), II
+           throw tV(`WebGPU requestDevice failed: ${String(VV)}`), VV
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1109) · [Before (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1109)

```diff
-       (0, YI.p)(II, "createShaderModule", (II => function() {
+       (0, PV.k)(VV, "createShaderModule", (VV => function() {
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1111) · [Before (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1111)

```diff
-         const KI = (0, YI.m)(II, this, XI);
+         const fV = (0, PV.h)(VV, this, iV);
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               LI[String(eI.type)] = (null !== (AI = LI[String(eI.type)]) && void 0 !== AI ? AI : 0) + 1
+               GV[String(FV.type)] = (null !== (kV = GV[String(FV.type)]) && void 0 !== kV ? kV : 0) + 1
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const XI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
-             BL.compile < YI.e && (BL.compile++, CI(`WebGPU ${eI?"terrain ":""}shader module compiled: ${JSON.stringify(LI)}${XI?` first: ${mI(XI.split("\n")[0],300)}`:""}`)), XI && wI(`WebGPU shader module messages:\n${mI(XI)}`)
+             const iV = VV.messages.map((VV => `${String(VV.type)} ${String(VV.lineNum)}:${String(VV.linePos)} ${String(VV.message)}`)).join("\n");
+             gG.compile < PV.c && (gG.compile++, tV(`WebGPU ${FV?"terrain ":""}shader module compiled: ${JSON.stringify(GV)}${iV?` first: ${AV(iV.split("\n")[0],300)}`:""}`)), iV && qV(`WebGPU shader module messages:\n${AV(iV)}`)
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127)

```diff
-         }(KI, String(null !== (LI = (null !== (eI = XI[0]) && void 0 !== eI ? eI : {}).code) && void 0 !== LI ? LI : "")), KI
-       })), (0, YI.p)(II, "createRenderPipeline", (II => function() {
+         }(fV, String(null !== (GV = (null !== (FV = iV[0]) && void 0 !== FV ? FV : {}).code) && void 0 !== GV ? GV : "")), fV
+       })), (0, PV.k)(VV, "createRenderPipeline", (VV => function() {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-         const aI = (0, YI.m)(II, this, AI);
-         return UL(aI, null !== (LI = AI[0]) && void 0 !== LI ? LI : {}), aI
-       })), (0, YI.p)(II, "createRenderPipelineAsync", (II => function() {
+         const lV = (0, PV.h)(VV, this, kV);
+         return TG(lV, null !== (GV = kV[0]) && void 0 !== GV ? GV : {}), lV
+       })), (0, PV.k)(VV, "createRenderPipelineAsync", (VV => function() {
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1133) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1133)

```diff
-         return (0, YI.m)(II, this, eI).then((II => {
+         return (0, PV.h)(VV, this, FV).then((VV => {
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return UL(II, null !== (LI = eI[0]) && void 0 !== LI ? LI : {}), II
+           return TG(VV, null !== (GV = FV[0]) && void 0 !== GV ? GV : {}), VV
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (BL.rejected >= YI.e) return;
+             if (gG.rejected >= PV.c) return;
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== LI && void 0 !== LI ? LI : {}, SI = String(null !== (eI = (null !== (AI = II.vertex) && void 0 !== AI ? AI : {}).entryPoint) && void 0 !== eI ? eI : "");
-             CI(`WebGPU pipeline "${String(null!==(XI=II.label)&&void 0!==XI?XI:"")}" ${SI} rejected (${String(null!==aI&&void 0!==aI?aI:"no reason")}): ${mI(String(null!==KI&&void 0!==KI?KI:LI),600)}`)
-           }(null !== (LI = eI[0]) && void 0 !== LI ? LI : {}, II), II
+             } = null !== GV && void 0 !== GV ? GV : {}, KV = String(null !== (FV = (null !== (kV = VV.vertex) && void 0 !== kV ? kV : {}).entryPoint) && void 0 !== FV ? FV : "");
+             tV(`WebGPU pipeline "${String(null!==(iV=VV.label)&&void 0!==iV?iV:"")}" ${KV} rejected (${String(null!==lV&&void 0!==lV?lV:"no reason")}): ${AV(String(null!==fV&&void 0!==fV?fV:GV),600)}`)
+           }(null !== (GV = FV[0]) && void 0 !== GV ? GV : {}, VV), VV
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1149) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, YI.p)(CL("GPUCanvasContext"), "configure", (II => function() {
+       })), (0, PV.k)(tG("GPUCanvasContext"), "configure", (VV => function() {
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const aI = null !== (LI = AI[0]) && void 0 !== LI ? LI : {};
+         const lV = null !== (GV = kV[0]) && void 0 !== GV ? GV : {};
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153-L1154` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154) · [Before (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154)

```diff
-         hL++ < 3 && CI(`WebGPU canvas ${String(aI.format)} ${String(null!==(KI=aI.colorSpace)&&void 0!==KI?KI:"srgb")} alpha ${String(null!==(SI=aI.alphaMode)&&void 0!==SI?SI:"opaque")}`);
-         return (0, YI.m)(II, this, AI)
+         YG++ < 3 && tV(`WebGPU canvas ${String(lV.format)} ${String(null!==(fV=lV.colorSpace)&&void 0!==fV?fV:"srgb")} alpha ${String(null!==(KV=lV.alphaMode)&&void 0!==KV?KV:"opaque")}`);
+         return (0, PV.h)(VV, this, kV)
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1165) · [Before (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...uL.c
+         ...dG.e
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...uL.c
+         ...dG.e
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, aI.o)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (II = (0, aI.o)("adrenoProbe")) && void 0 !== II ? II : ""
-       }), CI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), rI || "undefined" === typeof window || (rI = !0, "undefined" !== typeof WebGL2RenderingContext && AL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, lV.n)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (VV = (0, lV.n)("adrenoProbe")) && void 0 !== VV ? VV : ""
+       }), tV("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), HV || "undefined" === typeof window || (HV = !0, "undefined" !== typeof WebGL2RenderingContext && kG(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       YL(), NL = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : null;
-       const AI = `, renderer param ${null!==(eI=(0,aI.o)("renderer"))&&void 0!==eI?eI:"none"}, faceCull ${"0"===jL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${jL.adrenoProbe||"none"}`;
-       CI(`${(0,yL.b)(II)}${null===II?"":AI}`)
+       PG(), JG = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== GV ? GV : null;
+       const kV = `, renderer param ${null!==(FV=(0,lV.n)("renderer"))&&void 0!==FV?FV:"none"}, faceCull ${"0"===uG.faceCull?"off (whole parts)":"on"}, adrenoProbe ${uG.adrenoProbe||"none"}`;
+       tV(`${(0,XG.d)(VV)}${null===VV?"":kV}`)
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-         LI = qL(xL, lL, nL).then((LI => PL(`${Math.round((performance.now()-II)/1e3)} s after playable${LI?"":", no terrain drawn yet"}`)));
-       (0, XI.c)(CI, (async () => {
+         GV = xG(SG, BG, mG).then((GV => zG(`${Math.round((performance.now()-VV)/1e3)} s after playable${GV?"":", no terrain drawn yet"}`)));
+       (0, iV.e)(tV, (async () => {
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203)

```diff
-       const XI = (0, AI.e)(eI).then((() => !1));
-       return await (0, AI.e)(LI), Promise.race([II.then((() => !0)), XI])
+       const iV = (0, kV.d)(FV).then((() => !1));
+       return await (0, kV.d)(GV), Promise.race([VV.then((() => !0)), iV])
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (QL = !0, CI(`renderer caps ${null!==(II=jL.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(LI=jL.fetch)&&void 0!==LI?LI:"(not noted)"}`), jL.adrenoProbe) && CI(`adrenoProbe ${jL.adrenoProbe} asked; in force (storage fetch only): ${null!==(eI=jL.probe)&&void 0 … [truncated]
-       const AI = hI.Q.context;
+       (rG = !0, tV(`renderer caps ${null!==(VV=uG.caps)&&void 0!==VV?VV:"(not noted)"}; terrain fetch ${null!==(GV=uG.fetch)&&void 0!==GV?GV:"(not noted)"}`), uG.adrenoProbe) && tV(`adrenoProbe ${uG.adrenoProbe} asked; in force (storage fetch only): ${null!==(FV=uG.probe)&&void 0 … [truncated]
+       const kV = YV.K.context;
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             eI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), eI.push(`GL unmasked ${XI} / ${aI}`);
+             FV.push(`GL ${String(VV.getParameter(VV.VERSION))} | ${String(VV.getParameter(VV.SHADING_LANGUAGE_VERSION))} | ${String(VV.getParameter(VV.VENDOR))} / ${String(VV.getParameter(VV.RENDERER))}`), FV.push(`GL unmasked ${iV} / ${lV}`);
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in II && KI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in VV && fV.push(["MAX_UNIFORM_BLOCK_SIZE", VV.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", VV.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", VV.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", VV.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${eI} highp float ${AI?`${AI.rangeMin}/${AI.rangeMax}/${AI.precision}`:"?"} int ${XI?`${XI.rangeMin}/${XI.rangeMax}/${XI.precision}`:"?"}`
+               return `${FV} highp float ${kV?`${kV.rangeMin}/${kV.rangeMax}/${kV.precision}`:"?"} int ${iV?`${iV.rangeMin}/${iV.rangeMax}/${iV.precision}`:"?"}`
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             eI.push(`GL precision ${SI(II.VERTEX_SHADER,"VS")}, ${SI(II.FRAGMENT_SHADER,"FS")}`);
+             FV.push(`GL precision ${KV(VV.VERTEX_SHADER,"VS")}, ${KV(VV.FRAGMENT_SHADER,"FS")}`);
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return eI.push(`GL context ${JSON.stringify(fI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColo … [truncated]
+             return FV.push(`GL context ${JSON.stringify(yV)} drawingBuffer ${VV.drawingBufferWidth}x${VV.drawingBufferHeight}${"drawingBufferFormat"in VV?` format 0x${Number(VV.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in VV?` ${String(VV.drawingBufferColo … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!hI.Q.context) return;
+           if (!YV.K.context) return;
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [eI, AI] of hI.V) !AI.gl.isContextLost() && AI.gl.isProgram(eI) && (LI++, KL(AI.gl, eI, AI), null !== AI.terrain && II++);
-           CI(`programs: ${LI} live of ${hI.V.length} linked, ${II} packed terrain; CPU page copies ${Math.round(hI.Q.shadowBytes/1048576)} MiB (${hI.Q.uncopied} over budget)`)
+           for (const [FV, kV] of YV.R) !kV.gl.isContextLost() && kV.gl.isProgram(FV) && (GV++, fG(kV.gl, FV, kV), null !== kV.terrain && VV++);
+           tV(`programs: ${GV} live of ${YV.R.length} linked, ${VV} packed terrain; CPU page copies ${Math.round(YV.K.shadowBytes/1048576)} MiB (${YV.K.uncopied} over budget)`)
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 zL = null, CI(`WebGPU draw ranges (${II}): ${LI.length} terrain draws recorded in a second (first ${YI.i}; bundles replay without new ones)`);
+                 oG = null, tV(`WebGPU draw ranges (${VV}): ${GV.length} terrain draws recorded in a second (first ${PV.g}; bundles replay without new ones)`);
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, uL.h)(jL, "slotCheck", ["1"], OL, ML), "1" === jL.slotCheck) return void CI(`slot check: no answer in ${OL} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, dG.j)(uG, "slotCheck", ["1"], CG, UG), "1" === uG.slotCheck) return void tV(`slot check: no answer in ${CG} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         CI(`check (${II}) done: bloxdDebug.save() downloads it all`)
+         tV(`check (${VV}) done: bloxdDebug.save() downloads it all`)
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         CI(`check (${II}) failed: ${String(LI)}`)
+         tV(`check (${VV}) failed: ${String(GV)}`)
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const XI = "webgpu" === NL ? [`terrain ${II(LI.draws)} draws ${II(LI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => eI[II].draws > 0)).map((LI => `${LI} ${II(eI[LI].draws)} draws ${II(eI[LI].faces)} faces a frame`));
-       CI(`${VL} frames: ${XI.join(", ")||"no draws"}; uploaded ${Math.round(AI.buffer/1024)} KiB to buffers, ${Math.round(AI.texture/1024)} KiB to data textures`), VL = 0
+       const iV = "webgpu" === JG ? [`terrain ${VV(GV.draws)} draws ${VV(GV.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((VV => FV[VV].draws > 0)).map((GV => `${GV} ${VV(FV[GV].draws)} draws ${VV(FV[GV].faces)} faces a frame`));
+       tV(`${WG} frames: ${iV.join(", ")||"no draws"}; uploaded ${Math.round(kV.buffer/1024)} KiB to buffers, ${Math.round(kV.texture/1024)} KiB to data textures`), WG = 0
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   7465: (II, LI, eI) => {
+   7660: (VV, GV, FV) => {
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1324` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1324) · [Before (L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1324)

```diff
-       G: () => JI,
+       D: () => fV,
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1326` → after: `L1326-L1327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1326-L1327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1326-L1327) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1326)

```diff
-       L: () => vI,
+       I: () => oV,
+       K: () => OV,
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1328-L1329` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1329) · [Before (L1328-L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1328-L1329)

```diff
-       Q: () => dI,
-       S: () => mI,
+       R: () => YV,
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1332-L1335` → after: `L1332-L1333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1332-L1333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1332-L1333) · [Before (L1332-L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1332-L1335)

```diff
-       _: () => BI,
-       b: () => fI,
-       cb: () => pI,
-       e: () => GI,
+       Z: () => wV,
+       d: () => yV,
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1338-L1342` → after: `L1338-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1338-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1338-L1342) · [Before (L1338-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1338-L1342)

```diff
-       o: () => cI,
-       p: () => SI,
-       r: () => yI,
-       u: () => TI,
-       y: () => XI
+       n: () => KV,
+       q: () => XV,
+       t: () => MV,
+       w: () => iV,
+       z: () => LV
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return II.replace(`\nvec3 ${XI} = vec3(0);\n`, `\nout vec3 ${XI};\n`)
+       return VV.replace(`\nvec3 ${iV} = vec3(0);\n`, `\nout vec3 ${iV};\n`)
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
+       return null === VV.name ? `#${VV.id}` : `#${VV.id} ${VV.name}`
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   7472: (II, LI, eI) => {
+   7668: (VV, GV, FV) => {
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465-L1468` → after: `L1465-L1468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1465-L1468) · [Before (L1465-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1465-L1468)

```diff
-       e: () => XI,
-       i: () => aI,
-       m: () => KI,
-       p: () => SI
+       c: () => iV,
+       g: () => lV,
+       h: () => fV,
+       k: () => KV
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var AI = eI(7475);
+     var kV = FV(7670);
```

#### 234. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         II[LI] = aI, (0, AI.k)(aI, XI)
+         VV[GV] = lV, (0, kV.h)(lV, iV)
```

#### 235. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   7481: (II, LI, eI) => {
+   7674: (VV, GV, FV) => {
```

#### 236. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       b: () => XI
+       d: () => iV
```

#### 237. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var AI = eI(5786);
+     var kV = FV(5926);
```

#### 238. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kV.e)();
```

#### 239. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
-         aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
-         KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
-       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
+       const iV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none",
+         lV = null !== (GV = VV.featureLevel) && void 0 !== GV ? GV : VV.adapter ? "core" : "none",
+         fV = null === FV ? "" : `, android_compat_webgpu_v1 ${FV}`;
+       return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${iV}, featureLevel ${lV}${fV}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   55459: (II, LI, eI) => {
+   55214: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L8-L16) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L8-L16)

```diff
-     var AI = eI(3261),
-       XI = eI(2383),
-       aI = eI(5746),
-       KI = eI(784),
-       SI = eI(7679),
-       fI = eI(44307),
-       GI = eI(7670),
-       uI = eI(41652),
-       yI = eI(41814),
+     var kV = FV(3374),
+       iV = FV(2517),
+       lV = FV(5897),
+       fV = FV(829),
+       KV = FV(7867),
+       yV = FV(44326),
+       IV = FV(7861),
+       dV = FV(41648),
+       XV = FV(41823),
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L18-L21` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L18-L21) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L18-L21)

```diff
-       HI = eI(44169),
-       vI = eI(1615);
-     var cI = eI(6790),
-       JI = eI(55468);
+       LV = FV(44198),
+       jV = FV(1754);
+     var RV = FV(6982),
+       eV = FV(55223);
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === II || II === this.noted || LI - this.atMs < eI ? null : (this.noted = II, this.lines++, this.atMs = LI, `${this.label}: ${II}`)
+         return void 0 === VV || VV === this.noted || GV - this.atMs < FV ? null : (this.noted = VV, this.lines++, this.atMs = GV, `${this.label}: ${VV}`)
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = AI + eI.length, XI > 0 ? [`gl link lines: ${XI} not logged`, ...aI] : aI
+         return this.linkLinesLogged = kV + FV.length, iV > 0 ? [`gl link lines: ${iV} not logged`, ...lV] : lV
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [eI, AI] = II.split(":"), XI = null !== (LI = BI.get(eI.slice(-1))) && void 0 !== LI ? LI : "";
-             return `gl link failed: program row ${parseInt(eI)}${XI}, read ${AI} ms after issue`
+             const [FV, kV] = VV.split(":"), iV = null !== (GV = gV.get(FV.slice(-1))) && void 0 !== GV ? GV : "";
+             return `gl link failed: program row ${parseInt(FV)}${iV}, read ${kV} ms after issue`
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
+         return this.heldLogged || void 0 === VV ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${VV}`)
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [XI && `${XI}; tab ${(0,JI.g)(AI)}`, this.programUse.line(LI, eI)].filter((II => null !== II))
+         return [iV && `${iV}; tab ${(0,eV.d)(kV)}`, this.programUse.line(GV, FV)].filter((VV => null !== VV))
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var zI = eI(7481),
-       dI = eI(12742);
+     var oV = FV(7674),
+       OV = FV(12951);
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === II ? "the first frame" : "visibility" === II ? "the first frame since the tab was hidden or shown" : "nested" === II ? "inside another frame's call" : `${(0,dI.b)(II)} ms since the last frame's call${LI>0?` (${LI} animation frames skipped)`:""}`
+       return "first" === VV ? "the first frame" : "visibility" === VV ? "the first frame since the tab was hidden or shown" : "nested" === VV ? "inside another frame's call" : `${(0,OV.b)(VV)} ms since the last frame's call${GV>0?` (${GV} animation frames skipped)`:""}`
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L94)

```diff
-         return this.used++, this.used === this.max ? `${II}; ${this.unlogged}` : II
+         return this.used++, this.used === this.max ? `${VV}; ${this.unlogged}` : VV
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126)

```diff
-         KI = null === eI ? "" : `, view +${Math.round(eI)}`;
-       return `slow frame +${Math.round(II.enteredMs)} (${function(II){switch(II.caller){case"animationFrame":return II.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(II)}, … [truncated]
+         fV = null === FV ? "" : `, view +${Math.round(FV)}`;
+       return `slow frame +${Math.round(VV.enteredMs)} (${function(VV){switch(VV.caller){case"animationFrame":return VV.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(VV)}, … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-         return `; render split: sends ${(0,dI.b)(II.sendsUs/1e3)}, prep ${(0,dI.b)(II.prepUs/1e3)}, gl ${(0,dI.b)(II.drawUs/1e3)}, emit ${(0,dI.b)(II.emitUs/1e3)}, other ${(0,dI.b)(LI/1e3)}`
+         return `; render split: sends ${(0,OV.b)(VV.sendsUs/1e3)}, prep ${(0,OV.b)(VV.prepUs/1e3)}, gl ${(0,OV.b)(VV.drawUs/1e3)}, emit ${(0,OV.b)(VV.emitUs/1e3)}, other ${(0,OV.b)(GV/1e3)}`
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L134)

```diff
-         return `; events split: read ${(0,dI.b)(eI)}, walk ${(0,dI.b)(LI-II.eventsReadMs)}, after ${(0,dI.b)(II.coreEndMs-LI)}`
+         return `; events split: read ${(0,OV.b)(FV)}, walk ${(0,OV.b)(GV-VV.eventsReadMs)}, after ${(0,OV.b)(VV.coreEndMs-GV)}`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L155)

```diff
-       return `${Math.round(II/1024)} KB`
+       return `${Math.round(VV/1024)} KB`
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160)

```diff
-       const LI = null === II.draws ? "draws unread" : `${II.draws} draws`;
-       if (null === II.gl) return `${II.kind} ${LI}, GL counts unread`;
+       const GV = null === VV.draws ? "draws unread" : `${VV.draws} draws`;
+       if (null === VV.gl) return `${VV.kind} ${GV}, GL counts unread`;
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L162)

```diff
-       return 0 === eI.glCalls && null !== II.draws && II.draws > 0 ? `${II.kind} ${LI}` : `${II.kind} ${LI}, ${eI.glCalls} GL calls, ${eI.glBufferWrites} buffer writes ${nI(eI.glBufferBytes)}, ${eI.glTextureUploads} texture uploads ${nI(eI.glTextureBytes)}, ${eI.glPrograms} progr … [truncated]
+       return 0 === FV.glCalls && null !== VV.draws && VV.draws > 0 ? `${VV.kind} ${GV}` : `${VV.kind} ${GV}, ${FV.glCalls} GL calls, ${FV.glBufferWrites} buffer writes ${mV(FV.glBufferBytes)}, ${FV.glTextureUploads} texture uploads ${mV(FV.glTextureBytes)}, ${FV.glPrograms} progr … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L182)

```diff
-           return `stalled frame +${Math.round(II.enteredMs)} (${II.kind}): ${XI}, call ${(0,dI.b)(II.coreEndMs-II.enteredMs)} ms; the ${eI.length} frames before, oldest first: ${aI}; itself: ${DI(AI)}; ${function(II){let LI=0,eI=0;for(const AI of II)LI+=AI.gpuTimed,eI+=AI.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(VV.enteredMs)} (${VV.kind}): ${iV}, call ${(0,OV.b)(VV.coreEndMs-VV.enteredMs)} ms; the ${FV.length} frames before, oldest first: ${lV}; itself: ${DV(kV)}; ${function(VV){let GV=0,FV=0;for(const kV of VV)GV+=kV.gpuTimed,FV+=kV.gpuUs;r … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L199)

```diff
-           draws: null === II.census ? null : "drawn" === II.kind ? (0, fI.d)(II.census) : 0,
+           draws: null === VV.census ? null : "drawn" === VV.kind ? (0, yV.c)(VV.census) : 0,
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L241)

```diff
-       return eI >= 10 ? `${Math.round(eI)}` : eI.toFixed(1).replace(/\.0$/, "")
+       return FV >= 10 ? `${Math.round(FV)}` : FV.toFixed(1).replace(/\.0$/, "")
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L245)

```diff
-       return `${(II/LI/1024).toFixed(1)} KiB`
+       return `${(VV/GV/1024).toFixed(1)} KiB`
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262-L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263)

```diff
-         AI = [`${Math.round(eI)}s: ${II.drawn} drawn (${(II.drawn/eI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== LI.gpu && AI.push(`gpu ${LI.gpu.timed?(LI.gpu.us/LI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${LI.gpu.timed} timed`);
+         kV = [`${Math.round(FV)}s: ${VV.drawn} drawn (${(VV.drawn/FV).toFixed(1)}/s), ${VV.paced} paced, ${VV.frames-VV.drawn-VV.paced} skipped`, `gap max ${Math.round(VV.gapMaxMs)} ms, ${VV.longGaps} over 50 ms`, `render cpu ${VV.drawn?(VV.renderUs/VV.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== GV.gpu && kV.push(`gpu ${GV.gpu.timed?(GV.gpu.us/GV.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${GV.gpu.timed} timed`);
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L265)

```diff
-       AI.push(null === XI ? "draws none yet" : `draws ${(0,fI.d)(XI)} (terrain ${XI.terrainOpaque}+${XI.terrainTransparent}, pack ${XI.terrainPack}, meshes ${XI.regular+XI.thin+XI.line+XI.text} (${XI.text} text, ${XI.thin} thin, ${XI.line} line), sky ${XI.earthSky+XI.skyMeshes},  … [truncated]
+       kV.push(null === iV ? "draws none yet" : `draws ${(0,yV.c)(iV)} (terrain ${iV.terrainOpaque}+${iV.terrainTransparent}, pack ${iV.terrainPack}, meshes ${iV.regular+iV.thin+iV.line+iV.text} (${iV.text} text, ${iV.thin} thin, ${iV.line} line), sky ${iV.earthSky+iV.skyMeshes},  … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L276)

```diff
-           KI.push(`${fI} ${ZI(II,eI)}${void 0===GI?"":` of ${jI(LI,eI)}`}`)
+           fV.push(`${yV} ${EV(VV,FV)}${void 0===IV?"":` of ${uV(GV,FV)}`}`)
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L278)

```diff
-         return `gl calls ${ZI(XI,eI)} a drawn frame (${KI.join(", ")}, other ${ZI(aI,eI)})`
+         return `gl calls ${EV(iV,FV)} a drawn frame (${fV.join(", ")}, other ${EV(lV,FV)})`
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282) · [Before (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282)

```diff
-       const KI = null === LI.gpuBytesBefore ? "" : ` (${LI.gpuBytes>=LI.gpuBytesBefore?"+":"-"}${NI(Math.abs(LI.gpuBytes-LI.gpuBytesBefore))})`;
-       return AI.push(`gpu mem ${NI(LI.gpuBytes)} MiB${KI}`), AI.push(`pending ${LI.pending}`, "terrain " + (LI.terrainDrawn ? "drawn" : "not drawn yet")), LI.eventsUnlogged > 0 && AI.push(`${LI.eventsUnlogged} events unlogged`), AI.join("; ")
+       const fV = null === GV.gpuBytesBefore ? "" : ` (${GV.gpuBytes>=GV.gpuBytesBefore?"+":"-"}${JV(Math.abs(GV.gpuBytes-GV.gpuBytesBefore))})`;
+       return kV.push(`gpu mem ${JV(GV.gpuBytes)} MiB${fV}`), kV.push(`pending ${GV.pending}`, "terrain " + (GV.terrainDrawn ? "drawn" : "not drawn yet")), GV.eventsUnlogged > 0 && kV.push(`${GV.eventsUnlogged} events unlogged`), kV.join("; ")
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L289)

```diff
-         return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
+         return this.logged >= 20 || this.seen.has(VV) ? (this.unlogged++, null) : (this.seen.add(VV), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${VV}` : VV)
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L302)

```diff
-         this.frames = new MI, this.slowFrames = new UI, this.stalls = new OI, this.decodeLines = 0, this.events = new EI, this.programLines = new pI, this.compileSummary = new hI("webgpu compiles"), this.hidden = new JI.e, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
+         this.frames = new UV, this.slowFrames = new TV, this.stalls = new CV, this.decodeLines = 0, this.events = new vV, this.programLines = new wV, this.compileSummary = new YV("webgpu compiles"), this.hidden = new eV.b, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-             return eI < 20 && II.width * II.height * 4 < 1048576 ? null : `image decode ${null===II.url?"bytes":null!==(LI=II.url.split("?")[0].split("/").pop())&&void 0!==LI?LI:II.url} ${II.width}x${II.height} (${Math.round(II.bytes/1024)} KB PNG) +${Math.round(II.startMs)}: cal … [truncated]
+             return FV < 20 && VV.width * VV.height * 4 < 1048576 ? null : `image decode ${null===VV.url?"bytes":null!==(GV=VV.url.split("?")[0].split("/").pop())&&void 0!==GV?GV:VV.url} ${VV.width}x${VV.height} (${Math.round(VV.bytes/1024)} KB PNG) +${Math.round(VV.startMs)}: cal … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L312) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L312)

```diff
-         }, this.gy = () => {
+         }, this.PX = () => {
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L315)

```diff
-             XI = (0, yI.l)(),
+             iV = (0, XV.g)(),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326)

```diff
-           const GI = eI.headerWord(SI.R.GpuTimed),
-             TI = eI.headerWord(SI.R.GpuFrameUs),
+           const IV = FV.headerWord(KV.S.GpuTimed),
+             MV = FV.headerWord(KV.S.GpuFrameUs),
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L331) · [Before (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L331)

```diff
-             vI = (0, fI.f)(XI.api),
+             jV = (0, yV.g)(iV.api),
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L334) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L334)

```diff
-           const JI = null !== (II = null === (LI = (0, uI.mb)((0, AI.u)())) || void 0 === LI ? void 0 : LI.fR()) && void 0 !== II ? II : 0;
+           const eV = null !== (VV = null === (GV = (0, dV.hb)((0, kV.D)())) || void 0 === GV ? void 0 : GV.jH()) && void 0 !== VV ? VV : 0;
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343) · [Before (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343)

```diff
-             pending: eI.headerWord(SI.R.RenderPending),
-             terrainDrawn: 0 !== (eI.headerWord(SI.R.LoadSteps) & SI.bb.TerrainDrawn),
+             pending: FV.headerWord(KV.S.RenderPending),
+             terrainDrawn: 0 !== (FV.headerWord(KV.S.LoadSteps) & KV.bb.TerrainDrawn),
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348)

```diff
-           void 0 !== (null === BI || void 0 === BI ? void 0 : BI.meshMaterials) && (xI(`mesh materials ${BI.meshMaterials}`), delete BI.meshMaterials), this.gpuBytes = JI, this.windowStart = aI
-         }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), xI(`${(0,zI.b)(II)}; client ${XI.p.client} (${XI.p.reason})`), setInterval(this.gy, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, HI.l)(this.decoded)
+           void 0 !== (null === gV || void 0 === gV ? void 0 : gV.meshMaterials) && (SV(`mesh materials ${gV.meshMaterials}`), delete gV.meshMaterials), this.gpuBytes = eV, this.windowStart = lV
+         }, this.webGpu = "webgpu" === (null === VV || void 0 === VV ? void 0 : VV.backend), SV(`${(0,oV.d)(VV)}; client ${iV.p.client} (${iV.p.reason})`), setInterval(this.PX, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, LV.q)(this.decoded)
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356) · [Before (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-         const aI = II.headerWord(SI.R.RenderUs);
-         this.frames.frame(eI.coreStartMs, LI, "drawn" === LI ? aI : 0);
+         const lV = VV.headerWord(KV.S.RenderUs);
+         this.frames.frame(FV.coreStartMs, GV, "drawn" === GV ? lV : 0);
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L365)

```diff
-             tickUs: II.headerWord(SI.R.TickUs),
+             tickUs: VV.headerWord(KV.S.TickUs),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L367)

```diff
-             ticks: II.headerWord(SI.R.TicksRun),
+             ticks: VV.headerWord(KV.S.TicksRun),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L375` → after: `L369-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375) · [Before (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375)

```diff
-             netUs: II.headerWord(SI.R.NetDrainUs),
-             netKept: II.headerWord(SI.R.NetInKept),
-             netStreak: II.headerWord(SI.R.NetKeptStreak),
-             sendsUs: II.headerWord(SI.R.RenderSendsUs),
-             prepUs: II.headerWord(SI.R.RenderPrepUs),
-             drawUs: II.headerWord(SI.R.RenderDrawUs),
-             emitUs: II.headerWord(SI.R.RenderEmitUs),
+             netUs: VV.headerWord(KV.S.NetDrainUs),
+             netKept: VV.headerWord(KV.S.NetInKept),
+             netStreak: VV.headerWord(KV.S.NetKeptStreak),
+             sendsUs: VV.headerWord(KV.S.RenderSendsUs),
+             prepUs: VV.headerWord(KV.S.RenderPrepUs),
+             drawUs: VV.headerWord(KV.S.RenderDrawUs),
+             emitUs: VV.headerWord(KV.S.RenderEmitUs),
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L380)

```diff
-         const uI = (0, yI.l)(),
+         const dV = (0, XV.g)(),
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L385-L387` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387) · [Before (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387)

```diff
-             census: !0 === (null === uI || void 0 === uI ? void 0 : uI.isCoreRunning) ? (0, fI.f)(uI.api) : null,
-             gpuTimed: II.headerWord(SI.R.GpuTimed),
-             gpuUs: II.headerWord(SI.R.GpuFrameUs)
+             census: !0 === (null === dV || void 0 === dV ? void 0 : dV.isCoreRunning) ? (0, yV.g)(dV.api) : null,
+             gpuTimed: VV.headerWord(KV.S.GpuTimed),
+             gpuUs: VV.headerWord(KV.S.GpuFrameUs)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           if (AI >= SI.v.RenderDeviceLost && AI <= SI.v.RenderSerialLinks) this.event(`render error ${(0,GI.$d)(AI)}${null!==(LI=null===(eI=(0,TI.i)(AI,XI))||void 0===eI?void 0:eI.words)&&void 0!==LI?LI:""} (detail ${XI})`)
+           if (kV >= KV.z.RenderDeviceLost && kV <= KV.z.RenderSerialLinks) this.event(`render error ${(0,IV.pe)(kV)}${null!==(GV=null===(FV=(0,MV.l)(kV,iV))||void 0===FV?void 0:FV.words)&&void 0!==GV?GV:""} (detail ${iV})`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L402)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${eI}, losses ${LI}${void 0===AI?"":`: ${AI}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${VV?"webgpu":"gl"} ${FV}, losses ${GV}${void 0===kV?"":`: ${kV}`}`)
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L406-L407` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407) · [Before (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407)

```diff
-           XI = 3 === (null === AI || void 0 === AI ? void 0 : AI.length) ? `vertex arrays ${AI[0]}, keyed draws peak ${AI[1]} (sweep floor ${AI[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${XI}, render distance ${null!==eI&&void 0!==eI?eI:"none"}`)
+           iV = 3 === (null === kV || void 0 === kV ? void 0 : kV.length) ? `vertex arrays ${kV[0]}, keyed draws peak ${kV[1]} (sweep floor ${kV[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${VV?"in game":"at home"}: ${iV}, render distance ${null!==FV&&void 0!==FV?FV:"none"}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L417)

```diff
-           return `first view playable at ${LI} ms, ${null===eI?"player never bound":`${Math.round(eI)} ms since the player was bound`}, ${null!==XI?`by the ${XI.backstop} backstop, ${XI.cause}`:AI?"drawn whole":"no renderer"}`
+           return `first view playable at ${GV} ms, ${null===FV?"player never bound":`${Math.round(FV)} ms since the player was bound`}, ${null!==iV?`by the ${iV.backstop} backstop, ${iV.cause}`:kV?"drawn whole":"no renderer"}`
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L426-L428` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428) · [Before (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428)

```diff
-         const XI = null !== AI && 0 !== AI.lastError ? `, last error ${(0,GI.$d)(AI.lastError)} (detail ${AI.lastErrorDetail})` : "",
-           aI = eI instanceof Error ? `${eI.name}: ${eI.message}` : null === eI || void 0 === eI ? "" : String(eI);
-         this.event(`core stopped at ${LI}${XI}${aI&&`: ${aI}`}`)
+         const iV = null !== kV && 0 !== kV.lastError ? `, last error ${(0,IV.pe)(kV.lastError)} (detail ${kV.lastErrorDetail})` : "",
+           lV = FV instanceof Error ? `${FV.name}: ${FV.message}` : null === FV || void 0 === FV ? "" : String(FV);
+         this.event(`core stopped at ${GV}${iV}${lV&&`: ${lV}`}`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438) · [Before (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438)

```diff
-           eI = (0, yI.l)();
-         this.censusAtStart = null === LI || LI.isStopped || !0 !== (null === eI || void 0 === eI ? void 0 : eI.isCoreRunning) ? null : (0, fI.f)(eI.api), null === LI || LI.isStopped ? this.sampled = null : (this.sampled = LI, this.gpuTimed = LI.headerWord(SI.R.GpuTimed), this.gpu … [truncated]
+           FV = (0, XV.g)();
+         this.censusAtStart = null === GV || GV.isStopped || !0 !== (null === FV || void 0 === FV ? void 0 : FV.isCoreRunning) ? null : (0, yV.g)(FV.api), null === GV || GV.isStopped ? this.sampled = null : (this.sampled = GV, this.gpuTimed = GV.headerWord(KV.S.GpuTimed), this.gpu … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451) · [Before (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451)

```diff
-           const II = (0, aI.f)();
-           xI(`prejoin ${LI.prejoin}${null===II?"":`; ${II}`}`)
+           const VV = (0, lV.k)();
+           SV(`prejoin ${GV.prejoin}${null===VV?"":`; ${VV}`}`)
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L453) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L453)

```diff
-         void 0 !== (null === LI || void 0 === LI ? void 0 : LI.underwaterPrewarm) && LI.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = LI.underwaterPrewarm, xI(`underwater ${LI.underwaterPrewarm}`))
+         void 0 !== (null === GV || void 0 === GV ? void 0 : GV.underwaterPrewarm) && GV.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = GV.underwaterPrewarm, SV(`underwater ${GV.underwaterPrewarm}`))
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L458)

```diff
-         this.gridLogged || void 0 === LI || (this.gridLogged = !0, xI(`gl1 grid ${LI}`))
+         this.gridLogged || void 0 === GV || (this.gridLogged = !0, SV(`gl1 grid ${GV}`))
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L465-L467` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467) · [Before (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467)

```diff
-           AI = (0, KI.A)(),
-           XI = void 0 === (null === eI || void 0 === eI ? void 0 : eI.parallelCompile) ? "" : `; parallel compile ${eI.parallelCompile}`;
-         xI(`renderer gl ${AI?`${AI.vendor} / ${AI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===eI||void 0===eI?void 0:eI.fetch)&&void 0!==II?II:"(not noted)"}${XI}`), xI(`renderer caps ${null!==(LI=null===eI||void 0===eI?void 0:eI.caps)&&void 0!==LI?LI:"(not noted) … [truncated]
+           kV = (0, fV.B)(),
+           iV = void 0 === (null === FV || void 0 === FV ? void 0 : FV.parallelCompile) ? "" : `; parallel compile ${FV.parallelCompile}`;
+         SV(`renderer gl ${kV?`${kV.vendor} / ${kV.renderer}`:"(not read)"}; terrain fetch ${null!==(VV=null===FV||void 0===FV?void 0:FV.fetch)&&void 0!==VV?VV:"(not noted)"}${iV}`), SV(`renderer caps ${null!==(GV=null===FV||void 0===FV?void 0:FV.caps)&&void 0!==GV?GV:"(not noted) … [truncated]
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L473)

```diff
-       return (0, cI.f)(), rI ??= new YI(II), rI
+       return (0, RV.g)(), HV ??= new PV(VV), HV
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-   7481: (II, LI, eI) => {
+   7674: (VV, GV, FV) => {
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L478) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L478)

```diff
-       b: () => XI
+       d: () => iV
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L480) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L480)

```diff
-     var AI = eI(5786);
+     var kV = FV(5926);
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L484)

```diff
-       let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, kV.e)();
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L486-L489` → after: `L486-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489) · [Before (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489)

```diff
-       const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
-         aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
-         KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
-       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
+       const iV = VV.adapter ? `${VV.adapter.vendor}/${VV.adapter.architecture}` : "none",
+         lV = null !== (GV = VV.featureLevel) && void 0 !== GV ? GV : VV.adapter ? "core" : "none",
+         fV = null === FV ? "" : `, android_compat_webgpu_v1 ${FV}`;
+       return `backend ${VV.backend}: reason ${VV.reason}, source ${VV.source}, adapter ${iV}, featureLevel ${lV}${fV}`
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L492) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L492)

```diff
-   55468: (II, LI, eI) => {
+   55223: (VV, GV, FV) => {
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L494) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L494)

```diff
-       return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
+       return `hidden ${VV.changes} changes, ${Math.round(VV.hiddenMs)} ms`
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L497-L498` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498) · [Before (L497-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L497-L498)

```diff
-       e: () => XI,
-       g: () => AI
+       b: () => iV,
+       d: () => kV
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L505) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L505)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = VV : this.hiddenSinceMs >= 0 && (this.hiddenMs += VV - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L515) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L515)

```diff
-   44307: (II, LI, eI) => {
+   44326: (VV, GV, FV) => {
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L517-L519` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L517-L519) · [Before (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L517-L519)

```diff
-       d: () => KI,
-       f: () => aI,
-       h: () => SI
+       c: () => fV,
+       g: () => lV,
+       j: () => KV
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522)

```diff
-     var AI = eI(43890),
-       XI = eI(41814);
+     var kV = FV(43945),
+       iV = FV(41823);
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L539-L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540)

```diff
-       if (II.queries.drawCensus() < AI.Db.BYTES) return null;
-       const LI = II.memoryData(II.scratch(), AI.Db.BYTES, 4, "the draw census");
+       if (VV.queries.drawCensus() < kV.Cb.BYTES) return null;
+       const GV = VV.memoryData(VV.scratch(), kV.Cb.BYTES, 4, "the draw census");
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L567` → after: `L542-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567) · [Before (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567)

```diff
-         terrainOpaque: AI.Db.terrainOpaque(LI, 0),
-         terrainTransparent: AI.Db.terrainTransparent(LI, 0),
-         terrainPack: AI.Db.terrainPack(LI, 0),
-         earthSky: AI.Db.earthSky(LI, 0),
-         skyMeshes: AI.Db.skyMeshes(LI, 0),
-         regular: AI.Db.regular(LI, 0),
-         thin: AI.Db.thin(LI, 0),
-         line: AI.Db.line(LI, 0),
-         text: AI.Db.text(LI, 0),
-         particles: AI.Db.particles(LI, 0),
-         terrainParts: AI.Db.terrainParts(LI, 0),
-         terrainCompiling: AI.Db.terrainCompiling(LI, 0),
-         ringCopiesMax: AI.Db.ringCopiesMax(LI, 0),
-         ringBusyWrites: AI.Db.ringBusyWrites(LI, 0),
-         glCalls: AI.Db.glCalls(LI, 0),
-         glDraws: AI.Db.glDraws(LI, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: kV.Cb.terrainOpaque(GV, 0),
+         terrainTransparent: kV.Cb.terrainTransparent(GV, 0),
+         terrainPack: kV.Cb.terrainPack(GV, 0),
+         earthSky: kV.Cb.earthSky(GV, 0),
+         skyMeshes: kV.Cb.skyMeshes(GV, 0),
+         regular: kV.Cb.regular(GV, 0),
+         thin: kV.Cb.thin(GV, 0),
+         line: kV.Cb.line(GV, 0),
+         text: kV.Cb.text(GV, 0),
+         particles: kV.Cb.particles(GV, 0),
+         terrainParts: kV.Cb.terrainParts(GV, 0),
+         terrainCompiling: kV.Cb.terrainCompiling(GV, 0),
+         ringCopiesMax: kV.Cb.ringCopiesMax(GV, 0),
+         ringBusyWrites: kV.Cb.ringBusyWrites(GV, 0),
+         glCalls: kV.Cb.glCalls(GV, 0),
+         glDraws: kV.Cb.glDraws(GV, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L587) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L587)

```diff
-       const II = (0, XI.l)();
+       const VV = (0, iV.g)();
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L605)

```diff
-           value: `${KI(LI)}`
+           value: `${fV(GV)}`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-           value: `${eI} opaque / ${AI} transparent (${XI} shader pack)`
+           value: `${FV} opaque / ${kV} transparent (${iV} shader pack)`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L611)

```diff
-           value: `${GI} / ${uI}`
+           value: `${IV} / ${dV}`
```

#### 72. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L614) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L614)

```diff
-           value: `${TI} / ${yI}`
+           value: `${MV} / ${XV}`
```

#### 73. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderLite.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderLite.js#L617)

```diff
-           value: `${SI+fI} / ${HI}`
+           value: `${KV+yV} / ${LV}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   55494: (II, LI, eI) => {
+   55253: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var AI = eI(728),
-       XI = eI(6677),
-       aI = eI(1615),
-       KI = eI(6790);
+     var kV = FV(479),
+       iV = FV(6860),
+       lV = FV(1754),
+       fV = FV(6982);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${II}; ${eI?`os ${eI.os}, gpu ${null!==(XI=eI.gpuFamily)&&void 0!==XI?XI:"unknown"} ${null!==(aI=eI.gpuModel)&&void 0!==aI?aI:"unknown"}`:"device unknown"}, version ${AI.b}; ${LI}`
+       return `${VV}; ${FV?`os ${FV.os}, gpu ${null!==(iV=FV.gpuFamily)&&void 0!==iV?iV:"unknown"} ${null!==(lV=FV.gpuModel)&&void 0!==lV?lV:"unknown"}`:"device unknown"}, version ${kV.e}; ${GV}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const eI = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : "none";
+       const FV = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.backend) && void 0 !== GV ? GV : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const II = (0, KI.f)();
+         const VV = (0, fV.g)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, aI.l)("renderprobe", `decode and particle probes not run: the renderer is ${eI}, and they read WebGL2's draws`)
+         return void(0, lV.l)("renderprobe", `decode and particle probes not run: the renderer is ${FV}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const AI = (0, KI.f)();
+       const kV = (0, fV.g)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L43-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44) · [Before (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/renderProbe.js#L43-L44)

```diff
-         of GI)(0, KI.h)(AI, yI, ["1", "pending"], fI, SI).then((II => {
-         void 0 !== II && (0, aI.l)("renderprobe", uI(TI, II, (0, XI.c)(!1)))
+         of IV)(0, fV.j)(kV, XV, ["1", "pending"], yV, KV).then((VV => {
+         void 0 !== VV && (0, lV.l)("renderprobe", dV(MV, VV, (0, iV.b)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   65402: (II, LI, eI) => {
+   65233: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var AI = eI(719),
-       XI = eI(3831),
-       aI = eI(54252);
+     var kV = FV(463),
+       iV = FV(3972),
+       lV = FV(54019);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (II.metaInfo === AI.b || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
+       if (VV.metaInfo === kV.e || "Iron Guardian" === VV.type || "Gold Guardian" === VV.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const AI = (0, XI.g)(II);
+         const kV = (0, iV.c)(VV);
```

#### 5. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L24)

```diff
-     }(0, aI.f)("skyblock", ((II, LI) => {
+     }(0, lV.h)("skyblock", ((VV, GV) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   7486: (II, LI, eI) => {
+   7682: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var AI = eI(26),
-       XI = eI(1615);
+     var kV = FV(21),
+       iV = FV(1754);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${GI[II]} ${LI}`
+       return `${IV[VV]} ${GV}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [vI(XI, `${aI?`${II[XI]} -> ${LI[XI]}`:String(LI[XI])}${KI?` (via ${eI[XI]}..${AI[XI]})`:""}`)]
+         return [jV(iV, `${lV?`${VV[iV]} -> ${GV[iV]}`:String(GV[iV])}${fV?` (via ${FV[iV]}..${kV[iV]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const eI = (null !== (LI = II.getAttribute("class")) && void 0 !== LI ? LI : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${II.tagName.toLowerCase()}${eI?`.${eI}`:""}`
+       const FV = (null !== (GV = VV.getAttribute("class")) && void 0 !== GV ? GV : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${VV.tagName.toLowerCase()}${FV?`.${FV}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== II && eI.push(`${II} on ${hI(AI)}`)
+         "auto" !== VV && FV.push(`${VV} on ${YV(kV)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${hI(II)} touch-action ${LI(II)}${eI.length>0?` (${eI.join(", ")})`:""}`
+       return `${YV(VV)} touch-action ${GV(VV)}${FV.length>0?` (${FV.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === SI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${SI} lines logged`);
+           if (this.lines === KV) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KV} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const cI = null === fI ? "no touch yet" : `touch on ${fI.text}, ${Math.round(this.burstStartMs-fI.atMs)} ms before`,
-             pI = null === XI ? "" : `; inner scroll ${hI(XI)} scrollTop ${TI(XI.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${cI}${pI}: ${JI(AI,eI,GI,yI)}`)
-         }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${cI(this.last)}`)
+           const RV = null === yV ? "no touch yet" : `touch on ${yV.text}, ${Math.round(this.burstStartMs-yV.atMs)} ms before`,
+             wV = null === iV ? "" : `; inner scroll ${YV(iV)} scrollTop ${MV(iV.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(VV-this.burstStartMs)} ms; ${RV}${wV}: ${eV(kV,FV,IV,XV)}`)
+         }, this.last = VV.read(), this.low = this.last, this.high = this.last, VV.log(`start: ${RV(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = BI(this.low, AI, Math.min), this.high = BI(this.high, AI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
+         this.low = gV(this.low, kV, Math.min), this.high = gV(this.high, kV, Math.max), this.innerScrolled = null !== VV && void 0 !== VV ? VV : this.innerScrolled
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   10234: (II, LI, eI) => {
+   10489: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var AI = eI(1029);
+     var kV = FV(1087);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const LI = (0, AI.g)(II.userAgent);
+         const GV = (0, kV.i)(VV.userAgent);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${aI}, frozen from iOS 26`
+           why: `the user agent says ${lV}, frozen from iOS 26`
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === LI.source) return LI.why ? `? (${LI.why})` : "?";
-       const eI = "client_hints" === LI.source && "windows" === II.os ? `${fI(LI.version)}, ` : "";
-       return `${LI.version} (${eI}${aI[LI.source]})`
+       if ("none" === GV.source) return GV.why ? `? (${GV.why})` : "?";
+       const FV = "client_hints" === GV.source && "windows" === VV.os ? `${yV(GV.version)}, ` : "";
+       return `${GV.version} (${FV}${lV[GV.source]})`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (LI = II.fullVersionList) && void 0 !== LI ? LI : []).filter((II => {
+       return (null !== (GV = VV.fullVersionList) && void 0 !== GV ? GV : []).filter((VV => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== LI ? LI : eI[0];
-       return null !== AI && void 0 !== AI ? AI : null
+         }))) && void 0 !== GV ? GV : FV[0];
+       return null !== kV && void 0 !== kV ? kV : null
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${LI} ${eI}`
+         return `${GV} ${FV}`
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${II.platform} ${II.platformVersion||"?"}, ${LI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
+       return `${VV.platform} ${VV.platformVersion||"?"}, ${GV.join(", ")||"?"}, ${VV.architecture||"?"} ${VV.bitness||"?"}-bit, model ${VV.model||"?"}, mobile ${VV.mobile}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   42863: (II, LI, eI) => {
+   42844: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var AI = eI(5584),
-       XI = eI(42868),
-       aI = eI(42853);
+     var kV = FV(5734),
+       iV = FV(42846),
+       lV = FV(42831);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let eI = JI(`?${LI}`).slice(1);
-       return eI === LI && (eI = cI(LI)), eI === LI ? II : encodeURIComponent(eI)
+       let FV = eV(`?${GV}`).slice(1);
+       return FV === GV && (FV = RV(GV)), FV === GV ? VV : encodeURIComponent(FV)
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const aI = (null !== (XI = vI(eI)) && void 0 !== XI ? XI : eI).toLowerCase();
-         if (SI.has(aI)) return `${LI}${eI}=${GI}`;
-         if (fI.has(aI) && "" !== AI) return `${LI}${eI}=<masked>`;
+         const lV = (null !== (iV = jV(FV)) && void 0 !== iV ? iV : FV).toLowerCase();
+         if (KV.has(lV)) return `${GV}${FV}=${IV}`;
+         if (yV.has(lV) && "" !== kV) return `${GV}${FV}=<masked>`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return KI === AI ? II : `${LI}${eI}=${KI}`
-       })).replace(yI, `$1${GI}`) : II
+         return fV === kV ? VV : `${GV}${FV}=${fV}`
+       })).replace(XV, `$1${IV}`) : VV
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return HI.test(II) ? GI : JI(II)
+       return LV.test(VV) ? IV : eV(VV)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               eI && "object" === typeof eI && (LI.type === AI.b.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? dI(eI) : zI(eI))
+               FV && "object" === typeof FV && (GV.type === kV.c.Plugin && "string" === typeof VV.plugin && VV.plugin.includes("console") ? OV(FV) : oV(FV))
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === AI ? LI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : sI.has(AI) && "A" !== eI.tagName ? hI(II, LI) : wI.has(AI) || mI.has(AI) || AI.startsWith("data-pad-") && !UI.has(AI) ? LI : LI.replace(/\S/g, "*")
+       return "style" === kV ? GV.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : cV.has(kV) && "A" !== FV.tagName ? YV(VV, GV) : qV.has(kV) || AV.has(kV) || kV.startsWith("data-pad-") && !TV.has(kV) ? GV : GV.replace(/\S/g, "*")
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [eI = "", ...AI] = LI.pathname.split("/").slice(1), XI = `/${eI}${AI.some((II=>""!==II))?"/*":""}`;
-       return II.startsWith("/") ? XI : `${LI.origin}${XI}`
+       const [FV = "", ...kV] = GV.pathname.split("/").slice(1), iV = `/${FV}${kV.some((VV=>""!==VV))?"/*":""}`;
+       return VV.startsWith("/") ? iV : `${GV.origin}${iV}`
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(II.properties.$snapshot_data), DI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), DI(II.properties.$set), DI(II.properties.$set_once … [truncated]
+       }(VV.properties.$snapshot_data), DV(VV.properties), "$screen" === VV.event && String(VV.properties.$screen_name).startsWith("custom: ") && (VV.properties.$screen_name = `custom: ${String(VV.properties.game_analytics_id)}`), DV(VV.properties.$set), DV(VV.properties.$set_once … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const MI = AI.g.map((II => `.${II}`)).join(", "),
+     const UV = kV.e.map((VV => `.${VV}`)).join(", "),
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== LI && void 0 !== LI && LI.closest(MI) && !LI.closest(NI) ? II : II.replace(/\S/g, "*")
+       return null !== GV && void 0 !== GV && GV.closest(UV) && !GV.closest(JV) ? VV : VV.replace(/\S/g, "*")
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: II.showsChat ? EI : null,
+             maskTextFn: VV.showsChat ? vV : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...VI, (LI = II.ownOrigins, `img[src^="http"]${LI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: II.showsChat ? NI : `${NI}, ${MI}`,
+             blockSelector: [...WV, (GV = VV.ownOrigins, `img[src^="http"]${GV.map((VV=>`:not([src^="${VV}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: VV.showsChat ? JV : `${JV}, ${UV}`,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: II.showsInputs ? QI : null
+             maskInputFn: VV.showsInputs ? rV : null
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var rI = eI(5669),
-       RI = eI(6671),
-       qI = eI(6682),
-       tI = eI(929),
-       gI = eI(936),
-       PI = eI(5654),
-       bI = eI(2225),
-       kI = eI(10234),
-       oI = eI(10230),
-       IL = eI(121),
-       LL = eI(946),
-       eL = eI(1042),
-       AL = eI(954),
-       XL = eI(6699);
+     var HV = FV(5802),
+       nV = FV(6850),
+       xV = FV(6862),
+       sV = FV(983),
+       NV = FV(989),
+       zV = FV(5790),
+       bV = FV(2366),
+       hV = FV(10489),
+       QV = FV(10484),
+       VG = FV(116),
+       GG = FV(997),
+       FG = FV(1098),
+       kG = FV(1e3),
+       iG = FV(6887);
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, AL.f)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, kG.g)()) / 100],
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
+         ["display_gamut", null !== (VV = ["rec2020", "p3"].find((VV => matchMedia(`(color-gamut: ${VV})`).matches))) && void 0 !== VV ? VV : "srgb"],
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, gI.x)()],
-         ["gpu_class", (0, tI.p)(II)],
-         ["gpu_model", (0, gI.B)()]
+         ["gpu_family", (0, NV.u)()],
+         ["gpu_class", (0, sV.m)(VV)],
+         ["gpu_model", (0, NV.v)()]
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== II && KL.test(II) ? II : null
+       return void 0 !== VV && fG.test(VV) ? VV : null
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, oI.c)(), (0, XL.w)()]).then((II => {
+         Promise.all([(0, QV.e)(), (0, iG.y)()]).then((VV => {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: eL.n,
-                 hintsPlatformVersion: null !== XI && void 0 !== XI ? XI : void 0
+                 appIosVersion: FG.k,
+                 hintsPlatformVersion: null !== iV && void 0 !== iV ? iV : void 0
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429) · [Before (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429)

```diff
-               ["android_model", (0, XL.c)()],
+               ["android_model", (0, iG.e)()],
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L434` → after: `L432-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L434) · [Before (L432-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L434)

```diff
-               ["browser_full_version", null !== aI && null !== KI ? `${aI.brand.slice(0,40)} ${KI}` : null],
-               ["real_os_version", null !== (LI = null === fI || void 0 === fI ? void 0 : fI.version) && void 0 !== LI ? LI : null],
-               ["real_os_version_source", null !== (eI = null === fI || void 0 === fI ? void 0 : fI.source) && void 0 !== eI ? eI : null],
+               ["browser_full_version", null !== lV && null !== fV ? `${lV.brand.slice(0,40)} ${fV}` : null],
+               ["real_os_version", null !== (GV = null === yV || void 0 === yV ? void 0 : yV.version) && void 0 !== GV ? GV : null],
+               ["real_os_version_source", null !== (FV = null === yV || void 0 === yV ? void 0 : yV.source) && void 0 !== FV ? FV : null],
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const eI = null !== (II = null === (LI = bI.appBridge.appHello) || void 0 === LI ? void 0 : LI.build) && void 0 !== II ? II : "";
+             const FV = null !== (VV = null === (GV = bV.appBridge.appHello) || void 0 === GV ? void 0 : GV.build) && void 0 !== VV ? VV : "";
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, RI.d)()],
-               ["app_build", aL.test(eI) ? eI : null]
+               ["app_version", (0, nV.c)()],
+               ["app_build", lG.test(FV) ? FV : null]
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, PI.l)((II => {
+         })), (0, zV.k)((VV => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const LI = (0, rI.i)(II, "bf");
+         const GV = (0, HV.h)(VV, "ny");
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, qI.k)(eI)]
+           ["refresh_hz_band", (0, xV.o)(FV)]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var TL = eI(728),
-       HL = eI(813);
+     var MG = FV(479),
+       LG = FV(862);
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (LI = eI.recording_reason) && void 0 !== LI ? LI : "unknown",
+         panel_entry_reason: null !== (GV = FV.recording_reason) && void 0 !== GV ? GV : "unknown",
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [AI, XI] of Object.entries(LI)) eI[`${II}${AI}`] = XI;
+       for (const [kV, iV] of Object.entries(GV)) FV[`${VV}${kV}`] = iV;
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var hL = eI(1187),
-       pL = eI(7145);
+     var YG = FV(1257),
+       wG = FV(7332);
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (AI = null === (XI = eI) || void 0 === XI ? void 0 : XI.suppressed) && void 0 !== AI ? AI : 0
+           suppressed: null !== (kV = null === (iV = FV) || void 0 === iV ? void 0 : iV.suppressed) && void 0 !== kV ? kV : 0
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return AI.pathname = `${AI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LI)}`, AI.searchParams.set("timestamp", String(Math.round(eI - 5e3))), AI.toString()
+       return kV.pathname = `${kV.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(GV)}`, kV.searchParams.set("timestamp", String(Math.round(FV - 5e3))), kV.toString()
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (XI = LI.fingerprint) && void 0 !== XI ? XI : null,
+           error_fingerprint: null !== (iV = GV.fingerprint) && void 0 !== iV ? iV : null,
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(eI, (null !== (LI = this.unboundKeyPresses.get(eI)) && void 0 !== LI ? LI : 0) + AI)
+           this.unboundKeyPresses.set(FV, (null !== (GV = this.unboundKeyPresses.get(FV)) && void 0 !== GV ? GV : 0) + kV)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
+             first_game: null !== (VV = this.gamesJoined[0]) && void 0 !== VV ? VV : "",
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const eI = null !== (LI = this.firstGame.leftAtMs) && void 0 !== LI ? LI : II;
-         return null !== eI && eI - this.firstGame.joinedAtMs < AI.v
-       }
-     }
-     var UL = eI(424),
-       sL = eI(742),
-       WL = eI(441),
-       FL = eI(1285),
-       lL = eI(733),
-       nL = eI(26),
-       DL = eI(2532),
-       OL = eI(1719),
-       ML = eI(29),
-       NL = eI(1713),
-       ZL = eI(1576),
-       jL = eI(1911),
- ... (5 more removed lines; see GitHub link above)
+         const FV = null !== (GV = this.firstGame.leftAtMs) && void 0 !== GV ? GV : VV;
+         return null !== FV && FV - this.firstGame.joinedAtMs < kV.m
+       }
+     }
+     var TG = FV(786),
+       cG = FV(491),
+       pG = FV(169),
+       aG = FV(1387),
+       BG = FV(167),
+       mG = FV(21),
+       DG = FV(2645),
+       CG = FV(1841),
+       UG = FV(27),
+       JG = FV(1837),
+       EG = FV(1695),
+       uG = FV(2027),
+ ... (5 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
+             this.captureError("error", VV.message, VV.filename ? `${VV.filename}:${VV.lineno}:${VV.colno}` : null, GV instanceof Error ? GV.name : null, (0, vG.d)(VV))
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690)

```diff
-             this.captureError("unhandled_rejection", LI instanceof Error ? LI.message : String(LI), null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
+             this.captureError("unhandled_rejection", GV instanceof Error ? GV.message : String(GV), null, GV instanceof Error ? GV.name : null, (0, vG.d)(VV))
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   KI = !(null !== AI && LI.startTime - AI.endMs < 50) || LI.duration >= 3 * (null !== (eI = null === (XI = AI) || void 0 === XI ? void 0 : XI.durationMs) && void 0 !== eI ? eI : 0);
+                   fV = !(null !== kV && GV.startTime - kV.endMs < 50) || GV.duration >= 3 * (null !== (FV = null === (iV = kV) || void 0 === iV ? void 0 : iV.durationMs) && void 0 !== FV ? FV : 0);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, xL.n)(LI)
+                   mainThreadMs: (0, SG.p)(GV)
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const LI = (0, ZL.lb)().gameRender();
+         const GV = (0, EG.jb)().gameRender();
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const eI = null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas;
+         const FV = null !== (VV = GV.contextEvents) && void 0 !== VV ? VV : GV.canvas;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const SI = this.errorThrottle.allow(`${II}:${KI}`, Date.now());
+         const KV = this.errorThrottle.allow(`${VV}:${fV}`, Date.now());
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(AI.s.error, {
+         }), this.replay.addReplayMarker(kV.k.error, {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, iL.x)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LI));
+         (0, ZG.n)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(GV));
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           LG: Math.round(LI),
+           zy: Math.round(GV),
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var rL = eI(9437),
-       RL = eI(435),
-       qL = eI(1326);
+     var HG = FV(9686),
+       nG = FV(481),
+       xG = FV(1428);
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         LI - (null !== eI && void 0 !== eI ? eI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && AI && XI && aI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         GV - (null !== FV && void 0 !== FV ? FV : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && kV && iV && lV && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const kL = rL.k.indexOf("first_input"),
-       oL = rL.k.indexOf("first_move"),
+     const hG = HG.i.indexOf("first_input"),
+       QG = HG.i.indexOf("first_move"),
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864) · [Before (L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L864)

```diff
-         this.replay = II, this.quitContext = LI, this.deps = eI, this.ladder = new tL(rL.d, "first_move"), this.frustration = void 0, this.frustrationThrottle = new zL({
+         this.replay = VV, this.quitContext = GV, this.deps = FV, this.ladder = new sG(HG.c, "first_move"), this.frustration = void 0, this.frustrationThrottle = new oG({
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (II = (0, VL.c)()) || void 0 === II || II.onUnboundKey((() => {
+         })), null === (VV = (0, WG.b)()) || void 0 === VV || VV.onUnboundKey((() => {
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new tL(rL.k, "first_move"),
+           ladder: new sG(HG.i, "first_move"),
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (LI = null === (eI = this.currentStay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : 0),
+           lastInputAtMs: Math.max(null !== (VV = this.quitContext.getLastInputAtMs()) && void 0 !== VV ? VV : 0, null !== (GV = null === (FV = this.currentStay) || void 0 === FV ? void 0 : FV.playableAtMs) && void 0 !== GV ? GV : 0),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const eI = (0, qL.D)(II);
+         const FV = (0, xG.Q)(VV);
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958) · [Before (L957-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957-L958)

```diff
-         const AI = "pause" === eI.kind || eI.page === RL.r.SETTINGS;
-         this.menuOpened("pause" === eI.kind ? "pause" : eI.page, AI ? "first_settings_open" : null), AI && !(0, qL.f)(LI) && null !== this.currentStay && this.noteFrustration("menu_toggling")
+         const kV = "pause" === FV.kind || FV.page === nG.j.SETTINGS;
+         this.menuOpened("pause" === FV.kind ? "pause" : FV.page, kV ? "first_settings_open" : null), kV && !(0, xG.i)(GV) && null !== this.currentStay && this.noteFrustration("menu_toggling")
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const LI = `controls_tutorial_${II}`;
+         const GV = `controls_tutorial_${VV}`;
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== II && II.unboundKeyPresses < rL.o && (II.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== VV && VV.unboundKeyPresses < HG.k && (VV.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
+           furthest_step: null !== (VV = this.ladder.furthest) && void 0 !== VV ? VV : "",
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999) · [Before (L998-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998-L999)

```diff
-         null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(AI.s.step, {
-           step: rL.d.indexOf(II)
+         null !== this.ladder.reach(VV) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(kV.k.step, {
+           step: HG.c.indexOf(VV)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (eI = LI.ladder.furthest) && void 0 !== eI ? eI : void 0,
+           furthestStep: null !== (FV = GV.ladder.furthest) && void 0 !== FV ? FV : void 0,
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           AI = null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.playableAtMs) && void 0 !== II ? II : null;
+           kV = null !== (VV = null === (GV = this.currentStay) || void 0 === GV ? void 0 : GV.playableAtMs) && void 0 !== VV ? VV : null;
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AI.s.frustration, {
-           signal: rL.h.indexOf(II)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(kV.k.frustration, {
+           signal: HG.g.indexOf(VV)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < oL) {
+         if (0 === this.moveSubscriptions.length && (null !== (VV = null === (GV = this.currentStay) || void 0 === GV ? void 0 : GV.ladder.furthestStepIndex) && void 0 !== VV ? VV : 1 / 0) < QG) {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (LI = Ae.find((LI => II.includes(LI)))) && void 0 !== LI ? LI : "none"
+       return null !== (GV = kF.find((GV => VV.includes(GV)))) && void 0 !== GV ? GV : "none"
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return ae(LI.lastHitchAtMs, II.nowMs, 15e3) && XI.push("quit_after_hitch"), ae(LI.lastDeathAtMs, II.nowMs, 15e3) && XI.push("quit_after_death"), II.loading ? XI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || XI.push("quit_in_menu"),  … [truncated]
+             return lF(GV.lastHitchAtMs, VV.nowMs, 15e3) && iV.push("quit_after_hitch"), lF(GV.lastDeathAtMs, VV.nowMs, 15e3) && iV.push("quit_after_death"), VV.loading ? iV.push("quit_during_load") : "page" !== VV.quitFrom || VV.inGame && !VV.menuOpen || iV.push("quit_in_menu"),  … [truncated]
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return ae(LI.lastDeathAtMs, II, 1e4) || ae(null !== (eI = LI.lastErrorAtMs) && void 0 !== eI ? eI : null, II, 1e4)
+             return lF(GV.lastDeathAtMs, VV, 1e4) || lF(null !== (FV = GV.lastErrorAtMs) && void 0 !== FV ? FV : null, VV, 1e4)
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         LI.includes("quit_during_load") && (AI.last_load_step = null !== (XI = this.lastLoadStep) && void 0 !== XI ? XI : "none");
-         null !== II.gameName && (AI.game_name_with_variation = II.gameName, AI.game_name = (0, WL.Ib)(II.gameName));
+         GV.includes("quit_during_load") && (kV.last_load_step = null !== (iV = this.lastLoadStep) && void 0 !== iV ? iV : "none");
+         null !== VV.gameName && (kV.game_name_with_variation = VV.gameName, kV.game_name = (0, pG.Ab)(VV.gameName));
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var fe = eI(9444);
+     var yF = FV(9696);
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1264` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1264) · [Before (L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1264)

```diff
-             menu_open: (0, iL.x)(),
+             menu_open: (0, ZG.n)(),
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const AI = (0, NL.d)().gameNameWithVariation;
+         const kV = (0, JG.b)().gameNameWithVariation;
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const XI = null !== (LI = (0, fe.h)(II)) && void 0 !== LI ? LI : II;
-         this.counts.set(XI, (null !== (eI = this.counts.get(XI)) && void 0 !== eI ? eI : 0) + 1), this.timer ??= setTimeout((() => {
+         const iV = null !== (GV = (0, yF.h)(VV)) && void 0 !== GV ? GV : VV;
+         this.counts.set(iV, (null !== (FV = this.counts.get(iV)) && void 0 !== FV ? FV : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, WL.Ib)(this.game),
+           game_name: null === this.game ? null : (0, pG.Ab)(this.game),
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var ue = eI(707);
+     var dF = FV(453);
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (LI = null === (eI = ue.o[II]) || void 0 === eI ? void 0 : eI.toLowerCase()) && void 0 !== LI ? LI : String(II)
+       return null !== (GV = null === (FV = dF.o[VV]) || void 0 === FV ? void 0 : FV.toLowerCase()) && void 0 !== GV ? GV : String(VV)
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var He = eI(767);
+     var LF = FV(813);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const II = (0, He.d)();
+         const VV = (0, LF.b)();
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (II = null === (LI = Be()) || void 0 === LI ? void 0 : LI.loadEventStart) && void 0 !== II ? II : performance.now())
+             load_ms: Math.round(null !== (VV = null === (GV = gF()) || void 0 === GV ? void 0 : GV.loadEventStart) && void 0 !== VV ? VV : performance.now())
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1512) · [Before (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1512)

```diff
-           nL.e.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
+           mG.e.isApplyingDefaults ? this.settings = VV : this.onSettingsChanged(VV)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (II = null === AI || void 0 === AI ? void 0 : AI.adKind) && void 0 !== II ? II : "unknown",
-           provider: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.provider) && void 0 !== LI ? LI : null,
+           ad_kind: null !== (VV = null === kV || void 0 === kV ? void 0 : kV.adKind) && void 0 !== VV ? VV : "unknown",
+           provider: null !== (GV = null === kV || void 0 === kV ? void 0 : kV.provider) && void 0 !== GV ? GV : null,
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556) · [Before (L1556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556)

```diff
-       switch ((0, UL.k)(II)) {
+       switch ((0, TG.o)(VV)) {
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1562` → after: `L1562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562) · [Before (L1562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1562)

```diff
-           return (0, UL.v)(II) ? "public" : "private"
+           return (0, TG.B)(VV) ? "public" : "private"
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             ML.i.zy("sessionReplayGameQuit", {
+             UG.i.wX("sessionReplayGameQuit", {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof AI ? AI : null
+               gameName: "string" === typeof kV ? kV : null
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: iL.x,
-           isJoinAbandoned: QL.c,
+           isMenuOpen: ZG.n,
+           isJoinAbandoned: rG.d,
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               ML.i.zy("sessionReplayStayProgress", II)
+               UG.i.wX("sessionReplayStayProgress", VV)
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const II = (0, VL.c)(),
+         const VV = (0, WG.b)(),
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606) · [Before (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1606)

```diff
-         "inGame" === eI ? this.joinConnectedGame() : "loadingScreen" !== eI && "findingLobby" !== eI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pe(this.replay, this.leaves.quitContext).start(), new ce(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         "inGame" === FV ? this.joinConnectedGame() : "loadingScreen" !== FV && "findingLobby" !== FV || this.leaves.joinStarted(), this.subscribeToGameFlow(), new wF(this.replay, this.leaves.quitContext).start(), new RF(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.eC()
+           this.Jw()
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const AI = null !== (LI = null === (eI = this.flows.stay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : null;
+           const kV = null !== (GV = null === (FV = this.flows.stay) || void 0 === FV ? void 0 : FV.playableAtMs) && void 0 !== GV ? GV : null;
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634) · [Before (L1634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634)

```diff
-           (0, QL.c)() || this.onJoinedGame(LI, eI)
+           (0, rG.d)() || this.onJoinedGame(GV, FV)
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const eI = null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null;
+           const FV = null !== (VV = null === (GV = this.flows.stay) || void 0 === GV ? void 0 : GV.name) && void 0 !== VV ? VV : null;
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, NL.d)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, JG.b)().requestedGameNameWithVariation,
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662) · [Before (L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662)

```diff
-           this.leaves.kickedForAfk(null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null)
+           this.leaves.kickedForAfk(null !== (VV = null === (GV = this.flows.stay) || void 0 === GV ? void 0 : GV.name) && void 0 !== VV ? VV : null)
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, QL.c)() || (0, NL.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, rG.d)() || (0, JG.d)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, NL.g)()) return;
+         if ((0, JG.d)()) return;
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, NL.d)();
+         } = (0, JG.b)();
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1705` → after: `L1705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705) · [Before (L1705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1705)

```diff
-         const eI = (0, UL.v)(LI),
+         const FV = (0, TG.B)(GV),
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, WL.Ib)(II),
+             game_name: (0, pG.Ab)(VV),
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1714) · [Before (L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1714)

```diff
-             is_custom_game: (0, lL.l)(II),
+             is_custom_game: (0, BG.j)(VV),
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: aI.is_custom_game ? `custom: ${aI.game_analytics_id}` : aI.game_name
+           $screen_name: lV.is_custom_game ? `custom: ${lV.game_analytics_id}` : lV.game_name
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(AI.s.death, aI)
+             }), this.replay.addReplayMarker(kV.k.death, lV)
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.gy();
+         this.flows.PX();
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(aI && eI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LI : null);
-         const KI = aI ? (0, OL.e)() : null;
+         this.replay.addFpsSample(lV && FV && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / GV : null);
+         const fV = lV ? (0, CG.d)() : null;
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== KI && this.replay.addPingSample(KI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (aI && (this.inputSinceActiveMarker || !0 === (null === (SI = (0, VL.c)()) || void 0 === SI ? void 0 : SI.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== fV && this.replay.addPingSample(fV), this.framesThisTick = 0, this.lastTickMs = VV, this.ticks++, this.ticks % 2 === 0) && (lV && (this.inputSinceActiveMarker || !0 === (null === (KV = (0, WG.b)()) || void 0 === KV ? void 0 : KV.isHeld())) && this.replay.addRepl … [truncated]
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var Ce = eI(42791),
-       we = eI(1464),
-       me = eI(1451),
-       Ue = eI(42796),
-       se = eI(42874);
+     var tF = FV(42759),
+       qF = FV(1591),
+       AF = FV(1572),
+       TF = FV(42766),
+       cF = FV(42855);
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return Ue.g.fetch(II, {
+       return TF.f.fetch(VV, {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, we.t)(3e4)
+         signal: (0, qF.w)(3e4)
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LI = … [truncated]
+         this.uploadToken = VV, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (GV = … [truncated]
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           AI = (0, Ue.j)(JSON.stringify(eI));
-         eI.properties.length > Ce.i || eI.event.length > Ce.f || Fe(this.uploadToken) + AI > Ce.b ? console.warn(`Session replay timeline event ${eI.event.slice(0,Ce.f)} is too large for index-server; dropped.`) : (this.queue.push({
+           kV = (0, TF.h)(JSON.stringify(FV));
+         FV.properties.length > tF.i || FV.event.length > tF.g || aF(this.uploadToken) + kV > tF.b ? console.warn(`Session replay timeline event ${FV.event.slice(0,tF.g)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const aI of II.events)(++aI.attempts < 3 ? AI : XI).push(aI);
-         XI.length > 0 && (this.settle(II, XI), console.error(`Session replay timeline: dropped ${XI.length} events after 3 attempts.`)), this.rejournal(II, AI), this.retries.push(...AI), this.trimToCap()
+         for (const lV of VV.events)(++lV.attempts < 3 ? kV : iV).push(lV);
+         iV.length > 0 && (this.settle(VV, iV), console.error(`Session replay timeline: dropped ${iV.length} events after 3 attempts.`)), this.rejournal(VV, kV), this.retries.push(...kV), this.trimToCap()
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           XI = await this.post(this.url, AI, (0, Ue.j)(AI), LI), aI = await (0, se.f)(XI)
+           iV = await this.post(this.url, kV, (0, TF.h)(kV), GV), lV = await (0, cF.i)(iV)
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === aI.outcome ? console.error(`Session replay timeline upload failed with ${XI.status}; dropped ${II.events.length} events.`) : "refused" === aI.outcome && console.warn(`Session replay timeline refused: ${aI.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === lV.outcome ? console.error(`Session replay timeline upload failed with ${iV.status}; dropped ${VV.events.length} events.`) : "refused" === lV.outcome && console.warn(`Session replay timeline refused: ${lV.reason}; dropping this recording's events.`),  … [truncated]
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var Oe = eI(42774),
-       Me = eI(7111),
-       Ne = eI(1584);
+     var CF = FV(42744),
+       UF = FV(7304),
+       JF = FV(1699);
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [XI.c.GZipJS],
+                 supportedCompression: [iV.e.GZipJS],
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973) · [Before (L1973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973)

```diff
-           }(II.posthog.projectApiKey), XI.d.init(II.posthog.projectApiKey, xI({
+           }(VV.posthog.projectApiKey), iV.g.init(VV.posthog.projectApiKey, SV({
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, AI.L)(eI),
-             showsInputs: (0, AI.M)(eI),
-             allowAutomatedBrowsers: (0, Me.e)((0, Me.m)(), !1),
+             showsChat: (0, kV.C)(FV),
+             showsInputs: (0, kV.G)(FV),
+             allowAutomatedBrowsers: (0, UF.b)((0, UF.h)(), !1),
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990) · [Before (L1990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990)

```diff
-           })), SI && XI.d.startSessionRecording({
+           })), KV && iV.g.startSessionRecording({
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993)

```diff
-           }), this.expectedSessionId = eI.recordingId, XI.d.onSessionId((II => {
-             II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = FV.recordingId, iV.g.onSessionId((VV => {
+             VV !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${VV} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: TL.b
+               client_build: MG.e
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-             XI.d.register(AI), null !== II.videoStatus && XI.d.register({
+             iV.g.register(kV), null !== VV.videoStatus && iV.g.register({
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010) · [Before (L2010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010)

```diff
-             }), XI.d.setPersonProperties(AI, {
+             }), iV.g.setPersonProperties(kV, {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2018-L2019` → after: `L2018-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2018-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018-L2019) · [Before (L2018-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018-L2019)

```diff
-                 XI.d.register({
-                   replay_visit_key: (0, pL.f)(II)
+                 iV.g.register({
+                   replay_visit_key: (0, wG.d)(VV)
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2024` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024)

```diff
-           }(eI.anonymised), this.fpsMonitor = new aI.c({
+           }(FV.anonymised), this.fpsMonitor = new lV.e({
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), ML.i.zy("sessionReplayLowFps", {
+               }), UG.i.wX("sessionReplayLowFps", {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), ML.i.zy("sessionReplayLowFps", {
+               }), UG.i.wX("sessionReplayLowFps", {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (LI = II.posthog.dashboardHost) && void 0 !== LI ? LI : II.posthog.apiHost,
+             dashboardHost: null !== (GV = VV.posthog.dashboardHost) && void 0 !== GV ? GV : VV.posthog.apiHost,
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2044` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044) · [Before (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044)

```diff
-             getSessionId: () => XI.d.get_session_id(),
+             getSessionId: () => iV.g.get_session_id(),
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053) · [Before (L2053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053)

```diff
-         XI.d.capture(II, LI)
+         iV.g.capture(VV, GV)
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056) · [Before (L2056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056)

```diff
-         XI.d.capture(II, LI, {
+         iV.g.capture(VV, GV, {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062) · [Before (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062)

```diff
-         XI.d.capture(II, LI, {
+         iV.g.capture(VV, GV, {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2083` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083) · [Before (L2083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083)

```diff
-         XI.d.register({
+         iV.g.register({
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(AI.s.videoPaused, {
+         this.heldMarkers.add(kV.k.videoPaused, {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101) · [Before (L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101)

```diff
-         XI.d.stopSessionRecording(), XI.d.register({
+         iV.g.stopSessionRecording(), iV.g.register({
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106) · [Before (L2106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106)

```diff
-         this.stopDomRecording(), XI.d.set_config({
+         this.stopDomRecording(), iV.g.set_config({
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115) · [Before (L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115)

```diff
-         return !(null === (II = XI.d.sessionRecording) || void 0 === II || !II.started) && (YI().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (VV = iV.g.sessionRecording) || void 0 === VV || !VV.started) && (PV().rrweb.record.takeFullSnapshot(), !0)
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(AI.s.clock, {
-           epochMs: (0, Oe.c)(),
+         this.clockMarked = this.addReplayMarker(kV.k.clock, {
+           epochMs: (0, CF.e)(),
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145) · [Before (L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || XI.d.sessionRecordingStarted()) && null !== (LI = null === (eI = XI.d.sessionRecording) || void 0 === eI ? void 0 : eI.tryAddCustomEvent(II, AI)) && void 0 !== LI && LI
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || iV.g.sessionRecordingStarted()) && null !== (GV = null === (FV = iV.g.sessionRecording) || void 0 === FV ? void 0 : FV.tryAddCustomEvent(VV, kV)) && void 0 !== GV && GV
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148) · [Before (L2148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(LI), XI.d.register(LI), this.firstGameJoined || (this.firstGameJoined = !0, XI.d.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(GV), iV.g.register(GV), this.firstGameJoined || (this.firstGameJoined = !0, iV.g.setPersonProperties(void 0, {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165)

```diff
-         XI.d.register(II), LI && XI.d.setPersonProperties(II)
+         iV.g.register(VV), GV && iV.g.setPersonProperties(VV)
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2187-L2188` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188) · [Before (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188)

```diff
-         LI !== this.lastTagsJson && (this.lastTagsJson = LI, XI.d.register(II), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, XI.d.setPersonProperties(this.tags.toProperties())
+         GV !== this.lastTagsJson && (this.lastTagsJson = GV, iV.g.register(VV), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, iV.g.setPersonProperties(this.tags.toProperties())
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192) · [Before (L2192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192)

```diff
-         for (const II of this.gameContextKeys) XI.d.unregister(II);
+         for (const VV of this.gameContextKeys) iV.g.unregister(VV);
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42774: (II, LI, eI) => {
+   42744: (VV, GV, FV) => {
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       c: () => aI
+       e: () => lV
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42796: (II, LI, eI) => {
+   42766: (VV, GV, FV) => {
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212-L2214` → after: `L2212-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214) · [Before (L2212-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214)

```diff
-       c: () => XI,
-       g: () => KI,
-       j: () => aI
+       d: () => iV,
+       f: () => fV,
+       h: () => lV
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var AI = eI(2159);
+     var kV = FV(2290);
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (LI = this.inFlightLabels.get(II)) && void 0 !== LI ? LI : 0) > 0
+         return (null !== (GV = this.inFlightLabels.get(VV)) && void 0 !== GV ? GV : 0) > 0
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== II && this.inFlightLabels.set(II, (null !== (eI = this.inFlightLabels.get(II)) && void 0 !== eI ? eI : 0) + LI)
+         void 0 !== VV && this.inFlightLabels.set(VV, (null !== (FV = this.inFlightLabels.get(VV)) && void 0 !== FV ? FV : 0) + GV)
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42874: (II, LI, eI) => {
+   42855: (VV, GV, FV) => {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271-L2273` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273) · [Before (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273)

```diff
-       b: () => fI,
-       f: () => SI,
-       i: () => KI
+       e: () => yV,
+       i: () => KV,
+       j: () => fV
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var AI = eI(42796),
-       XI = eI(1464);
+     var kV = FV(42766),
+       iV = FV(1591);
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const aI = (0, AI.j)(JSON.stringify({
+       const lV = (0, kV.h)(JSON.stringify({
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const LI = (0, AI.j)(JSON.stringify(GI)) + 1;
+         const GV = (0, kV.h)(JSON.stringify(IV)) + 1;
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const AI = (0, XI.t)(aI);
+       const kV = (0, iV.w)(lV);
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === eI ? AI : (0, XI.o)([AI, eI])
+             signal: void 0 === FV ? kV : (0, iV.m)([kV, FV])
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === KI || "dropped" === KI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fI&&void 0!==fI?fI:aI.status}`), KI) : "sent" === KI ? "uploaded" : "retryLater"
+         return "refused" === fV || "dropped" === fV ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==yV&&void 0!==yV?yV:lV.status}`), fV) : "sent" === fV ? "uploaded" : "retryLater"
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   10230: (II, LI, eI) => {
+   10484: (VV, GV, FV) => {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       c: () => XI
+       e: () => iV
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(II)})`
+           return `failed (${String(VV)})`
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42791: (II, LI, eI) => {
+   42759: (VV, GV, FV) => {
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2356` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356) · [Before (L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356)

```diff
-       f: () => KI,
+       g: () => fV,
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2358) · [Before (L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2358)

```diff
-       j: () => AI
+       k: () => kV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42860: () => {
+   42839: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == II(eI) ? eI : eI + ""
+           return "symbol" == VV(FV) ? FV : FV + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${cI.source}`, "i"), new RegExp(cI.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${RV.source}`, "i"), new RegExp(RV.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const AI = `${II}.${String(eI)}`;
+         const kV = `${VV}.${String(FV)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
+               return "function" == typeof VV ? null !== (GV = VV.__rrweb_layer__) && void 0 !== GV ? GV : VV.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             CI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
+             tV = (null == VV ? void 0 : VV.toString().includes("[native code]")) ? VV : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, EI = [], xI = 0, VI = (LI = II) && LI > 0 ? LI : null, ZI = FI(), jI = lI)
+         }, vV = [], SV = 0, WV = (GV = VV) && GV > 0 ? GV : null, EV = aV(), uV = BV)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (NI -= 1) > 0 ? QI : (QI.durationMs = FI() - ZI, QI.deferredStylesheetCount = xI, RI.deferredCount += xI, VI = null, MI(QI.durationMs, jI) ? QI : iI = QI)
+         } : (JV -= 1) > 0 ? rV : (rV.durationMs = aV() - EV, rV.deferredStylesheetCount = SV, nV.deferredCount += SV, WV = null, UV(rV.durationMs, uV) ? rV : ZV = rV)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == AL(LI) ? LI : LI + ""
+           return "symbol" == kG(GV) ? GV : GV + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const eI = ["@import", `url(${JSON.stringify(II.href)})`];
-         return "" === II.layerName ? eI.push("layer") : II.layerName && eI.push(`layer(${II.layerName})`), II.supportsText && eI.push(`supports(${II.supportsText})`), II.media.length && eI.push(II.media.mediaText), eI.join(" ") + ";"
+         const FV = ["@import", `url(${JSON.stringify(VV.href)})`];
+         return "" === VV.layerName ? FV.push("layer") : VV.layerName && FV.push(`layer(${VV.layerName})`), VV.supportsText && FV.push(`supports(${VV.supportsText})`), VV.media.length && FV.push(VV.media.mediaText), FV.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return II && null !== (LI = null === (eI = this.getMeta(II)) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : -1
+           return VV && null !== (GV = null === (FV = this.getMeta(VV)) || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const eI = this.wZ(II);
+           const FV = this.QJ(VV);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return AI ? XI ? KI && dL.has(zL(eI)) ? AI : "*".repeat(AI.length) : aI ? aI(eI, AI, LI) : AI : AI
+         return kV ? iV ? fV && OG.has(oG(FV)) ? kV : "*".repeat(kV.length) : lV ? lV(FV, kV, GV) : kV : kV
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (sL.test(SI) || WL.test(SI)) return `url(${fI}${SI}${fI})`;
-           if (FL.test(SI)) return `url(${fI}${SI}${fI})`;
-           if ("/" === SI[0]) return `url(${fI}${function(II){let LI="";return LI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],LI=LI.split("?")[0],LI}(LI)+SI}${fI})`;
+           if (cG.test(KV) || pG.test(KV)) return `url(${yV}${KV}${yV})`;
+           if (aG.test(KV)) return `url(${yV}${KV}${yV})`;
+           if ("/" === KV[0]) return `url(${yV}${function(VV){let GV="";return GV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],GV=GV.split("?")[0],GV}(GV)+KV}${yV})`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${fI}${GI.join("/")}${fI})`
+           return `url(${yV}${IV.join("/")}${yV})`
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const KI = XI.toDataURL(eI || "image/webp", null != AI ? AI : .4),
-                     SI = LI.length > KI.length ? KI : LI;
+                   const fV = iV.toDataURL(FV || "image/webp", null != kV ? kV : .4),
+                     KV = GV.length > fV.length ? fV : GV;
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(II, AI) : "style" === eI ? lL(AI, xL(II)) : "object" === LI && "data" === eI ? EL(II, AI) : AI : EL(II, AI)
+         }(VV, kV) : "style" === FV ? BG(kV, SG(VV)) : "object" === GV && "data" === FV ? vG(VV, kV) : kV : vG(VV, kV)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (XI.closest(`.${LI}`)) return !0
+               if (iV.closest(`.${GV}`)) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (nI >= DI) return Le = !0, Ie || (Ie = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (mV >= DV) return GF = !0, VF || (VF = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DV}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${AI}! Error: ${II}`)
+                         console.warn(`Cannot inline img src=${kV}! Error: ${VV}`)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${LI}px`,
-                     rr_height: `${AI}px`,
-                     rr_left: `${Math.floor(XI+((null===(FI=eI.defaultView)||void 0===FI?void 0:FI.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(aI+((null===(lI=eI.defaultView)||void 0===lI?void 0:lI.scrollY)||0))}px`
+                     rr_width: `${GV}px`,
+                     rr_height: `${kV}px`,
+                     rr_left: `${Math.floor(iV+((null===(aV=FV.defaultView)||void 0===aV?void 0:aV.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(lV+((null===(BV=FV.defaultView)||void 0===BV?void 0:BV.scrollY)||0))}px`
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LI}`, II)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${GV}`, VV)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (LI = null == AI ? void 0 : AI[1]) && void 0 !== LI ? LI : null
+                 return null !== (GV = null == kV ? void 0 : kV[1]) && void 0 !== GV ? GV : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           wZ: () => (console.warn(Ge), null),
+           QJ: () => (console.warn(IF), null),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return II ? II.nodeType === II.ELEMENT_NODE ? II : WI.parentElement(II) : null
+         return VV ? VV.nodeType === VV.ELEMENT_NODE ? VV : pV.parentElement(VV) : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (LI = this.styleIDMap.get(II)) && void 0 !== LI ? LI : -1
+           return null !== (GV = this.styleIDMap.get(VV)) && void 0 !== GV ? GV : -1
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof eI ? eI : function(II) {
+         return "boolean" == typeof FV ? FV : function(VV) {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         De = (II, LI) => `${II}@${LI}`,
+         DF = (VV, GV) => `${VV}@${GV}`,
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 eI = FI() - II, AI = LI, NI > 0 || MI(eI, null != AI ? AI : lI) || eI > rI.slowestBatchMs && (rI.slowestBatchMs = eI)
+                 FV = aV() - VV, kV = GV, JV > 0 || UV(FV, null != kV ? kV : BV) || FV > HV.slowestBatchMs && (HV.slowestBatchMs = FV)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     KI = null !== (LI = II.attributeNamespace) && void 0 !== LI ? LI : null;
+                     fV = null !== (GV = VV.attributeNamespace) && void 0 !== GV ? GV : null;
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === eI) return `xlink:${LI}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === eI) return `xml:${LI}`;
-                       if ("http://www.w3.org/2000/xmlns/" === eI) return "xmlns" === LI ? LI : `xmlns:${LI}`;
+                       if ("http://www.w3.org/1999/xlink" === FV) return `xlink:${GV}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === FV) return `xml:${GV}`;
+                       if ("http://www.w3.org/2000/xmlns/" === FV) return "xmlns" === GV ? GV : `xmlns:${GV}`;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return XI ? `${XI}:${LI}` : LI
+                       return iV ? `${iV}:${GV}` : GV
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         AI !== LI.style.getPropertyValue(II) || XI !== LI.style.getPropertyPriority(II) ? GI.styleDiff[II] = "" === XI ? AI : [AI, XI] : GI._unchangedStyles[II] = [AI, XI]
+                         kV !== GV.style.getPropertyValue(VV) || iV !== GV.style.getPropertyPriority(VV) ? IV.styleDiff[VV] = "" === iV ? kV : [kV, iV] : IV._unchangedStyles[VV] = [kV, iV]
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const yI = `${GI},${uI}`;
+             const XV = `${IV},${dV}`;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         KI = eI.getId("#document" === LI.nodeName ? LI : WI.host(LI));
+         fV = FV.getId("#document" === GV.nodeName ? GV : pV.host(GV));
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === JI && BI && cI && eI.querySelectorAll(`input[type="radio"][name="${BI}"]`).forEach((II => {
+                 "radio" === eV && gV && RV && FV.querySelectorAll(`input[type="radio"][name="${gV}"]`).forEach((VV => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return aI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${LI} }`, eI])
+                 return lV.CSSStyleSheet.prototype.insertRule.apply(this, [`${VV} { ${GV} }`, FV])
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof LI ? LI : JSON.stringify(Array.from(new Uint8Array(LI)))
+                   fontSource: "string" == typeof GV ? GV : JSON.stringify(Array.from(new Uint8Array(GV)))
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 cT: SI
+                 ranges: KV
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${LI}`)
+                   console.warn(`Custom element callback failed for ${GV}`)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const LI of II.plugins) yI(`plugin:${LI.name}`, (() => LI.observer(LI.callback, eI, LI.options)))
+           for (const GV of VV.plugins) XV(`plugin:${GV.name}`, (() => GV.observer(GV.callback, FV, GV.options)))
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof LI || 0 > LI ? LI : null !== (AI = (eI || this.getLocalIdToRemoteIdMap(II)).get(LI)) && void 0 !== AI ? AI : -1
+             return "number" != typeof GV || 0 > GV ? GV : null !== (kV = (FV || this.getLocalIdToRemoteIdMap(VV)).get(GV)) && void 0 !== kV ? kV : -1
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (LI = null !== (eI = null === (AI = this.attachedIframes.get(II)) || void 0 === AI ? void 0 : AI.element) && void 0 !== eI ? eI : this.iframeElementsById.get(II)) && void 0 !== LI ? LI : null
+             return null !== (GV = null !== (FV = null === (kV = this.attachedIframes.get(VV)) || void 0 === kV ? void 0 : kV.element) && void 0 !== FV ? FV : this.iframeElementsById.get(VV)) && void 0 !== GV ? GV : null
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return LI.data.cT.forEach((LI => {
+                     return GV.data.ranges.forEach((GV => {
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               eI = (null == LI ? void 0 : LI.element) || this.iframeElementsById.get(II) || this.mirror.wZ(II);
+               FV = (null == GV ? void 0 : GV.element) || this.iframeElementsById.get(VV) || this.mirror.QJ(VV);
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const aI = null !== (eI = null === (XI = WI.host(II)) || void 0 === XI ? void 0 : XI.ownerDocument) && void 0 !== eI ? eI : LI,
+             const lV = null !== (FV = null === (iV = pV.host(VV)) || void 0 === iV ? void 0 : iV.ownerDocument) && void 0 !== FV ? FV : GV,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return LI && "object" == typeof LI ? LI : null
+                     return GV && "object" == typeof GV ? GV : null
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof aI.usage ? aI.usage | SI : SI
+                     usage: "number" == typeof lV.usage ? lV.usage | KV : KV
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${II}`, ...eI)
+         console.warn(`[replay] canvas capture: ${VV}`, ...FV)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return CA(`disabled because the encode worker did not start. ${dA}`, II), void fI()
+               return qk(`disabled because the encode worker did not start. ${tk}`, VV), void yV()
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               TI = !0, CA(`stopped because the encode worker failed. ${dA}`, II), cancelAnimationFrame(JI), null === (LI = uI.terminate) || void 0 === LI || LI.call(uI), this.resetFrameDedup = null
+               MV = !0, qk(`stopped because the encode worker failed. ${tk}`, VV), cancelAnimationFrame(eV), null === (GV = dV.terminate) || void 0 === GV || GV.call(dV), this.resetFrameDedup = null
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (LI.media && "string" == typeof LI.media.mediaText) return `@media ${LI.media.mediaText} {`;
+                           if (GV.media && "string" == typeof GV.media.mediaText) return `@media ${GV.media.mediaText} {`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${II.selectorText} {${eI?" "+eI:""}`
+                             return `${VV.selectorText} {${FV?" "+FV:""}`
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in LI) return "string" != typeof LI.containerQuery || LI.containerName && !JL.test(LI.containerName) ? null : `@container ${LI.containerName?`${LI.containerName} `:""}${LI.containerQuery} {`;
+                           if ("containerName" in GV) return "string" != typeof GV.containerQuery || GV.containerName && !eG.test(GV.containerName) ? null : `@container ${GV.containerName?`${GV.containerName} `:""}${GV.containerQuery} {`;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === AI || "Object" === AI || "CSSSupportsRule" === AI ? `@supports ${LI.conditionText} {` : null
+                             return "" === kV || "Object" === kV || "CSSSupportsRule" === kV ? `@supports ${GV.conditionText} {` : null
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof LI.name ? "keyText" in LI.cssRules[0] ? JL.test(LI.name) ? `@keyframes ${LI.name} {` : null : "" === LI.name ? "@layer {" : BL.test(LI.name) ? `@layer ${LI.name} {` : null : null
+                           return "string" == typeof GV.name ? "keyText" in GV.cssRules[0] ? eG.test(GV.name) ? `@keyframes ${GV.name} {` : null : "" === GV.name ? "@layer {" : gG.test(GV.name) ? `@layer ${GV.name} {` : null : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let KI = II > 0 ? II : 1;
+                     let fV = VV > 0 ? VV : 1;
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => eI ? AI : null,
+                   text: () => FV ? kV : null,
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   uI && this.pendingDeferredSheets.delete(KI), MI(yI = FI() - fI, null != (TI = GI) ? TI : lI) || (RI.totalMs += yI, yI > RI.slowestSliceMs && (RI.slowestSliceMs = yI))
+                   dV && this.pendingDeferredSheets.delete(fV), UV(XV = aV() - yV, null != (MV = IV) ? MV : BV) || (nV.totalMs += XV, XV > nV.slowestSliceMs && (nV.slowestSliceMs = XV))
```
