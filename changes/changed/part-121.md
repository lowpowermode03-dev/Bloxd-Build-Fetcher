# Changed — Bundle Modifications Report (Part 121 / 139)

- **Updated at**: `2026-12-23T05:01 JST`
- **Part**: `121 / 139` (**384** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 120](part-120.md) · [Part 122 →](part-122.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderDebug.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/renderDebug.js` (240 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9)

#### 183. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-       CL = !0, (0, sF.l)(aL("GPU"), "requestAdapter", (FF => function() {
+       HL = !0, (0, YI.p)(CL("GPU"), "requestAdapter", (II => function() {
```

#### 184. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1079) · [Before (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1079)

```diff
-         return (0, sF.j)(FF, this, yF).then((FF => {
+         return (0, YI.m)(II, this, eI).then((II => {
```

#### 185. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083-L1085` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1083-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085) · [Before (L1083-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1083-L1085)

```diff
-             const yF = null !== (LF = FF.info) && void 0 !== LF ? LF : {};
-             aF(`WebGPU adapter ${["vendor","architecture","device","description"].map((FF=>{var LF;return`${FF} "${String(null!==(LF=yF[FF])&&void 0!==LF?LF:"")}"`})).join(" ")}${FF.isFallbackAdapter?" (fallback)":""}`), aF(`WebGPU adapter features ${RL(FF.features)}`), aF(`WebGP … [truncated]
-           }(FF) : aF(`WebGPU requestAdapter(${JSON.stringify(null!==(LF=yF[0])&&void 0!==LF?LF:{})}) gave none`);
+             const eI = null !== (LI = II.info) && void 0 !== LI ? LI : {};
+             CI(`WebGPU adapter ${["vendor","architecture","device","description"].map((II=>{var LI;return`${II} "${String(null!==(LI=eI[II])&&void 0!==LI?LI:"")}"`})).join(" ")}${II.isFallbackAdapter?" (fallback)":""}`), CI(`WebGPU adapter features ${wL(II.features)}`), CI(`WebGP … [truncated]
+           }(II) : CI(`WebGPU requestAdapter(${JSON.stringify(null!==(LI=eI[0])&&void 0!==LI?LI:{})}) gave none`);
```

#### 186. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1088) · [Before (L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1088)

```diff
-       })), (0, sF.l)(aL("GPUAdapter"), "requestDevice", (FF => function() {
+       })), (0, YI.p)(CL("GPUAdapter"), "requestDevice", (II => function() {
```

#### 187. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090-L1092` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092) · [Before (L1090-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1090-L1092)

```diff
-         return (0, sF.j)(FF, this, yF).then((FF => (function(FF) {
-           aF(`WebGPU device features ${RL(FF.features)}`), aF(`WebGPU device limits ${qL(FF.limits,AL)}`), FF.addEventListener("uncapturederror", (FF => {
-             if (bL.uncaptured < sF.d) {
+         return (0, YI.m)(II, this, eI).then((II => (function(II) {
+           CI(`WebGPU device features ${wL(II.features)}`), CI(`WebGPU device limits ${mL(II.limits,TL)}`), II.addEventListener("uncapturederror", (II => {
+             if (BL.uncaptured < YI.e) {
```

#### 188. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1096) · [Before (L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1096)

```diff
-               aF(`WebGPU uncaptured ${null!==(LF=null===VF||void 0===VF||null===(yF=VF.constructor)||void 0===yF?void 0:yF.name)&&void 0!==LF?LF:"error"}: ${qF(String(null!==(EF=null===VF||void 0===VF?void 0:VF.message)&&void 0!==EF?EF:""),600)}`)
+               CI(`WebGPU uncaptured ${null!==(LI=null===XI||void 0===XI||null===(eI=XI.constructor)||void 0===eI?void 0:eI.name)&&void 0!==LI?LI:"error"}: ${mI(String(null!==(AI=null===XI||void 0===XI?void 0:XI.message)&&void 0!==AI?AI:""),600)}`)
```

#### 189. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-             aF(`WebGPU device lost (${String(FF.reason)}): ${qF(String(null!==(LF=FF.message)&&void 0!==LF?LF:""),600)}`)
+             CI(`WebGPU device lost (${String(II.reason)}): ${mI(String(null!==(LI=II.message)&&void 0!==LI?LI:""),600)}`)
```

#### 190. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1105) · [Before (L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1105)

```diff
-           throw aF(`WebGPU requestDevice failed: ${String(FF)}`), FF
+           throw CI(`WebGPU requestDevice failed: ${String(II)}`), II
```

#### 191. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1109) · [Before (L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1109)

```diff
-       (0, sF.l)(FF, "createShaderModule", (FF => function() {
+       (0, YI.p)(II, "createShaderModule", (II => function() {
```

#### 192. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1111) · [Before (L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1111)

```diff
-         const ZF = (0, sF.j)(FF, this, VF);
+         const KI = (0, YI.m)(II, this, XI);
```

#### 193. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               LF[String(yF.type)] = (null !== (EF = LF[String(yF.type)]) && void 0 !== EF ? EF : 0) + 1
+               LI[String(eI.type)] = (null !== (AI = LI[String(eI.type)]) && void 0 !== AI ? AI : 0) + 1
```

#### 194. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const VF = FF.messages.map((FF => `${String(FF.type)} ${String(FF.lineNum)}:${String(FF.linePos)} ${String(FF.message)}`)).join("\n");
-             bL.compile < sF.d && (bL.compile++, aF(`WebGPU ${yF?"terrain ":""}shader module compiled: ${JSON.stringify(LF)}${VF?` first: ${qF(VF.split("\n")[0],300)}`:""}`)), VF && RF(`WebGPU shader module messages:\n${qF(VF)}`)
+             const XI = II.messages.map((II => `${String(II.type)} ${String(II.lineNum)}:${String(II.linePos)} ${String(II.message)}`)).join("\n");
+             BL.compile < YI.e && (BL.compile++, CI(`WebGPU ${eI?"terrain ":""}shader module compiled: ${JSON.stringify(LI)}${XI?` first: ${mI(XI.split("\n")[0],300)}`:""}`)), XI && wI(`WebGPU shader module messages:\n${mI(XI)}`)
```

#### 195. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1126-L1127)

```diff
-         }(ZF, String(null !== (LF = (null !== (yF = VF[0]) && void 0 !== yF ? yF : {}).code) && void 0 !== LF ? LF : "")), ZF
-       })), (0, sF.l)(FF, "createRenderPipeline", (FF => function() {
+         }(KI, String(null !== (LI = (null !== (eI = XI[0]) && void 0 !== eI ? eI : {}).code) && void 0 !== LI ? LI : "")), KI
+       })), (0, YI.p)(II, "createRenderPipeline", (II => function() {
```

#### 196. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-         const UF = (0, sF.j)(FF, this, EF);
-         return gL(UF, null !== (LF = EF[0]) && void 0 !== LF ? LF : {}), UF
-       })), (0, sF.l)(FF, "createRenderPipelineAsync", (FF => function() {
+         const aI = (0, YI.m)(II, this, AI);
+         return UL(aI, null !== (LI = AI[0]) && void 0 !== LI ? LI : {}), aI
+       })), (0, YI.p)(II, "createRenderPipelineAsync", (II => function() {
```

#### 197. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1133) · [Before (L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1133)

```diff
-         return (0, sF.j)(FF, this, yF).then((FF => {
+         return (0, YI.m)(II, this, eI).then((II => {
```

#### 198. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return gL(FF, null !== (LF = yF[0]) && void 0 !== LF ? LF : {}), FF
+           return UL(II, null !== (LI = eI[0]) && void 0 !== LI ? LI : {}), II
```

#### 199. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (bL.rejected >= sF.d) return;
+             if (BL.rejected >= YI.e) return;
```

#### 200. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== LF && void 0 !== LF ? LF : {}, pF = String(null !== (yF = (null !== (EF = FF.vertex) && void 0 !== EF ? EF : {}).entryPoint) && void 0 !== yF ? yF : "");
-             aF(`WebGPU pipeline "${String(null!==(VF=FF.label)&&void 0!==VF?VF:"")}" ${pF} rejected (${String(null!==UF&&void 0!==UF?UF:"no reason")}): ${qF(String(null!==ZF&&void 0!==ZF?ZF:LF),600)}`)
-           }(null !== (LF = yF[0]) && void 0 !== LF ? LF : {}, FF), FF
+             } = null !== LI && void 0 !== LI ? LI : {}, SI = String(null !== (eI = (null !== (AI = II.vertex) && void 0 !== AI ? AI : {}).entryPoint) && void 0 !== eI ? eI : "");
+             CI(`WebGPU pipeline "${String(null!==(XI=II.label)&&void 0!==XI?XI:"")}" ${SI} rejected (${String(null!==aI&&void 0!==aI?aI:"no reason")}): ${mI(String(null!==KI&&void 0!==KI?KI:LI),600)}`)
+           }(null !== (LI = eI[0]) && void 0 !== LI ? LI : {}, II), II
```

#### 201. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1149) · [Before (L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, sF.l)(aL("GPUCanvasContext"), "configure", (FF => function() {
+       })), (0, YI.p)(CL("GPUCanvasContext"), "configure", (II => function() {
```

#### 202. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const UF = null !== (LF = EF[0]) && void 0 !== LF ? LF : {};
+         const aI = null !== (LI = AI[0]) && void 0 !== LI ? LI : {};
```

#### 203. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153-L1154` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154) · [Before (L1153-L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1153-L1154)

```diff
-         vL++ < 3 && aF(`WebGPU canvas ${String(UF.format)} ${String(null!==(ZF=UF.colorSpace)&&void 0!==ZF?ZF:"srgb")} alpha ${String(null!==(pF=UF.alphaMode)&&void 0!==pF?pF:"opaque")}`);
-         return (0, sF.j)(FF, this, EF)
+         hL++ < 3 && CI(`WebGPU canvas ${String(aI.format)} ${String(null!==(KI=aI.colorSpace)&&void 0!==KI?KI:"srgb")} alpha ${String(null!==(SI=aI.alphaMode)&&void 0!==SI?SI:"opaque")}`);
+         return (0, YI.m)(II, this, AI)
```

#### 204. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1165) · [Before (L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...NL.d
+         ...uL.c
```

#### 205. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1178) · [Before (L1178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...NL.d
+         ...uL.c
```

#### 206. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, UF.k)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (FF = (0, UF.k)("adrenoProbe")) && void 0 !== FF ? FF : ""
-       }), aF("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), SF || "undefined" === typeof window || (SF = !0, "undefined" !== typeof WebGL2RenderingContext && EL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, aI.o)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (II = (0, aI.o)("adrenoProbe")) && void 0 !== II ? II : ""
+       }), CI("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), rI || "undefined" === typeof window || (rI = !0, "undefined" !== typeof WebGL2RenderingContext && AL(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 207. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       sL(), WL = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== LF ? LF : null;
-       const EF = `, renderer param ${null!==(yF=(0,UF.k)("renderer"))&&void 0!==yF?yF:"none"}, faceCull ${"0"===cL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cL.adrenoProbe||"none"}`;
-       aF(`${(0,rL.e)(FF)}${null===FF?"":EF}`)
+       YL(), NL = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : null;
+       const AI = `, renderer param ${null!==(eI=(0,aI.o)("renderer"))&&void 0!==eI?eI:"none"}, faceCull ${"0"===jL.faceCull?"off (whole parts)":"on"}, adrenoProbe ${jL.adrenoProbe||"none"}`;
+       CI(`${(0,yL.b)(II)}${null===II?"":AI}`)
```

#### 208. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1196) · [Before (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1196)

```diff
-         LF = OL(oL, kL, PL).then((LF => xL(`${Math.round((performance.now()-FF)/1e3)} s after playable${LF?"":", no terrain drawn yet"}`)));
+         LI = qL(xL, lL, nL).then((LI => PL(`${Math.round((performance.now()-II)/1e3)} s after playable${LI?"":", no terrain drawn yet"}`)));
```

#### 209. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1202-L1203)

```diff
-       const VF = (0, EF.b)(yF).then((() => !1));
-       return await (0, EF.b)(LF), Promise.race([FF.then((() => !0)), VF])
+       const XI = (0, AI.e)(eI).then((() => !1));
+       return await (0, AI.e)(LI), Promise.race([II.then((() => !0)), XI])
```

#### 210. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (mL = !0, aF(`renderer caps ${null!==(FF=cL.caps)&&void 0!==FF?FF:"(not noted)"}; terrain fetch ${null!==(LF=cL.fetch)&&void 0!==LF?LF:"(not noted)"}`), cL.adrenoProbe) && aF(`adrenoProbe ${cL.adrenoProbe} asked; in force (storage fetch only): ${null!==(yF=cL.probe)&&void 0 … [truncated]
-       const EF = vF.N.context;
+       (QL = !0, CI(`renderer caps ${null!==(II=jL.caps)&&void 0!==II?II:"(not noted)"}; terrain fetch ${null!==(LI=jL.fetch)&&void 0!==LI?LI:"(not noted)"}`), jL.adrenoProbe) && CI(`adrenoProbe ${jL.adrenoProbe} asked; in force (storage fetch only): ${null!==(eI=jL.probe)&&void 0 … [truncated]
+       const AI = hI.Q.context;
```

#### 211. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             yF.push(`GL ${String(FF.getParameter(FF.VERSION))} | ${String(FF.getParameter(FF.SHADING_LANGUAGE_VERSION))} | ${String(FF.getParameter(FF.VENDOR))} / ${String(FF.getParameter(FF.RENDERER))}`), yF.push(`GL unmasked ${VF} / ${UF}`);
+             eI.push(`GL ${String(II.getParameter(II.VERSION))} | ${String(II.getParameter(II.SHADING_LANGUAGE_VERSION))} | ${String(II.getParameter(II.VENDOR))} / ${String(II.getParameter(II.RENDERER))}`), eI.push(`GL unmasked ${XI} / ${aI}`);
```

#### 212. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in FF && ZF.push(["MAX_UNIFORM_BLOCK_SIZE", FF.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", FF.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", FF.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", FF.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in II && KI.push(["MAX_UNIFORM_BLOCK_SIZE", II.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", II.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", II.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", II.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 213. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${yF} highp float ${EF?`${EF.rangeMin}/${EF.rangeMax}/${EF.precision}`:"?"} int ${VF?`${VF.rangeMin}/${VF.rangeMax}/${VF.precision}`:"?"}`
+               return `${eI} highp float ${AI?`${AI.rangeMin}/${AI.rangeMax}/${AI.precision}`:"?"} int ${XI?`${XI.rangeMin}/${XI.rangeMax}/${XI.precision}`:"?"}`
```

#### 214. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             yF.push(`GL precision ${pF(FF.VERTEX_SHADER,"VS")}, ${pF(FF.FRAGMENT_SHADER,"FS")}`);
+             eI.push(`GL precision ${SI(II.VERTEX_SHADER,"VS")}, ${SI(II.FRAGMENT_SHADER,"FS")}`);
```

#### 215. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return yF.push(`GL context ${JSON.stringify(uF)} drawingBuffer ${FF.drawingBufferWidth}x${FF.drawingBufferHeight}${"drawingBufferFormat"in FF?` format 0x${Number(FF.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in FF?` ${String(FF.drawingBufferColo … [truncated]
+             return eI.push(`GL context ${JSON.stringify(fI)} drawingBuffer ${II.drawingBufferWidth}x${II.drawingBufferHeight}${"drawingBufferFormat"in II?` format 0x${Number(II.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in II?` ${String(II.drawingBufferColo … [truncated]
```

#### 216. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!vF.N.context) return;
+           if (!hI.Q.context) return;
```

#### 217. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [yF, EF] of vF.R) !EF.gl.isContextLost() && EF.gl.isProgram(yF) && (LF++, ZL(EF.gl, yF, EF), null !== EF.terrain && FF++);
-           aF(`programs: ${LF} live of ${vF.R.length} linked, ${FF} packed terrain; CPU page copies ${Math.round(vF.N.shadowBytes/1048576)} MiB (${vF.N.uncopied} over budget)`)
+           for (const [eI, AI] of hI.V) !AI.gl.isContextLost() && AI.gl.isProgram(eI) && (LI++, KL(AI.gl, eI, AI), null !== AI.terrain && II++);
+           CI(`programs: ${LI} live of ${hI.V.length} linked, ${II} packed terrain; CPU page copies ${Math.round(hI.Q.shadowBytes/1048576)} MiB (${hI.Q.uncopied} over budget)`)
```

#### 218. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 ML = null, aF(`WebGPU draw ranges (${FF}): ${LF.length} terrain draws recorded in a second (first ${sF.h}; bundles replay without new ones)`);
+                 zL = null, CI(`WebGPU draw ranges (${II}): ${LI.length} terrain draws recorded in a second (first ${YI.i}; bundles replay without new ones)`);
```

#### 219. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, NL.h)(cL, "slotCheck", ["1"], IL, DL), "1" === cL.slotCheck) return void aF(`slot check: no answer in ${IL} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, uL.h)(jL, "slotCheck", ["1"], OL, ML), "1" === jL.slotCheck) return void CI(`slot check: no answer in ${OL} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 220. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         aF(`check (${FF}) done: bloxdDebug.save() downloads it all`)
+         CI(`check (${II}) done: bloxdDebug.save() downloads it all`)
```

#### 221. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         aF(`check (${FF}) failed: ${String(LF)}`)
+         CI(`check (${II}) failed: ${String(LI)}`)
```

#### 222. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const VF = "webgpu" === WL ? [`terrain ${FF(LF.draws)} draws ${FF(LF.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((FF => yF[FF].draws > 0)).map((LF => `${LF} ${FF(yF[LF].draws)} draws ${FF(yF[LF].faces)} faces a frame`));
-       aF(`${zL} frames: ${VF.join(", ")||"no draws"}; uploaded ${Math.round(EF.buffer/1024)} KiB to buffers, ${Math.round(EF.texture/1024)} KiB to data textures`), zL = 0
+       const XI = "webgpu" === NL ? [`terrain ${II(LI.draws)} draws ${II(LI.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((II => eI[II].draws > 0)).map((LI => `${LI} ${II(eI[LI].draws)} draws ${II(eI[LI].faces)} faces a frame`));
+       CI(`${VL} frames: ${XI.join(", ")||"no draws"}; uploaded ${Math.round(AI.buffer/1024)} KiB to buffers, ${Math.round(AI.texture/1024)} KiB to data textures`), VL = 0
```

#### 223. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   7567: (FF, LF, yF) => {
+   7465: (II, LI, eI) => {
```

#### 224. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1323-L1324` → after: `L1323-L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1323-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1324) · [Before (L1323-L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1323-L1324)

```diff
-       B: () => eF,
-       F: () => ZF,
+       C: () => HI,
+       G: () => JI,
```

#### 225. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1326` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1326) · [Before (L1326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1326)

```diff
-       J: () => MF,
+       L: () => vI,
```

#### 226. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1328-L1329` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1328) · [Before (L1328-L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1328-L1329)

```diff
-       O: () => qF,
-       R: () => vF,
+       Q: () => dI,
```

#### 227. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1333-L1334` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1332-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1332-L1334) · [Before (L1333-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1333-L1334)

```diff
-       c: () => uF,
-       d: () => HF,
+       _: () => BI,
+       b: () => fI,
+       cb: () => pI,
```

#### 228. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1338` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1338) · [Before (L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1338)

```diff
-       n: () => pF,
+       o: () => cI,
```

#### 229. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1341-L1342` → after: `L1341-L1342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1341-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1341-L1342) · [Before (L1341-L1342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1341-L1342)

```diff
-       v: () => VF,
-       x: () => CF
+       u: () => TI,
+       y: () => XI
```

#### 230. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return FF.replace(`\nvec3 ${VF} = vec3(0);\n`, `\nout vec3 ${VF};\n`)
+       return II.replace(`\nvec3 ${XI} = vec3(0);\n`, `\nout vec3 ${XI};\n`)
```

#### 231. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === FF.name ? `#${FF.id}` : `#${FF.id} ${FF.name}`
+       return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
```

#### 232. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   7575: (FF, LF, yF) => {
+   7472: (II, LI, eI) => {
```

#### 233. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1465-L1468` → after: `L1465-L1468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1465-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1465-L1468) · [Before (L1465-L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1465-L1468)

```diff
-       d: () => VF,
-       h: () => UF,
-       j: () => ZF,
-       l: () => pF
+       e: () => XI,
+       i: () => aI,
+       m: () => KI,
+       p: () => SI
```

#### 234. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var EF = yF(7578);
+     var AI = eI(7475);
```

#### 235. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         FF[LF] = UF, (0, EF.m)(UF, VF)
+         II[LI] = aI, (0, AI.k)(aI, XI)
```

#### 236. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   7582: (FF, LF, yF) => {
+   7481: (II, LI, eI) => {
```

#### 237. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       e: () => VF
+       b: () => XI
```

#### 238. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var EF = yF(5924);
+     var AI = eI(5786);
```

#### 239. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EF.c)();
+       let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
```

#### 240. `bundles/bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9R1494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1752eb69547c386d73867d9586ece83cec2a7e05ac95d2ad0bd3af9d535826f9) · [After (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const VF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none",
-         UF = null !== (LF = FF.featureLevel) && void 0 !== LF ? LF : FF.adapter ? "core" : "none",
-         ZF = null === yF ? "" : `, android_compat_webgpu_v1 ${yF}`;
-       return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${VF}, featureLevel ${UF}${ZF}`
+       const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
+         aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
+         KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
+       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderLite.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/renderLite.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070)

#### 1. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   55367: (FF, LF, yF) => {
+   55459: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var EF = yF(3363),
-       VF = yF(2484),
-       UF = yF(5887),
-       ZF = yF(747),
-       pF = yF(7760),
-       uF = yF(44443),
-       HF = yF(7751),
-       NF = yF(41748),
-       rF = yF(41917),
-       AF = yF(41859),
-       CF = yF(44311),
-       JF = yF(1669);
-     var GF = yF(6935),
-       eF = yF(55374);
+     var AI = eI(3261),
+       XI = eI(2383),
+       aI = eI(5746),
+       KI = eI(784),
+       SI = eI(7679),
+       fI = eI(44307),
+       GI = eI(7670),
+       uI = eI(41652),
+       yI = eI(41814),
+       TI = eI(41760),
+       HI = eI(44169),
+       vI = eI(1615);
+     var cI = eI(6790),
+       JI = eI(55468);
```

#### 3. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === FF || FF === this.noted || LF - this.atMs < yF ? null : (this.noted = FF, this.lines++, this.atMs = LF, `${this.label}: ${FF}`)
+         return void 0 === II || II === this.noted || LI - this.atMs < eI ? null : (this.noted = II, this.lines++, this.atMs = LI, `${this.label}: ${II}`)
```

#### 4. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = EF + yF.length, VF > 0 ? [`gl link lines: ${VF} not logged`, ...UF] : UF
+         return this.linkLinesLogged = AI + eI.length, XI > 0 ? [`gl link lines: ${XI} not logged`, ...aI] : aI
```

#### 5. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [yF, EF] = FF.split(":"), VF = null !== (LF = bF.get(yF.slice(-1))) && void 0 !== LF ? LF : "";
-             return `gl link failed: program row ${parseInt(yF)}${VF}, read ${EF} ms after issue`
+             const [eI, AI] = II.split(":"), XI = null !== (LI = BI.get(eI.slice(-1))) && void 0 !== LI ? LI : "";
+             return `gl link failed: program row ${parseInt(eI)}${XI}, read ${AI} ms after issue`
```

#### 6. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === FF ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${FF}`)
+         return this.heldLogged || void 0 === II ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${II}`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [VF && `${VF}; tab ${(0,eF.i)(EF)}`, this.programUse.line(LF, yF)].filter((FF => null !== FF))
+         return [XI && `${XI}; tab ${(0,JI.g)(AI)}`, this.programUse.line(LI, eI)].filter((II => null !== II))
```

#### 8. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var MF = yF(7582),
-       wF = yF(12905);
+     var zI = eI(7481),
+       dI = eI(12742);
```

#### 9. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === FF ? "the first frame" : "visibility" === FF ? "the first frame since the tab was hidden or shown" : "nested" === FF ? "inside another frame's call" : `${(0,wF.b)(FF)} ms since the last frame's call${LF>0?` (${LF} animation frames skipped)`:""}`
+       return "first" === II ? "the first frame" : "visibility" === II ? "the first frame since the tab was hidden or shown" : "nested" === II ? "inside another frame's call" : `${(0,dI.b)(II)} ms since the last frame's call${LI>0?` (${LI} animation frames skipped)`:""}`
```

#### 10. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L94)

```diff
-         return this.used++, this.used === this.max ? `${FF}; ${this.unlogged}` : FF
+         return this.used++, this.used === this.max ? `${II}; ${this.unlogged}` : II
```

#### 11. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L125-L126)

```diff
-         ZF = null === yF ? "" : `, view +${Math.round(yF)}`;
-       return `slow frame +${Math.round(FF.enteredMs)} (${function(FF){switch(FF.caller){case"animationFrame":return FF.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(FF)}, … [truncated]
+         KI = null === eI ? "" : `, view +${Math.round(eI)}`;
+       return `slow frame +${Math.round(II.enteredMs)} (${function(II){switch(II.caller){case"animationFrame":return II.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(II)}, … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L129)

```diff
-         return `; render split: sends ${(0,wF.b)(FF.sendsUs/1e3)}, prep ${(0,wF.b)(FF.prepUs/1e3)}, gl ${(0,wF.b)(FF.drawUs/1e3)}, emit ${(0,wF.b)(FF.emitUs/1e3)}, other ${(0,wF.b)(LF/1e3)}`
+         return `; render split: sends ${(0,dI.b)(II.sendsUs/1e3)}, prep ${(0,dI.b)(II.prepUs/1e3)}, gl ${(0,dI.b)(II.drawUs/1e3)}, emit ${(0,dI.b)(II.emitUs/1e3)}, other ${(0,dI.b)(LI/1e3)}`
```

#### 13. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L134)

```diff
-         return `; events split: read ${(0,wF.b)(yF)}, walk ${(0,wF.b)(LF-FF.eventsReadMs)}, after ${(0,wF.b)(FF.coreEndMs-LF)}`
+         return `; events split: read ${(0,dI.b)(eI)}, walk ${(0,dI.b)(LI-II.eventsReadMs)}, after ${(0,dI.b)(II.coreEndMs-LI)}`
```

#### 14. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L155)

```diff
-       return `${Math.round(FF/1024)} KB`
+       return `${Math.round(II/1024)} KB`
```

#### 15. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L159-L160)

```diff
-       const LF = null === FF.draws ? "draws unread" : `${FF.draws} draws`;
-       if (null === FF.gl) return `${FF.kind} ${LF}, GL counts unread`;
+       const LI = null === II.draws ? "draws unread" : `${II.draws} draws`;
+       if (null === II.gl) return `${II.kind} ${LI}, GL counts unread`;
```

#### 16. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L162) · [Before (L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L162)

```diff
-       return 0 === yF.glCalls && null !== FF.draws && FF.draws > 0 ? `${FF.kind} ${LF}` : `${FF.kind} ${LF}, ${yF.glCalls} GL calls, ${yF.glBufferWrites} buffer writes ${PF(yF.glBufferBytes)}, ${yF.glTextureUploads} texture uploads ${PF(yF.glTextureBytes)}, ${yF.glPrograms} progr … [truncated]
+       return 0 === eI.glCalls && null !== II.draws && II.draws > 0 ? `${II.kind} ${LI}` : `${II.kind} ${LI}, ${eI.glCalls} GL calls, ${eI.glBufferWrites} buffer writes ${nI(eI.glBufferBytes)}, ${eI.glTextureUploads} texture uploads ${nI(eI.glTextureBytes)}, ${eI.glPrograms} progr … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L182)

```diff
-           return `stalled frame +${Math.round(FF.enteredMs)} (${FF.kind}): ${VF}, call ${(0,wF.b)(FF.coreEndMs-FF.enteredMs)} ms; the ${yF.length} frames before, oldest first: ${UF}; itself: ${nF(EF)}; ${function(FF){let LF=0,yF=0;for(const EF of FF)LF+=EF.gpuTimed,yF+=EF.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(II.enteredMs)} (${II.kind}): ${XI}, call ${(0,dI.b)(II.coreEndMs-II.enteredMs)} ms; the ${eI.length} frames before, oldest first: ${aI}; itself: ${DI(AI)}; ${function(II){let LI=0,eI=0;for(const AI of II)LI+=AI.gpuTimed,eI+=AI.gpuUs;r … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L241) · [Before (L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L241)

```diff
-       return yF >= 10 ? `${Math.round(yF)}` : yF.toFixed(1).replace(/\.0$/, "")
+       return eI >= 10 ? `${Math.round(eI)}` : eI.toFixed(1).replace(/\.0$/, "")
```

#### 19. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L245) · [Before (L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L245)

```diff
-       return `${(FF/LF/1024).toFixed(1)} KiB`
+       return `${(II/LI/1024).toFixed(1)} KiB`
```

#### 20. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262-L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263) · [Before (L262-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L262-L263)

```diff
-         EF = [`${Math.round(yF)}s: ${FF.drawn} drawn (${(FF.drawn/yF).toFixed(1)}/s), ${FF.paced} paced, ${FF.frames-FF.drawn-FF.paced} skipped`, `gap max ${Math.round(FF.gapMaxMs)} ms, ${FF.longGaps} over 50 ms`, `render cpu ${FF.drawn?(FF.renderUs/FF.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== LF.gpu && EF.push(`gpu ${LF.gpu.timed?(LF.gpu.us/LF.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${LF.gpu.timed} timed`);
+         AI = [`${Math.round(eI)}s: ${II.drawn} drawn (${(II.drawn/eI).toFixed(1)}/s), ${II.paced} paced, ${II.frames-II.drawn-II.paced} skipped`, `gap max ${Math.round(II.gapMaxMs)} ms, ${II.longGaps} over 50 ms`, `render cpu ${II.drawn?(II.renderUs/II.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== LI.gpu && AI.push(`gpu ${LI.gpu.timed?(LI.gpu.us/LI.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${LI.gpu.timed} timed`);
```

#### 21. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L265)

```diff
-       EF.push(null === VF ? "draws none yet" : `draws ${(0,uF.d)(VF)} (terrain ${VF.terrainOpaque}+${VF.terrainTransparent}, pack ${VF.terrainPack}, meshes ${VF.regular+VF.thin+VF.line+VF.text} (${VF.text} text, ${VF.thin} thin, ${VF.line} line), sky ${VF.earthSky+VF.skyMeshes},  … [truncated]
+       AI.push(null === XI ? "draws none yet" : `draws ${(0,fI.d)(XI)} (terrain ${XI.terrainOpaque}+${XI.terrainTransparent}, pack ${XI.terrainPack}, meshes ${XI.regular+XI.thin+XI.line+XI.text} (${XI.text} text, ${XI.thin} thin, ${XI.line} line), sky ${XI.earthSky+XI.skyMeshes},  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L276)

```diff
-           ZF.push(`${uF} ${KF(FF,yF)}${void 0===HF?"":` of ${cF(LF,yF)}`}`)
+           KI.push(`${fI} ${ZI(II,eI)}${void 0===GI?"":` of ${jI(LI,eI)}`}`)
```

#### 23. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L278)

```diff
-         return `gl calls ${KF(VF,yF)} a drawn frame (${ZF.join(", ")}, other ${KF(UF,yF)})`
+         return `gl calls ${ZI(XI,eI)} a drawn frame (${KI.join(", ")}, other ${ZI(aI,eI)})`
```

#### 24. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282) · [Before (L281-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L281-L282)

```diff
-       const ZF = null === LF.gpuBytesBefore ? "" : ` (${LF.gpuBytes>=LF.gpuBytesBefore?"+":"-"}${WF(Math.abs(LF.gpuBytes-LF.gpuBytesBefore))})`;
-       return EF.push(`gpu mem ${WF(LF.gpuBytes)} MiB${ZF}`), EF.push(`pending ${LF.pending}`, "terrain " + (LF.terrainDrawn ? "drawn" : "not drawn yet")), LF.eventsUnlogged > 0 && EF.push(`${LF.eventsUnlogged} events unlogged`), EF.join("; ")
+       const KI = null === LI.gpuBytesBefore ? "" : ` (${LI.gpuBytes>=LI.gpuBytesBefore?"+":"-"}${NI(Math.abs(LI.gpuBytes-LI.gpuBytesBefore))})`;
+       return AI.push(`gpu mem ${NI(LI.gpuBytes)} MiB${KI}`), AI.push(`pending ${LI.pending}`, "terrain " + (LI.terrainDrawn ? "drawn" : "not drawn yet")), LI.eventsUnlogged > 0 && AI.push(`${LI.eventsUnlogged} events unlogged`), AI.join("; ")
```

#### 25. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L289)

```diff
-         return this.logged >= 20 || this.seen.has(FF) ? (this.unlogged++, null) : (this.seen.add(FF), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${FF}` : FF)
+         return this.logged >= 20 || this.seen.has(II) ? (this.unlogged++, null) : (this.seen.add(II), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${II}` : II)
```

#### 26. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L298) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L298)

```diff
-       (0, JF.i)("renderlite", FF)
+       (0, vI.l)("renderlite", II)
```

#### 27. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L306)

```diff
-             return yF < 20 && FF.width * FF.height * 4 < 1048576 ? null : `image decode ${null===FF.url?"bytes":null!==(LF=FF.url.split("?")[0].split("/").pop())&&void 0!==LF?LF:FF.url} ${FF.width}x${FF.height} (${Math.round(FF.bytes/1024)} KB PNG) +${Math.round(FF.startMs)}: cal … [truncated]
+             return eI < 20 && II.width * II.height * 4 < 1048576 ? null : `image decode ${null===II.url?"bytes":null!==(LI=II.url.split("?")[0].split("/").pop())&&void 0!==LI?LI:II.url} ${II.width}x${II.height} (${Math.round(II.bytes/1024)} KB PNG) +${Math.round(II.startMs)}: cal … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L312) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L312)

```diff
-         }, this.Kr = () => {
+         }, this.gy = () => {
```

#### 29. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L315)

```diff
-             VF = (0, rF.h)(),
+             XI = (0, yI.l)(),
```

#### 30. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326) · [Before (L325-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L325-L326)

```diff
-           const HF = yF.headerWord(pF.M.GpuTimed),
-             AF = yF.headerWord(pF.M.GpuFrameUs),
+           const GI = eI.headerWord(SI.R.GpuTimed),
+             TI = eI.headerWord(SI.R.GpuFrameUs),
```

#### 31. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L331) · [Before (L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L331)

```diff
-             JF = (0, uF.h)(VF.api),
+             vI = (0, fI.f)(XI.api),
```

#### 32. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L334) · [Before (L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L334)

```diff
-           const eF = null !== (FF = null === (LF = (0, NF.sb)((0, EF.z)())) || void 0 === LF ? void 0 : LF.lT()) && void 0 !== FF ? FF : 0;
+           const JI = null !== (II = null === (LI = (0, uI.mb)((0, AI.u)())) || void 0 === LI ? void 0 : LI.fR()) && void 0 !== II ? II : 0;
```

#### 33. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343) · [Before (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L342-L343)

```diff
-             pending: yF.headerWord(pF.M.RenderPending),
-             terrainDrawn: 0 !== (yF.headerWord(pF.M.LoadSteps) & pF.V.TerrainDrawn),
+             pending: eI.headerWord(SI.R.RenderPending),
+             terrainDrawn: 0 !== (eI.headerWord(SI.R.LoadSteps) & SI.bb.TerrainDrawn),
```

#### 34. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348) · [Before (L347-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L347-L348)

```diff
-           void 0 !== (null === bF || void 0 === bF ? void 0 : bF.meshMaterials) && (oF(`mesh materials ${bF.meshMaterials}`), delete bF.meshMaterials), this.gpuBytes = eF, this.windowStart = UF
-         }, this.webGpu = "webgpu" === (null === FF || void 0 === FF ? void 0 : FF.backend), oF(`${(0,MF.e)(FF)}; client ${VF.p.client} (${VF.p.reason})`), setInterval(this.Kr, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, CF.q)(this.decoded)
+           void 0 !== (null === BI || void 0 === BI ? void 0 : BI.meshMaterials) && (xI(`mesh materials ${BI.meshMaterials}`), delete BI.meshMaterials), this.gpuBytes = JI, this.windowStart = aI
+         }, this.webGpu = "webgpu" === (null === II || void 0 === II ? void 0 : II.backend), xI(`${(0,zI.b)(II)}; client ${XI.p.client} (${XI.p.reason})`), setInterval(this.gy, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, HI.l)(this.decoded)
```

#### 35. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356) · [Before (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-         const UF = FF.headerWord(pF.M.RenderUs);
-         this.frames.frame(yF.coreStartMs, LF, "drawn" === LF ? UF : 0);
+         const aI = II.headerWord(SI.R.RenderUs);
+         this.frames.frame(eI.coreStartMs, LI, "drawn" === LI ? aI : 0);
```

#### 36. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L365)

```diff
-             tickUs: FF.headerWord(pF.M.TickUs),
+             tickUs: II.headerWord(SI.R.TickUs),
```

#### 37. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L367) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L367)

```diff
-             ticks: FF.headerWord(pF.M.TicksRun),
+             ticks: II.headerWord(SI.R.TicksRun),
```

#### 38. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L375` → after: `L369-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375) · [Before (L369-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L369-L375)

```diff
-             netUs: FF.headerWord(pF.M.NetDrainUs),
-             netKept: FF.headerWord(pF.M.NetInKept),
-             netStreak: FF.headerWord(pF.M.NetKeptStreak),
-             sendsUs: FF.headerWord(pF.M.RenderSendsUs),
-             prepUs: FF.headerWord(pF.M.RenderPrepUs),
-             drawUs: FF.headerWord(pF.M.RenderDrawUs),
-             emitUs: FF.headerWord(pF.M.RenderEmitUs),
+             netUs: II.headerWord(SI.R.NetDrainUs),
+             netKept: II.headerWord(SI.R.NetInKept),
+             netStreak: II.headerWord(SI.R.NetKeptStreak),
+             sendsUs: II.headerWord(SI.R.RenderSendsUs),
+             prepUs: II.headerWord(SI.R.RenderPrepUs),
+             drawUs: II.headerWord(SI.R.RenderDrawUs),
+             emitUs: II.headerWord(SI.R.RenderEmitUs),
```

#### 39. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L380)

```diff
-         const NF = (0, rF.h)(),
+         const uI = (0, yI.l)(),
```

#### 40. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L385-L387` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387) · [Before (L385-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L385-L387)

```diff
-             census: !0 === (null === NF || void 0 === NF ? void 0 : NF.isCoreRunning) ? (0, uF.h)(NF.api) : null,
-             gpuTimed: FF.headerWord(pF.M.GpuTimed),
-             gpuUs: FF.headerWord(pF.M.GpuFrameUs)
+             census: !0 === (null === uI || void 0 === uI ? void 0 : uI.isCoreRunning) ? (0, fI.f)(uI.api) : null,
+             gpuTimed: II.headerWord(SI.R.GpuTimed),
+             gpuUs: II.headerWord(SI.R.GpuFrameUs)
```

#### 41. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           if (EF >= pF.w.RenderDeviceLost && EF <= pF.w.RenderSerialLinks) this.event(`render error ${(0,HF.xe)(EF)}${null!==(LF=null===(yF=(0,AF.h)(EF,VF))||void 0===yF?void 0:yF.words)&&void 0!==LF?LF:""} (detail ${VF})`)
+           if (AI >= SI.v.RenderDeviceLost && AI <= SI.v.RenderSerialLinks) this.event(`render error ${(0,GI.$d)(AI)}${null!==(LI=null===(eI=(0,TI.i)(AI,XI))||void 0===eI?void 0:eI.words)&&void 0!==LI?LI:""} (detail ${XI})`)
```

#### 42. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L402) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L402)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${FF?"webgpu":"gl"} ${yF}, losses ${LF}${void 0===EF?"":`: ${EF}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${II?"webgpu":"gl"} ${eI}, losses ${LI}${void 0===AI?"":`: ${AI}`}`)
```

#### 43. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L406-L407` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407) · [Before (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L406-L407)

```diff
-           VF = 3 === (null === EF || void 0 === EF ? void 0 : EF.length) ? `vertex arrays ${EF[0]}, keyed draws peak ${EF[1]} (sweep floor ${EF[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${FF?"in game":"at home"}: ${VF}, render distance ${null!==yF&&void 0!==yF?yF:"none"}`)
+           XI = 3 === (null === AI || void 0 === AI ? void 0 : AI.length) ? `vertex arrays ${AI[0]}, keyed draws peak ${AI[1]} (sweep floor ${AI[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${II?"in game":"at home"}: ${XI}, render distance ${null!==eI&&void 0!==eI?eI:"none"}`)
```

#### 44. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L417) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L417)

```diff
-           return `first view playable at ${LF} ms, ${null===yF?"player never bound":`${Math.round(yF)} ms since the player was bound`}, ${null!==VF?`by the ${VF.backstop} backstop, ${VF.cause}`:EF?"drawn whole":"no renderer"}`
+           return `first view playable at ${LI} ms, ${null===eI?"player never bound":`${Math.round(eI)} ms since the player was bound`}, ${null!==XI?`by the ${XI.backstop} backstop, ${XI.cause}`:AI?"drawn whole":"no renderer"}`
```

#### 45. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L426-L428` → after: `L426-L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428) · [Before (L426-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L426-L428)

```diff
-         const VF = null !== EF && 0 !== EF.lastError ? `, last error ${(0,HF.xe)(EF.lastError)} (detail ${EF.lastErrorDetail})` : "",
-           UF = yF instanceof Error ? `${yF.name}: ${yF.message}` : null === yF || void 0 === yF ? "" : String(yF);
-         this.event(`core stopped at ${LF}${VF}${UF&&`: ${UF}`}`)
+         const XI = null !== AI && 0 !== AI.lastError ? `, last error ${(0,GI.$d)(AI.lastError)} (detail ${AI.lastErrorDetail})` : "",
+           aI = eI instanceof Error ? `${eI.name}: ${eI.message}` : null === eI || void 0 === eI ? "" : String(eI);
+         this.event(`core stopped at ${LI}${XI}${aI&&`: ${aI}`}`)
```

#### 46. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L437-L438` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438) · [Before (L437-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L437-L438)

```diff
-           yF = (0, rF.h)();
-         this.censusAtStart = null === LF || LF.isStopped || !0 !== (null === yF || void 0 === yF ? void 0 : yF.isCoreRunning) ? null : (0, uF.h)(yF.api), null === LF || LF.isStopped ? this.sampled = null : (this.sampled = LF, this.gpuTimed = LF.headerWord(pF.M.GpuTimed), this.gpu … [truncated]
+           eI = (0, yI.l)();
+         this.censusAtStart = null === LI || LI.isStopped || !0 !== (null === eI || void 0 === eI ? void 0 : eI.isCoreRunning) ? null : (0, fI.f)(eI.api), null === LI || LI.isStopped ? this.sampled = null : (this.sampled = LI, this.gpuTimed = LI.headerWord(SI.R.GpuTimed), this.gpu … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L450-L451` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451) · [Before (L450-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L450-L451)

```diff
-           const FF = (0, UF.j)();
-           oF(`prejoin ${LF.prejoin}${null===FF?"":`; ${FF}`}`)
+           const II = (0, aI.f)();
+           xI(`prejoin ${LI.prejoin}${null===II?"":`; ${II}`}`)
```

#### 48. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L453) · [Before (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L453)

```diff
-         void 0 !== (null === LF || void 0 === LF ? void 0 : LF.underwaterPrewarm) && LF.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = LF.underwaterPrewarm, oF(`underwater ${LF.underwaterPrewarm}`))
+         void 0 !== (null === LI || void 0 === LI ? void 0 : LI.underwaterPrewarm) && LI.underwaterPrewarm !== this.underwaterPrewarmLogged && (this.underwaterPrewarmLogged = LI.underwaterPrewarm, xI(`underwater ${LI.underwaterPrewarm}`))
```

#### 49. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L458)

```diff
-         this.gridLogged || void 0 === LF || (this.gridLogged = !0, oF(`gl1 grid ${LF}`))
+         this.gridLogged || void 0 === LI || (this.gridLogged = !0, xI(`gl1 grid ${LI}`))
```

#### 50. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L465-L467` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467) · [Before (L465-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L465-L467)

```diff
-           EF = (0, ZF.t)(),
-           VF = void 0 === (null === yF || void 0 === yF ? void 0 : yF.parallelCompile) ? "" : `; parallel compile ${yF.parallelCompile}`;
-         oF(`renderer gl ${EF?`${EF.vendor} / ${EF.renderer}`:"(not read)"}; terrain fetch ${null!==(FF=null===yF||void 0===yF?void 0:yF.fetch)&&void 0!==FF?FF:"(not noted)"}${VF}`), oF(`renderer caps ${null!==(LF=null===yF||void 0===yF?void 0:yF.caps)&&void 0!==LF?LF:"(not noted) … [truncated]
+           AI = (0, KI.A)(),
+           XI = void 0 === (null === eI || void 0 === eI ? void 0 : eI.parallelCompile) ? "" : `; parallel compile ${eI.parallelCompile}`;
+         xI(`renderer gl ${AI?`${AI.vendor} / ${AI.renderer}`:"(not read)"}; terrain fetch ${null!==(II=null===eI||void 0===eI?void 0:eI.fetch)&&void 0!==II?II:"(not noted)"}${XI}`), xI(`renderer caps ${null!==(LI=null===eI||void 0===eI?void 0:eI.caps)&&void 0!==LI?LI:"(not noted) … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L473) · [Before (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L473)

```diff
-       return (0, GF.g)(), SF ??= new sF(FF), SF
+       return (0, cI.f)(), rI ??= new YI(II), rI
```

#### 52. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L476) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L476)

```diff
-   7582: (FF, LF, yF) => {
+   7481: (II, LI, eI) => {
```

#### 53. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L478) · [Before (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L478)

```diff
-       e: () => VF
+       b: () => XI
```

#### 54. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L480) · [Before (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L480)

```diff
-     var EF = yF(5924);
+     var AI = eI(5786);
```

#### 55. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L484` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L484) · [Before (L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L484)

```diff
-       let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, EF.c)();
+       let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, AI.g)();
```

#### 56. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L486-L489` → after: `L486-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489) · [Before (L486-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L486-L489)

```diff
-       const VF = FF.adapter ? `${FF.adapter.vendor}/${FF.adapter.architecture}` : "none",
-         UF = null !== (LF = FF.featureLevel) && void 0 !== LF ? LF : FF.adapter ? "core" : "none",
-         ZF = null === yF ? "" : `, android_compat_webgpu_v1 ${yF}`;
-       return `backend ${FF.backend}: reason ${FF.reason}, source ${FF.source}, adapter ${VF}, featureLevel ${UF}${ZF}`
+       const XI = II.adapter ? `${II.adapter.vendor}/${II.adapter.architecture}` : "none",
+         aI = null !== (LI = II.featureLevel) && void 0 !== LI ? LI : II.adapter ? "core" : "none",
+         KI = null === eI ? "" : `, android_compat_webgpu_v1 ${eI}`;
+       return `backend ${II.backend}: reason ${II.reason}, source ${II.source}, adapter ${XI}, featureLevel ${aI}${KI}`
```

#### 57. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L492) · [Before (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L492)

```diff
-   55374: (FF, LF, yF) => {
+   55468: (II, LI, eI) => {
```

#### 58. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L494` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L494) · [Before (L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L494)

```diff
-       return `hidden ${FF.changes} changes, ${Math.round(FF.hiddenMs)} ms`
+       return `hidden ${II.changes} changes, ${Math.round(II.hiddenMs)} ms`
```

#### 59. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L498) · [Before (L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L498)

```diff
-       i: () => EF
+       g: () => AI
```

#### 60. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L505) · [Before (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L505)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = FF : this.hiddenSinceMs >= 0 && (this.hiddenMs += FF - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = II : this.hiddenSinceMs >= 0 && (this.hiddenMs += II - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 61. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L515) · [Before (L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L515)

```diff
-   44443: (FF, LF, yF) => {
+   44307: (II, LI, eI) => {
```

#### 62. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L518-L519` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L518-L519) · [Before (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L518-L519)

```diff
-       h: () => UF,
-       k: () => pF
+       f: () => aI,
+       h: () => SI
```

#### 63. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L521-L522` → after: `L521-L522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L521-L522)

```diff
-     var EF = yF(44048),
-       VF = yF(41917);
+     var AI = eI(43890),
+       XI = eI(41814);
```

#### 64. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L539-L540` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540) · [Before (L539-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L539-L540)

```diff
-       if (FF.queries.drawCensus() < EF.ub.BYTES) return null;
-       const LF = FF.memoryData(FF.scratch(), EF.ub.BYTES, 4, "the draw census");
+       if (II.queries.drawCensus() < AI.Db.BYTES) return null;
+       const LI = II.memoryData(II.scratch(), AI.Db.BYTES, 4, "the draw census");
```

#### 65. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L542-L567` → after: `L542-L567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567) · [Before (L542-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L542-L567)

```diff
-         terrainOpaque: EF.ub.terrainOpaque(LF, 0),
-         terrainTransparent: EF.ub.terrainTransparent(LF, 0),
-         terrainPack: EF.ub.terrainPack(LF, 0),
-         earthSky: EF.ub.earthSky(LF, 0),
-         skyMeshes: EF.ub.skyMeshes(LF, 0),
-         regular: EF.ub.regular(LF, 0),
-         thin: EF.ub.thin(LF, 0),
-         line: EF.ub.line(LF, 0),
-         text: EF.ub.text(LF, 0),
-         particles: EF.ub.particles(LF, 0),
-         terrainParts: EF.ub.terrainParts(LF, 0),
-         terrainCompiling: EF.ub.terrainCompiling(LF, 0),
-         ringCopiesMax: EF.ub.ringCopiesMax(LF, 0),
-         ringBusyWrites: EF.ub.ringBusyWrites(LF, 0),
-         glCalls: EF.ub.glCalls(LF, 0),
-         glDraws: EF.ub.glDraws(LF, 0),
- ... (10 more removed lines; see GitHub link above)
+         terrainOpaque: AI.Db.terrainOpaque(LI, 0),
+         terrainTransparent: AI.Db.terrainTransparent(LI, 0),
+         terrainPack: AI.Db.terrainPack(LI, 0),
+         earthSky: AI.Db.earthSky(LI, 0),
+         skyMeshes: AI.Db.skyMeshes(LI, 0),
+         regular: AI.Db.regular(LI, 0),
+         thin: AI.Db.thin(LI, 0),
+         line: AI.Db.line(LI, 0),
+         text: AI.Db.text(LI, 0),
+         particles: AI.Db.particles(LI, 0),
+         terrainParts: AI.Db.terrainParts(LI, 0),
+         terrainCompiling: AI.Db.terrainCompiling(LI, 0),
+         ringCopiesMax: AI.Db.ringCopiesMax(LI, 0),
+         ringBusyWrites: AI.Db.ringBusyWrites(LI, 0),
+         glCalls: AI.Db.glCalls(LI, 0),
+         glDraws: AI.Db.glDraws(LI, 0),
+ ... (10 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L587) · [Before (L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L587)

```diff
-       const FF = (0, VF.h)();
+       const II = (0, XI.l)();
```

#### 67. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L605) · [Before (L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L605)

```diff
-           value: `${ZF(LF)}`
+           value: `${KI(LI)}`
```

#### 68. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L608) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L608)

```diff
-           value: `${yF} opaque / ${EF} transparent (${VF} shader pack)`
+           value: `${eI} opaque / ${AI} transparent (${XI} shader pack)`
```

#### 69. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L611) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L611)

```diff
-           value: `${HF} / ${NF}`
+           value: `${GI} / ${uI}`
```

#### 70. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L614) · [Before (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L614)

```diff
-           value: `${AF} / ${rF}`
+           value: `${TI} / ${yI}`
```

#### 71. `bundles/bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-c8a9a2c13459e7b807dd046250ca1f9f2d15ee7987d181a47ba60fa9ed73c070) · [After (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderLite.js#L617) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderLite.js#L617)

```diff
-           value: `${pF+uF} / ${CF}`
+           value: `${SI+fI} / ${HI}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/renderProbe.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/renderProbe.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff)

#### 1. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L4)

```diff
-   55390: (FF, LF, yF) => {
+   55494: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L8-L11)

```diff
-     var EF = yF(705),
-       VF = yF(6809),
-       UF = yF(1669),
-       ZF = yF(6935);
+     var AI = eI(728),
+       XI = eI(6677),
+       aI = eI(1615),
+       KI = eI(6790);
```

#### 3. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L24) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L24)

```diff
-       return `${FF}; ${yF?`os ${yF.os}, gpu ${null!==(VF=yF.gpuFamily)&&void 0!==VF?VF:"unknown"} ${null!==(UF=yF.gpuModel)&&void 0!==UF?UF:"unknown"}`:"device unknown"}, version ${EF.d}; ${LF}`
+       return `${II}; ${eI?`os ${eI.os}, gpu ${null!==(XI=eI.gpuFamily)&&void 0!==XI?XI:"unknown"} ${null!==(aI=eI.gpuModel)&&void 0!==aI?aI:"unknown"}`:"device unknown"}, version ${AI.b}; ${LI}`
```

#### 4. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L29)

```diff
-       const yF = null !== (LF = null === FF || void 0 === FF ? void 0 : FF.backend) && void 0 !== LF ? LF : "none";
+       const eI = null !== (LI = null === II || void 0 === II ? void 0 : II.backend) && void 0 !== LI ? LI : "none";
```

#### 5. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L31)

```diff
-         const FF = (0, ZF.g)();
+         const II = (0, KI.f)();
```

#### 6. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L36)

```diff
-         return void(0, UF.i)("renderprobe", `decode and particle probes not run: the renderer is ${yF}, and they read WebGL2's draws`)
+         return void(0, aI.l)("renderprobe", `decode and particle probes not run: the renderer is ${eI}, and they read WebGL2's draws`)
```

#### 7. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L38)

```diff
-       const EF = (0, ZF.g)();
+       const AI = (0, KI.f)();
```

#### 8. `bundles/bloxd.io/chunks/js/renderProbe.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979affR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-fb1138ea7860a97a7a38b91fa7e438a98b5dad0ced3b3876a3b3eaea70979aff) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/renderProbe.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/renderProbe.js#L44)

```diff
-         void 0 !== FF && (0, UF.i)("renderprobe", NF(AF, FF, (0, VF.b)(!1)))
+         void 0 !== II && (0, aI.l)("renderprobe", uI(TI, II, (0, XI.c)(!1)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9)

#### 1. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L4)

```diff
-   65310: (FF, LF, yF) => {
+   65402: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L9-L11)

```diff
-     var EF = yF(693),
-       VF = yF(3889),
-       UF = yF(54229);
+     var AI = eI(719),
+       XI = eI(3831),
+       aI = eI(54252);
```

#### 3. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L14)

```diff
-       if (FF.metaInfo === EF.d || "Iron Guardian" === FF.type || "Gold Guardian" === FF.type) return !0;
+       if (II.metaInfo === AI.b || "Iron Guardian" === II.type || "Gold Guardian" === II.type) return !0;
```

#### 4. `bundles/bloxd.io/chunks/js/replayHookSkyblock.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-167b2a1537d745e41bec71b57666dc8cc0cd75ea8461f606342f1eee526a27e9) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/replayHookSkyblock.js#L20)

```diff
-         const EF = (0, VF.e)(FF);
+         const AI = (0, XI.g)(II);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/scrollDebug.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/scrollDebug.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d)

#### 1. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L4)

```diff
-   7587: (FF, LF, yF) => {
+   7486: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L16-L17` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L16-L17)

```diff
-     var EF = yF(15),
-       VF = yF(1669);
+     var AI = eI(26),
+       XI = eI(1615);
```

#### 3. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L59)

```diff
-       return `${HF[FF]} ${LF}`
+       return `${GI[II]} ${LI}`
```

#### 4. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L71)

```diff
-         return [JF(VF, `${UF?`${FF[VF]} -> ${LF[VF]}`:String(LF[VF])}${ZF?` (via ${yF[VF]}..${EF[VF]})`:""}`)]
+         return [vI(XI, `${aI?`${II[XI]} -> ${LI[XI]}`:String(LI[XI])}${KI?` (via ${eI[XI]}..${AI[XI]})`:""}`)]
```

#### 5. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L81-L82` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L81-L82)

```diff
-       const yF = (null !== (LF = FF.getAttribute("class")) && void 0 !== LF ? LF : "").trim().replace(/\s+/g, ".").slice(0, 40);
-       return `${FF.tagName.toLowerCase()}${yF?`.${yF}`:""}`
+       const eI = (null !== (LI = II.getAttribute("class")) && void 0 !== LI ? LI : "").trim().replace(/\s+/g, ".").slice(0, 40);
+       return `${II.tagName.toLowerCase()}${eI?`.${eI}`:""}`
```

#### 6. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L89)

```diff
-         "auto" !== FF && yF.push(`${FF} on ${vF(EF)}`)
+         "auto" !== II && eI.push(`${II} on ${hI(AI)}`)
```

#### 7. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L91)

```diff
-       return `${vF(FF)} touch-action ${LF(FF)}${yF.length>0?` (${yF.join(", ")})`:""}`
+       return `${hI(II)} touch-action ${LI(II)}${eI.length>0?` (${eI.join(", ")})`:""}`
```

#### 8. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L110)

```diff
-           if (this.lines === pF) return this.capped = !0, void this.deps.log(`further changes unlogged: ${pF} lines logged`);
+           if (this.lines === SI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${SI} lines logged`);
```

#### 9. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L112-L115` → after: `L112-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115) · [Before (L112-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L112-L115)

```diff
-           const GF = null === uF ? "no touch yet" : `touch on ${uF.text}, ${Math.round(this.burstStartMs-uF.atMs)} ms before`,
-             QF = null === VF ? "" : `; inner scroll ${vF(VF)} scrollTop ${AF(VF.scrollTop,1)}`;
-           this.deps.log(`moved over ${Math.round(FF-this.burstStartMs)} ms; ${GF}${QF}: ${eF(EF,yF,HF,rF)}`)
-         }, this.last = FF.read(), this.low = this.last, this.high = this.last, FF.log(`start: ${GF(this.last)}`)
+           const cI = null === fI ? "no touch yet" : `touch on ${fI.text}, ${Math.round(this.burstStartMs-fI.atMs)} ms before`,
+             pI = null === XI ? "" : `; inner scroll ${hI(XI)} scrollTop ${TI(XI.scrollTop,1)}`;
+           this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${cI}${pI}: ${JI(AI,eI,GI,yI)}`)
+         }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${cI(this.last)}`)
```

#### 10. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L125) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L125)

```diff
-         this.low = bF(this.low, EF, Math.min), this.high = bF(this.high, EF, Math.max), this.innerScrolled = null !== FF && void 0 !== FF ? FF : this.innerScrolled
+         this.low = BI(this.low, AI, Math.min), this.high = BI(this.high, AI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
```

#### 11. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L133) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L133)

```diff
-         inGame: () => "inGame" === EF.b.get("gameState"),
+         inGame: () => "inGame" === AI.e.get("gameState"),
```

#### 12. `bundles/bloxd.io/chunks/js/scrollDebug.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6dR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-1c9d0170c03addc0c2d00fbb4ce01c45754864a878e6138ccd5bede7cf525f6d) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/scrollDebug.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/scrollDebug.js#L136)

```diff
-           (0, VF.i)("scroll", FF)
+           (0, XI.l)("scroll", II)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (188 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L4)

```diff
-   10424: (FF, LF, yF) => {
+   10234: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L7-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L9-L10) · [Before (L7-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L7-L10)

```diff
-       g: () => rF,
-       h: () => pF,
-       l: () => ZF,
-       n: () => uF
+       i: () => KI,
+       l: () => fI
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L12)

```diff
-     var EF = yF(994);
+     var AI = eI(1029);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L29)

```diff
-         const LF = (0, EF.d)(FF.userAgent);
+         const LI = (0, AI.g)(II.userAgent);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L53)

```diff
-           why: `the user agent says ${UF}, frozen from iOS 26`
+           why: `the user agent says ${aI}, frozen from iOS 26`
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L72-L74` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74) · [Before (L72-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L72-L74)

```diff
-       if ("none" === LF.source) return LF.why ? `? (${LF.why})` : "?";
-       const yF = "client_hints" === LF.source && "windows" === FF.os ? `${uF(LF.version)}, ` : "";
-       return `${LF.version} (${yF}${UF[LF.source]})`
+       if ("none" === LI.source) return LI.why ? `? (${LI.why})` : "?";
+       const eI = "client_hints" === LI.source && "windows" === II.os ? `${fI(LI.version)}, ` : "";
+       return `${LI.version} (${eI}${aI[LI.source]})`
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L84)

```diff
-       return (null !== (LF = FF.fullVersionList) && void 0 !== LF ? LF : []).filter((FF => {
+       return (null !== (LI = II.fullVersionList) && void 0 !== LI ? LI : []).filter((II => {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L100-L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101) · [Before (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L100-L101)

```diff
-         }))) && void 0 !== LF ? LF : yF[0];
-       return null !== EF && void 0 !== EF ? EF : null
+         }))) && void 0 !== LI ? LI : eI[0];
+       return null !== AI && void 0 !== AI ? AI : null
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L110)

```diff
-         return `${LF} ${yF}`
+         return `${LI} ${eI}`
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L112)

```diff
-       return `${FF.platform} ${FF.platformVersion||"?"}, ${LF.join(", ")||"?"}, ${FF.architecture||"?"} ${FF.bitness||"?"}-bit, model ${FF.model||"?"}, mobile ${FF.mobile}`
+       return `${II.platform} ${II.platformVersion||"?"}, ${LI.join(", ")||"?"}, ${II.architecture||"?"} ${II.bitness||"?"}-bit, model ${II.model||"?"}, mobile ${II.mobile}`
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L115)

```diff
-   42981: (FF, LF, yF) => {
+   42863: (II, LI, eI) => {
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L119-L121` → after: `L119-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121) · [Before (L119-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L119-L121)

```diff
-     var EF = yF(5716),
-       VF = yF(42990),
-       UF = yF(42973);
+     var AI = eI(5584),
+       XI = eI(42868),
+       aI = eI(42853);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L155-L156` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L155-L156)

```diff
-       let yF = eF(`?${LF}`).slice(1);
-       return yF === LF && (yF = GF(LF)), yF === LF ? FF : encodeURIComponent(yF)
+       let eI = JI(`?${LI}`).slice(1);
+       return eI === LI && (eI = cI(LI)), eI === LI ? II : encodeURIComponent(eI)
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L162-L164` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164) · [Before (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L162-L164)

```diff
-         const UF = (null !== (VF = JF(yF)) && void 0 !== VF ? VF : yF).toLowerCase();
-         if (pF.has(UF)) return `${LF}${yF}=${HF}`;
-         if (uF.has(UF) && "" !== EF) return `${LF}${yF}=<masked>`;
+         const aI = (null !== (XI = vI(eI)) && void 0 !== XI ? XI : eI).toLowerCase();
+         if (SI.has(aI)) return `${LI}${eI}=${GI}`;
+         if (fI.has(aI) && "" !== AI) return `${LI}${eI}=<masked>`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L166-L167` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167) · [Before (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L166-L167)

```diff
-         return ZF === EF ? FF : `${LF}${yF}=${ZF}`
-       })).replace(rF, `$1${HF}`) : FF
+         return KI === AI ? II : `${LI}${eI}=${KI}`
+       })).replace(yI, `$1${GI}`) : II
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176) · [Before (L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L176)

```diff
-       return CF.test(FF) ? HF : eF(FF)
+       return HI.test(II) ? GI : JI(II)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L200)

```diff
-               yF && "object" === typeof yF && (LF.type === EF.d.Plugin && "string" === typeof FF.plugin && FF.plugin.includes("console") ? wF(yF) : MF(yF))
+               eI && "object" === typeof eI && (LI.type === AI.b.Plugin && "string" === typeof II.plugin && II.plugin.includes("console") ? dI(eI) : zI(eI))
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L213)

```diff
-       return "style" === EF ? LF.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : fF.has(EF) && "A" !== yF.tagName ? vF(FF, LF) : RF.has(EF) || qF.has(EF) || EF.startsWith("data-pad-") && !gF.has(EF) ? LF : LF.replace(/\S/g, "*")
+       return "style" === AI ? LI.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, "none") : sI.has(AI) && "A" !== eI.tagName ? hI(II, LI) : wI.has(AI) || mI.has(AI) || AI.startsWith("data-pad-") && !UI.has(AI) ? LI : LI.replace(/\S/g, "*")
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR224) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225) · [Before (L224-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L224-L225)

```diff
-       const [yF = "", ...EF] = LF.pathname.split("/").slice(1), VF = `/${yF}${EF.some((FF=>""!==FF))?"/*":""}`;
-       return FF.startsWith("/") ? VF : `${LF.origin}${VF}`
+       const [eI = "", ...AI] = LI.pathname.split("/").slice(1), XI = `/${eI}${AI.some((II=>""!==II))?"/*":""}`;
+       return II.startsWith("/") ? XI : `${LI.origin}${XI}`
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L240)

```diff
-       }(FF.properties.$snapshot_data), nF(FF.properties), "$screen" === FF.event && String(FF.properties.$screen_name).startsWith("custom: ") && (FF.properties.$screen_name = `custom: ${String(FF.properties.game_analytics_id)}`), nF(FF.properties.$set), nF(FF.properties.$set_once … [truncated]
+       }(II.properties.$snapshot_data), DI(II.properties), "$screen" === II.event && String(II.properties.$screen_name).startsWith("custom: ") && (II.properties.$screen_name = `custom: ${String(II.properties.game_analytics_id)}`), DI(II.properties.$set), DI(II.properties.$set_once … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L242)

```diff
-     const DF = EF.i.map((FF => `.${FF}`)).join(", "),
+     const MI = AI.g.map((II => `.${II}`)).join(", "),
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L265)

```diff
-       return null !== LF && void 0 !== LF && LF.closest(DF) && !LF.closest(WF) ? FF : FF.replace(/\S/g, "*")
+       return null !== LI && void 0 !== LI && LI.closest(MI) && !LI.closest(NI) ? II : II.replace(/\S/g, "*")
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275) · [Before (L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L275)

```diff
-             maskTextFn: FF.showsChat ? BF : null,
+             maskTextFn: II.showsChat ? EI : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L282-L283` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283) · [Before (L282-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L282-L283)

```diff
-             blockSelector: [...zF, (LF = FF.ownOrigins, `img[src^="http"]${LF.map((FF=>`:not([src^="${FF}/"])`)).join("")}`)].join(", "),
-             maskTextSelector: FF.showsChat ? WF : `${WF}, ${DF}`,
+             blockSelector: [...VI, (LI = II.ownOrigins, `img[src^="http"]${LI.map((II=>`:not([src^="${II}/"])`)).join("")}`)].join(", "),
+             maskTextSelector: II.showsChat ? NI : `${NI}, ${MI}`,
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L285)

```diff
-             maskInputFn: FF.showsInputs ? mF : null
+             maskInputFn: II.showsInputs ? QI : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L360-L373` → after: `L360-L373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373) · [Before (L360-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L360-L373)

```diff
-     var SF = yF(5792),
-       lF = yF(6799),
-       OF = yF(6814),
-       jF = yF(905),
-       YF = yF(909),
-       xF = yF(5771),
-       TF = yF(2309),
-       iF = yF(10424),
-       dF = yF(10415),
-       FL = yF(104),
-       LL = yF(922),
-       yL = yF(1003),
-       EL = yF(930),
-       VL = yF(6834);
+     var rI = eI(5669),
+       RI = eI(6671),
+       qI = eI(6682),
+       tI = eI(929),
+       gI = eI(936),
+       PI = eI(5654),
+       bI = eI(2225),
+       kI = eI(10234),
+       oI = eI(10230),
+       IL = eI(121),
+       LL = eI(946),
+       eL = eI(1042),
+       AL = eI(954),
+       XL = eI(6699);
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L383)

```diff
-       const LF = (0, LL.b)();
+       const LI = (0, LL.e)();
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L385)

```diff
-         ["device_pixel_ratio", Math.round(100 * (0, EL.g)()) / 100],
+         ["device_pixel_ratio", Math.round(100 * (0, AL.f)()) / 100],
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L387)

```diff
-         ["display_gamut", null !== (FF = ["rec2020", "p3"].find((FF => matchMedia(`(color-gamut: ${FF})`).matches))) && void 0 !== FF ? FF : "srgb"],
+         ["display_gamut", null !== (II = ["rec2020", "p3"].find((II => matchMedia(`(color-gamut: ${II})`).matches))) && void 0 !== II ? II : "srgb"],
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L398-L400` → after: `L398-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400) · [Before (L398-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L398-L400)

```diff
-         ["gpu_family", (0, YF.y)()],
-         ["gpu_class", (0, jF.n)(FF)],
-         ["gpu_model", (0, YF.C)()]
+         ["gpu_family", (0, gI.x)()],
+         ["gpu_class", (0, tI.p)(II)],
+         ["gpu_model", (0, gI.B)()]
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L405)

```diff
-       return void 0 !== FF && ZL.test(FF) ? FF : null
+       return void 0 !== II && KL.test(II) ? II : null
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L412` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L412)

```diff
-         Promise.all([(0, dF.d)(), (0, VL.w)()]).then((FF => {
+         Promise.all([(0, oI.c)(), (0, XL.w)()]).then((II => {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L418)

```diff
-               UF = null === FF ? null : (0, iF.e)(FF),
+               aI = null === II ? null : (0, kI.b)(II),
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L420)

```diff
-               pF = (0, iF.l)({
+               SI = (0, kI.i)({
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L424-L425` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L424-L425)

```diff
-                 appIosVersion: yL.m,
-                 hintsPlatformVersion: null !== VF && void 0 !== VF ? VF : void 0
+                 appIosVersion: eL.n,
+                 hintsPlatformVersion: null !== XI && void 0 !== XI ? XI : void 0
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L429-L430` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430) · [Before (L429-L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L429-L430)

```diff
-               ["android_model", (0, VL.b)()],
-               ["cpu_architecture", (0, VL.k)()],
+               ["android_model", (0, XL.c)()],
+               ["cpu_architecture", (0, XL.l)()],
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L432-L435` → after: `L432-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L432-L435)

```diff
-               ["browser_full_version", null !== UF && null !== ZF ? `${UF.brand.slice(0,40)} ${ZF}` : null],
-               ["real_os_version", null !== (LF = null === uF || void 0 === uF ? void 0 : uF.version) && void 0 !== LF ? LF : null],
-               ["real_os_version_source", null !== (yF = null === uF || void 0 === uF ? void 0 : uF.source) && void 0 !== yF ? yF : null],
-               ["windows_release", "windows" === EF && null !== VF ? (0, iF.n)(VF) : null]
+               ["browser_full_version", null !== aI && null !== KI ? `${aI.brand.slice(0,40)} ${KI}` : null],
+               ["real_os_version", null !== (LI = null === fI || void 0 === fI ? void 0 : fI.version) && void 0 !== LI ? LI : null],
+               ["real_os_version_source", null !== (eI = null === fI || void 0 === fI ? void 0 : fI.source) && void 0 !== eI ? eI : null],
+               ["windows_release", "windows" === AI && null !== XI ? (0, kI.l)(XI) : null]
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L441)

```diff
-             const yF = null !== (FF = null === (LF = TF.appBridge.appHello) || void 0 === LF ? void 0 : LF.build) && void 0 !== FF ? FF : "";
+             const eI = null !== (II = null === (LI = bI.appBridge.appHello) || void 0 === LI ? void 0 : LI.build) && void 0 !== II ? II : "";
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444) · [Before (L443-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L443-L444)

```diff
-               ["app_version", (0, lF.e)()],
-               ["app_build", UL.test(yF) ? yF : null]
+               ["app_version", (0, RI.d)()],
+               ["app_build", aL.test(eI) ? eI : null]
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447) · [Before (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L447)

```diff
-         })), (0, xF.o)((FF => {
+         })), (0, PI.l)((II => {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452) · [Before (L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L452)

```diff
-         const LF = (0, SF.i)(FF, "su");
+         const LI = (0, rI.i)(II, "bf");
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L457` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L457)

```diff
-           ["refresh_hz_band", (0, OF.m)(yF)]
+           ["refresh_hz_band", (0, qI.k)(eI)]
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L464-L465` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465) · [Before (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L464-L465)

```diff
-     var AL = yF(705),
-       CL = yF(784);
+     var TL = eI(728),
+       HL = eI(813);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR491) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L491)

```diff
-         panel_entry_reason: null !== (LF = yF.recording_reason) && void 0 !== LF ? LF : "unknown",
+         panel_entry_reason: null !== (LI = eI.recording_reason) && void 0 !== LI ? LI : "unknown",
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L509)

```diff
-       for (const [EF, VF] of Object.entries(LF)) yF[`${FF}${EF}`] = VF;
+       for (const [AI, XI] of Object.entries(LI)) eI[`${II}${AI}`] = XI;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L512-L513` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513) · [Before (L512-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L512-L513)

```diff
-     var vL = yF(1153),
-       QL = yF(7273);
+     var hL = eI(1187),
+       pL = eI(7145);
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L525` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L525)

```diff
-           suppressed: null !== (EF = null === (VF = yF) || void 0 === VF ? void 0 : VF.suppressed) && void 0 !== EF ? EF : 0
+           suppressed: null !== (AI = null === (XI = eI) || void 0 === XI ? void 0 : XI.suppressed) && void 0 !== AI ? AI : 0
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L545)

```diff
-       return EF.pathname = `${EF.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LF)}`, EF.searchParams.set("timestamp", String(Math.round(yF - 5e3))), EF.toString()
+       return AI.pathname = `${AI.pathname.replace(/\/+$/,"")}/replay/${encodeURIComponent(LI)}`, AI.searchParams.set("timestamp", String(Math.round(eI - 5e3))), AI.toString()
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L560` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L560)

```diff
-           error_fingerprint: null !== (VF = LF.fingerprint) && void 0 !== VF ? VF : null,
+           error_fingerprint: null !== (XI = LI.fingerprint) && void 0 !== XI ? XI : null,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L606` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L606)

```diff
-           this.unboundKeyPresses.set(yF, (null !== (LF = this.unboundKeyPresses.get(yF)) && void 0 !== LF ? LF : 0) + EF)
+           this.unboundKeyPresses.set(eI, (null !== (LI = this.unboundKeyPresses.get(eI)) && void 0 !== LI ? LI : 0) + AI)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618) · [Before (L618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L618)

```diff
-             first_game: null !== (FF = this.gamesJoined[0]) && void 0 !== FF ? FF : "",
+             first_game: null !== (II = this.gamesJoined[0]) && void 0 !== II ? II : "",
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L653-L673` → after: `L653-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673) · [Before (L653-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L653-L673)

```diff
-         const yF = null !== (LF = this.firstGame.leftAtMs) && void 0 !== LF ? LF : FF;
-         return null !== yF && yF - this.firstGame.joinedAtMs < EF.s
-       }
-     }
-     var gL = yF(419),
-       fL = yF(716),
-       tL = yF(439),
-       XL = yF(1275),
-       kL = yF(713),
-       PL = yF(15),
-       nL = yF(2639),
-       IL = yF(1768),
-       DL = yF(22),
-       WL = yF(1765),
-       KL = yF(1609),
-       cL = yF(1991),
- ... (5 more removed lines; see GitHub link above)
+         const eI = null !== (LI = this.firstGame.leftAtMs) && void 0 !== LI ? LI : II;
+         return null !== eI && eI - this.firstGame.joinedAtMs < AI.v
+       }
+     }
+     var UL = eI(424),
+       sL = eI(742),
+       WL = eI(441),
+       FL = eI(1285),
+       lL = eI(733),
+       nL = eI(26),
+       DL = eI(2532),
+       OL = eI(1719),
+       ML = eI(29),
+       NL = eI(1713),
+       ZL = eI(1576),
+       jL = eI(1911),
+ ... (5 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687) · [Before (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L687)

```diff
-             this.captureError("error", FF.message, FF.filename ? `${FF.filename}:${FF.lineno}:${FF.colno}` : null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
+             this.captureError("error", II.message, II.filename ? `${II.filename}:${II.lineno}:${II.colno}` : null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L690-L691` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691) · [Before (L690-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L690-L691)

```diff
-             this.captureError("unhandled_rejection", LF instanceof Error ? LF.message : String(LF), null, LF instanceof Error ? LF.name : null, (0, BL.e)(FF))
-           })), DL.j.subscribe("unrecoverableError", (FF => {
+             this.captureError("unhandled_rejection", LI instanceof Error ? LI.message : String(LI), null, LI instanceof Error ? LI.name : null, (0, EL.b)(II))
+           })), ML.i.subscribe("unrecoverableError", (II => {
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L702)

```diff
-                   ZF = !(null !== EF && LF.startTime - EF.endMs < 50) || LF.duration >= 3 * (null !== (yF = null === (VF = EF) || void 0 === VF ? void 0 : VF.durationMs) && void 0 !== yF ? yF : 0);
+                   KI = !(null !== AI && LI.startTime - AI.endMs < 50) || LI.duration >= 3 * (null !== (eI = null === (XI = AI) || void 0 === XI ? void 0 : XI.durationMs) && void 0 !== eI ? eI : 0);
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708) · [Before (L708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L708)

```diff
-                   mainThreadMs: (0, oL.k)(LF)
+                   mainThreadMs: (0, xL.n)(LI)
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L721)

```diff
-         const LF = (0, KL.kb)().gameRender();
+         const LI = (0, ZL.lb)().gameRender();
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L729)

```diff
-         const yF = null !== (FF = LF.contextEvents) && void 0 !== FF ? FF : LF.canvas;
+         const eI = null !== (II = LI.contextEvents) && void 0 !== II ? II : LI.canvas;
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739) · [Before (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L739)

```diff
-         const pF = this.errorThrottle.allow(`${FF}:${ZF}`, Date.now());
+         const SI = this.errorThrottle.allow(`${II}:${KI}`, Date.now());
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744) · [Before (L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L744)

```diff
-         }), this.replay.addReplayMarker(EF.q.error, {
+         }), this.replay.addReplayMarker(AI.s.error, {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L756)

```diff
-         (0, hL.p)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LF));
+         (0, iL.x)() || this.quitContext.noteHitch(performance.now()), this.replay.addHitch(Math.round(LI));
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759) · [Before (L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L759)

```diff
-           Ou: Math.round(LF),
+           LG: Math.round(LI),
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L766-L768` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768) · [Before (L766-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L766-L768)

```diff
-     var SL = yF(9575),
-       lL = yF(430),
-       OL = yF(1325);
+     var rL = eI(9437),
+       RL = eI(435),
+       qL = eI(1326);
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841) · [Before (L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L841)

```diff
-         LF - (null !== yF && void 0 !== yF ? yF : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && EF && VF && UF && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
+         LI - (null !== eI && void 0 !== eI ? eI : 0) < 3e4 ? this.idleCounted = !1 : !this.idleCounted && AI && XI && aI && (this.idleCounted = !0, this.signal("idle_pointer_locked", 1, 3e4))
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L855-L856` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856) · [Before (L855-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L855-L856)

```diff
-     const iL = SL.i.indexOf("first_input"),
-       dL = SL.i.indexOf("first_move"),
+     const kL = rL.k.indexOf("first_input"),
+       oL = rL.k.indexOf("first_move"),
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876) · [Before (L876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L876)

```diff
-         this.reachStep("page_loaded"), DL.j.subscribe("sessionReplayStayOpened", (FF => {
+         this.reachStep("page_loaded"), ML.i.subscribe("sessionReplayStayOpened", (II => {
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L878)

```diff
-         })), DL.j.subscribe("pointerLockUpdate", (FF => {
+         })), ML.i.subscribe("pointerLockUpdate", (II => {
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880) · [Before (L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L880)

```diff
-         })), DL.j.subscribe("localBlockMined", (() => {
+         })), ML.i.subscribe("localBlockMined", (() => {
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L882)

```diff
-         })), DL.j.subscribe("blockChangeRefused", (() => {
+         })), ML.i.subscribe("blockChangeRefused", (() => {
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884) · [Before (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L884)

```diff
-         })), DL.j.subscribe("controlsTutorialShown", (FF => {
+         })), ML.i.subscribe("controlsTutorialShown", (II => {
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886) · [Before (L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L886)

```diff
-         })), DL.j.subscribe("showShopTouchTutorial", (() => {
+         })), ML.i.subscribe("showShopTouchTutorial", (() => {
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR888) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888) · [Before (L888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L888)

```diff
-         })), DL.j.subscribe("appManagerUpdated|menuStack", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|menuStack", (II => {
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L892)

```diff
-         })), null === (FF = (0, zL.e)()) || void 0 === FF || FF.onUnboundKey((() => {
+         })), null === (II = (0, VL.c)()) || void 0 === II || II.onUnboundKey((() => {
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L908)

```diff
-           ladder: new jL(SL.i, "first_move"),
+           ladder: new tL(rL.k, "first_move"),
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931) · [Before (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L931)

```diff
-           lastInputAtMs: Math.max(null !== (FF = this.quitContext.getLastInputAtMs()) && void 0 !== FF ? FF : 0, null !== (LF = null === (yF = this.currentStay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : 0),
+           lastInputAtMs: Math.max(null !== (II = this.quitContext.getLastInputAtMs()) && void 0 !== II ? II : 0, null !== (LI = null === (eI = this.currentStay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : 0),
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954) · [Before (L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L954)

```diff
-         const yF = (0, OL.Q)(FF);
+         const eI = (0, qL.D)(II);
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L957)

```diff
-         const EF = "pause" === yF.kind || yF.page === lL.m.SETTINGS;
+         const AI = "pause" === eI.kind || eI.page === RL.r.SETTINGS;
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964) · [Before (L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L964)

```diff
-         const LF = `controls_tutorial_${FF}`;
+         const LI = `controls_tutorial_${II}`;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973) · [Before (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L973)

```diff
-         null !== FF && FF.unboundKeyPresses < SL.m && (FF.unboundKeyPresses++, this.deps.publishStayProgress({
+         null !== II && II.unboundKeyPresses < rL.o && (II.unboundKeyPresses++, this.deps.publishStayProgress({
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L993)

```diff
-           furthest_step: null !== (FF = this.ladder.furthest) && void 0 !== FF ? FF : "",
+           furthest_step: null !== (II = this.ladder.furthest) && void 0 !== II ? II : "",
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998) · [Before (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L998)

```diff
-         null !== this.ladder.reach(FF) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(EF.q.step, {
+         null !== this.ladder.reach(II) && (this.replay.setSessionProperties(this.ladderTags(), !1), this.stepMarkers.add(AI.s.step, {
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1006` → after: `L1006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006) · [Before (L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1006)

```diff
-           furthestStep: null !== (yF = LF.ladder.furthest) && void 0 !== yF ? yF : void 0,
+           furthestStep: null !== (eI = LI.ladder.furthest) && void 0 !== eI ? eI : void 0,
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1032` → after: `L1032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032) · [Before (L1032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1032)

```diff
-           EF = null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.playableAtMs) && void 0 !== FF ? FF : null;
+           AI = null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.playableAtMs) && void 0 !== II ? II : null;
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1039-L1040` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040) · [Before (L1039-L1040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1039-L1040)

```diff
-         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(EF.q.frustration, {
-           signal: SL.e.indexOf(FF)
+         this.replay.setSessionProperties(this.frustration.tags(), !1), this.replay.addReplayMarker(AI.s.frustration, {
+           signal: rL.h.indexOf(II)
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1052)

```diff
-         if (0 === this.moveSubscriptions.length && (null !== (FF = null === (LF = this.currentStay) || void 0 === LF ? void 0 : LF.ladder.furthestStepIndex) && void 0 !== FF ? FF : 1 / 0) < dL) {
+         if (0 === this.moveSubscriptions.length && (null !== (II = null === (LI = this.currentStay) || void 0 === LI ? void 0 : LI.ladder.furthestStepIndex) && void 0 !== II ? II : 1 / 0) < oL) {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056) · [Before (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1056)

```diff
-           this.moveSubscriptions = [DL.j.subscribe("usedKeyboard", FF), DL.j.subscribe("stickMoved", FF)]
+           this.moveSubscriptions = [ML.i.subscribe("usedKeyboard", II), ML.i.subscribe("stickMoved", II)]
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1060)

```diff
-         for (const FF of this.moveSubscriptions) DL.j.unsubscribe(FF);
+         for (const II of this.moveSubscriptions) ML.i.unsubscribe(II);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069) · [Before (L1069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1069)

```diff
-       return null !== (LF = Ey.find((LF => FF.includes(LF)))) && void 0 !== LF ? LF : "none"
+       return null !== (LI = Ae.find((LI => II.includes(LI)))) && void 0 !== LI ? LI : "none"
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1123)

```diff
-             return Uy(LF.lastHitchAtMs, FF.nowMs, 15e3) && VF.push("quit_after_hitch"), Uy(LF.lastDeathAtMs, FF.nowMs, 15e3) && VF.push("quit_after_death"), FF.loading ? VF.push("quit_during_load") : "page" !== FF.quitFrom || FF.inGame && !FF.menuOpen || VF.push("quit_in_menu"),  … [truncated]
+             return ae(LI.lastHitchAtMs, II.nowMs, 15e3) && XI.push("quit_after_hitch"), ae(LI.lastDeathAtMs, II.nowMs, 15e3) && XI.push("quit_after_death"), II.loading ? XI.push("quit_during_load") : "page" !== II.quitFrom || II.inGame && !II.menuOpen || XI.push("quit_in_menu"),  … [truncated]
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1127)

```diff
-             return Uy(LF.lastDeathAtMs, FF, 1e4) || Uy(null !== (yF = LF.lastErrorAtMs) && void 0 !== yF ? yF : null, FF, 1e4)
+             return ae(LI.lastDeathAtMs, II, 1e4) || ae(null !== (eI = LI.lastErrorAtMs) && void 0 !== eI ? eI : null, II, 1e4)
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1138-L1139` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139) · [Before (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1138-L1139)

```diff
-         LF.includes("quit_during_load") && (EF.last_load_step = null !== (VF = this.lastLoadStep) && void 0 !== VF ? VF : "none");
-         null !== FF.gameName && (EF.game_name_with_variation = FF.gameName, EF.game_name = (0, tL.Cb)(FF.gameName));
+         LI.includes("quit_during_load") && (AI.last_load_step = null !== (XI = this.lastLoadStep) && void 0 !== XI ? XI : "none");
+         null !== II.gameName && (AI.game_name_with_variation = II.gameName, AI.game_name = (0, WL.Ib)(II.gameName));
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1248` → after: `L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248) · [Before (L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1248)

```diff
-     var uy = yF(9586);
+     var fe = eI(9444);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1263-L1264` → after: `L1263-L1264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264) · [Before (L1263-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1263-L1264)

```diff
-             in_game: "inGame" === PL.b.get("gameState"),
-             menu_open: (0, hL.p)(),
+             in_game: "inGame" === nL.e.get("gameState"),
+             menu_open: (0, iL.x)(),
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267) · [Before (L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1267)

```diff
-         })), DL.j.subscribe("leaveGame", (() => {
+         })), ML.i.subscribe("leaveGame", (() => {
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1275` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275) · [Before (L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1275)

```diff
-         const EF = (0, WL.b)().gameNameWithVariation;
+         const AI = (0, NL.d)().gameNameWithVariation;
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1277-L1278` → after: `L1277-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278) · [Before (L1277-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1277-L1278)

```diff
-         const VF = null !== (LF = (0, uy.i)(FF)) && void 0 !== LF ? LF : FF;
-         this.counts.set(VF, (null !== (yF = this.counts.get(VF)) && void 0 !== yF ? yF : 0) + 1), this.timer ??= setTimeout((() => {
+         const XI = null !== (LI = (0, fe.h)(II)) && void 0 !== LI ? LI : II;
+         this.counts.set(XI, (null !== (eI = this.counts.get(XI)) && void 0 !== eI ? eI : 0) + 1), this.timer ??= setTimeout((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1296` → after: `L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296) · [Before (L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1296)

```diff
-           game_name: null === this.game ? null : (0, tL.Cb)(this.game),
+           game_name: null === this.game ? null : (0, WL.Ib)(this.game),
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302) · [Before (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1302)

```diff
-     var Ny = yF(683);
+     var ue = eI(707);
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306) · [Before (L1306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1306)

```diff
-       return null !== (LF = null === (yF = Ny.q[FF]) || void 0 === yF ? void 0 : yF.toLowerCase()) && void 0 !== LF ? LF : String(FF)
+       return null !== (LI = null === (eI = ue.o[II]) || void 0 === eI ? void 0 : eI.toLowerCase()) && void 0 !== LI ? LI : String(II)
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1351` → after: `L1351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1351)

```diff
-     var Cy = yF(736);
+     var He = eI(767);
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1391` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391) · [Before (L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1391)

```diff
-         const FF = (0, Cy.c)();
+         const II = (0, He.d)();
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1472` → after: `L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472) · [Before (L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1472)

```diff
-             load_ms: Math.round(null !== (FF = null === (LF = by()) || void 0 === LF ? void 0 : LF.loadEventStart) && void 0 !== FF ? FF : performance.now())
+             load_ms: Math.round(null !== (II = null === (LI = Be()) || void 0 === LI ? void 0 : LI.loadEventStart) && void 0 !== II ? II : performance.now())
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1482` → after: `L1482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482) · [Before (L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1482)

```diff
-         this.replay = FF, this.quitContext = LF, this.settings = PL.b.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
+         this.replay = II, this.quitContext = LI, this.settings = nL.e.get("clientEscMenuOptions"), this.pendingSettings = {}, this.settingsTimer = null, this.adRequest = null, this.playingAd = null
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1485` → after: `L1485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1485)

```diff
-         DL.j.subscribe("purchaseStarted", (FF => {
+         ML.i.subscribe("purchaseStarted", (II => {
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492) · [Before (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1492)

```diff
-         })), DL.j.subscribe("purchaseEnded", (FF => {
+         })), ML.i.subscribe("purchaseEnded", (II => {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1499` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499) · [Before (L1499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1499)

```diff
-         })), DL.j.subscribe("adRequested", (FF => {
+         })), ML.i.subscribe("adRequested", (II => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1509` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509) · [Before (L1509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1509)

```diff
-         })), DL.j.subscribe("appManagerUpdated|soundOnFromAd", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|soundOnFromAd", (II => {
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1511-L1512` → after: `L1511-L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512) · [Before (L1511-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1511-L1512)

```diff
-         })), DL.j.subscribe("appManagerUpdated|clientEscMenuOptions", (FF => {
-           PL.b.isApplyingDefaults ? this.settings = FF : this.onSettingsChanged(FF)
+         })), ML.i.subscribe("appManagerUpdated|clientEscMenuOptions", (II => {
+           nL.e.isApplyingDefaults ? this.settings = II : this.onSettingsChanged(II)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1520-L1521` → after: `L1520-L1521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521) · [Before (L1520-L1521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1520-L1521)

```diff
-           ad_kind: null !== (FF = null === EF || void 0 === EF ? void 0 : EF.adKind) && void 0 !== FF ? FF : "unknown",
-           provider: null !== (LF = null === EF || void 0 === EF ? void 0 : EF.provider) && void 0 !== LF ? LF : null,
+           ad_kind: null !== (II = null === AI || void 0 === AI ? void 0 : AI.adKind) && void 0 !== II ? II : "unknown",
+           provider: null !== (LI = null === AI || void 0 === AI ? void 0 : AI.provider) && void 0 !== LI ? LI : null,
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1538` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538) · [Before (L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1538)

```diff
-           in_game: "inGame" === PL.b.get("gameState")
+           in_game: "inGame" === nL.e.get("gameState")
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1556-L1557` → after: `L1556-L1557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557) · [Before (L1556-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1556-L1557)

```diff
-       switch ((0, gL.j)(FF)) {
-         case fL.d.DISCORD_GUILD:
+       switch ((0, UL.k)(II)) {
+         case sL.c.DISCORD_GUILD:
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1559` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559) · [Before (L1559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1559)

```diff
-         case fL.d.DISCORD_DM:
+         case sL.c.DISCORD_DM:
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1580)

```diff
-             DL.j.Hr("sessionReplayGameQuit", {
+             ML.i.zy("sessionReplayGameQuit", {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1582` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582) · [Before (L1582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1582)

```diff
-               gameName: "string" === typeof EF ? EF : null
+               gameName: "string" === typeof AI ? AI : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1585-L1586` → after: `L1585-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586) · [Before (L1585-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1585-L1586)

```diff
-           isMenuOpen: hL.p,
-           isJoinAbandoned: mL.d,
+           isMenuOpen: iL.x,
+           isJoinAbandoned: QL.c,
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1591-L1592` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592) · [Before (L1591-L1592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1591-L1592)

```diff
-             isTouchScreen: () => PL.b.get("isTouchScreen"),
-             getInputDevice: () => PL.b.get("activeInputDevice"),
+             isTouchScreen: () => nL.e.get("isTouchScreen"),
+             getInputDevice: () => nL.e.get("activeInputDevice"),
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1596` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596) · [Before (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1596)

```diff
-               DL.j.Hr("sessionReplayStayProgress", FF)
+               ML.i.zy("sessionReplayStayProgress", II)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1602` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602) · [Before (L1602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1602)

```diff
-         const FF = (0, zL.e)(),
+         const II = (0, VL.c)(),
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1605-L1606` → after: `L1605-L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606) · [Before (L1605-L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1605-L1606)

```diff
-         const yF = PL.b.get("gameState");
-         "inGame" === yF ? this.joinConnectedGame() : "loadingScreen" !== yF && "findingLobby" !== yF || this.leaves.joinStarted(), this.subscribeToGameFlow(), new Qy(this.replay, this.leaves.quitContext).start(), new Gy(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
+         const eI = nL.e.get("gameState");
+         "inGame" === eI ? this.joinConnectedGame() : "loadingScreen" !== eI && "findingLobby" !== eI || this.leaves.joinStarted(), this.subscribeToGameFlow(), new pe(this.replay, this.leaves.quitContext).start(), new ce(this.replay).start(), this.health.start(), this.trackInput() … [truncated]
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1609` → after: `L1609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609) · [Before (L1609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1609)

```diff
-           this.rM()
+           this.eC()
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1620` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620) · [Before (L1620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1620)

```diff
-           const EF = null !== (LF = null === (yF = this.flows.stay) || void 0 === yF ? void 0 : yF.playableAtMs) && void 0 !== LF ? LF : null;
+           const AI = null !== (LI = null === (eI = this.flows.stay) || void 0 === eI ? void 0 : eI.playableAtMs) && void 0 !== LI ? LI : null;
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1629` → after: `L1629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629) · [Before (L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1629)

```diff
-         DL.j.subscribe("joinedGame", (FF => {
+         ML.i.subscribe("joinedGame", (II => {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1634-L1635` → after: `L1634-L1635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635) · [Before (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1634-L1635)

```diff
-           (0, mL.d)() || this.onJoinedGame(LF, yF)
-         })), DL.j.subscribe("leaveGame", (() => {
+           (0, QL.c)() || this.onJoinedGame(LI, eI)
+         })), ML.i.subscribe("leaveGame", (() => {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1637` → after: `L1637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1637)

```diff
-           const yF = null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null;
+           const eI = null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null;
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639) · [Before (L1639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1639)

```diff
-         })), DL.j.subscribe("replayViewer|replayLoaded", (() => {
+         })), ML.i.subscribe("replayViewer|replayLoaded", (() => {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1642` → after: `L1642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642) · [Before (L1642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1642)

```diff
-         })), DL.j.subscribe("matchmakeAndPlayStepCompleted", (FF => {
+         })), ML.i.subscribe("matchmakeAndPlayStepCompleted", (II => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1647` → after: `L1647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1647)

```diff
-         })), DL.j.subscribe("leftPlayPage", (() => {
+         })), ML.i.subscribe("leftPlayPage", (() => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1649` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1649)

```diff
-         })), DL.j.subscribe("joinFailed", (FF => {
+         })), ML.i.subscribe("joinFailed", (II => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1657)

```diff
-             game_name_with_variation: (0, WL.b)().requestedGameNameWithVariation,
+             game_name_with_variation: (0, NL.d)().requestedGameNameWithVariation,
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1660` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660) · [Before (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1660)

```diff
-         })), DL.j.subscribe("kickedForAfk", (() => {
+         })), ML.i.subscribe("kickedForAfk", (() => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1662-L1663` → after: `L1662-L1663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663) · [Before (L1662-L1663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1662-L1663)

```diff
-           this.leaves.kickedForAfk(null !== (FF = null === (LF = this.flows.stay) || void 0 === LF ? void 0 : LF.name) && void 0 !== FF ? FF : null)
-         })), DL.j.subscribe("unwantedLeftGame", (FF => {
+           this.leaves.kickedForAfk(null !== (II = null === (LI = this.flows.stay) || void 0 === LI ? void 0 : LI.name) && void 0 !== II ? II : null)
+         })), ML.i.subscribe("unwantedLeftGame", (II => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670) · [Before (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1670)

```diff
-         })), DL.j.subscribe("appManagerUpdated|gameState", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|gameState", (II => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1672` → after: `L1672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672) · [Before (L1672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1672)

```diff
-             entry_source: PL.b.get("gameEntrySource")
+             entry_source: nL.e.get("gameEntrySource")
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1676` → after: `L1676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676) · [Before (L1676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1676)

```diff
-         })), DL.j.subscribe("appManagerUpdated|gameEntrySource", (FF => {
+         })), ML.i.subscribe("appManagerUpdated|gameEntrySource", (II => {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1680` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680) · [Before (L1680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1680)

```diff
-         })), DL.j.subscribe("sessionReplayPlayerKill", (FF => {
+         })), ML.i.subscribe("sessionReplayPlayerKill", (II => {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1690` → after: `L1690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690) · [Before (L1690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1690)

```diff
-         (0, mL.d)() || (0, WL.f)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
+         (0, QL.c)() || (0, NL.g)() || (null === this.flows.stay && this.joinConnectedGame(), this.replay.capture("game_playable", {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1696` → after: `L1696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1696)

```diff
-         if ((0, WL.f)()) return;
+         if ((0, NL.g)()) return;
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1700` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700) · [Before (L1700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1700)

```diff
-         } = (0, WL.b)();
+         } = (0, NL.d)();
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1706-L1707` → after: `L1706-L1707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1706-L1707) · [Before (L1706-L1707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1706-L1707)

```diff
-           EF = PL.b.get("gameEntrySource");
-         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, FF, "autoReconnect" === EF || "manualReconnect" === EF), "inGame" === PL.b.get("gameState") && this.flows.gamePlayable();
+           AI = nL.e.get("gameEntrySource");
+         this.gamesJoined++, this.leaves.gameJoined(), this.flows.gameJoined(this.gamesJoined, II, "autoReconnect" === AI || "manualReconnect" === AI), "inGame" === nL.e.get("gameState") && this.flows.gamePlayable();
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1710` → after: `L1710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1710)

```diff
-             game_name: (0, tL.Cb)(FF),
+             game_name: (0, WL.Ib)(II),
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1713-L1714` → after: `L1713-L1714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714) · [Before (L1713-L1714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1713-L1714)

```diff
-             game_analytics_id: (0, XL.i)(FF, yF),
-             is_custom_game: (0, kL.e)(FF),
+             game_analytics_id: (0, FL.f)(II, eI),
+             is_custom_game: (0, lL.l)(II),
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1723` → after: `L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1723)

```diff
-           $screen_name: UF.is_custom_game ? `custom: ${UF.game_analytics_id}` : UF.game_name
+           $screen_name: aI.is_custom_game ? `custom: ${aI.game_analytics_id}` : aI.game_name
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1753` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753) · [Before (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1753)

```diff
-             }), this.replay.addReplayMarker(EF.q.death, UF)
+             }), this.replay.addReplayMarker(AI.s.death, aI)
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.Kr();
+         this.flows.gy();
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(UF && yF && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LF : null);
-         const ZF = UF ? (0, IL.f)() : null;
+         this.replay.addFpsSample(aI && eI && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / LI : null);
+         const KI = aI ? (0, OL.e)() : null;
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== ZF && this.replay.addPingSample(ZF), this.framesThisTick = 0, this.lastTickMs = FF, this.ticks++, this.ticks % 2 === 0) && (UF && (this.inputSinceActiveMarker || !0 === (null === (pF = (0, zL.e)()) || void 0 === pF ? void 0 : pF.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== KI && this.replay.addPingSample(KI), this.framesThisTick = 0, this.lastTickMs = II, this.ticks++, this.ticks % 2 === 0) && (aI && (this.inputSinceActiveMarker || !0 === (null === (SI = (0, VL.c)()) || void 0 === SI ? void 0 : SI.isHeld())) && this.replay.addRepl … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var ay = yF(42891),
-       Ry = yF(1494),
-       qy = yF(1484),
-       gy = yF(42897),
-       fy = yF(42998);
+     var Ce = eI(42791),
+       we = eI(1464),
+       me = eI(1451),
+       Ue = eI(42796),
+       se = eI(42874);
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return gy.e.fetch(FF, {
+       return Ue.g.fetch(II, {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, Ry.C)(3e4)
+         signal: (0, we.t)(3e4)
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = FF, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LF = … [truncated]
+         this.uploadToken = II, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (LI = … [truncated]
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           EF = (0, gy.f)(JSON.stringify(yF));
-         yF.properties.length > ay.p || yF.event.length > ay.m || Xy(this.uploadToken) + EF > ay.e ? console.warn(`Session replay timeline event ${yF.event.slice(0,ay.m)} is too large for index-server; dropped.`) : (this.queue.push({
+           AI = (0, Ue.j)(JSON.stringify(eI));
+         eI.properties.length > Ce.i || eI.event.length > Ce.f || Fe(this.uploadToken) + AI > Ce.b ? console.warn(`Session replay timeline event ${eI.event.slice(0,Ce.f)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && LF.length < ay.i && this.queue[0].uploadToken === FF.uploadToken && yF + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && LI.length < Ce.d && this.queue[0].uploadToken === II.uploadToken && eI + this.queue[0].bytes <= 32768;) {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const UF of FF.events)(++UF.attempts < 3 ? EF : VF).push(UF);
-         VF.length > 0 && (this.settle(FF, VF), console.error(`Session replay timeline: dropped ${VF.length} events after 3 attempts.`)), this.rejournal(FF, EF), this.retries.push(...EF), this.trimToCap()
+         for (const aI of II.events)(++aI.attempts < 3 ? AI : XI).push(aI);
+         XI.length > 0 && (this.settle(II, XI), console.error(`Session replay timeline: dropped ${XI.length} events after 3 attempts.`)), this.rejournal(II, AI), this.retries.push(...AI), this.trimToCap()
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           VF = await this.post(this.url, EF, (0, gy.f)(EF), LF), UF = await (0, fy.h)(VF)
+           XI = await this.post(this.url, AI, (0, Ue.j)(AI), LI), aI = await (0, se.f)(XI)
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === UF.outcome ? console.error(`Session replay timeline upload failed with ${VF.status}; dropped ${FF.events.length} events.`) : "refused" === UF.outcome && console.warn(`Session replay timeline refused: ${UF.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === aI.outcome ? console.error(`Session replay timeline upload failed with ${XI.status}; dropped ${II.events.length} events.`) : "refused" === aI.outcome && console.warn(`Session replay timeline refused: ${aI.reason}; dropping this recording's events.`),  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var Iy = yF(42873),
-       Dy = yF(7246),
-       Wy = yF(1616);
+     var Oe = eI(42774),
+       Me = eI(7111),
+       Ne = eI(1584);
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, EF.G)(yF),
-             showsInputs: (0, EF.H)(yF),
-             allowAutomatedBrowsers: (0, Dy.c)((0, Dy.e)(), !1),
+             showsChat: (0, AI.L)(eI),
+             showsInputs: (0, AI.M)(eI),
+             allowAutomatedBrowsers: (0, Me.e)((0, Me.m)(), !1),
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1993` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993) · [Before (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1993)

```diff
-             FF !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${FF} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+             II !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${II} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: AL.d
+               client_build: TL.b
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2019` → after: `L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019) · [Before (L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2019)

```diff
-                   replay_visit_key: (0, QL.c)(FF)
+                   replay_visit_key: (0, pL.f)(II)
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2024` → after: `L2024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024) · [Before (L2024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2024)

```diff
-           }(yF.anonymised), this.fpsMonitor = new UF.b({
+           }(eI.anonymised), this.fpsMonitor = new aI.c({
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), DL.j.Hr("sessionReplayLowFps", {
+               }), ML.i.zy("sessionReplayLowFps", {
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), DL.j.Hr("sessionReplayLowFps", {
+               }), ML.i.zy("sessionReplayLowFps", {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (LF = FF.posthog.dashboardHost) && void 0 !== LF ? LF : FF.posthog.apiHost,
+             dashboardHost: null !== (LI = II.posthog.dashboardHost) && void 0 !== LI ? LI : II.posthog.apiHost,
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(EF.q.videoPaused, {
+         this.heldMarkers.add(AI.s.videoPaused, {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(EF.q.clock, {
-           epochMs: (0, Iy.e)(),
+         this.clockMarked = this.addReplayMarker(AI.s.clock, {
+           epochMs: (0, Oe.c)(),
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42873: (FF, LF, yF) => {
+   42774: (II, LI, eI) => {
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       e: () => UF
+       c: () => aI
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42897: (FF, LF, yF) => {
+   42796: (II, LI, eI) => {
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2213-L2214` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2213-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214) · [Before (L2213-L2214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2213-L2214)

```diff
-       e: () => ZF,
-       f: () => UF
+       g: () => KI,
+       j: () => aI
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var EF = yF(2243);
+     var AI = eI(2159);
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (ZF(), null !== (uF = LF.signal) && void 0 !== uF && uF.aborted || (0, EF.c)()) throw HF;
+           if (KI(), null !== (fI = LI.signal) && void 0 !== fI && fI.aborted || (0, AI.e)()) throw GI;
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (LF = this.inFlightLabels.get(FF)) && void 0 !== LF ? LF : 0) > 0
+         return (null !== (LI = this.inFlightLabels.get(II)) && void 0 !== LI ? LI : 0) > 0
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== FF && this.inFlightLabels.set(FF, (null !== (yF = this.inFlightLabels.get(FF)) && void 0 !== yF ? yF : 0) + LF)
+         void 0 !== II && this.inFlightLabels.set(II, (null !== (eI = this.inFlightLabels.get(II)) && void 0 !== eI ? eI : 0) + LI)
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42998: (FF, LF, yF) => {
+   42874: (II, LI, eI) => {
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2271-L2273` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273) · [Before (L2271-L2273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2271-L2273)

```diff
-       e: () => uF,
-       h: () => pF,
-       k: () => ZF
+       b: () => fI,
+       f: () => SI,
+       i: () => KI
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var EF = yF(42897),
-       VF = yF(1494);
+     var AI = eI(42796),
+       XI = eI(1464);
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const UF = (0, EF.f)(JSON.stringify({
+       const aI = (0, AI.j)(JSON.stringify({
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const LF = (0, EF.f)(JSON.stringify(HF)) + 1;
+         const LI = (0, AI.j)(JSON.stringify(GI)) + 1;
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const EF = (0, VF.C)(UF);
+       const AI = (0, XI.t)(aI);
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === yF ? EF : (0, VF.n)([EF, yF])
+             signal: void 0 === eI ? AI : (0, XI.o)([AI, eI])
```

#### 182. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === ZF || "dropped" === ZF ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==uF&&void 0!==uF?uF:UF.status}`), ZF) : "sent" === ZF ? "uploaded" : "retryLater"
+         return "refused" === KI || "dropped" === KI ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fI&&void 0!==fI?fI:aI.status}`), KI) : "sent" === KI ? "uploaded" : "retryLater"
```

#### 183. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   10415: (FF, LF, yF) => {
+   10230: (II, LI, eI) => {
```

#### 184. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       d: () => VF
+       c: () => XI
```

#### 185. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(FF)})`
+           return `failed (${String(II)})`
```

#### 186. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42891: (FF, LF, yF) => {
+   42791: (II, LI, eI) => {
```

#### 187. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2354` → after: `L2354-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2354-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2356) · [Before (L2354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354)

```diff
-       e: () => VF,
+       b: () => XI,
+       d: () => aI,
+       f: () => KI,
```

#### 188. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2356-L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2358) · [Before (L2356-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2356-L2358)

```diff
-       m: () => ZF,
-       p: () => pF,
-       q: () => EF
+       j: () => AI
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42978: () => {
+   42860: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == FF(yF) ? yF : yF + ""
+           return "symbol" == II(eI) ? eI : eI + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${GF.source}`, "i"), new RegExp(GF.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${cI.source}`, "i"), new RegExp(cI.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const EF = `${FF}.${String(yF)}`;
+         const AI = `${II}.${String(eI)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof FF ? null !== (LF = FF.__rrweb_layer__) && void 0 !== LF ? LF : FF.__posthog_layer__ : void 0
+               return "function" == typeof II ? null !== (LI = II.__rrweb_layer__) && void 0 !== LI ? LI : II.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             aF = (null == FF ? void 0 : FF.toString().includes("[native code]")) ? FF : null
+             CI = (null == II ? void 0 : II.toString().includes("[native code]")) ? II : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, BF = [], oF = 0, zF = (LF = FF) && LF > 0 ? LF : null, KF = XF(), cF = kF)
+         }, EI = [], xI = 0, VI = (LI = II) && LI > 0 ? LI : null, ZI = FI(), jI = lI)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (WF -= 1) > 0 ? mF : (mF.durationMs = XF() - KF, mF.deferredStylesheetCount = oF, lF.deferredCount += oF, zF = null, DF(mF.durationMs, cF) ? mF : hF = mF)
+         } : (NI -= 1) > 0 ? QI : (QI.durationMs = FI() - ZI, QI.deferredStylesheetCount = xI, RI.deferredCount += xI, VI = null, MI(QI.durationMs, jI) ? QI : iI = QI)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == EL(LF) ? LF : LF + ""
+           return "symbol" == AL(LI) ? LI : LI + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const yF = ["@import", `url(${JSON.stringify(FF.href)})`];
-         return "" === FF.layerName ? yF.push("layer") : FF.layerName && yF.push(`layer(${FF.layerName})`), FF.supportsText && yF.push(`supports(${FF.supportsText})`), FF.media.length && yF.push(FF.media.mediaText), yF.join(" ") + ";"
+         const eI = ["@import", `url(${JSON.stringify(II.href)})`];
+         return "" === II.layerName ? eI.push("layer") : II.layerName && eI.push(`layer(${II.layerName})`), II.supportsText && eI.push(`supports(${II.supportsText})`), II.media.length && eI.push(II.media.mediaText), eI.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return FF && null !== (LF = null === (yF = this.getMeta(FF)) || void 0 === yF ? void 0 : yF.id) && void 0 !== LF ? LF : -1
+           return II && null !== (LI = null === (eI = this.getMeta(II)) || void 0 === eI ? void 0 : eI.id) && void 0 !== LI ? LI : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const yF = this.Cz(FF);
+           const eI = this.wZ(II);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return EF ? VF ? ZF && wL.has(ML(yF)) ? EF : "*".repeat(EF.length) : UF ? UF(yF, EF, LF) : EF : EF
+         return AI ? XI ? KI && dL.has(zL(eI)) ? AI : "*".repeat(AI.length) : aI ? aI(eI, AI, LI) : AI : AI
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (fL.test(pF) || tL.test(pF)) return `url(${uF}${pF}${uF})`;
-           if (XL.test(pF)) return `url(${uF}${pF}${uF})`;
-           if ("/" === pF[0]) return `url(${uF}${function(FF){let LF="";return LF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],LF=LF.split("?")[0],LF}(LF)+pF}${uF})`;
+           if (sL.test(SI) || WL.test(SI)) return `url(${fI}${SI}${fI})`;
+           if (FL.test(SI)) return `url(${fI}${SI}${fI})`;
+           if ("/" === SI[0]) return `url(${fI}${function(II){let LI="";return LI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],LI=LI.split("?")[0],LI}(LI)+SI}${fI})`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${uF}${HF.join("/")}${uF})`
+           return `url(${fI}${GI.join("/")}${fI})`
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const ZF = VF.toDataURL(yF || "image/webp", null != EF ? EF : .4),
-                     pF = LF.length > ZF.length ? ZF : LF;
+                   const KI = XI.toDataURL(eI || "image/webp", null != AI ? AI : .4),
+                     SI = LI.length > KI.length ? KI : LI;
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(FF, EF) : "style" === yF ? kL(EF, oL(FF)) : "object" === LF && "data" === yF ? BL(FF, EF) : EF : BL(FF, EF)
+         }(II, AI) : "style" === eI ? lL(AI, xL(II)) : "object" === LI && "data" === eI ? EL(II, AI) : AI : EL(II, AI)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (VF.closest(`.${LF}`)) return !0
+               if (XI.closest(`.${LI}`)) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (PF >= nF) return Ly = !0, Fy || (Fy = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${nF}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (nI >= DI) return Le = !0, Ie || (Ie = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${DI}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${EF}! Error: ${FF}`)
+                         console.warn(`Cannot inline img src=${AI}! Error: ${II}`)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${LF}px`,
-                     rr_height: `${EF}px`,
-                     rr_left: `${Math.floor(VF+((null===(XF=yF.defaultView)||void 0===XF?void 0:XF.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(UF+((null===(kF=yF.defaultView)||void 0===kF?void 0:kF.scrollY)||0))}px`
+                     rr_width: `${LI}px`,
+                     rr_height: `${AI}px`,
+                     rr_left: `${Math.floor(XI+((null===(FI=eI.defaultView)||void 0===FI?void 0:FI.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(aI+((null===(lI=eI.defaultView)||void 0===lI?void 0:lI.scrollY)||0))}px`
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LF}`, FF)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${LI}`, II)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (LF = null == EF ? void 0 : EF[1]) && void 0 !== LF ? LF : null
+                 return null !== (LI = null == AI ? void 0 : AI[1]) && void 0 !== LI ? LI : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           Cz: () => (console.warn(Hy), null),
+           wZ: () => (console.warn(Ge), null),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return FF ? FF.nodeType === FF.ELEMENT_NODE ? FF : tF.parentElement(FF) : null
+         return II ? II.nodeType === II.ELEMENT_NODE ? II : WI.parentElement(II) : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (LF = this.styleIDMap.get(FF)) && void 0 !== LF ? LF : -1
+           return null !== (LI = this.styleIDMap.get(II)) && void 0 !== LI ? LI : -1
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof yF ? yF : function(FF) {
+         return "boolean" == typeof eI ? eI : function(II) {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         ny = (FF, LF) => `${FF}@${LF}`,
+         De = (II, LI) => `${II}@${LI}`,
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 yF = XF() - FF, EF = LF, WF > 0 || DF(yF, null != EF ? EF : kF) || yF > SF.slowestBatchMs && (SF.slowestBatchMs = yF)
+                 eI = FI() - II, AI = LI, NI > 0 || MI(eI, null != AI ? AI : lI) || eI > rI.slowestBatchMs && (rI.slowestBatchMs = eI)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     ZF = null !== (LF = FF.attributeNamespace) && void 0 !== LF ? LF : null;
+                     KI = null !== (LI = II.attributeNamespace) && void 0 !== LI ? LI : null;
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === yF) return `xlink:${LF}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === yF) return `xml:${LF}`;
-                       if ("http://www.w3.org/2000/xmlns/" === yF) return "xmlns" === LF ? LF : `xmlns:${LF}`;
+                       if ("http://www.w3.org/1999/xlink" === eI) return `xlink:${LI}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === eI) return `xml:${LI}`;
+                       if ("http://www.w3.org/2000/xmlns/" === eI) return "xmlns" === LI ? LI : `xmlns:${LI}`;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return VF ? `${VF}:${LF}` : LF
+                       return XI ? `${XI}:${LI}` : LI
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         EF !== LF.style.getPropertyValue(FF) || VF !== LF.style.getPropertyPriority(FF) ? HF.styleDiff[FF] = "" === VF ? EF : [EF, VF] : HF._unchangedStyles[FF] = [EF, VF]
+                         AI !== LI.style.getPropertyValue(II) || XI !== LI.style.getPropertyPriority(II) ? GI.styleDiff[II] = "" === XI ? AI : [AI, XI] : GI._unchangedStyles[II] = [AI, XI]
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const rF = `${HF},${NF}`;
+             const yI = `${GI},${uI}`;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         ZF = yF.getId("#document" === LF.nodeName ? LF : tF.host(LF));
+         KI = eI.getId("#document" === LI.nodeName ? LI : WI.host(LI));
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === eF && bF && GF && yF.querySelectorAll(`input[type="radio"][name="${bF}"]`).forEach((FF => {
+                 "radio" === JI && BI && cI && eI.querySelectorAll(`input[type="radio"][name="${BI}"]`).forEach((II => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return UF.CSSStyleSheet.prototype.insertRule.apply(this, [`${FF} { ${LF} }`, yF])
+                 return aI.CSSStyleSheet.prototype.insertRule.apply(this, [`${II} { ${LI} }`, eI])
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof LF ? LF : JSON.stringify(Array.from(new Uint8Array(LF)))
+                   fontSource: "string" == typeof LI ? LI : JSON.stringify(Array.from(new Uint8Array(LI)))
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 AA: pF
+                 cT: SI
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${LF}`)
+                   console.warn(`Custom element callback failed for ${LI}`)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const LF of FF.plugins) rF(`plugin:${LF.name}`, (() => LF.observer(LF.callback, yF, LF.options)))
+           for (const LI of II.plugins) yI(`plugin:${LI.name}`, (() => LI.observer(LI.callback, eI, LI.options)))
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof LF || 0 > LF ? LF : null !== (EF = (yF || this.getLocalIdToRemoteIdMap(FF)).get(LF)) && void 0 !== EF ? EF : -1
+             return "number" != typeof LI || 0 > LI ? LI : null !== (AI = (eI || this.getLocalIdToRemoteIdMap(II)).get(LI)) && void 0 !== AI ? AI : -1
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/4e2fee1225b005b839c73b0e8c71b8a8967e31c8...build/bloxd.io/72s1ex.6adffc56#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/4e2fee1225b005b839c73b0e8c71b8a8967e31c8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (LF = null !== (yF = null === (EF = this.attachedIframes.get(FF)) || void 0 === EF ? void 0 : EF.element) && void 0 !== yF ? yF : this.iframeElementsById.get(FF)) && void 0 !== LF ? LF : null
+             return null !== (LI = null !== (eI = null === (AI = this.attachedIframes.get(II)) || void 0 === AI ? void 0 : AI.element) && void 0 !== eI ? eI : this.iframeElementsById.get(II)) && void 0 !== LI ? LI : null
```
