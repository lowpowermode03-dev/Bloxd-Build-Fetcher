# Changed — Bundle Modifications Report (Part 033 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `33 / 199` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 032](part-032.md) · [Part 034 →](part-034.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L14-L36` → after: `L17-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L17-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/300.js#L17-L34) · [Before (L14-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/300.js#L14-L36)

```diff
-   },
-   41428: II => {
-     II.exports = function(II, LI, eI, AI) {
-       var XI = self || window;
-       try {
-         try {
-           var aI;
-           try {
-             aI = new XI.Blob([II])
-           } catch (GI) {
-             (aI = new(XI.BlobBuilder || XI.WebKitBlobBuilder || XI.MozBlobBuilder || XI.MSBlobBuilder)).append(II), aI = aI.getBlob()
-           }
-           var KI = XI.URL || XI.webkitURL,
-             SI = KI.createObjectURL(aI),
-             fI = new XI[LI](SI, eI);
-           return KI.revokeObjectURL(SI), fI
- ... (7 more removed lines; see GitHub link above)
+     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function fV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
+         context: iV
+       })
+     }
+ 
+     function KV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
+         context: iV
+       })
+     }
+ 
+     function yV(VV, GV, FV, iV) {
+       (0, kV.reportClientError)(VV, GV, FV, !1, lV, {
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/301.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/301.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad)

#### 1. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L21` → after: `L4-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L4-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/301.js#L4-L358) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/301.js#L4-L21)

```diff
-   41434: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       CAPPED_COUNTS_VISIT_CAP: () => aI,
-       reportCappedWasmFailure: () => fI,
-       reportUncappedWasmFailure: () => SI,
-       reportWasmCrash: () => XI,
-       reportWasmFailure: () => KI
-     });
-     var AI = eI(2337);
- 
-     function XI(II) {
-       (0, AI.reportClientError)("wasm_load", II.message, II.code)
-     }
-     const aI = AI.MAX_ERRORS_PER_VISIT - 4;
- 
-     function KI(II, LI, eI, XI) {
- ... (2 more removed lines; see GitHub link above)
+   44330: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => lV,
+       f: () => fV
+     });
+     var kV = FV(2657);
+     let iV = !1;
+ 
+     function lV() {
+       iV = !0
+     }
+ 
+     function fV() {
+       iV && (iV = !1, (0, kV.c)())
+     }
+   },
+ ... (339 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L23-L27` → after: `L360-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L360-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/301.js#L360-L380) · [Before (L23-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/301.js#L23-L27)

```diff
-     }
- 
-     function SI(II, LI, eI, XI) {
-       (0, AI.reportClientError)(II, LI, eI, !1, 1 / 0, {
-         context: XI
+     })), (0, KV.o)(lV.L, (VV => {
+       const GV = (0, fV.h)(lV.L, VV);
+       if (void 0 !== GV) {
+         for (const {
+             yi: VV,
+             Ii: FV,
+             di: kV
+           }
+           of GV) IV[VV] = {
+           ...IV[VV],
+           [FV]: kV
+         };
+         LV({
+           kind: "cosmetics",
+           updates: GV
+         })
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/301.js` (Changed code · before: `L29-L33` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdadR382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-860bf6c0dcca088a6a35756facd0d64b7d40629cd98bda7fd1d75c48ce3fcdad) · [After (L382-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/301.js#L382-L385) · [Before (L29-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/301.js#L29-L33)

```diff
-     }
- 
-     function fI(II, LI, eI, XI) {
-       (0, AI.reportClientError)(II, LI, eI, !1, aI, {
-         context: XI
+     })), (0, KV.l)((() => {
+       yV.clear(), LV({
+         kind: "reset",
+         resume: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 1. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L4-L13` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L4-L8) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L4-L13)

```diff
-   44310: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => aI,
-       f: () => KI
-     });
-     var AI = eI(2544);
-     let XI = !1;
- 
-     function aI() {
-       XI = !0
+   41535: (VV, GV, FV) => {
+     function kV(VV, GV, FV) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
+       const kV = document.createElement("canvas");
+       return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
```

#### 2. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L16-L17` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L11-L12) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L16-L17)

```diff
-     function KI() {
-       XI && (XI = !1, (0, AI.c)())
+     function iV(VV, GV) {
+       return VV.getContext("2d", GV)
```

#### 3. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L20` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L19) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L20)

```diff
-   42105: (II, LI, eI) => {
+   41796: (VV, GV, FV) => {
```

#### 4. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L22-L24` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L21) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L22-L24)

```diff
-       d: () => aI,
-       f: () => KI,
-       h: () => SI
+       c: () => KV
```

#### 5. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L26-L31` → after: `L23-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L23-L26) · [Before (L26-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L26-L31)

```diff
-     let AI = !1;
-     const XI = [];
- 
-     function aI() {
-       return AI
-     }
+     const kV = 1 << 20,
+       iV = 1 << 21,
+       lV = 1024,
+       fV = 2048;
```

#### 6. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L33-L41` → after: `L28-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L28-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L28-L32) · [Before (L33-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L33-L41)

```diff
-     function KI(II) {
-       if (AI === II) return !1;
-       AI = II;
-       for (const LI of XI) LI();
-       return !0
-     }
- 
-     function SI(II) {
-       XI.push(II)
+     function KV(VV, GV, FV) {
+       const KV = VV + kV,
+         yV = GV + lV,
+         IV = FV + kV;
+       return KV < 0 || KV >= iV || IV < 0 || IV >= iV || yV < 0 || yV >= fV ? -1 : (KV * iV + IV) * fV + yV
```

#### 7. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L44` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L35) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L44)

```diff
-   44307: (II, LI, eI) => {
+   41788: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L46-L48` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L37-L44) · [Before (L46-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L46-L48)

```diff
-       d: () => KI,
-       f: () => aI,
-       h: () => SI
+       e: () => kV,
+       h: () => fV,
+       j: () => iV,
+       l: () => lV,
+       o: () => dV,
+       r: () => IV,
+       t: () => yV,
+       u: () => KV
```

#### 9. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L50-L65` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L46-L47) · [Before (L50-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L50-L65)

```diff
-     var AI = eI(43890),
-       XI = eI(41814);
-     new Set(Object.keys({
-       glCalls: !0,
-       glDraws: !0,
-       glBufferBinds: !0,
-       glRangeBinds: !0,
-       glAttributes: !0,
-       glUniforms: !0,
-       glBufferWrites: !0,
-       glBufferBytes: !0,
-       glTextureUploads: !0,
-       glTextureBytes: !0,
-       glPrograms: !0,
-       glTextureBinds: !0
-     }));
+     FV(5841);
+     FV(41796);
```

#### 10. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L67-L98` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L49) · [Before (L67-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L67-L98)

```diff
-     function aI(II) {
-       if (II.queries.drawCensus() < AI.Db.BYTES) return null;
-       const LI = II.memoryData(II.scratch(), AI.Db.BYTES, 4, "the draw census");
-       return null === LI ? null : {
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
- ... (16 more removed lines; see GitHub link above)
+     function kV(VV) {}
```

#### 11. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L100-L113` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L51) · [Before (L100-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L100-L113)

```diff
-     function KI(II) {
-       const {
-         terrainOpaque: LI,
-         terrainTransparent: eI,
-         earthSky: AI,
-         skyMeshes: XI,
-         regular: aI,
-         thin: KI,
-         line: SI,
-         text: fI,
-         particles: GI
-       } = II;
-       return LI + eI + AI + XI + aI + KI + SI + fI + GI
-     }
+     function iV(VV) {}
```

#### 12. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L115-L149` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L53-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L53-L63) · [Before (L115-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L115-L149)

```diff
-     function SI() {
-       const II = (0, XI.l)();
-       return !0 === (null === II || void 0 === II ? void 0 : II.isCoreRunning) ? function(II) {
-         const LI = aI(II);
-         if (null === LI) return [];
-         const {
-           terrainOpaque: eI,
-           terrainTransparent: AI,
-           terrainPack: XI,
-           earthSky: SI,
-           skyMeshes: fI,
-           regular: GI,
-           thin: uI,
-           line: yI,
-           text: TI,
-           particles: HI
- ... (19 more removed lines; see GitHub link above)
+     function lV(VV) {}
+ 
+     function fV(VV) {}
+ 
+     function KV(VV) {}
+ 
+     function yV(VV, GV, FV) {}
+ 
+     function IV(VV) {}
+ 
+     function dV(VV) {}
```

#### 13. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L151` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L65) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L151)

```diff
-   44273: (II, LI, eI) => {
+   41773: (VV, GV, FV) => {
```

#### 14. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L155` → after: `L69-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L69-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L69-L83) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L155)

```diff
-       g: () => vI
+       g: () => bV,
+       k: () => BV,
+       o: () => sV,
+       q: () => CV,
+       r: () => UV,
+       v: () => oV,
+       z: () => YV,
+       A: () => wV,
+       C: () => aV,
+       D: () => PV,
+       G: () => AV,
+       J: () => ZV,
+       K: () => zV,
+       N: () => JV,
+       P: () => uV
```

#### 15. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L157-L165` → after: `L85-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L85-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L85-L183) · [Before (L157-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L157-L165)

```diff
-     var AI = eI(2548),
-       XI = eI(12602),
-       aI = eI(1570),
-       KI = eI(41814),
-       SI = eI(43921),
-       fI = eI(43926),
-       GI = eI(43942);
-     const uI = new aI.d;
-     let yI = !1;
+     var kV = FV(7861),
+       iV = FV(41782),
+       lV = (FV(41788), FV(15));
+     class fV {
+       constructor(VV, GV) {
+         this.memory = VV, this.access = GV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new lV.p(0), this.f32 = new lV.i(0), this.u8 = new lV.e(0), this.dataView = new lV.l(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, lV.S)(this.memory()), this.u32 = new lV.p(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new lV.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new lV.e(this.buffer,  … [truncated]
+       }
+       ensureViews() {
+         (0, lV.S)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L168-L169` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L186-L189) · [Before (L168-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L168-L169)

```diff
-       const LI = (0, KI.l)();
-       return null !== LI && +II === LI.api.localId
+       if (0 === VV) return KV;
+       const GV = new lV.e(kV.hc);
+       for (let FV = 0; FV < kV.hc; FV++) GV[FV] = VV >>> 8 * FV & 255;
+       return GV
```

#### 17. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L171-L182` → after: `L191-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L191-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L191-L208) · [Before (L171-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L171-L182)

```diff
- 
-     function HI() {
-       yI || (yI = !0, (0, GI.n)(SI.n, (II => {
-         var LI, eI;
-         const AI = (0, fI.c)(SI.n, II);
-         if (!(0, fI.b)(AI)) return;
-         const aI = AI;
-         (0, XI.d)(aI.mI, TI) && vI(aI.UI, {
-           icon: aI.WI,
-           level: aI.lI,
-           displayName: null !== (LI = aI.sI) && void 0 !== LI ? LI : null,
-           durationMs: null !== (eI = aI.FI) && void 0 !== eI ? eI : null
+     class IV {
+       constructor(VV, GV) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new fV(GV, {
+           ptr: () => VV.vL(),
+           capacity: () => VV.E_(),
+           reserve: GV => VV.VVV(GV)
+         }), this.net = new fV(GV, {
+           ptr: () => VV.Q_(),
+           capacity: () => VV.h_(),
+           reserve: GV => VV.GVV(GV)
+         }), this.worker = new fV(GV, {
+           ptr: () => VV.JVV(),
+           capacity: () => VV.UVV(),
+           reserve: GV => VV.FVV(GV)
+         }), this.cmd = new fV(GV, {
+           ptr: () => VV.B5(),
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L184-L193` → after: `L210-L213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L210-L213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L210-L213) · [Before (L184-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L184-L193)

```diff
-       })), (0, GI.n)(SI.P, (II => {
-         const LI = (0, fI.c)(SI.P, II);
-         if (!(0, fI.b)(LI)) return;
-         const eI = LI;
-         (0, XI.d)(eI.mI, TI) && AI.e.remove(eI.UI)
-       })), (0, GI.i)((() => {
-         AI.e.clear()
-       })), (0, XI.l)((() => {
-         AI.e.clear()
-       })))
+       }
+       reset(VV, GV, FV) {
+         this.input.consume(VV), this.worker.consume(GV), this.cmd.consume(FV)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L197-L198` → after: `L241-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L241-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L241-L252) · [Before (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L197-L198)

```diff
-       AI.e.update(II, LI), uI.forEach((LI => {
-         LI(II)
+       VV.forEachWorkerOut(((FV, iV, lV) => {
+         if ((0, kV.ue)(FV)) try {
+           var fV;
+           null === (fV = GV.worldgen) || void 0 === fV || fV.take(FV, lV)
+         } catch (yV) {
+           VV.crash(AV, yV)
+         } else try {
+           var KV;
+           null === (KV = GV.mesh) || void 0 === KV || KV.take(FV, iV, lV)
+         } catch (yV) {
+           VV.crash(UV, yV)
+         }
```

#### 20. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L201-L203` → after: `L255-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L255-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L255-L263) · [Before (L201-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L201-L203)

```diff
-     const cI = {
-       localEffectUpdated: {
-         watch: II => uI.add(II)
+     const EV = 1048576;
+ 
+     function uV(VV, GV) {
+       let FV = !1;
+       const kV = () => {
+         FV = !1, GV()
+       };
+       return () => {
+         !FV && VV.cursor >= EV && (FV = !0, queueMicrotask(kV))
```

#### 21. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L206-L217` → after: `L266-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L266-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L266-L283) · [Before (L206-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L206-L217)

```diff
-   },
-   44277: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => uI
-     });
-     var AI = eI(7679),
-       XI = eI(7670),
-       aI = eI(43934),
-       KI = eI(43942);
-     const SI = new Set(AI.U),
-       fI = AI.U.map((II => (new TextEncoder).encode(II))),
-       GI = new Map;
+     const rV = new Set([gV, YV, AV, UV]);
+ 
+     function ZV(VV) {
+       return DV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, iV.m)(VV.error) : !rV.has(VV.site) && VV.error instanceof Error
+     }
+     const WV = "events",
+       vV = [],
+       SV = "debugLog",
+       PV = "terrainTextures",
+       HV = "setShaderPack",
+       nV = "sunShadowTextures",
+       xV = "joinWarm",
+       sV = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L228` → after: `L286-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L286-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L286-L326) · [Before (L220-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L220-L228)

```diff
-       var eI;
-       return null === (eI = GI.get(II)) || void 0 === eI ? void 0 : eI[LI]
-     }(0, KI.n)(AI.Bc.NewOtherEntitySettings, (II => {
-       II.payloadKind === XI.oc.Msgpack && fI.some((LI => function(II, LI) {
-         const eI = LI[0];
-         for (let AI = II.indexOf(eI); - 1 !== AI && AI + LI.length <= II.length; AI = II.indexOf(eI, AI + 1)) {
-           let eI = 1;
-           for (; eI < LI.length && II[AI + eI] === LI[eI];) eI++;
-           if (eI === LI.length) return !0
+       const {
+         site: FV,
+         error: iV,
+         header: lV
+       } = VV, fV = lV ? (0, kV.pe)(lV.lastError) : "noFrame", KV = `CORE-${FV===gV?fV:FV}`, yV = null === iV || void 0 === iV ? "" : ` ${(0,XV.f)(iV)}`, IV = {
+         site: FV,
+         wasmBuild: GV.wasm,
+         clientVersion: GV.client
+       };
+       return lV && (IV.status = String(lV.status), IV.lastError = fV, IV.lastErrorCode = String(lV.lastError), IV.lastErrorDetail = String(lV.lastErrorDetail), IV.errorCount = String(lV.errorCount), IV.frameIndex = String(lV.frameIndex), IV.tickIndex = String(lV.tickIndex)), {
+         code: KV,
+         message: `core ${FV}, last error ${fV};${yV}`,
+         details: IV
+       }
+     }
+     class bV {
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L230-L239` → after: `L328-L334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L328-L334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L328-L334) · [Before (L230-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L230-L239)

```diff
-         return !1
-       }(II.payload, LI))) && function(II) {
-         if (null === II || "object" !== typeof II || null === II.settings || "object" !== typeof II.settings) return;
-         const LI = String(II.eId),
-           eI = II.settings;
-         let AI = GI.get(LI);
-         for (const XI in eI) {
-           if (!SI.has(XI)) continue;
-           const II = eI[XI];
-           null === II || void 0 === II ? AI && delete AI[XI] : (AI ??= {}, AI[XI] = II)
+       }
+       renderMid(VV) {
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kV.$b.Refused;
+         try {
+           return this.core.zL(VV, this.rings.input.cursor)
+         } catch (GV) {
+           return this.crash(eV, GV), kV.$b.Refused
```

#### 24. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L241-L280` → after: `L336-L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L336-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L336-L446) · [Before (L241-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L241-L280)

```diff
-         AI && GI.set(LI, AI)
-       }((0, aI.b)(II.payload))
-     })), (0, KI.i)((() => {
-       GI.clear()
-     }))
-   },
-   44271: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => TI,
-       c: () => fI,
-       d: () => uI
-     });
-     var AI = eI(2538),
-       XI = eI(1570),
-       aI = eI(43921),
-       KI = eI(43926),
- ... (24 more removed lines; see GitHub link above)
+       }
+       midRefusal(VV) {
+         if (this.stopped || this.drawsHeld || void 0 === this.core.b_) return RV;
+         try {
+           return this.core.b_(VV)
+         } catch (GV) {
+           return this.crash(eV, GV), RV
+         }
+       }
+       get isStopped() {
+         return this.stopped
+       }
+       frame(VV, GV) {
+         var FV;
+         let lV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if (this.stopped) return !1;
+ ... (95 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L283-L284` → after: `L449-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L449-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L449-L622) · [Before (L283-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L283-L284)

```diff
-         for (const AI of II.xA) {
-           const II = this.members.get(AI);
+         return !this.stopped
+       }
+       setEventWalker(VV) {
+         this.eventWalker = VV
+       }
+       get afterWalkMs() {
+         var VV;
+         return null !== (VV = this.frameEvents.afterWalkMs) && void 0 !== VV ? VV : 0
+       }
+       writePendingInput() {
+         if (this.stopped) return !1;
+         const {
+           input: VV
+         } = this.rings;
+         try {
+           const GV = this.unsentUiPrefs;
+ ... (158 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L286-L289` → after: `L624-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L624-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L624-L756) · [Before (L286-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L286-L289)

```diff
-           if (II) this.members.delete(AI), LI.removed.push({
-             playerId: AI,
-             name: null !== (eI = II.name) && void 0 !== eI ? eI : void 0
-           })
+           null === (fV = lV.tVV) || void 0 === fV || fV.call(lV, VV, GV, FV, kV, iV)
+         }))
+       }
+       takeSunShadowWarnings() {
+         return this.callCore(nV, [], (VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = VV.mVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
+         }))
+       }
+       sunShadowsHeld() {
+         return this.callCore(nV, null, (VV => {
+           var GV, FV;
+           return null !== (GV = null === (FV = VV.aVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
+         }))
+       }
+       shaderPackSpotFrames() {
+ ... (117 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L293-L294` → after: `L760-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L760-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L760-L832) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L293-L294)

```diff
-       has(II) {
-         return this.members.has(II)
+       takeSends(VV) {
+         this.atSendsStop = !0;
+         try {
+           VV()
+         } catch (GV) {
+           this.crashOn(mV, GV)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(VV) {
+         this.forEachOut(tV, "net-out", kV.Bb.NetOutPtr, kV.Bb.NetOutLen, kV.ic, 0, ((GV, FV, iV, lV) => {
+           const fV = (0, kV.Ce)(FV);
+           fV === kV.jc.Frame ? VV((0, kV.ye)(FV), iV) : this.crash(tV, `net-out record at ${lV} is kind ${fV}, not a frame`)
+         }))
+ ... (57 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L296-L297` → after: `L834-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L834-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L834-L839) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L296-L297)

```diff
-       ids() {
-         return [...this.members.keys()]
+       crash(VV, GV) {
+         this.stopped || (this.stopped = !0, this.handlers.onCrash({
+           site: VV,
+           error: GV,
+           header: this.lastHeader
+         }))
```

#### 29. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L299` → after: `L841-L855`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L841-L855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L841-L855) · [Before (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L299)

```diff
-       getName(II) {
+       headerWord(VV) {
+         return this.headerReadable() ? this.headerView()[VV] : 0
+       }
+       headerReadable() {
+         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       }
+       readLoadCounts(VV) {
+         const GV = this.loadCountWords();
+         return null !== GV && (VV.chunksReceived = GV[kV.Wb.ChunksReceived], VV.chunksCancelled = this.headerView()[kV.Bb.ChunksCancelled], VV.chunksStored = GV[kV.Wb.ChunksStored], VV.jobsSent = GV[kV.Wb.JobsSent], VV.jobsDone = GV[kV.Wb.JobsDone], VV.jobsInFlight = GV[kV.Wb.Job … [truncated]
+       }
+       readWorldgenCounts(VV) {
+         const GV = this.loadCountWords();
+         return null !== GV && (VV.results = GV[kV.Wb.WorldgenResults], VV.workerMs = GV[kV.Wb.WorldgenWorkerMs], VV.tX = GV[kV.Wb.WorldgenKept], VV.replaced = GV[kV.Wb.WorldgenReplaced], !0)
+       }
+       readViewQueuedPrograms() {
```

#### 30. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L301` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L857-L858) · [Before (L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L301)

```diff
-         return null !== (LI = null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.name) && void 0 !== LI ? LI : void 0
+         const FV = null !== (VV = null === (GV = this.loadCountWords()) || void 0 === GV ? void 0 : GV[kV.Wb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
+         return 0 === FV ? null : FV - 1
```

#### 31. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L303-L305` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L860-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L860-L862) · [Before (L303-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L303-L305)

```diff
-       getSettings(II) {
-         var LI;
-         return null === (LI = this.members.get(II)) || void 0 === LI ? void 0 : LI.settings
+       readFirstViewWait(VV, GV) {
+         const FV = this.loadCountWords();
+         return null === FV ? null : [FV[kV.Wb.FirstViewLinkMs], FV[kV.Wb.FirstViewTerrainMs], FV[kV.Wb.FirstViewHeldMs], FV[kV.Wb.FirstViewOtherMs], FV[kV.Wb.FirstViewGaps], FV[kV.Wb.FirstViewGapMs], VV, GV]
```

#### 32. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L307-L309` → after: `L864-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L864-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L864-L869) · [Before (L307-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L307-L309)

```diff
-       getSetting(II, LI) {
-         var eI;
-         return null === (eI = this.members.get(II)) || void 0 === eI ? void 0 : eI.settings[LI]
+       loadCountWords() {
+         if (this.stopped || null === this.lastHeader) return null;
+         const VV = this.core.bL();
+         if (0 === VV) return null;
+         const GV = this.memory().buffer;
+         return GV !== this.loadCountsBuffer && (this.loadCountsBuffer = GV, this.loadCounts = new Uint32Array(GV, VV, kV.Tb)), this.loadCounts
```

#### 33. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L311-L312` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L871-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L871-L873) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L311-L312)

```diff
-       clear() {
-         this.members.clear()
+       headerView() {
+         const VV = this.memory().buffer;
+         return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.J_(), kV.xb)), this.header
```

#### 34. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L389` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L877) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L389)

```diff
-   44288: (II, LI, eI) => {
+   41802: (VV, GV, FV) => {
```

#### 35. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L391-L394` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L879-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L879-L880) · [Before (L391-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L391-L394)

```diff
-       d: () => WI,
-       e: () => JI,
-       g: () => DI,
-       k: () => OI
+       c: () => fV,
+       g: () => lV
```

#### 36. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L396-L406` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L882-L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L882-L883) · [Before (L396-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L396-L406)

```diff
-     var AI = eI(1518),
-       XI = eI(716),
-       aI = eI(121),
-       KI = eI(7679),
-       SI = eI(43890),
-       fI = eI(43913),
-       GI = eI(41814),
-       uI = eI(44277),
-       yI = eI(44271),
-       TI = eI(43926),
-       HI = eI(43942);
+     var kV = FV(7670);
+     let iV = null;
```

#### 37. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L409-L425` → after: `L886-L892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L886-L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L886-L892) · [Before (L409-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L409-L425)

```diff
-       let {
-         deadEId: LI,
-         killerEId: eI,
-         killerLifeformType: AI,
-         withItem: XI,
-         killstreak: aI
-       } = II;
-       return {
-         killer: zI({
-           eId: eI,
-           lifeformType: AI
-         }),
-         victim: zI({
-           eId: LI
-         }),
-         withItem: XI,
- ... (1 more removed lines; see GitHub link above)
+       iV = {
+         scanned: !1
+       };
+       try {
+         return VV()
+       } finally {
+         iV = null
```

#### 38. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L429-L440` → after: `L896-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L896-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L896-L900) · [Before (L429-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L429-L440)

```diff
-     function cI(II) {
-       let {
-         killer: LI,
-         victim: eI,
-         withItem: AI
-       } = II;
-       return {
-         killer: zI(LI),
-         victim: zI(eI),
-         withItem: AI,
-         killstreak: 0
-       }
+     function fV() {
+       const VV = iV;
+       if (null === VV) return (0, kV.d)();
+       const GV = (0, kV.d)(!VV.scanned);
+       return VV.scanned = !0, GV
```

#### 39. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L442-L444` → after: `L902-L910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L902-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L902-L910) · [Before (L442-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L442-L444)

```diff
- 
-     function JI(II) {
-       mI && sI((() => "killed" === II.kind ? vI(II.body) : cI(II.body)))
+   },
+   41919: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => kV
+     });
+     const kV = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
```

#### 40. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L446-L447` → after: `L912-L920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L912-L920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L912-L920) · [Before (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L446-L447)

```diff
-     const BI = "#2727f1",
-       hI = "#912c2c";
+   },
+   41866: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => lV,
+       k: () => fV
+     });
+     var kV = FV(5888),
+       iV = FV(5880);
```

#### 41. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L450-L463` → after: `L923-L925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L923-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L923-L925) · [Before (L450-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L450-L463)

```diff
-       var eI;
-       return yI.c.has(II) ? null === (eI = yI.c.getSettings(II)) || void 0 === eI ? void 0 : eI[LI] : (0, uI.e)(II, LI)
-     }
- 
-     function zI(II) {
-       var LI, eI, KI, SI, uI;
-       let {
-         eId: TI,
-         name: HI,
-         colour: vI,
-         lifeformType: cI
-       } = II;
-       if (void 0 === TI || null === TI || "" === TI) {
-         const II = HI || null;
+       if (void 0 === VV.builtIn) return function(VV, GV) {
+         const FV = VV.filter((VV => (0, kV.s)([VV], GV))),
+           iV = VV => FV.some((GV => GV[VV]));
```

#### 42. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L465-L470` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L927-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L927-L929) · [Before (L465-L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L465-L470)

```diff
-           id: null,
-           shownName: II,
-           lifeformType: null === II && null !== cI && void 0 !== cI ? cI : null,
-           colour: vI || null,
-           local: !1,
-           realName: null
+           sceneDepth: iV("sceneDepth"),
+           sunShadow: iV("sunShadow"),
+           airShadow: iV("airShadow")
```

#### 43. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L472-L483` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L931) · [Before (L472-L483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L472-L483)

```diff
-       }
-       const JI = String(TI),
-         zI = null === (LI = (0, GI.l)()) || void 0 === LI ? void 0 : LI.api,
-         dI = void 0 !== zI && String(zI.localId) === JI,
-         CI = null !== (eI = yI.c.getName(JI)) && void 0 !== eI ? eI : null,
-         wI = null !== (KI = pI(JI, "hideNameSeed")) && void 0 !== KI ? KI : null;
-       let mI = null === CI ? null : (0, AI.d)(CI, !aI.featureFlags.canSeeRealPlayerNames, wI) || null,
-         UI = null;
-       if (null === mI && void 0 !== zI) {
-         const II = zI.getEntityType(JI);
-         "Player" !== II && (mI = (0, fI.h)(zI, +JI) || null), UI = XI.i.includes(II) ? II : null
-       }
+       }(VV.variants, GV);
```

#### 44. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L485-L490` → after: `L933-L935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L933-L935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L933-L935) · [Before (L485-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L485-L490)

```diff
-         id: JI,
-         shownName: mI,
-         lifeformType: null === mI && null !== (SI = null !== (uI = UI) && void 0 !== uI ? uI : cI) && void 0 !== SI ? SI : null,
-         colour: vI || pI(JI, "killfeedColour") || (dI ? BI : hI),
-         local: dI,
-         realName: CI
+         sceneDepth: (0, iV.h)(GV) && iV.e[VV.builtIn].sceneDepth,
+         sunShadow: !1,
+         airShadow: !1
```

#### 45. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L499-L500` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L939-L942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L939-L942) · [Before (L499-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L499-L500)

```diff
-     function sI(II) {
-       null === wI ? (CI.length === dI && CI.shift(), CI.push(II)) : wI(II())
+     function fV(VV, GV) {
+       return GV && function(VV) {
+         return KV.test(VV)
+       }(VV) ? `${VV}_spot` : VV
```

#### 46. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L503-L512` → after: `L946-L950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L946-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L946-L950) · [Before (L503-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L503-L512)

```diff
-     function WI() {
-       UI || (UI = !0, (0, HI.n)(KI.Bc.PlayerKilled, (II => {
-         const LI = (0, TI.e)(II);
-         (0, TI.b)(LI) && sI((() => vI(LI)))
-       })), (0, HI.n)(KI.Bc.CustomKillfeed, (II => {
-         const LI = (0, TI.e)(II);
-         (0, TI.b)(LI) && (0, TI.b)(LI.killer) && (0, TI.b)(LI.victim) && sI((() => cI(LI)))
-       })), (0, HI.i)((() => {
-         CI = []
-       })))
+     function yV(VV) {
+       if (void 0 === VV.builtIn) return "compiled";
+       const GV = VV.plantless ? "builtin_plantless" : "builtin",
+         FV = (0, iV.g)(VV.builtIn);
+       return 0 === FV ? GV : `${GV}_levers${FV}`
```

#### 47. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L554` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L953) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L554)

```diff
-   41442: (II, LI, eI) => {
+   41463: (VV, GV, FV) => {
```

#### 48. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L557-L558` → after: `L956-L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L956-L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L956-L957) · [Before (L557-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L557-L558)

```diff
-       g: () => XI,
-       i: () => aI
+       d: () => lV,
+       f: () => IV
```

#### 49. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L560-L561` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L959-L960) · [Before (L560-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L560-L561)

```diff
-     const AI = 1024,
-       XI = 1024 * AI;
+     var kV = FV(15);
+     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 50. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L564` → after: `L963-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L963-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L963-L965) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L564)

```diff
-       return (II / XI).toFixed(1)
+       if (VV instanceof WebAssembly.RuntimeError) return !0;
+       const GV = VV instanceof Error ? VV.stack : void 0;
+       return "string" === typeof GV && iV.test(GV)
```

#### 51. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L566-L579` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L967) · [Before (L566-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L566-L579)

```diff
-   },
-   44286: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => SI,
-       e: () => XI,
-       i: () => KI
-     });
-     var AI = eI(44082);
-     const XI = {
-       reason: "none",
-       blurToHideMs: NaN,
-       lockLossToHideMs: NaN
-     };
-     let aI = 0;
+     const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
```

#### 52. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L581-L625` → after: `L969-L977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L969-L977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L969-L977) · [Before (L581-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L581-L625)

```diff
-     function KI() {
-       aI++
-     }
-     class SI {
-       constructor() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => aI;
-         this.menus = II, this.lastShowMs = -1, this.blurAtMs = -1, this.focusAtMs = -1, this.lockLostAtMs = -1, this.menusSeen = void 0, this.unlisten = null, this.menusSeen = II()
-       }
-       blurred(II) {
-         this.blurAtMs = II
-       }
-       focused(II) {
-         this.focusAtMs = II
-       }
-       lockChanged(II, LI, eI) {
-         this.lockLostAtMs = !II && LI ? eI : -1, II && (this.menusSeen = this.menus())
- ... (29 more removed lines; see GitHub link above)
+     function KV(VV) {
+       var GV;
+       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
+       if (!("detached" in FV)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, kV.eb)(null === (GV = (0, kV._)(FV, "detached")) || void 0 === GV ? void 0 : GV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 53. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L627-L629` → after: `L979-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L979-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/302.js#L979-L992) · [Before (L627-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/302.js#L627-L629)

```diff
-       stop() {
-         var II;
-         null === (II = this.unlisten) || void 0 === II || II.call(this), this.unlisten = null
+     }
+     const yV = 500;
+ 
+     function IV(VV) {
+       let GV = "[object Object]";
+       try {
+         GV = String(VV)
+       } catch {}
+       if ("[object Object]" !== GV) return GV;
+       try {
+         var FV, kV;
+         return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
+       } catch {
+         return GV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4-L21` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/303.js#L4-L10) · [Before (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/303.js#L4-L21)

```diff
-   41517: (II, LI, eI) => {
-     function AI(II, LI, eI) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, LI).getContext("2d", eI);
-       const AI = document.createElement("canvas");
-       return AI.width = II, AI.height = LI, AI.getContext("2d", eI)
-     }
- 
-     function XI(II, LI) {
-       return II.getContext("2d", LI)
-     }
-     eI.d(LI, {
-       e: () => XI,
-       f: () => AI
-     })
-   },
-   41782: (II, LI, eI) => {
- ... (2 more removed lines; see GitHub link above)
+   41476: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       ITEM_FILES_WITHOUT_SPRITE: () => KV,
+       ITEM_SPRITES: () => lV,
+       ITEM_SPRITES_WITHOUT_FILE: () => fV,
+       ITEM_SPRITE_RUNS: () => iV,
+       MAX_SPRITE_ITEM_ID: () => kV
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L23-L988` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/303.js#L12-L16) · [Before (L23-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/303.js#L23-L988)

```diff
-     const AI = 1 << 20,
-       XI = 1 << 21,
-       aI = 1024,
-       KI = 2048;
- 
-     function SI(II, LI, eI) {
-       const SI = II + AI,
-         fI = LI + aI,
-         GI = eI + AI;
-       return SI < 0 || SI >= XI || GI < 0 || GI >= XI || fI < 0 || fI >= KI ? -1 : (SI * XI + GI) * KI + fI
-     }
-   },
-   41779: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => AI,
-       d: () => KI,
- ... (950 more removed lines; see GitHub link above)
+     const kV = 14758,
+       iV = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       lV = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       fV = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       KV = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   41466: (II, LI, eI) => {
+   41519: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/304.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/304.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => SI,
-       ITEM_SPRITES: () => aI,
-       ITEM_SPRITES_WITHOUT_FILE: () => KI,
-       ITEM_SPRITE_RUNS: () => XI,
-       MAX_SPRITE_ITEM_ID: () => AI
+       rasterNametag: () => fV
```

#### 3. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L12-L16` → after: `L8-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L8-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/304.js#L8-L211) · [Before (L12-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/304.js#L12-L16)

```diff
-     const AI = 12794,
-       XI = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       aI = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       KI = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       SI = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var kV = FV(41527),
+       iV = FV(41531),
+       lV = FV(41602);
+     async function fV(VV) {
+       var GV;
+       await lV.i.load();
+       const FV = {
+           name: VV.name,
+           info: null,
+           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
+           ranks: VV.ranks,
+           effects: [],
+           health: null,
+           By: null,
+           hideNameSeed: null,
+           player: !VV.isYou && void 0 === VV.relation
+ ... (188 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4-L199` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/305.js#L4-L199)

```diff
-   41494: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       rasterNametag: () => KI
-     });
-     var AI = eI(41503),
-       XI = eI(41510),
-       aI = eI(41598);
-     async function KI(II) {
-       var LI;
-       await aI.j.load();
-       const eI = {
-           name: II.name,
-           info: null,
-           colour: null !== (LI = II.nameColour) && void 0 !== LI ? LI : "default",
-           ranks: II.ranks,
-           effects: [],
- ... (180 more removed lines; see GitHub link above)
+   44253: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L201` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/305.js#L6) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/305.js#L201)

```diff
-       b: () => AI,
+       c: () => fV,
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L204-L205` → after: `L9-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L9-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/305.js#L9-L477) · [Before (L204-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/305.js#L204-L205)

```diff
-     const AI = 4e5,
-       XI = 2;
+     var kV = FV(3054),
+       iV = FV(167);
+ 
+     function lV(VV, GV) {
+       return null !== VV.gameSource && (0, kV.n)(GV, VV.gameSource)
+     }
+ 
+     function fV(VV, GV) {
+       if (null === VV.gameSource || "" === VV.gameSource || null === GV) return !0;
+       const FV = (0, iV.j)(GV) ? (0, iV.v)(GV) : null;
+       return null !== FV && lV(VV, FV)
+     }
+   },
+   44195: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV
+ ... (453 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L208-L211` → after: `L480-L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L480-L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/305.js#L480-L878) · [Before (L208-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/305.js#L208-L211)

```diff
-       let [aI, KI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, LI], SI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AI, fI = Math.min(Number.isFinite(eI) && eI > 0 ? eI : 1, XI);
-       const GI = Math.max(0, aI, II) * Math.max(0, KI, LI) * fI * fI;
-       return GI > SI && (fI *= Math.sqrt(SI / GI)), [Math.max(1, Math.floor(Math.max(0, II) * fI)), Math.max(1, Math.floor(Math.max(0, LI) * fI))]
-     }
+       var kV, iV, lV;
+       const fV = new Uint8Array(16),
+         KV = new DataView(fV.buffer);
+       return KV.setUint8(0, VV.kind), KV.setUint8(1, VV.index), KV.setUint8(2, GV), KV.setUint32(4, VV.word, !0), KV.setUint32(8, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== kV ? kV : 0, !0), KV.setUint16(12, Math.min(null !== (iV = null === FV ||  … [truncated]
+     }
+     const TV = 1179937895,
+       cV = 1313821514,
+       pV = 5130562;
+ 
+     function aV(VV) {
+       var GV;
+       const FV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
+       if (VV.byteLength < 20 || FV.getUint32(0, !0) !== TV || FV.getUint32(16, !0) !== cV) return [];
+       let kV, iV = 20 + FV.getUint32(12, !0);
+       try {
+         kV = JSON.parse((new TextDecoder).decode(VV.subarray(20, iV)))
+ ... (383 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/306.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/306.js#L4-L7)

```diff
-   44225: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => KI,
-       g: () => aI
+   41519: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       rasterNametag: () => fV
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L13` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/306.js#L8-L41) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/306.js#L9-L13)

```diff
-     var AI = eI(2973),
-       XI = eI(733);
- 
-     function aI(II, LI) {
-       return null !== II.gameSource && (0, AI.l)(LI, II.gameSource)
+     var kV = FV(41527),
+       iV = FV(41531),
+       lV = FV(41602);
+     async function fV(VV) {
+       var GV;
+       await lV.i.load();
+       const FV = {
+           name: VV.name,
+           info: null,
+           colour: null !== (GV = VV.nameColour) && void 0 !== GV ? GV : "default",
+           ranks: VV.ranks,
+           effects: [],
+           health: null,
+           By: null,
+           hideNameSeed: null,
+           player: !VV.isYou && void 0 === VV.relation
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L19` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/306.js#L45) · [Before (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/306.js#L17-L19)

```diff
-       if (null === II.gameSource || "" === II.gameSource || null === LI) return !0;
-       const eI = (0, XI.l)(LI) ? (0, XI.y)(LI) : null;
-       return null !== eI && aI(II, eI)
+       return VV.getContext("2d", GV)
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L211-L836` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/306.js#L49-L50) · [Before (L211-L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/306.js#L211-L836)

```diff
-       c: () => BI,
-       e: () => yI,
-       f: () => TI,
-       i: () => JI
-     });
-     var AI = eI(41865),
-       XI = eI(41863),
-       aI = eI(44165),
-       KI = eI(44169);
-     const SI = 396,
-       fI = 1,
-       GI = 2,
-       uI = 3,
-       yI = {
-         Glb: 1,
-         LifeformAtlas: 2,
- ... (610 more removed lines; see GitHub link above)
+       d: () => kV
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L4-L350) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L4)

```diff
-   41494: (II, LI, eI) => {
+   44426: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV
+     });
+     var kV = FV(41952),
+       iV = FV(2671),
+       lV = FV(5190);
+     const fV = 1e3;
+ 
+     function KV(VV) {
+       let GV;
+       const FV = () => {
+           clearTimeout(GV);
+           const VV = (0, lV.u)(),
+             FV = (0, kV.l)(VV);
+           null !== FV && (GV = setTimeout(KV, Math.min(FV - VV + fV, iV.c)))
+ ... (331 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L352-L353) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L6)

```diff
-       rasterNametag: () => KI
+       AchievementClientState: () => YV,
+       achievementClientState: () => OV
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L35` → after: `L355-L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L355-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L355-L678) · [Before (L8-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L8-L35)

```diff
-     var AI = eI(41503),
-       XI = eI(41510),
-       aI = eI(41598);
-     async function KI(II) {
-       var LI;
-       await aI.j.load();
-       const eI = {
-           name: II.name,
-           info: null,
-           colour: null !== (LI = II.nameColour) && void 0 !== LI ? LI : "default",
-           ranks: II.ranks,
-           effects: [],
-           health: null,
-           ku: null,
-           hideNameSeed: null,
-           player: !II.isYou && void 0 === II.relation
- ... (12 more removed lines; see GitHub link above)
+     var kV = FV(162),
+       iV = FV(27),
+       lV = FV(41940),
+       fV = FV(42505),
+       KV = FV(41970),
+       yV = FV(4497),
+       IV = FV(44397),
+       dV = FV(44388),
+       XV = FV(44417),
+       MV = FV(44426),
+       LV = FV(44374),
+       jV = FV(2645),
+       RV = FV(1837),
+       eV = FV(1848);
+     class gV {
+       constructor() {
+ ... (308 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L37-L41` → after: `L680-L692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L680-L692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L680-L692) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L37-L41)

```diff
-   41517: (II, LI, eI) => {
-     function AI(II, LI, eI) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, LI).getContext("2d", eI);
-       const AI = document.createElement("canvas");
-       return AI.width = II, AI.height = LI, AI.getContext("2d", eI)
+   44388: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => dV,
+       e: () => yV,
+       g: () => IV
+     });
+     var kV = FV(41945),
+       iV = FV(4503),
+       lV = FV(4497),
+       fV = FV(4500);
+ 
+     function KV(VV) {
+       return (0, iV.f)() || kV.k.includes(VV)
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L45-L46` → after: `L696-L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L696-L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L696-L785) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L45-L46)

```diff
-       return II.getContext("2d", LI)
-     }
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, iV.f)() || (0, kV.g)(VV, GV, FV)
+     }
+ 
+     function IV(VV, GV) {
+       return GV === fV.V || (0, lV.j)(GV) || ("all" === VV || VV.includes(GV)) && KV(GV)
+     }
+     const dV = {
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, iV.f)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
+     };
+ ... (74 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L49-L50` → after: `L788-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L788-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/307.js#L788-L949) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/307.js#L49-L50)

```diff
-       f: () => AI
-     })
+       i: () => KV,
+       m: () => MV,
+       o: () => IV,
+       q: () => LV
+     });
+     var kV = FV(162),
+       iV = FV(4497),
+       lV = FV(4500),
+       fV = FV(4493);
+     const KV = 3,
+       yV = 64,
+       IV = 20,
+       dV = 64,
+       XV = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+ 
+ ... (146 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L11` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L4-L11)

```diff
-   44382: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => SI
-     });
-     var AI = eI(41956),
-       XI = eI(2557),
-       aI = eI(5054);
-     const KI = 1e3;
+   41610: (VV, GV, FV) => {
+     function kV() {
+       return FV(41617)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L13-L50` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L9-L10) · [Before (L13-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L13-L50)

```diff
-     function SI(II) {
-       let LI;
-       const eI = () => {
-           clearTimeout(LI);
-           const II = (0, aI.r)(),
-             eI = (0, AI.f)(II);
-           null !== eI && (LI = setTimeout(SI, Math.min(eI - II + KI, XI.e)))
-         },
-         SI = () => {
-           II(), eI()
-         },
-         fI = (0, aI.k)(SI);
-       return eI(), () => {
-         clearTimeout(LI), fI()
-       }
-     }
- ... (22 more removed lines; see GitHub link above)
+     function iV() {
+       return FV(41624)
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L54-L74` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L14) · [Before (L54-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L54-L74)

```diff
-       let LI = 0;
-       for (const eI of II.achClaims) LI += eI.achXp;
-       return {
-         keys: II.achClaims.map((II => {
-           let {
-             achKey: LI
-           } = II;
-           return LI
-         })),
-         xp: LI,
-         rewards: XI(II.achClaims.map((II => {
-           let {
-             achReward: LI
-           } = II;
-           return LI && {
-             currency: LI.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(VV)
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L89-L675` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L17-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L17-L19) · [Before (L89-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L89-L675)

```diff
-       e: () => JI
-     });
-     var AI = eI(4328),
-       XI = eI(4335),
-       aI = eI(41942),
-       KI = eI(41970),
-       SI = eI(44349),
-       fI = eI(39339),
-       GI = eI(41956),
-       uI = eI(41534),
-       yI = eI(44365),
-       TI = eI(4326);
-     class HI {
-       constructor(II, LI) {
-         let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
-           AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.c)(LI, "all");
- ... (571 more removed lines; see GitHub link above)
+       d: () => lV,
+       h: () => kV,
+       j: () => iV
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L678-L710` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L22-L23) · [Before (L678-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L678-L710)

```diff
-   44358: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => uI,
-       i: () => fI,
-       m: () => GI
-     });
-     var AI = eI(41950),
-       XI = eI(4340),
-       aI = eI(4328),
-       KI = eI(4335);
- 
-     function SI(II) {
-       return (0, XI.f)() || AI.h.includes(II)
-     }
- 
-     function fI(II, LI) {
- ... (17 more removed lines; see GitHub link above)
+   41617: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L712-L947` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/308.js#L25-L26) · [Before (L712-L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/308.js#L712-L947)

```diff
-   41534: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => XI,
-       c: () => cI,
-       d: () => vI,
-       e: () => yI
-     });
-     var AI = eI(39339);
-     const XI = !1,
-       aI = 12e3,
-       KI = 101,
-       SI = AI.d,
-       fI = (() => {
-         const II = (aI / 1e3) ** (1 / (KI - 2)),
-           LI = 1e3 / SI,
-           eI = [0, 0];
- ... (220 more removed lines; see GitHub link above)
+   41624: (VV, GV, FV) => {
+     VV.exports = FV.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L10` → after: `L4-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/309.js#L4-L78) · [Before (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/309.js#L4-L10)

```diff
-   41608: (II, LI, eI) => {
-     function AI() {
-       return eI(41616)
-     }
- 
-     function XI() {
-       return eI(41624)
+   41710: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => BV,
+       d: () => sV,
+       h: () => xV,
+       k: () => nV,
+       l: () => rV,
+       m: () => HV,
+       q: () => SV
+     });
+     var kV = FV(948),
+       iV = FV(116),
+       lV = FV(862),
+       fV = FV(997),
+       KV = FV(5941),
+       yV = FV(6871),
+ ... (59 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L14-L15` → after: `L82-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L82-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/309.js#L82-L224) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/309.js#L14-L15)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(II)
-     }
+       var GV;
+       return wV + (0, RV.k)(null !== (GV = VV.jsFloor) && void 0 !== GV ? GV : null) - RV.g
+     }
+ 
+     function aV(VV) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV) + VV * oV
+     }
+ 
+     function BV() {
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EV(),
+         GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.siteUsed;
+       if ("android" !== VV.os || "mobileAndroid" === GV) return !0;
+       const {
+         footprintBytes: FV,
+         basis: kV
+       } = cV(VV, pV(VV));
+ ... (127 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L17` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/309.js#L226) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/309.js#L17)

```diff
-       c: () => aI,
+       e: () => XV,
```

#### 4. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L19-L26` → after: `L228-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L228-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/309.js#L228-L297) · [Before (L19-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/309.js#L19-L26)

```diff
-       k: () => XI
-     })
-   },
-   41616: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   41624: (II, LI, eI) => {
-     II.exports = eI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+       k: () => dV,
+       m: () => IV
+     });
+     var kV = FV(41457);
+     const iV = 216 * kV.c,
+       lV = 92 * kV.b,
+       fV = 64 * kV.c,
+       KV = 136 * kV.c,
+       yV = 16 * kV.c;
+ 
+     function IV() {
+       var VV, GV;
+       return null !== (VV = null === (GV = performance.memory) || void 0 === GV ? void 0 : GV.bY) && void 0 !== VV ? VV : null
+     }
+ 
+     function dV(VV) {
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L4-L746) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L4)

```diff
-   41708: (II, LI, eI) => {
+   44008: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => kV,
+       h: () => iV
+     });
+     const kV = "The world isn't loaded, so no blocks can be seen.",
+       iV = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43961: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => RV,
+       e: () => wV,
+       g: () => YV,
+       i: () => eV
+     });
+     var kV = FV(27),
+ ... (727 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8` → after: `L786-L828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L786-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L786-L828) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L8)

```diff
-       j: () => qI,
+       m: () => iV,
+       p: () => KV,
+       r: () => IV
+     });
+     class kV extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function iV(VV) {
+       return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
+     }
+     const lV = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function fV(VV) {
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L12` → after: `L832-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L832-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L832-L833) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L12)

```diff
-       w: () => xI
+       y: () => XV,
+       z: () => jV
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L14-L129` → after: `L835-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L835-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L835-L839) · [Before (L14-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L14-L129)

```diff
-     var AI = eI(896),
-       XI = eI(121),
-       aI = eI(813),
-       KI = eI(946),
-       SI = eI(5798),
-       fI = eI(6685),
-       GI = eI(1182),
-       uI = eI(1595),
-       yI = eI(6691),
-       TI = eI(3058),
-       HI = eI(6699),
-       vI = eI(41717),
-       cI = eI(41723),
-       JI = eI(41729);
-     const BI = 1048576,
-       hI = 1024 * BI,
- ... (100 more removed lines; see GitHub link above)
+     class kV extends Error {
+       constructor(VV) {
+         super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
+           cause: VV
+         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === VV || void 0 === VV ? void 0 : VV.request
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L137-L147` → after: `L857-L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L857-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L857-L885) · [Before (L137-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L137-L147)

```diff
-       var II, LI, eI;
-       return OI ??= {
-         os: (0, XI.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, KI.m)(),
-         oldIosLowMem: (0, TI.k)()
-       }, {
-         ...OI,
-         x32: null !== (II = (0, HI.B)()) && void 0 !== II ? II : void 0,
-         lowRam: null !== (LI = (0, yI.h)()) && void 0 !== LI ? LI : void 0,
-         jsFloor: null !== (eI = (0, SI.b)()) && void 0 !== eI ? eI : void 0
+       return yV
+     }
+ 
+     function XV(VV) {
+       null === yV ? KV.push(VV) : IV(VV, yV)
+     }
+ 
+     function MV(VV) {
+       return iV ??= Promise.all([FV.e(100), FV.e(134), FV.e(222), FV.e(104), FV.e(260), FV.e(164), FV.e(302), FV.e(287), FV.e(132), FV.e(342), FV.e(343), FV.e(109), FV.e(110), FV.e(285), FV.e(168), FV.e(264), FV.e(58), FV.e(122), FV.e(344), FV.e(330), FV.e(301), FV.e(345), FV.e(8 … [truncated]
+         GV.loadAudio(VV), yV = GV;
+         for (const VV of KV.splice(0)) IV(VV, GV);
+         return GV
+       })).catch((VV => {
+         throw iV = null, VV
+       })), iV
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L152` → after: `L890-L901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L890-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L890-L901) · [Before (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L152)

```diff
-       return DI(ZI(), (0, fI.h)(), (0, GI.M)("wasm").length > 0, xI())
+       return fV
+     }
+     async function eV(VV) {
+       const GV = lV;
+       if ((null === GV || void 0 === GV ? void 0 : GV.running) !== VV) throw new Error("the core's session has ended");
+       const FV = await MV(GV.shell.audio).catch((VV => {
+         throw new kV(VV)
+       }));
+       if (null !== fV) return fV;
+       if (lV !== GV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (fV = FV.startGameHost(VV, GV.shell), null === fV) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return fV
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L156-L218` → after: `L905-L916`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L905-L916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L905-L916) · [Before (L156-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L156-L218)

```diff
-       return NI ??= (0, JI.n)(DI(ZI(), null, !1, xI()).chunkCap), NI
-     }
-     const iI = "wasmMemoryRecord",
-       VI = {
-         halvedAt: null,
-         reloadSpent: !1
-       };
- 
-     function EI() {
-       let II = null;
-       try {
-         var LI;
-         II = JSON.parse(null !== (LI = (0, uI.q)((0, uI.y)(), iI)) && void 0 !== LI ? LI : "null")
-       } catch {
-         return VI
-       }
- ... (47 more removed lines; see GitHub link above)
+       null !== fV && (null !== yV ? yV.endGameHost(fV) : fV.closeGame()), fV = null, lV = null
+     }
+   },
+   44016: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       f: () => KV
+     });
+     var kV = FV(169),
+       iV = FV(9874);
+     const lV = new Set(iV.m),
+       fV = new Map;
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L221-L299` → after: `L919-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L919-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/310.js#L919-L922) · [Before (L221-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/310.js#L221-L299)

```diff
-       return II.setChunkCap(LI.chunkCap)
-     }
-   },
-   41723: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => yI,
-       g: () => KI,
-       j: () => uI,
-       l: () => GI
-     });
-     var AI = eI(41442);
-     const XI = 216 * AI.g,
-       aI = 92 * AI.c,
-       KI = 64 * AI.g,
-       SI = 136 * AI.g,
-       fI = 16 * AI.g;
- ... (63 more removed lines; see GitHub link above)
+       let FV = fV.get(GV);
+       void 0 === FV && (FV = new Map, fV.set(GV, FV));
+       let iV = FV.get(VV);
+       return void 0 === iV && (iV = `${VV}${(0,kV.o)(GV)}`, FV.set(VV, iV)), iV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L311` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L4-L311)

```diff
-   43970: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => AI,
-       h: () => XI
-     });
-     const AI = "The world isn't loaded, so no blocks can be seen.",
-       XI = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43907: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => cI,
-       h: () => pI,
-       k: () => hI,
-       l: () => JI
-     });
-     var AI = eI(29),
- ... (292 more removed lines; see GitHub link above)
+   41933: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L315-L316` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L8-L18) · [Before (L315-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L315-L316)

```diff
-     var AI = eI(43970),
-       XI = eI(42472);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(41940),
+       KV = FV(4497),
+       yV = FV(41935),
+       IV = FV(1897),
+       dV = FV(1444);
+     const XV = new Map;
+     const MV = 128;
+     let LV = 0;
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L319-L456` → after: `L21-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L21-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L21-L73) · [Before (L319-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L319-L456)

```diff
-       return {
-         current: () => II,
-         watch: () => () => {}
-       }
-     }
- 
-     function KI() {}
-     const SI = Object.freeze([0, 0, 0]),
-       fI = {
-         states: {
-           health: aI({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
- ... (122 more removed lines; see GitHub link above)
+       let {
+         src: GV,
+         silhouette: FV
+       } = VV;
+       const [iV] = (0, kV.useState)((() => LV++)), [lV, fV] = (0, kV.useState)(!1);
+       if (lV) return null;
+       const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
+       return (0, dV.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, dV.jsxs)("filter", {
+           id: KV,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, dV.jsx)("feComponentTransfer", {
+             in: FV ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L458-L561` → after: `L75-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L75-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L75-L129) · [Before (L458-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L458-L561)

```diff
-         },
-         commands: {
-           selectHotbarSlot: KI,
-           removeInventoryItem: () => !1,
-           swapInventorySlots: () => !1,
-           moveInventoryItem: () => !1,
-           quickMoveInventoryItem: () => null,
-           closeChest: KI,
-           setInventoryOpen: KI,
-           changeIronChestPasskey: KI,
-           dragReplayCamera: KI,
-           applyTemporaryThirdPerson: KI,
-           holdEmoteWheel: KI,
-           recordFlyingMiddleText: KI,
-           focusCrafting: KI,
-           craftRecipe: () => ({
- ... (88 more removed lines; see GitHub link above)
+         })]
+       })
+     }
+     const RV = (0, kV.memo)((function(VV) {
+       let {
+         scope: GV,
+         id: FV,
+         locked: iV,
+         hidden: MV = !1,
+         lockBadge: LV = !0,
+         className: RV
+       } = VV;
+       const eV = function(VV) {
+           var GV;
+           const [FV, iV] = (0, kV.useState)(null);
+           return (0, kV.useEffect)((() => {
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L563` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L131) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L563)

```diff
-   43894: (II, LI, eI) => {
+   41935: (VV, GV, FV) => {
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L565` → after: `L133-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L133-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L133-L158) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L565)

```diff
-       d: () => UI,
+       e: () => lV,
+       f: () => fV
+     });
+     var kV = FV(4500);
+     const iV = new Map([
+       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
+     ]);
+ 
+     function lV(VV) {
+       return iV.has(VV)
+     }
+     async function fV(VV) {
+       const GV = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV).get(VV);
+       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
+     }
+   },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L828` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L162-L163) · [Before (L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L828)

```diff
-       n: () => JI,
+       p: () => wV,
+       q: () => aV,
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L831` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L166-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L166-L167) · [Before (L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L831)

```diff
-       u: () => uI,
+       t: () => KV,
+       v: () => OV,
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L833` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L169) · [Before (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L833)

```diff
-       z: () => vI
+       x: () => oV
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L835-L853` → after: `L171-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L171-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L171-L224) · [Before (L835-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L835-L853)

```diff
-     class AI extends Error {
-       constructor(II) {
-         super(`the join's code did not load: ${II instanceof Error?II.message:String(II)}`, {
-           cause: II
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === II || void 0 === II ? void 0 : II.request
-       }
-     }
-     let XI = null,
-       aI = null,
-       KI = null;
-     const SI = [];
-     let fI = null;
- 
-     function GI(II, LI) {
-       try {
-         II(LI)
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(4500),
+       iV = FV(4497),
+       lV = FV(41952),
+       fV = FV(5190);
+ 
+     function KV(VV, GV) {
+       return VV(`achievements:set_${GV}`)
+     }
+     const yV = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+ ... (38 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L860-L905` → after: `L248-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L248-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L248-L340) · [Before (L860-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L860-L905)

```diff
-     function yI(II) {
-       null === fI ? SI.push(II) : GI(II, fI)
-     }
- 
-     function TI(II) {
-       return XI ??= Promise.all([eI.e(100), eI.e(133), eI.e(221), eI.e(104), eI.e(259), eI.e(162), eI.e(303), eI.e(288), eI.e(131), eI.e(343), eI.e(344), eI.e(109), eI.e(110), eI.e(285), eI.e(166), eI.e(263), eI.e(58), eI.e(122), eI.e(345), eI.e(331), eI.e(302), eI.e(346), eI.e(8 … [truncated]
-         LI.loadAudio(II), fI = LI;
-         for (const II of SI.splice(0)) GI(II, LI);
-         return LI
-       })).catch((II => {
-         throw XI = null, II
-       })), XI
-     }
-     async function HI(II, LI) {
-       try {
-         const eI = await TI(II);
- ... (30 more removed lines; see GitHub link above)
+     function eV(VV, GV, FV, kV) {
+       return RV(VV, GV, LV(VV, GV, FV), kV)
+     }
+ 
+     function gV(VV, GV, FV, kV) {
+       return RV(VV, GV, jV(VV, GV, FV), kV)
+     }
+ 
+     function YV(VV, GV, FV, kV, iV) {
+       const lV = eV(VV, GV, FV, kV);
+       if (0 === lV.length) return null;
+       const fV = 1 === lV.length ? lV[0] : VV("achievements:claimAnd", {
+         first: lV.slice(0, -1).join(", "),
+         last: lV.at(-1)
+       });
+       return null === iV ? fV : VV("achievements:toastClaimIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L908-L923` → after: `L343-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L343-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/311.js#L343-L345) · [Before (L908-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/311.js#L908-L923)

```diff
-   43978: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => aI,
-       h: () => SI
-     });
-     var AI = eI(441),
-       XI = eI(9623);
-     const aI = new Set(XI.m),
-       KI = new Map;
- 
-     function SI(II, LI) {
-       let eI = KI.get(LI);
-       void 0 === eI && (eI = new Map, KI.set(LI, eI));
-       let XI = eI.get(II);
-       return void 0 === XI && (XI = `${II}${(0,AI.q)(LI)}`, eI.set(II, XI)), XI
-     }
+   41924: (VV, GV, FV) => {
+     const kV = JSON.parse('{"achievements":{"tab":"Achievements","tabShort":"Awards","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}}  … [truncated]
+     (0, FV(1565).e)(kV)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L4)

```diff
-   41934: (II, LI, eI) => {
+   41933: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L8-L9)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L11-L15` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L11-L15) · [Before (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L11-L15)

```diff
-       KI = eI(41942),
-       SI = eI(4328),
-       fI = eI(41937),
-       GI = eI(1771),
-       uI = eI(1336);
+       fV = FV(41940),
+       KV = FV(4497),
+       yV = FV(41935),
+       IV = FV(1897),
+       dV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L27)

```diff
-       const SI = `AchievementArtOutline${XI}${eI?"Silhouette":""}`;
+       const KV = `AchievementArtOutline${iV}${FV?"Silhouette":""}`;
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L71) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L71)

```diff
-           filter: `url(#${SI})`,
+           filter: `url(#${KV})`,
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L91)

```diff
-             if (null === II || yI.has(II) || !(0, fI.d)(II)) return;
+             if (null === VV || XV.has(VV) || !(0, yV.e)(VV)) return;
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L93) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L93)

```diff
-             return (0, fI.g)(II).then((eI => {
+             return (0, yV.f)(VV).then((FV => {
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L101)

```diff
-           }), [II]), null === II ? null : (null === eI || void 0 === eI ? void 0 : eI.scope) === II ? eI.art : null !== (LI = yI.get(II)) && void 0 !== LI ? LI : null
+           }), [VV]), null === VV ? null : (null === FV || void 0 === FV ? void 0 : FV.scope) === VV ? FV.art : null !== (GV = XV.get(VV)) && void 0 !== GV ? GV : null
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L106)

```diff
-           return null !== (eI = null === (AI = KI.d.getDefinition((0, SI.g)(II, LI))) || void 0 === AI ? void 0 : AI.category) && void 0 !== eI ? eI : null
+           return null !== (FV = null === (kV = fV.e.getDefinition((0, KV.g)(VV, GV))) || void 0 === kV ? void 0 : kV.category) && void 0 !== FV ? FV : null
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L109) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L109)

```diff
-         className: aI()("AchievementIcon", hI && `AchievementTile-${hI}`, cI, {
+         className: lV()("AchievementIcon", YV && `AchievementTile-${YV}`, RV, {
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L124) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L124)

```diff
-           children: (0, uI.jsx)(GI.d, {
+           children: (0, dV.jsx)(IV.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L131)

```diff
-   41937: (II, LI, eI) => {
+   41935: (VV, GV, FV) => {
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L133-L134) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L133-L134)

```diff
-       d: () => aI,
-       g: () => KI
+       e: () => lV,
+       f: () => fV
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L136)

```diff
-     var AI = eI(4335);
+     var kV = FV(4500);
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L138)

```diff
-       [AI.eb, () => eI.e(354).then((() => eI(54278))).then((II => II.default))]
+       [kV.V, () => FV.e(353).then((() => FV(54048))).then((VV => VV.default))]
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L146)

```diff
-       return LI ? LI().catch((LI => (console.error(`Failed to load achievement art for ${II}`, LI), null))) : null
+       return GV ? GV().catch((GV => (console.error(`Failed to load achievement art for ${VV}`, GV), null))) : null
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L149-L169` → after: `L149-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L149-L154) · [Before (L149-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L149-L169)

```diff
-   41964: (II, LI, eI) => {
-     eI.d(LI, {
-       A: () => WI,
-       C: () => zI,
-       F: () => uI,
-       H: () => JI,
-       K: () => hI,
-       N: () => HI,
-       R: () => BI,
-       U: () => lI,
-       W: () => TI,
-       c: () => UI,
-       e: () => sI,
-       h: () => GI,
-       k: () => CI,
-       l: () => pI,
- ... (5 more removed lines; see GitHub link above)
+   55202: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       FriendsFeedAchievementIcon: () => XV,
+       getFriendsFeedAchievementDescription: () => IV,
+       getFriendsFeedAchievementTitle: () => yV,
+       hasFriendsFeedAchievementIcon: () => dV
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L171-L174` → after: `L156-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L156-L160) · [Before (L171-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L171-L174)

```diff
-     var AI = eI(4335),
-       XI = eI(4328),
-       aI = eI(41956),
-       KI = eI(5054);
+     var kV = FV(41940),
+       iV = FV(4497),
+       lV = FV(41933),
+       fV = FV(41935),
+       KV = FV(1444);
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L176-L198` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L162-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L162-L164) · [Before (L176-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L176-L198)

```diff
-     function SI(II, LI) {
-       return II(`achievements:set_${LI}`)
-     }
-     const fI = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function GI(II, LI, eI) {
-       let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const aI = II(fI[LI], {
- ... (7 more removed lines; see GitHub link above)
+     function yV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.title) && void 0 !== GV ? GV : null
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L201-L215` → after: `L167-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L167-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L167-L169) · [Before (L201-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L201-L215)

```diff
-     function uI(II, LI, eI, aI) {
-       const KI = aI.filter((II => {
-         var LI;
-         return (null === (LI = (0, XI.l)(II)) || void 0 === LI ? void 0 : LI.scope) === eI
-       })).length;
-       if (eI === AI.eb) return 1 === KI ? II("achievements:toastBackfillAccountOne") : II("achievements:toastBackfillAccountMany", {
-         count: KI.toLocaleString(LI)
-       });
-       const fI = SI(II, eI);
-       return 1 === KI ? II("achievements:toastBackfillOne", {
-         game: fI
-       }) : II("achievements:toastBackfillMany", {
-         count: KI.toLocaleString(LI),
-         game: fI
-       })
+     function IV(VV) {
+       var GV, FV;
+       return null !== (GV = null === (FV = kV.e.getDefinition(VV)) || void 0 === FV ? void 0 : FV.description) && void 0 !== GV ? GV : null
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L218-L224` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L172-L174) · [Before (L218-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L218-L224)

```diff
-     function yI(II, LI, eI) {
-       const AI = eI.amount.toLocaleString(LI);
-       return 1 === eI.amount ? II(`achievements:reward_${eI.currency}_one`, {
-         count: AI
-       }) : II(`achievements:reward_${eI.currency}_many`, {
-         count: AI
-       })
+     function dV(VV) {
+       const GV = (0, iV.n)(VV);
+       return null !== GV && void 0 !== kV.e.getDefinition(VV) && (0, fV.e)(GV.scope)
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L227-L238` → after: `L177-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L177-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/312.js#L177-L185) · [Before (L227-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/312.js#L227-L238)

```diff
-     function TI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
-       return (0, aI.h)((0, KI.r)(II))
-     }
- 
-     function HI(II, LI, eI) {
-       return TI(arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now()) ? vI(II, LI, eI) : null
-     }
- 
-     function vI(II, LI, eI) {
-       return eI > 0 ? II("achievements:seasonPassXp", {
-         xp: eI.toLocaleString(LI)
+     function XV(VV) {
+       let {
+         achievementKey: GV
+       } = VV;
+       const FV = (0, iV.n)(GV);
+       return FV && kV.e.getDefinition(GV) ? (0, KV.jsx)(lV.d, {
+         scope: FV.scope,
+         id: FV.name,
+         locked: !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   41934: (II, LI, eI) => {
+   41945: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L6)

```diff
-       d: () => cI
+       e: () => dV,
+       g: () => MV,
+       k: () => XV
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L8-L18` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L10) · [Before (L8-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L8-L18)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
-       KI = eI(41942),
-       SI = eI(4328),
-       fI = eI(41937),
-       GI = eI(1771),
-       uI = eI(1336);
-     const yI = new Map;
-     const TI = 128;
-     let HI = 0;
+     var kV = FV(4500);
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L21-L139` → after: `L13-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L13-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L13-L20) · [Before (L21-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L21-L139)

```diff
-       let {
-         src: LI,
-         silhouette: eI
-       } = II;
-       const [XI] = (0, AI.useState)((() => HI++)), [aI, KI] = (0, AI.useState)(!1);
-       if (aI) return null;
-       const SI = `AchievementArtOutline${XI}${eI?"Silhouette":""}`;
-       return (0, uI.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, uI.jsxs)("filter", {
-           id: SI,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, uI.jsx)("feComponentTransfer", {
-             in: eI ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
- ... (103 more removed lines; see GitHub link above)
+       return Number.isInteger(VV) && VV > 0 && VV <= kV.m
+     }
+ 
+     function lV(VV, GV, FV, lV) {
+       const yV = (0, kV.gb)(GV);
+       return void 0 === GV.reward || lV && iV(GV.reward) || yV.push(`reward must be an integer 1-${kV.m}, in a set with a reward`), (0, kV.ab)(VV) || yV.push(`id must match ${kV.f} and not be a prototype key`), GV.progress && (Object.hasOwn(FV, GV.progress.counter) || yV.push(`pr … [truncated]
+     }
+     const fV = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L142-L146` → after: `L23-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L23-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L23-L702) · [Before (L142-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L142-L146)

```diff
-       return XI.has(II)
-     }
-     async function KI(II) {
-       const LI = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI).get(II);
-       return LI ? LI().catch((LI => (console.error(`Failed to load achievement art for ${II}`, LI), null))) : null
+       return void 0 === VV || /(Z|[+-]\d\d:\d\d)$/.test(VV) && !Number.isNaN(Date.parse(VV))
+     }
+ 
+     function yV(VV, GV) {
+       return void 0 === GV || void 0 !== VV.retiresAt && Date.parse(VV.retiresAt) <= Date.parse(GV) ? VV : {
+         ...VV,
+         retiresAt: GV
+       }
+     }
+     const IV = function(VV) {
+         var GV, FV, IV, dV, XV;
+         const MV = null !== (GV = VV.counters) && void 0 !== GV ? GV : {},
+           LV = function(VV) {
+             const GV = [],
+               FV = VV.scope === kV.V;
+             (0, kV.ab)(VV.scope) || GV.push(`scope must match ${kV.f} and not be a prototype key`), FV !== (VV.games === kV.s) ? GV.push(`games is "${kV.s}" exactly for the ${kV.V} set`) : 0 === VV.games.length && GV.push("games must list at least one analytics id"), Number.isNaN … [truncated]
+ ... (664 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L149-L154` → after: `L705-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L705-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L705-L710) · [Before (L149-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L149-L154)

```diff
-   55444: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       FriendsFeedAchievementIcon: () => yI,
-       getFriendsFeedAchievementDescription: () => GI,
-       getFriendsFeedAchievementTitle: () => fI,
-       hasFriendsFeedAchievementIcon: () => uI
+   41952: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV,
+       h: () => fV,
+       l: () => yV,
+       o: () => lV
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L156-L160` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L712-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L712-L713) · [Before (L156-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L156-L160)

```diff
-     var AI = eI(41942),
-       XI = eI(4328),
-       aI = eI(41934),
-       KI = eI(41937),
-       SI = eI(1336);
+     var kV = FV(2110),
+       iV = FV(4500);
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L163-L164` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L716-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L716-L726) · [Before (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L163-L164)

```diff
-       var LI, eI;
-       return null !== (LI = null === (eI = AI.d.getDefinition(II)) || void 0 === eI ? void 0 : eI.title) && void 0 !== LI ? LI : null
+       return null !== function(VV) {
+         return (0, kV.f)(VV)
+       }(VV)
+     }
+ 
+     function fV(VV, GV) {
+       return lV(GV) ? (0, iV.Q)(VV) : 0
+     }
+ 
+     function KV(VV, GV, FV) {
+       return null !== GV || fV(VV, FV) > 0
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L168-L177` → after: `L730-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L730-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L730-L803) · [Before (L168-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L168-L177)

```diff
-       var LI, eI;
-       return null !== (LI = null === (eI = AI.d.getDefinition(II)) || void 0 === eI ? void 0 : eI.description) && void 0 !== LI ? LI : null
-     }
- 
-     function uI(II) {
-       const LI = (0, XI.l)(II);
-       return null !== LI && void 0 !== AI.d.getDefinition(II) && (0, KI.d)(LI.scope)
-     }
- 
-     function yI(II) {
+       let GV = null;
+       for (const {
+           startsAtMs: FV,
+           endsAtMs: iV
+         }
+         of kV.n)
+         for (const kV of [FV, iV]) kV > VV && (null === GV || kV < GV) && (GV = kV);
+       return GV
+     }
+   },
+   41940: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => KV,
+       e: () => yV
+     });
+     var kV = FV(4497),
+ ... (58 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L179` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L805) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L179)

```diff
-         achievementKey: LI
+         set: GV
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L181-L187` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L807-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/313.js#L807-L808) · [Before (L181-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/313.js#L181-L187)

```diff
-       const eI = (0, XI.l)(LI);
-       return eI && AI.d.getDefinition(LI) ? (0, SI.jsx)(aI.d, {
-         scope: eI.scope,
-         id: eI.name,
-         locked: !1
-       }) : null
-     }
+       return GV
+     })).sort(((VV, GV) => Number(GV.games === iV.s) - Number(VV.games === iV.s) || (VV.scope < GV.scope ? -1 : VV.scope > GV.scope ? 1 : 0))))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/314.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/314.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65)

#### 1. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L4-L9) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L4-L8)

```diff
-   41950: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => uI,
-       e: () => TI,
-       h: () => yI
+   41979: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       getPlayerAchievementsRequest: () => OV,
+       invalidatePlayerAchievements: () => RV,
+       prefetchPlayerAchievements: () => tV,
+       usePlayerAchievements: () => qV
```

#### 2. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L10` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L11-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L11-L30) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L10)

```diff
-     var AI = eI(4335);
+     var kV = FV(76),
+       iV = FV(2269),
+       lV = FV.n(iV),
+       fV = FV(453),
+       KV = FV(472),
+       yV = FV(2461),
+       IV = FV(2019),
+       dV = FV(2284),
+       XV = FV(2279),
+       MV = FV(1472);
+     const LV = new(lV())({
+         ttl: 6e4,
+         max: 100
+       }),
+       jV = new Set;
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L13` → after: `L33-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L33-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L33-L72) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L13)

```diff
-       return Number.isInteger(II) && II > 0 && II <= AI.r
+       var GV, FV, kV;
+       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
+     }
+     const gV = new Set([420, 435]),
+       YV = new WeakSet;
+     const wV = 1500;
+ 
+     function oV(VV, GV) {
+       const FV = eV(GV),
+         kV = LV.get(FV);
+       if ((null === kV || void 0 === kV ? void 0 : kV.userContext) === VV) return kV.response;
+       const iV = async function(VV, GV) {
+         try {
+           return await VV()
+         } catch (kV) {
+           var FV;
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L23` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L76-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L76-L80) · [Before (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L23)

```diff
-       return void 0 === II || /(Z|[+-]\d\d:\d\d)$/.test(II) && !Number.isNaN(Date.parse(II))
+       return VV.urlId ? {
+         playerUrlId: VV.urlId
+       } : {
+         playerLowerCaseName: VV.name.toLowerCase()
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L27-L726` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L84) · [Before (L27-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L27-L726)

```diff
-       return void 0 === LI || void 0 !== II.retiresAt && Date.parse(II.retiresAt) <= Date.parse(LI) ? II : {
-         ...II,
-         retiresAt: LI
-       }
-     }
-     const GI = function(II) {
-         var LI, eI, GI, uI, yI;
-         const TI = null !== (LI = II.counters) && void 0 !== LI ? LI : {},
-           HI = function(II) {
-             const LI = [],
-               eI = II.scope === AI.eb;
-             (0, AI.ib)(II.scope) || LI.push(`scope must match ${AI.i} and not be a prototype key`), eI !== (II.games === AI.z) ? LI.push(`games is "${AI.z}" exactly for the ${AI.eb} set`) : 0 === II.games.length && LI.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: XI = null
-             } = II;
-             null === XI || Number.isInteger(XI) && XI > 0 || LI.push("seedVersion must be a positive integer");
- ... (684 more removed lines; see GitHub link above)
+       oV(VV, OV(GV))
```

#### 6. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L730-L733` → after: `L88-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L88-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L88-L95) · [Before (L730-L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L730-L733)

```diff
-       let LI = null;
-       for (const {
-           startsAtMs: eI,
-           endsAtMs: XI
+       const {
+         userContext: GV,
+         isUserContextUpdating: FV
+       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
```

#### 7. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L735-L764` → after: `L97-L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L97-L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L97-L112) · [Before (L735-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L735-L764)

```diff
-         of AI.o)
-         for (const AI of [eI, XI]) AI > II && (null === LI || AI < LI) && (LI = AI);
-       return LI
-     }
-   },
-   41942: (II, LI, eI) => {
-     eI.d(LI, {
-       b: () => SI,
-       d: () => fI
-     });
-     var AI = eI(4328),
-       XI = eI(4335),
-       aI = eI(41950),
-       KI = eI(41956);
-     class SI {
-       constructor(II) {
- ... (14 more removed lines; see GitHub link above)
+       }), [XV, LV] = (0, kV.useState)(0);
+       return (0, kV.useEffect)((() => {
+         const VV = () => {
+           LV((VV => VV + 1))
+         };
+         return jV.add(VV), () => {
+           jV.delete(VV)
+         }
+       }), []), (0, kV.useEffect)((() => {
+         if (null === yV || FV) return;
+         let VV = !0;
+         return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
+           key: yV,
+           userContext: GV,
+           state: {
+             status: "loading"
```

#### 8. `bundles/bloxd.io/chunks/js/314.js` (Changed code · before: `L766-L800` → after: `L114-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-be57f9ce485cdb591d2d0f0fc89db66bdafe6707ce9a736db48670781427cf65) · [After (L114-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/314.js#L114-L140) · [Before (L766-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/314.js#L766-L800)

```diff
-       }
-       getAchievementSet(II) {
-         var LI;
-         return null !== (LI = this.setByScope.get(II)) && void 0 !== LI ? LI : null
-       }
-       getAchievementSetsForGame(II) {
-         var LI;
-         return null !== (LI = this.setsByGame.get(II)) && void 0 !== LI ? LI : []
-       }
-       getModeKey(II) {
-         var LI, eI;
-         return null !== (LI = null === (eI = this.getAchievementSetsForGame(II)[0]) || void 0 === eI ? void 0 : eI.scope) && void 0 !== LI ? LI : II
-       }
-       getDefinition(II) {
-         const LI = (0, AI.l)(II),
-           eI = LI && this.getAchievementSet(LI.scope);
- ... (19 more removed lines; see GitHub link above)
+         })), oV(GV, {
+           playerUrlId: iV,
+           playerLowerCaseName: lV,
+           achScope: fV,
+           achAll: KV
+         }).then((FV => {
+           VV && dV({
+             key: yV,
+             userContext: GV,
+             state: {
+               status: "loaded",
+               response: FV
+             }
+           })
+         })).catch((FV => {
+           console.error("Failed to load player achievements", FV), VV && dV({
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/315.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/315.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b)

#### 1. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L2)

```diff
- export const ids = [315];
+ export const ids = [314, 315];
```

#### 2. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L4-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L4-L681) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L4)

```diff
-   41975: (II, LI, eI) => {
+   44450: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => yV,
+       h: () => KV
+     });
+     var kV = FV(4500),
+       iV = FV(1565),
+       lV = FV(41961),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       return `AchievementDifficulty-${VV}`
+     }
+ 
+     function yV(VV) {
+       let {
+ ... (662 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L11-L12` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L688-L689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L688-L689) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L11-L12)

```diff
-     var AI = eI(73),
-       XI = eI(2145),
+     var kV = FV(76),
+       iV = FV(2269),
```

#### 4. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L14-L20` → after: `L691-L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L691-L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L691-L697) · [Before (L14-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L14-L20)

```diff
-       KI = eI(707),
-       SI = eI(725),
-       fI = eI(2337),
-       GI = eI(1905),
-       uI = eI(2156),
-       yI = eI(2151),
-       TI = eI(1367);
+       fV = FV(453),
+       KV = FV(472),
+       yV = FV(2461),
+       IV = FV(2019),
+       dV = FV(2284),
+       XV = FV(2279),
+       MV = FV(1472);
```

#### 5. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L34` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L711) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L34)

```diff
-       return `${null!==(LI=II.playerUrlId)&&void 0!==LI?LI:""}|${null!==(eI=II.playerLowerCaseName)&&void 0!==eI?eI:""}|${null!==(AI=II.achScope)&&void 0!==AI?AI:""}|${!0===II.achAll}`
+       return `${null!==(GV=VV.playerUrlId)&&void 0!==GV?GV:""}|${null!==(FV=VV.playerLowerCaseName)&&void 0!==FV?FV:""}|${null!==(kV=VV.achScope)&&void 0!==kV?kV:""}|${!0===VV.achAll}`
```

#### 6. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L49-L50` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L726-L727) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L49-L50)

```diff
-           if (!(AI instanceof KI.d) || 429 !== AI.httpCode) throw AI;
-           if (await (0, SI.L)((0, uI.k)(Math.max(pI, null !== (eI = AI.retryAfterMs) && void 0 !== eI ? eI : 0))), !LI()) throw hI.add(AI), AI;
+           if (!(kV instanceof fV.e) || 429 !== kV.httpCode) throw kV;
+           if (await (0, KV.J)((0, dV.k)(Math.max(wV, null !== (FV = kV.retryAfterMs) && void 0 !== FV ? FV : 0))), !GV()) throw YV.add(kV), kV;
```

#### 7. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L53` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L730) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L53)

```diff
-       }((() => GI.b.makeSocialApiRequest("/social/get-player-achievements", II, LI)), (() => {
+       }((() => IV.e.makeSocialApiRequest("/social/get-player-achievements", VV, GV)), (() => {
```

#### 8. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L58` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L735) · [Before (L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L58)

```diff
-         return null === II.achView ? II : {
+         return null === VV.achView ? VV : {
```

#### 9. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L60-L61` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L737-L738) · [Before (L60-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L60-L61)

```diff
-           achReleasedScopes: null !== (LI = II.achReleasedScopes) && void 0 !== LI ? LI : [],
-           achOwnAll: null !== (eI = II.achOwnAll) && void 0 !== eI ? eI : null
+           achReleasedScopes: null !== (GV = VV.achReleasedScopes) && void 0 !== GV ? GV : [],
+           achOwnAll: null !== (FV = VV.achOwnAll) && void 0 !== FV ? FV : null
```

#### 10. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L70` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L747) · [Before (L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L70)

```diff
-           II instanceof KI.d && BI.has(II.httpCode) || II instanceof Error && hI.has(II) || (0, fI.reportClientError)("uncaught", II, `achievements_${(0,yI.k)(II)}`)
+           VV instanceof fV.e && gV.has(VV.httpCode) || VV instanceof Error && YV.has(VV) || (0, yV.reportClientError)("uncaught", VV, `achievements_${(0,XV.k)(VV)}`)
```

#### 11. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L91` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L768) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L91)

```diff
-       } = (0, TI.d)(), XI = null === II || void 0 === II ? void 0 : II.playerUrlId, aI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, KI = null === II || void 0 === II ? void 0 : II.achScope, SI = null === II || void 0 === II ? void 0 : II.achAll, fI = II && JI … [truncated]
+       } = (0, MV.e)(), iV = null === VV || void 0 === VV ? void 0 : VV.playerUrlId, lV = null === VV || void 0 === VV ? void 0 : VV.playerLowerCaseName, fV = null === VV || void 0 === VV ? void 0 : VV.achScope, KV = null === VV || void 0 === VV ? void 0 : VV.achAll, yV = VV && eV … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L108` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L785) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L108)

```diff
-         return uI((II => II.key === fI && II.userContext === LI && "loaded" === II.state.status ? II : {
+         return dV((VV => VV.key === yV && VV.userContext === GV && "loaded" === VV.state.status ? VV : {
```

#### 13. `bundles/bloxd.io/chunks/js/315.js` (Changed code · before: `L143` → after: `L820-L839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3bR820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a4f83b9555f4a6e1e55364eadbc6ac56f699df64354f22006b43d3c7329d6f3b) · [After (L820-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/315.js#L820-L839) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/315.js#L143)

```diff
-   }
+   },
+   42505: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       h: () => kV,
+       l: () => KV
+     });
+     const kV = "Plugin|Achievements",
+       iV = 8,
+       lV = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+ 
+     function fV(VV) {
+       return "object" === typeof VV && null !== VV && !Array.isArray(VV)
+     }
+ 
+     function KV(VV) {
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/316.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/316.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064)

#### 1. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L2)

```diff
- export const ids = [315, 316];
+ export const ids = [316];
```

#### 2. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L4)

```diff
-   44401: (II, LI, eI) => {
+   41993: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L123-L127` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L9-L10) · [Before (L123-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L123-L127)

```diff
-       n: () => TI,
-       r: () => BI,
-       u: () => hI,
-       x: () => cI,
-       y: () => GI
+       m: () => yV,
+       o: () => wV
```

#### 4. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L129-L165` → after: `L12-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L12-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L12-L200) · [Before (L129-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L129-L165)

```diff
-     var AI = eI(4335),
-       XI = eI(44374),
-       aI = eI(44423);
- 
-     function KI(II) {
-       var LI, eI;
-       const AI = II.filter((II => null !== II.unlockedAt)),
-         XI = null !== (LI = AI.at(-1)) && void 0 !== LI ? LI : II[0],
-         aI = null !== (eI = II.slice(null === XI.unlockedAt ? 0 : II.indexOf(XI) + 1).find((II => null === II.unlockedAt))) && void 0 !== eI ? eI : null,
-         KI = AI.filter((II => II.toClaim));
-       return {
-         key: II[0].key,
-         tiers: II,
-         face: XI,
-         next: aI,
-         toClaim: KI
- ... (21 more removed lines; see GitHub link above)
+     var kV = FV(479),
+       iV = FV(2435),
+       lV = FV(7867);
+     class fV {
+       constructor(VV, GV) {
+         this.width = VV, this.capacity = GV, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(VV * GV)
+       }
+       push(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const FV = this.data,
+           kV = this.next * this.width;
+         for (let iV = 0; iV < this.width; iV++) FV[kV + iV] = VV[GV + iV];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (173 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L169-L181` → after: `L204-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L204-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L204-L265) · [Before (L169-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L169-L181)

```diff
-       let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-       return yI((0, aI.m)(II, LI, eI).filter((II => !(0, AI.hb)(II.definition, eI))), (0, AI.$)(LI))
-     }
- 
-     function uI(II, LI) {
-       return (0, AI.db)(II, LI).length > 0
-     }
- 
-     function yI(II, LI) {
-       const eI = new Map(II.map((II => [II.id, II]))),
-         AI = new Map;
-       for (const aI of LI) {
-         const II = aI.ids.flatMap((II => {
+       return `camera set by ${fV.get(VV[GV+1])}: heading ${`${KV(VV[GV+2])} -> ${KV(VV[GV+4])}`} deg, pitch ${`${KV(VV[GV+3])} -> ${KV(VV[GV+5])}`} deg, at ${VV[GV].toFixed(1)} ms`
+     }
+     var IV = FV(41993),
+       dV = FV(1266);
+     const XV = 2;
+ 
+     function MV(VV) {
+       return Number.isFinite(VV) ? String(Math.round(10 * VV) / 10) : String(VV)
+     }
+ 
+     function LV(VV) {
+       return Number.isFinite(VV) ? VV.toFixed(1) : String(VV)
+     }
+     class jV {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.XGV = 0, this.pastLimit = 0, this.lockSkips = 0, this.Kj = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L183-L210` → after: `L267-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L267-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L267-L361) · [Before (L183-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L183-L210)

```diff
-           return null !== (LI = eI.get(II)) && void 0 !== LI ? LI : []
-         }));
-         for (const LI of aI.ids) AI.set(LI, II)
-       }
-       const XI = [];
-       for (const aI of II) {
-         const II = AI.get(aI.id);
-         II ? II[0] === aI && XI.push(KI(II)) : XI.push(KI([aI]))
-       }
-       return XI
-     }
- 
-     function TI(II) {
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const eI = II.scopes.filter((II => II !== AI.eb)),
-         XI = II => {
- ... (12 more removed lines; see GitHub link above)
+           const FV = null !== document.pointerLockElement;
+           if (IV.o.mouseMove(VV, FV), !this.topicOn) return;
+           const kV = this.tally,
+             {
+               movementX: iV,
+               movementY: lV
+             } = VV;
+           kV.events++, kV.pointers.set(this.pointerType, (null !== (GV = kV.pointers.get(this.pointerType)) && void 0 !== GV ? GV : 0) + 1);
+           const fV = Math.max(Math.abs(iV), Math.abs(lV));
+           kV.eventMax = Math.max(kV.eventMax, fV), fV > 0 && ("touch" !== this.pointerType || this.pointerMoved) && kV.pointerMoves++, fV >= 200 && (kV.bigEvents++, this.eventOutlier(`big mousemove (${iV}, ${lV}) at ${LV(VV.timeStamp)} ms, lock ${FV?"held":"free"}`))
+         }, this.onLockChange = () => {
+           const VV = document.pointerLockElement;
+           VV ? IV.o.lockGained() : IV.o.change(IV.c.lockLost), this.topicOn && (0, iV.l)("look", `pointer lock ${VV?`gained (${VV.tagName.toLowerCase()})`:"lost"} at ${LV(performance.now())} ms`)
+         }, this.onLockError = () => {
+           IV.o.change(IV.c.lockError), this.topicOn && (0, iV.l)("look", `pointer lock request failed at ${LV(performance.now())} ms`)
+         }, this.onVisibility = () => {
+ ... (79 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L212-L219` → after: `L363-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L363-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L363-L366) · [Before (L212-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L212-L219)

```diff
-       return null !== (eI = II.tiers.find((II => II.key === LI))) && void 0 !== eI ? eI : II.face
-     }
- 
-     function cI(II, LI) {
-       return II.tiers.filter((II => II !== LI))
-     }
- 
-     function JI(II, LI) {
+       null === (VV = eV) || void 0 === VV || VV.endTake()
+     }
+ 
+     function wV() {
```

#### 8. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L221-L439` → after: `L368-L379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L368-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L368-L379) · [Before (L221-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L221-L439)

```diff
-       return null !== (eI = II.find((II => HI(II, LI)))) && void 0 !== eI ? eI : null
-     }
- 
-     function BI(II) {
-       var LI, eI;
-       let AI = null;
-       for (const KI of II) {
-         var XI;
-         const {
-           next: II
-         } = KI;
-         if (!II || !(0, aI.p)(II)) continue;
-         const LI = null === (XI = AI) || void 0 === XI ? void 0 : XI.next;
-         (!LI || (0, aI.f)(II, LI) < 0) && (AI = KI)
-       }
-       return null !== (LI = null === (eI = AI) || void 0 === eI ? void 0 : eI.key) && void 0 !== LI ? LI : null
- ... (203 more removed lines; see GitHub link above)
+       null === (VV = eV) || void 0 === VV || VV.droppedCopy()
+     }
+     async function oV(VV) {
+       var GV;
+       null === (GV = eV) || void 0 === GV || GV.takeRecords();
+       const {
+         clientHintsRead: kV,
+         debugDeviceLines: iV
+       } = await FV.e(38).then((() => FV(10476)));
+       await kV, IV.o.save({
+         ...VV,
+         device: iV()
```

#### 9. `bundles/bloxd.io/chunks/js/316.js` (Changed code · before: `L442-L839` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1bbf036b701029e1855aa8951d5d6a6704d8f2c8b12eb5502e724f0228ee8064) · [After (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/316.js#L382) · [Before (L442-L839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/316.js#L442-L839)

```diff
- 
-     function pI(II, LI, eI) {
-       const AI = Object.keys(LI.achievements).filter((II => (0, XI.hb)(LI.achievements[II], eI))).map((eI => (0, SI.j)(II, LI, eI))).filter((II => null !== II.unlockedAt)),
-         KI = Object.keys(LI.counters).map((II => ({
-           counter: II,
-           ids: (0, XI.R)(LI, II)
-         })));
-       return (0, aI.d)(AI, KI)
-     }
- 
-     function zI(II, LI) {
-       const eI = [],
-         AI = [];
-       for (const XI of II.shown.sets) {
-         const KI = pI(II, XI, LI);
-         0 !== KI.length && ((0, aI.D)(XI, LI) ? eI.push(...KI) : AI.push({
- ... (382 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/317.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/317.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9)

#### 1. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/317.js#L4)

```diff
-   41987: (II, LI, eI) => {
+   42008: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/317.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/317.js#L6-L10)

```diff
-       d: () => uI,
-       e: () => SI,
-       f: () => GI,
-       i: () => fI,
-       m: () => pI
+       showInterestPopup: () => yV
```

#### 3. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L12-L33` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L8-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/317.js#L8-L30) · [Before (L12-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/317.js#L12-L33)

```diff
-     var AI = eI(728),
-       XI = eI(2303),
-       aI = eI(7679);
-     class KI {
-       constructor(II, LI) {
-         this.width = II, this.capacity = LI, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(II * LI)
-       }
-       push(II) {
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const eI = this.data,
-           AI = this.next * this.width;
-         for (let XI = 0; XI < this.width; XI++) eI[AI + XI] = II[LI + XI];
-         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
-       }
-       rows() {
-         let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
- ... (6 more removed lines; see GitHub link above)
+     FV(7137);
+     var kV = FV(76),
+       iV = FV(1863),
+       lV = FV(7142),
+       fV = FV(6735),
+       KV = FV(1444);
+ 
+     function yV() {
+       const VV = {
+         saved: !1
+       };
+       return iV.NotificationProvider.showCustomPopup({
+         body: GV => (0, KV.jsx)(IV, {
+           onSave: FV => {
+             VV.saved = !0, (0, fV.k)(FV), GV()
+           },
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L35-L211` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/317.js#L32) · [Before (L35-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/317.js#L35-L211)

```diff
-         return eI
-       }
-       lines() {
-         return this.rows().map((II => II.join(",")))
-       }
-     }
-     const SI = 16,
-       fI = {
-         idle: 0,
-         my: 1,
-         oII: 2,
-         ILI: 3,
-         gH: 4
-       },
-       GI = {
-         none: 0,
- ... (161 more removed lines; see GitHub link above)
+       })
```

#### 5. `bundles/bloxd.io/chunks/js/317.js` (Changed code · before: `L215-L379` → after: `L36-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0a5be9683ac3d3ceab0ebc4ee00ce029c36d541aff1dbf7aaaf04ac5b804be9) · [After (L36-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/317.js#L36-L45) · [Before (L215-L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/317.js#L215-L379)

```diff
-       return Number.isFinite(II) ? II.toFixed(1) : String(II)
-     }
-     class vI {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.oII = 0, this.pastLimit = 0, this.lockSkips = 0, this.gH = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.oII > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
- ... (149 more removed lines; see GitHub link above)
+       let {
+         onSave: GV,
+         onSkip: FV
+       } = VV;
+       return (0, kV.useEffect)((() => {
+         (0, fV.h)()
+       }), []), (0, KV.jsx)(lV.c, {
+         onSave: GV,
+         onSkip: FV,
+         padDefaultFocus: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/318.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/318.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c)

#### 1. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L4-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/318.js#L4-L179) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/318.js#L4)

```diff
-   41998: (II, LI, eI) => {
+   42044: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       PartyStripFigures: () => oV
+     });
+     var kV = FV(76),
+       iV = FV(7227),
+       lV = FV(39350),
+       fV = FV(42049),
+       KV = FV(42065),
+       yV = FV(7220),
+       IV = FV(41492),
+       dV = FV(41500),
+       XV = FV(7223);
+ 
+     function MV(VV) {
+       return (0, IV.c)(VV)
+ ... (160 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L6` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/318.js#L181) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/318.js#L6)

```diff
-       showInterestPopup: () => fI
+       e: () => lV
```

#### 3. `bundles/bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L47` → after: `L183-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1cR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ec9f53d3da4f98d7c67816b1fb568b0c3063ad8d9b16b789c3c850e897f6dd1c) · [After (L183-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/318.js#L183-L261) · [Before (L8-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/318.js#L8-L47)

```diff
-     eI(6932);
-     var AI = eI(73),
-       XI = eI(1736),
-       aI = eI(6940),
-       KI = eI(6562),
-       SI = eI(1336);
- 
-     function fI() {
-       const II = {
-         saved: !1
-       };
-       return XI.NotificationProvider.showCustomPopup({
-         body: LI => (0, SI.jsx)(GI, {
-           onSave: eI => {
-             II.saved = !0, (0, KI.i)(eI), LI()
-           },
- ... (24 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(5753);
+ 
+     function lV(VV, GV, FV) {
+       const lV = (0, kV.useRef)(null),
+         {
+           width: fV,
+           height: KV
+         } = (0, iV.d)(VV);
+       (0, kV.useEffect)((() => {
+         const FV = GV(VV.current);
+         return lV.current = FV, () => {
+           FV.close(), lV.current = null
+         }
+       }), [VV, GV]), (0, kV.useEffect)((() => {
+         fV <= 0 || KV <= 0 || lV.current.resize(fV, KV)
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/319.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/319.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9)

#### 1. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L4)

```diff
-   42035: (II, LI, eI) => {
+   54437: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L6)

```diff
-       PartyStripFigures: () => zI
+       PostMatchWinners: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L127` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L8-L17) · [Before (L8-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L8-L127)

```diff
-     var AI = eI(73),
-       XI = eI(7023),
-       aI = eI(39272),
-       KI = eI(42041),
-       SI = eI(42058),
-       fI = eI(7013),
-       GI = eI(41471),
-       uI = eI(41480),
-       yI = eI(7019);
- 
-     function TI(II) {
-       return (0, GI.c)(II)
-     }
-     class HI {
-       constructor(II, LI, eI) {
-         this.container = II, this.onDone = eI, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.gy = () => {
- ... (104 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(39350),
+       KV = FV(42049),
+       yV = FV(42065),
+       IV = FV(2696),
+       dV = FV(10189),
+       XV = FV(10187),
+       MV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L130-L132` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L21) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L130-L132)

```diff
-         people: LI,
-         onShown: eI,
-         onStills: GI
+         view: iV
```

#### 5. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L134-L137` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L23) · [Before (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L134-L137)

```diff
-       const uI = (0, AI.useRef)(null),
-         yI = (0, AI.useRef)(eI);
-       yI.current = eI;
-       const TI = (0, AI.useRef)(!1),
+       const LV = (0, IV.i)("players"),
```

#### 6. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L139-L175` → after: `L25-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L25-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L25-L65) · [Before (L139-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L139-L175)

```diff
-         cI = LI.map((II => Object.entries((0, XI.q)(II.cosmetics)))),
-         JI = JSON.stringify(cI),
-         BI = (0, AI.useMemo)((() => {
-           const II = cI.map(((II, LI) => ({
-             cosmetics: II,
-             size: 0 === LI ? fI.f : fI.j,
-             vF: null,
-             animation: KI.j,
-             lift: fI.e
-           })));
-           return {
-             figures: II,
-             shown: II.map((() => !0)),
-             onDrawn: () => {
-               var II, LI;
-               TI.current = !0, null === (II = vI.current) || void 0 === II || II.drawn(), null === (LI = yI.current) || void 0 === LI || LI.call(yI, !0)
- ... (21 more removed lines; see GitHub link above)
+         RV = iV.winners.slice(0, (0, dV.t)(iV)),
+         eV = iV.winners.length - RV.length,
+         gV = (0, kV.useMemo)((() => RV.map((VV => ({
+           cosmetics: (0, dV.i)(VV, LV.byId),
+           size: 1.15,
+           PD: null,
+           animation: KV.g
+         })))), [iV.report]),
+         YV = (0, kV.useMemo)((() => ({
+           figures: gV,
+           shown: gV.map((() => !0))
+         })), [gV]);
+       return (0, yV.e)(jV, fV.e, YV), (0, MV.jsxs)("div", {
+         className: "PostMatchWinners",
+         style: {
+           "--figures": RV.length,
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L179` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L69) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L179)

```diff
-   42058: (II, LI, eI) => {
+   42065: (VV, GV, FV) => {
```

#### 8. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L183-L184` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L73-L74) · [Before (L183-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L183-L184)

```diff
-     var AI = eI(73),
-       XI = eI(5594);
+     var kV = FV(76),
+       iV = FV(5753);
```

#### 9. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L191` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L81) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L191)

```diff
-         } = (0, XI.c)(II);
+         } = (0, iV.d)(VV);
```

#### 10. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L204` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L94) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L204)

```diff
-   42041: (II, LI, eI) => {
+   42049: (VV, GV, FV) => {
```

#### 11. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L206-L208` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L96-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L96-L98) · [Before (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L206-L208)

```diff
-       c: () => TI,
-       g: () => yI,
-       j: () => fI
+       d: () => MV,
+       f: () => XV,
+       g: () => yV
```

#### 12. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L210-L211` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L100-L101) · [Before (L210-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L210-L211)

```diff
-     var AI = eI(42056),
-       XI = eI(42047);
+     var kV = FV(42060),
+       iV = FV(42055);
```

#### 13. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L218-L219` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L108-L109) · [Before (L218-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L218-L219)

```diff
-           Da: "catmull-rom-spline",
-           point: [eI, AI, XI + (.5 === II ? LI : 0)]
+           xV: "catmull-rom-spline",
+           point: [FV, kV, iV + (.5 === VV ? GV : 0)]
```

#### 14. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L226` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L116) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L226)

```diff
-         sa: 3200,
+         vV: 3200,
```

#### 15. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L228` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L118) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L228)

```diff
-         Fa: {
+         PV: {
```

#### 16. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L233` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L123) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L233)

```diff
-                 Da: "catmull-rom-spline",
+                 xV: "catmull-rom-spline",
```

#### 17. `bundles/bloxd.io/chunks/js/319.js` (Changed code · before: `L242` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-8218fcdf614cdae745f1c6b1153f28873bbdc508e48b78439c6e22e65b21cec9) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/319.js#L132) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/319.js#L242)

```diff
-                 Da: "catmull-rom-spline",
+                 xV: "catmull-rom-spline",
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 1. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/320.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/320.js#L4-L6)

```diff
-   54666: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       PostMatchWinners: () => HI
+   42055: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => iV,
+       g: () => lV
```

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L67` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/320.js#L9-L18) · [Before (L8-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/320.js#L8-L67)

```diff
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
-       KI = eI(39272),
-       SI = eI(42041),
-       fI = eI(42058),
-       GI = eI(2593),
-       uI = eI(9911),
-       yI = eI(9906),
-       TI = eI(1336);
-     const HI = (0, AI.memo)((function(II) {
-       var LI, eI;
-       let {
-         view: XI
-       } = II;
-       const HI = (0, GI.m)("players"),
- ... (44 more removed lines; see GitHub link above)
+     const kV = new WeakMap;
+ 
+     function iV(VV, GV) {
+       return kV.set(VV, GV), VV
+     }
+ 
+     function lV(VV) {
+       var GV;
+       return null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L69` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/320.js#L20) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/320.js#L69)

```diff
-   42058: (II, LI, eI) => {
+   42060: (VV, GV, FV) => {
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L73-L101` → after: `L24-L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L24-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/320.js#L24-L311) · [Before (L73-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/320.js#L73-L101)

```diff
-     var AI = eI(73),
-       XI = eI(5594);
- 
-     function aI(II, LI, eI) {
-       const aI = (0, AI.useRef)(null),
-         {
-           width: KI,
-           height: SI
-         } = (0, XI.c)(II);
-       (0, AI.useEffect)((() => {
-         const eI = LI(II.current);
-         return aI.current = eI, () => {
-           eI.close(), aI.current = null
-         }
-       }), [II, LI]), (0, AI.useEffect)((() => {
-         KI <= 0 || SI <= 0 || aI.current.resize(KI, SI)
- ... (13 more removed lines; see GitHub link above)
+     let kV = function(VV) {
+         return VV[VV.Linear = 0] = "Linear", VV[VV.CatmullRomSpline = 1] = "CatmullRomSpline", VV
+       }({}),
+       iV = function(VV) {
+         return VV[VV.NoLoop = 0] = "NoLoop", VV[VV.LoopOnLastFrame = 1] = "LoopOnLastFrame", VV[VV.HoldOnLastFrame = 2] = "HoldOnLastFrame", VV
+       }({});
+     var lV = FV(169),
+       fV = FV(2603);
+ 
+     function KV(VV) {
+       if ("vV" in VV) return AV.createAnimationScript(VV);
+       return new IV(VV).createAnimationScript()
+     }
+     class yV {
+       createAnimationScript(VV) {
+         const {
+ ... (272 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L104-L151` → after: `L314-L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L314-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/320.js#L314-L316) · [Before (L104-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/320.js#L104-L151)

```diff
-       let [eI, AI, XI] = II;
-       return [0, .5, 1].map((II => ({
-         timeFraction: II,
-         rotation: {
-           Da: "catmull-rom-spline",
-           point: [eI, AI, XI + (.5 === II ? LI : 0)]
-         }
-       })))
-     }
- 
-     function KI(II, LI, eI) {
-       return {
-         sa: 3200,
-         loop: !0,
-         Fa: {
-           Root: {
- ... (32 more removed lines; see GitHub link above)
+       return Math.abs(lV.b.computeShortestRotation(VV[0], GV[0])) + Math.abs(lV.b.computeShortestRotation(VV[1], GV[1])) + Math.abs(lV.b.computeShortestRotation(VV[2], GV[2]))
+     }
+     const AV = new yV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   42047: (II, LI, eI) => {
+   42077: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L6-L7)

```diff
-       d: () => XI,
-       g: () => aI
+       settleGuestBackupConflict: () => LV
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L47` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L8-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L8-L34) · [Before (L9-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L9-L47)

```diff
-     const AI = new WeakMap;
- 
-     function XI(II, LI) {
-       return AI.set(II, LI), II
-     }
- 
-     function aI(II) {
-       var LI;
-       return null !== (LI = AI.get(II)) && void 0 !== LI ? LI : null
-     }
-   },
-   42056: (II, LI, eI) => {
-     eI.d(LI, {
-       e: () => SI
-     });
-     let AI = function(II) {
- ... (23 more removed lines; see GitHub link above)
+     var kV = FV(1227),
+       iV = FV(2575),
+       lV = FV(1699),
+       fV = FV(2531),
+       KV = FV(21),
+       yV = FV(2998),
+       IV = FV(1572),
+       dV = FV(1156),
+       XV = FV(1475),
+       MV = FV(3011);
+     async function LV() {
+       try {
+         await fV.d;
+         const GV = await XV.userContextManager.getCurrentUserContext(),
+           FV = dV.c.heldConflict();
+         if (null === FV) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L49-L87` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L36-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L36-L39) · [Before (L49-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L49-L87)

```diff
-       }
-       createLoopMode(II) {
-         switch (II) {
-           case !1:
-             return XI.NoLoop;
-           case !0:
-             return XI.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return XI.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${II}`)
-       }
-       createNodeSkeletonAnimationScript(II) {
-         if (null === II) return null;
-         const LI = {};
-         for (const eI in II) {
- ... (23 more removed lines; see GitHub link above)
+         await async function(VV, GV) {
+           if ("reason" in GV) {
+             var FV;
+             return "hasProgress" === GV.reason && (null === (FV = dV.c.heldConflict()) || void 0 === FV ? void 0 : FV.pageAccountId) !== VV.pageAccountId ? void RV("held", VV) : (await dV.c.settle(), void RV("hasProgress" === GV.reason ? "tX" : GV.reason, VV))
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L89-L230` → after: `L41-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L41-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L41-L56) · [Before (L89-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L89-L230)

```diff
-         }
-         const aI = [];
-         for (let GI = 0; GI < XI.length; GI++) {
-           var KI, SI, fI;
-           const II = XI[GI],
-             LI = null !== (KI = XI[GI - 1]) && void 0 !== KI ? KI : II,
-             AI = null !== (SI = XI[GI + 1]) && void 0 !== SI ? SI : II,
-             uI = null !== (fI = XI[GI + 2]) && void 0 !== fI ? fI : AI;
-           aI.push({
-             ...II,
-             ...eI(LI.post, LI.timeFraction, II.post, II.timeFraction, AI.pre, AI.timeFraction, uI.pre, uI.timeFraction)
-           })
-         }
-         return aI
-       }
-       createAnimationFrameWithoutPrecomputes(II, LI, eI) {
- ... (126 more removed lines; see GitHub link above)
+           if (!jV(await XV.userContextManager.getCurrentUserContext(), VV)) return void RV("held", VV);
+           const {
+             backup: kV
+           } = VV;
+           RV("yielded", VV);
+           const {
+             gameAccountReleased: iV
+           } = GV, lV = await (0, MV.h)(kV, {
+             leftKeepsGameAccount: !iV,
+             gameAccountReleased: iV
+           });
+           if (lV !== kV.accountId) return void console.error(`The app's guest backup gave the device ${kV.accountId}, but it signed in as ${lV}`);
+           (0, yV.d)(await XV.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(FV, kV)
+       } catch (VV) {
+         console.error("Failed to settle the app's guest backup's conflict:", VV)
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L234-L310` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L60-L65) · [Before (L234-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L234-L310)

```diff
-     function uI(II) {
-       return Number.isFinite(II.timeFraction) && yI(II.pre) && yI(II.post)
-     }
- 
-     function yI(II) {
-       return Number.isFinite(II[0]) && Number.isFinite(II[1]) && Number.isFinite(II[2])
-     }
- 
-     function TI(II, LI, eI, AI, XI, aI, KI, SI) {
-       const fI = aI - LI,
-         GI = aI - AI,
-         uI = SI - AI,
-         yI = [null, null, null];
-       for (let TI = 0; TI < yI.length; TI++) yI[TI] = HI(II[TI], eI[TI], XI[TI], KI[TI], fI, uI);
-       return {
-         Oa: GI,
- ... (61 more removed lines; see GitHub link above)
+     function jV(VV, GV) {
+       let {
+         whamm: FV,
+         type: lV
+       } = VV;
+       return FV === GV.pageAccountId && null !== lV && (lV === kV.d.ANONYMOUS || (0, iV.d)(lV)) && !(0, KV.f)(KV.e.get("gameState"))
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L314` → after: `L69-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L69-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/321.js#L69-L79) · [Before (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/321.js#L314)

```diff
-       return Math.abs(aI.d.computeShortestRotation(II[0], LI[0])) + Math.abs(aI.d.computeShortestRotation(II[1], LI[1])) + Math.abs(aI.d.computeShortestRotation(II[2], LI[2]))
+       let {
+         unread: FV,
+         pageAccountId: kV,
+         backup: iV
+       } = GV;
+       (0, lV.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: VV,
+         unread: FV ? "1" : "0",
+         page: kV,
+         backup: iV.accountId
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/322.js#L4-L9) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/322.js#L4-L6)

```diff
-   42067: (II, LI, eI) => {
-     eI.d(LI, {
-       settleGuestBackupConflict: () => HI
+   44111: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       reportLowDroppedToClassic: () => LV,
+       reportShaderPackCouldntRun: () => XV,
+       reportShaderPackFailedInGame: () => MV,
+       reportShaderPackSession: () => jV
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L57` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L11-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/322.js#L11-L21) · [Before (L8-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/322.js#L8-L57)

```diff
-     var AI = eI(1160),
-       XI = eI(2463),
-       aI = eI(1584),
-       KI = eI(2413),
-       SI = eI(26),
-       fI = eI(2907),
-       GI = eI(1451),
-       uI = eI(1088),
-       yI = eI(1374),
-       TI = eI(2928);
-     async function HI() {
-       try {
-         await KI.d;
-         const LI = await yI.userContextManager.getCurrentUserContext(),
-           eI = uI.d.heldConflict();
-         if (null === eI) return;
- ... (34 more removed lines; see GitHub link above)
+     var kV = FV(453),
+       iV = FV(940),
+       lV = FV(2008),
+       fV = FV(2461),
+       KV = FV(2019),
+       yV = FV(42107),
+       IV = FV(1257),
+       dV = FV(42096);
+ 
+     function XV(VV) {
+       (0, fV.reportClientError)("matchmake_failed", VV, kV.o[kV.o.SHADER_PACK])
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L60-L65` → after: `L24-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L24-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/322.js#L24-L39) · [Before (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/322.js#L60-L65)

```diff
-     function vI(II, LI) {
-       let {
-         whamm: eI,
-         type: aI
-       } = II;
-       return eI === LI.pageAccountId && null !== aI && (aI === AI.b.ANONYMOUS || (0, XI.e)(aI)) && !(0, SI.i)(SI.e.get("gameState"))
+     function MV() {
+       XV("shaderPack:failedToCompile"), dV.shaderPackPage.loadActivePreset().then((async VV => {
+         if (null !== VV && void 0 !== VV && VV.presetCopy) {
+           const {
+             turnOffFailedPreset: GV
+           } = await FV.e(198).then((() => FV(10409)));
+           await GV(VV.presetCopy)
+         } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowFailed: VV
+           } = await Promise.resolve().then((() => FV(5860)));
+           VV()
+         }
+       })).catch((VV => {
+         console.error("Failed to turn off the shader pack preset", VV)
+       }))
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L68-L78` → after: `L42-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L42-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/322.js#L42-L68) · [Before (L68-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/322.js#L68-L78)

```diff
-     function cI(II, LI) {
-       let {
-         unread: eI,
-         pageAccountId: AI,
-         backup: XI
-       } = LI;
-       (0, aI.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: II,
-         unread: eI ? "1" : "0",
-         page: AI,
-         backup: XI.accountId
+     function LV() {
+       XV("shaderPack:lowDroppedToClassic"), dV.shaderPackPage.loadActivePreset().then((async VV => {
+         if (null !== VV && void 0 !== VV && VV.presetCopy) {
+           const {
+             turnOffFailedPreset: GV
+           } = await FV.e(198).then((() => FV(10409)));
+           await GV(VV.presetCopy)
+         } else if (null !== VV && void 0 !== VV && VV.fromTestArm) {
+           const {
+             noteShaderPackPresetV2LowDroppedOnGl: VV
+           } = await Promise.resolve().then((() => FV(5860)));
+           VV()
+         }
+       })).catch((VV => {
+         console.error("Failed to turn off the Low WebGL2 dropped", VV)
+       }))
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   44052: (II, LI, eI) => {
+   54041: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6-L9` → after: `L6-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L6-L137) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L6-L9)

```diff
-       reportLowDroppedToClassic: () => HI,
-       reportShaderPackCouldntRun: () => yI,
-       reportShaderPackFailedInGame: () => TI,
-       reportShaderPackSession: () => vI
+       CLASSIC_MAX_PLAYERS: () => UV.c,
+       DOCS_AGENT_PART_CHARS: () => ZG.d,
+       DOCS_LLMS_FULL_TXT_PATH: () => ZG.g,
+       DOCS_LLMS_TXT_PATH: () => ZG.h,
+       DOCS_LLMS_TXT_URL: () => ZG.l,
+       DOCS_SLUG_PATTERN: () => ZG.m,
+       ROOT_LLMS_TXT_PATH: () => ZG.q,
+       allGamemodeSettings: () => kV.d,
+       arcadeModeStaticConfig: () => eV.e,
+       arenaStaticConfig: () => KG,
+       backroomsStaticConfig: () => fG.e,
+       battleBoxStaticConfig: () => XG,
+       bedwarsStaticConfig: () => mV.d,
+       bloxdAggregatorConfig: () => yV.d,
+       bloxdPreprodAggregatorConfig: () => IV.e,
+       bloxdStagingAggregatorConfig: () => dV.e,
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L11-L18` → after: `L139-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L139-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L139-L421) · [Before (L11-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L11-L18)

```diff
-     var AI = eI(707),
-       XI = eI(894),
-       aI = eI(1895),
-       KI = eI(2337),
-       SI = eI(1905),
-       fI = eI(42087),
-       GI = eI(1187),
-       uI = eI(42080);
+     var kV = FV(146),
+       iV = FV(1356),
+       lV = FV(42125),
+       fV = FV(1378),
+       KV = FV(1399),
+       yV = FV(1370),
+       IV = FV(1351),
+       dV = FV(1365),
+       XV = FV(1344),
+       MV = FV(1336),
+       LV = FV(496),
+       jV = FV(525),
+       RV = FV(501),
+       eV = FV(509),
+       gV = FV(511),
+       YV = FV(519),
+ ... (267 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L21-L57` → after: `L424-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L424-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L424-L440) · [Before (L21-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L21-L57)

```diff
-       (0, KI.reportClientError)("matchmake_failed", II, AI.o[AI.o.SHADER_PACK])
-     }
- 
-     function TI() {
-       yI("shaderPack:failedToCompile"), uI.shaderPackPage.loadActivePreset().then((async II => {
-         if (null !== II && void 0 !== II && II.presetCopy) {
-           const {
-             turnOffFailedPreset: LI
-           } = await eI.e(197).then((() => eI(10140)));
-           await LI(II.presetCopy)
-         } else if (null !== II && void 0 !== II && II.fromTestArm) {
-           const {
-             noteShaderPackPresetV2LowFailed: II
-           } = await Promise.resolve().then((() => eI(5715)));
-           II()
-         }
- ... (21 more removed lines; see GitHub link above)
+       return VV.map((VV => `<p>${(0,aG.f)(VV)}</p>`)).join("")
+     }
+ 
+     function CG(VV) {
+       return `<ul>${VV.map((VV=>`<li>${VV}</li>`)).join("")}</ul>`
+     }
+ 
+     function UG(VV) {
+       return CG(VV.map(aG.f))
+     }
+ 
+     function JG(VV, GV) {
+       return CG(VV.similarGames.map((VV => {
+         var FV, iV;
+         const lV = null !== (FV = null === (iV = BG.e[VV]) || void 0 === iV ? void 0 : iV.name) && void 0 !== FV ? FV : GV(kV.d[VV].title);
+         return `<a href="${(0,aG.f)((0,aG.x)(VV))}">${(0,aG.f)(lV)}</a>`
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L60-L70` → after: `L443-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L443-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L443-L458) · [Before (L60-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L60-L70)

```diff
-       var eI;
-       const AI = null === (eI = await uI.shaderPackPage.preload()) || void 0 === eI ? void 0 : eI.listing,
-         KI = (0, fI.e)();
-       AI && null !== KI && await SI.b.reportShaderPackSession(II, {
-         packId: AI.packId,
-         sourceHash: AI.sourceHash,
-         game: (0, aI.e)(LI, XI.E, "other"),
-         playSessionId: KI,
-         visitSessionId: (0, GI.getVisitSessionId)()
-       })
-     }
+       const FV = (0, aG.C)(VV);
+       if (!FV) return null;
+       const kV = await (0, BG.j)(FV),
+         iV = (0, BG.h)(kV),
+         lV = kV.faq.map((VV => {
+           let {
+             question: GV,
+             answer: FV
+           } = VV;
+           return `<h3>${(0,aG.f)(GV)}</h3><p>${(0,aG.f)(FV)}</p>`
+         })).join("");
+       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,aG.f)(kV.name)}</h1><p>${(0,aG.f)(kV.description)}</p></header>`,mG("section",iV.whatIs,DG(kV.whatIs)),mG("section",iV.howToPlay,DG(kV.howToPlay)) … [truncated]
+     }
+     var uG = FV(2131),
+       rG = FV(806),
+       ZG = FV(2128)
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L72` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L460) · [Before (L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L72)

```diff
-   42087: (II, LI, eI) => {
+   42125: (VV, GV, FV) => {
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L74-L77` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L462) · [Before (L74-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L74-L77)

```diff
-       e: () => TI,
-       f: () => uI,
-       h: () => HI,
-       i: () => yI
+       b: () => iV
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L79-L103` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L464) · [Before (L79-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L79-L103)

```diff
-     var AI = eI(441),
-       XI = eI(1091),
-       aI = eI(1194),
-       KI = eI(42);
-     const SI = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       fI = "playSessionGameNameWithVariation",
-       GI = "wasMatchmakePlayer";
- 
-     function uI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j;
-       (0, aI.l)(II, SI)
-     }
- ... (9 more removed lines; see GitHub link above)
+     var kV = FV(146);
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L106-L125` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/323.js#L467-L468) · [Before (L106-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/323.js#L106-L125)

```diff
-       let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KI.j;
-       const eI = (0, aI.e)(LI, SI),
-         uI = function(II) {
-           const LI = II.getItem(fI);
-           return "string" !== typeof LI ? null : LI
-         }(LI),
-         yI = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI.j).getItem(GI)
-         }(LI);
-       let TI;
-       return TI = null !== eI && null !== uI && (0, aI.i)(LI, SI) && function(II, LI, eI) {
-           const XI = (0, AI.Ib)(II),
-             aI = (0, AI.Ib)(LI),
-             KI = (0, AI.Fb)(II),
-             SI = (0, AI.Fb)(LI);
-           return !(XI !== aI || !eI) || XI === aI && KI === SI
- ... (4 more removed lines; see GitHub link above)
+       var GV, FV;
+       return null !== (GV = null === (FV = (0, kV.q)(VV)) || void 0 === FV ? void 0 : FV.defaultListedVariation) && void 0 !== GV ? GV : VV
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L4)

```diff
-   54275: (II, LI, eI) => {
+   44582: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L6-L136` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L6) · [Before (L6-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L6-L136)

```diff
-       CLASSIC_MAX_PLAYERS: () => MI.e,
-       DOCS_AGENT_PART_CHARS: () => iL.b,
-       DOCS_LLMS_FULL_TXT_PATH: () => iL.f,
-       DOCS_LLMS_TXT_PATH: () => iL.i,
-       DOCS_LLMS_TXT_URL: () => iL.k,
-       DOCS_SLUG_PATTERN: () => iL.l,
-       ROOT_LLMS_TXT_PATH: () => iL.o,
-       allGamemodeSettings: () => AI.d,
-       arcadeModeStaticConfig: () => JI.c,
-       arenaStaticConfig: () => SL,
-       backroomsStaticConfig: () => KL.d,
-       battleBoxStaticConfig: () => yL,
-       bedwarsStaticConfig: () => nI.e,
-       bloxdAggregatorConfig: () => fI.b,
-       bloxdPreprodAggregatorConfig: () => GI.c,
-       bloxdStagingAggregatorConfig: () => uI.d,
- ... (115 more removed lines; see GitHub link above)
+       LobbyManageView: () => OG
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L138-L231` → after: `L8-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L8-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L8-L139) · [Before (L138-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L138-L231)

```diff
-     var AI = eI(146),
-       XI = eI(1267),
-       aI = eI(42103),
-       KI = eI(1276),
-       SI = eI(1295),
-       fI = eI(1274),
-       GI = eI(1264),
-       uI = eI(1270),
-       yI = eI(1261),
-       TI = eI(1253),
-       HI = eI(164),
-       vI = eI(190),
-       cI = eI(167),
-       JI = eI(173),
-       BI = eI(182),
-       hI = eI(187),
- ... (78 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(1996),
+       lV = FV(42695),
+       fV = FV(4316),
+       KV = FV(4319),
+       yV = FV(42550),
+       IV = FV(1414),
+       dV = FV.n(IV),
+       XV = FV(1565),
+       MV = FV(39313),
+       LV = FV(1897),
+       jV = FV(1988),
+       RV = FV(1194);
+     var eV = FV(2696),
+       gV = FV(5574),
+       YV = FV(1979),
+ ... (116 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L233-L247` → after: `L141-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L141-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L141-L711) · [Before (L233-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L233-L247)

```diff
-         type: "Arena",
-         title: "Dodge Bow",
-         description: "Runners use speed and cover to survive until the timer ends. Hunters use bows, trying to eliminate all runners before time runs out.",
-         smallPicture: "image-c",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         firebaseConfig: {
-           apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-           projectId: "bloxd-ee1aa",
-           storageBucket: "bloxd-ee1aa.appspot.com",
-           messagingSenderId: "758847442742",
-           appId: "1:758847442742:web:65e726de81c0cd0bf02d97",
-           measurementId: "G-KYV287K7XD"
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
+ 
+     function EV(VV) {
+       var GV, FV, lV, fV;
+       let {
+         name: KV,
+         place: IV,
+         openedIn: dV,
+         isYou: MV,
+         manage: jV,
+         hiddenNames: RV,
+         zIndex: eV
+ ... (555 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L249-L265` → after: `L713-L1274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L713-L1274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L713-L1274) · [Before (L249-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L249-L265)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       yL = {
-         type: "Arena",
-         title: "BattleBox",
-         description: "Battle other teams in rounds!",
-         largePicture: "bloxd_battlebox_thumbnail_large",
-         smallPicture: "bloxd_battlebox_thumbnail_small",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         countdownInformation: {
-           type: "releaseCountdown",
-           previewText: "general:comingSoon",
-           countdownStartTime: new Date("2025-08-13T12:00:00Z"),
- ... (1 more removed lines; see GitHub link above)
+         onBlur: VV => {
+           IV(VV.currentTarget)
+         }
+       })
+     }
+ 
+     function hV(VV) {
+       let {
+         manage: GV
+       } = VV;
+       const {
+         lobbyName: FV,
+         shownLobbyName: kV
+       } = (0, eV.i)("connectedGame");
+       return GV.state.you.canSetVisibility && null !== FV ? (0, BV.jsx)(VG, {
+         manage: GV,
+ ... (546 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L267-L321` → after: `L1276-L1278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1276-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1276-L1278) · [Before (L267-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L267-L321)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: ""
-       },
-       TL = {
-         type: "Simulator",
-         title: "game:petSim",
-         description: "game:petSimDescription",
-         smallPicture: "bloxd_pet_sim_thumbnail_small_1",
-         largePicture: "bloxd_pet_sim_thumbnail_large_1",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
- ... (39 more removed lines; see GitHub link above)
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
```

#### 7. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L323-L360` → after: `L1280-L1282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1280-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1280-L1282) · [Before (L323-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L323-L360)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       JL = {
-         type: "Arena",
-         title: "Capture the Flag",
-         description: "Capture the flag to win! It's that simple!",
-         smallPicture: "bloxd_capture_the_flag_thumbnail_small",
-         largePicture: "bloxd_capture_the_flag_thumbnail_large",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: []
-       },
-       BL = {
- ... (22 more removed lines; see GitHub link above)
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
```

#### 8. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L362-L375` → after: `L1284-L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1284-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1284-L1287) · [Before (L362-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L362-L375)

```diff
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       pL = {
-         type: "Arena",
-         title: "The Pit",
-         description: "Jump in the pit, beat everyone else!",
-         smallPicture: "thePitThumbnail",
-         thumbnailUseLongRatio: !1,
-         badges: [],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L377-L408` → after: `L1289-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1289-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1289-L1467) · [Before (L377-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L377-L408)

```diff
-       zL = {
-         type: "Racing",
-         title: "Rush Racing",
-         description: "Compete against other players in a fast-paced racing game!",
-         smallPicture: "racing_thumbnail_compressed",
-         thumbnailUseLongRatio: !1,
-         badges: [{
-           type: "limitedTimeGame"
-         }],
-         useRejoinLastLobbyButton: !1,
-         additionalMetaTags: [],
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-       },
-       dL = {
-         title: "Prison",
-         type: "Roleplay",
- ... (16 more removed lines; see GitHub link above)
+       eG = 5,
+       gG = (0, kV.memo)((function(VV) {
+         let {
+           page: GV,
+           manage: FV,
+           leaderboard: iV,
+           focusRequest: lV,
+           onFocused: fV,
+           ruleRowsShown: KV
+         } = VV;
+         return "leaderboard" === GV ? (0, BV.jsx)(kV.Suspense, {
+           fallback: (0, BV.jsx)("div", {
+             className: "LobbyManageLoading",
+             children: (0, BV.jsx)(jV.c, {})
+           }),
+           children: iV
+ ... (163 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L410-L416` → after: `L1469-L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1469-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1469-L1604) · [Before (L410-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L410-L416)

```diff
-       wL = eI(2012),
-       mL = eI(6351),
-       UL = eI(6360),
-       sL = eI(2005),
-       WL = eI(5049),
-       FL = eI(1957),
-       lL = eI(2024);
+       iV = FV(2674),
+       lV = FV(2645);
+     const fV = 1e4;
+     let KV = 0;
+ 
+     function yV(VV) {
+       const GV = ++KV;
+       return new Promise((FV => {
+         const KV = GV => {
+             yV(), clearTimeout(IV), !1 === (null === GV || void 0 === GV ? void 0 : GV.ok) && (0, kV.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: VV.type
+             }), FV(GV)
+           },
+           yV = iV.b.subscribe("lobbyManage", (VV => {
+             const FV = function(VV, GV) {
+ ... (120 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L419` → after: `L1607-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1607-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1607-L1618) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L419)

```diff
-       return `<${II}><h2>${(0,FL.d)(LI)}</h2>${eI}</${II}>`
+       const kV = new Set([...VV.here, ...VV.away, ...VV.banned]),
+         iV = lV(GV, FV),
+         fV = GV => {
+           const FV = iV[GV].filter((VV => !kV.has(VV)));
+           for (const VV of FV) kV.add(VV);
+           return [...VV[GV], ...FV]
+         };
+       return {
+         here: fV("here"),
+         away: fV("away"),
+         banned: fV("banned")
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L423` → after: `L1650-L1725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1650-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1650-L1725) · [Before (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L423)

```diff
-       return II.map((II => `<p>${(0,FL.d)(II)}</p>`)).join("")
+       const GV = VV.can.roles.filter((GV => "none" !== GV || "none" !== VV.role));
+       return GV.some((GV => GV !== VV.role)) ? GV : []
+     }
+ 
+     function dV(VV, GV) {
+       if ("banned" === VV.section) return {
+         ...yV,
+         unban: !0
+       };
+       if ("gone" === VV.section) return yV;
+       const {
+         player: FV
+       } = VV, kV = "here" === VV.section, iV = IV(FV), lV = kV && GV && null !== FV.gamemode && FV.can.gamemode;
+       return {
+         gamemode: lV,
+         roles: iV,
+ ... (60 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L427` → after: `L1735-L1822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1735-L1822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1735-L1822) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L427)

```diff
-       return `<ul>${II.map((II=>`<li>${II}</li>`)).join("")}</ul>`
+       let {
+         pages: GV,
+         bodyRef: FV,
+         innerRef: iV,
+         tabsRef: lV,
+         mountedCount: fV,
+         lastMounted: KV,
+         placeFocused: yV
+       } = VV;
+       const IV = (0, kV.useRef)(new Map),
+         [dV, XV] = (0, kV.useState)(null),
+         MV = (0, kV.useRef)(dV),
+         LV = (0, kV.useRef)(0),
+         [jV, RV] = (0, kV.useState)(GV[0]),
+         eV = null !== dV && void 0 !== dV ? dV : GV.includes(jV) ? jV : GV[0],
+         gV = (0, kV.useRef)(yV);
+ ... (72 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L430-L431` → after: `L1838-L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1838) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1838-L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1838-L1896) · [Before (L430-L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L430-L431)

```diff
-     function ML(II) {
-       return OL(II.map(FL.d))
+     function XV(VV) {
+       let {
+         label: GV,
+         icon: FV,
+         placeholder: iV,
+         onSubmit: XV
+       } = VV;
+       const MV = (0, kV.useRef)(null),
+         [LV, jV] = (0, kV.useState)(""),
+         [RV, eV] = (0, kV.useState)("Enter"),
+         [gV, YV] = (0, kV.useState)(null);
+       (0, kV.useEffect)((() => {
+         if ("Success" !== RV && "Error" !== RV) return;
+         const VV = setTimeout((() => {
+           "Success" === RV && MV.current && (MV.current.value = "", jV("")), eV("Enter")
+         }), "Success" === RV ? 1e3 : 4e3);
+ ... (43 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L434-L439` → after: `L1917-L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1917-L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1917-L1968) · [Before (L434-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L434-L439)

```diff
-     function NL(II, LI) {
-       return OL(II.similarGames.map((II => {
-         var eI, XI;
-         const aI = null !== (eI = null === (XI = lL.c[II]) || void 0 === XI ? void 0 : XI.name) && void 0 !== eI ? eI : LI(AI.d[II].title);
-         return `<a href="${(0,FL.d)((0,FL.u)(II))}">${(0,FL.d)(aI)}</a>`
-       })))
+     function XV(VV) {
+       let {
+         visibility: GV,
+         onPick: FV
+       } = VV;
+       const {
+         t: iV
+       } = (0, fV.D)(), XV = (0, kV.useRef)([]);
+       return (0, yV.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": iV("worldSocial:whoCanJoin"),
+         children: dV.map(((VV, kV) => {
+           const fV = VV === GV;
+           return (0, yV.jsxs)("button", {
+             ref: VV => {
+ ... (36 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L441-L453` → after: `L1970-L2017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L1970-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L1970-L2017) · [Before (L441-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L441-L453)

```diff
-     async function ZL(II, LI) {
-       const eI = (0, FL.z)(II);
-       if (!eI) return null;
-       const AI = await (0, lL.h)(eI),
-         XI = (0, lL.f)(AI),
-         aI = AI.faq.map((II => {
-           let {
-             question: LI,
-             answer: eI
-           } = II;
-           return `<h3>${(0,FL.d)(LI)}</h3><p>${(0,FL.d)(eI)}</p>`
-         })).join("");
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,FL.d)(AI.name)}</h1><p>${(0,FL.d)(AI.description)}</p></header>`,nL("section",XI.whatIs,DL(AI.whatIs)),nL("section",XI.howToPlay,DL(AI.howToPlay)) … [truncated]
+   },
+   42441: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => KV
+     });
+     var kV = FV(1565),
+       iV = FV(5431),
+       lV = FV(6816),
+       fV = FV(1444);
+ 
+     function KV(VV) {
+       let {
+         PX: GV,
+         children: FV,
+         ...KV
+       } = VV;
+ ... (32 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L459` → after: `L2020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R2020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L2020) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L459)

```diff
-   42103: (II, LI, eI) => {
+   42426: (VV, GV, FV) => {
```

#### 18. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L461` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L2022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L2022) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L461)

```diff
-       e: () => XI
+       d: () => YV
```

#### 19. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L463` → after: `L2024-L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R2024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L2024-L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L2024-L2038) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L463)

```diff
-     var AI = eI(146);
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(2235),
+       yV = FV(116),
+       IV = FV(21),
+       dV = FV(1996),
+       XV = FV(5488),
+       MV = FV(6719),
+       LV = FV(39135),
+       jV = FV(1979),
+       RV = FV(1897),
+       eV = FV(1649),
+       gV = FV(1444);
```

#### 20. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L467` → after: `L2264-L2459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R2264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L2264-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/324.js#L2264-L2459) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/324.js#L467)

```diff
-       return null !== (LI = null === (eI = (0, AI.s)(II)) || void 0 === eI ? void 0 : eI.defaultListedVariation) && void 0 !== LI ? LI : II
+       return null !== (VV = null === (GV = fV.userContextManager.peekCurrentUserContextOwner()) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
+     }
+ 
+     function LV(VV) {
+       const [GV] = (0, kV.useState)((() => function(VV) {
+         var GV;
+         const FV = null !== (GV = IV.get(VV)) && void 0 !== GV ? GV : null;
+         return null !== FV && void 0 !== FV && FV.answer && "error" in FV.answer ? null : FV
+       }(VV))), [FV] = (0, kV.useState)((() => function(VV, GV) {
+         if (null !== GV && void 0 !== GV && GV.answer && "settings" in GV.answer) return {
+           settings: GV.answer.settings,
+           cached: !1
+         };
+         const FV = function(VV) {
+           var GV;
+           if (!VV) return null;
+ ... (180 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L4)

```diff
-   44513: (II, LI, eI) => {
+   43299: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L6)

```diff
-       LobbyManageView: () => dL
+       default: () => sV
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L1732` → after: `L8-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L8-L66) · [Before (L8-L1732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L8-L1732)

```diff
-     var AI = eI(73),
-       XI = eI(1887),
-       aI = eI(42712),
-       KI = eI(4146),
-       SI = eI(4150),
-       fI = eI(42553),
-       GI = eI(1309),
-       uI = eI.n(GI),
-       yI = eI(1438),
-       TI = eI(39236),
-       HI = eI(1771),
-       vI = eI(1864),
-       cI = eI(1119);
-     var JI = eI(2593),
-       BI = eI(5416),
-       hI = eI(1853),
- ... (1709 more removed lines; see GitHub link above)
+     FV(9583);
+     var kV = FV(76),
+       iV = FV(43308),
+       lV = FV(43590),
+       fV = FV(43685),
+       KV = FV(43714),
+       yV = FV(43717),
+       IV = FV(43786),
+       dV = FV(43793),
+       XV = FV(43799),
+       MV = FV(43827),
+       LV = (FV(43832), FV(786)),
+       jV = FV(948),
+       RV = FV(1565),
+       eV = FV(21),
+       gV = FV(5753),
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1736-L1742` → after: `L70-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R70) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L70-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L70-L80) · [Before (L1736-L1742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1736-L1742)

```diff
-         pages: LI,
-         bodyRef: eI,
-         innerRef: XI,
-         tabsRef: aI,
-         mountedCount: KI,
-         lastMounted: SI,
-         placeFocused: fI
+         heatmap: GV,
+         scale: FV,
+         fullyOpaqueFrom: CV,
+         bounds: rV,
+         fitBounds: ZV,
+         schematic: WV,
+         controls: vV,
+         onStepTime: SV,
+         onShowAllTime: PV,
+         onTogglePlaying: HV,
+         getReadout: xV = null
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1744-L1785` → after: `L82-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L82-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L82-L192) · [Before (L1744-L1785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1744-L1785)

```diff
-       const GI = (0, AI.useRef)(new Map),
-         [uI, yI] = (0, AI.useState)(null),
-         TI = (0, AI.useRef)(uI),
-         HI = (0, AI.useRef)(0),
-         [vI, cI] = (0, AI.useState)(LI[0]),
-         JI = null !== uI && void 0 !== uI ? uI : LI.includes(vI) ? vI : LI[0],
-         BI = (0, AI.useRef)(fI);
-       BI.current = fI;
-       const hI = II => {
-           TI.current = II, yI(II)
-         },
-         pI = II => {
-           var LI;
-           const AI = eI.current,
-             XI = GI.current.get(II);
-           void 0 !== XI && (!0 !== (null === (LI = BI.current) || void 0 === LI ? void 0 : LI.call(BI, XI)) && (null === XI.previousElementSibling ? AI.scrollTop = 0 : XI.scrollIntoView({
- ... (26 more removed lines; see GitHub link above)
+       const {
+         t: sV
+       } = (0, RV.D)(), {
+         clientEscMenuOptions: lG
+       } = (0, eV.l)(["clientEscMenuOptions"]), yG = (0, kV.useRef)(null), IG = (0, kV.useRef)(null), dG = (0, kV.useRef)(null), XG = (0, gV.d)(yG), [MG, LG] = (0, kV.useState)(!1), [jG, RG] = (0, kV.useState)(!1), [eG, gG] = (0, kV.useState)(!0), YG = (0, kV.useRef)(!1), [wG, oG] … [truncated]
+       BG[0] === aG[0] && BG[1] === aG[1] && BG[2] === aG[2] || (mG(aG), null !== cG && pG({
+         ...cG,
+         position: fG(cG.position, fG(BG, KG(aG, -1)))
+       }));
+       const DG = (0, kV.useMemo)((() => function(VV) {
+           return [VV.max[0] - VV.min[0] + 1, VV.max[1] - VV.min[1] + 1, VV.max[2] - VV.min[2] + 1]
+         }(rV)), [rV]),
+         CG = (0, kV.useMemo)((() => function(VV, GV) {
+           const FV = [],
+             kV = [];
+           for (const [iV, lV] of Object.entries(VV.frequencies)) {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1787-L1791` → after: `L194-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L194-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L194-L249) · [Before (L1787-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1787-L1791)

```diff
-         null !== II && (null === SI || LI.indexOf(SI) < LI.indexOf(II)) && pI(II)
-       }), [KI]), (0, AI.useEffect)((() => {
-         const II = new ResizeObserver(zI);
-         return II.observe(eI.current), II.observe(XI.current), () => {
-           II.disconnect()
+         if (!VV) return;
+         let GV;
+         try {
+           GV = function(VV, GV) {
+             const FV = new iV.d(VV, !0, {
+                 stencil: !1
+               }, !0),
+               kV = new lV.c(FV),
+               [LV, jV, RV] = oV.Q;
+             kV.clearColor = new IV.c(LV / 255, jV / 255, RV / 255, 1);
+             const eV = new fV.e("Heatmap3DCamera", dV.c.Zero(), kV);
+             eV.fov = GV, eV.minZ = .05;
+             const gV = new KV.d("Heatmap3DLight", new dV.c(.4, 1, -.6), kV);
+             gV.diffuse = IV.b.White(), gV.groundColor = IV.b.Black(), gV.specular = IV.b.Black();
+             const YV = new yV.b("Heatmap3DCellMaterial", kV);
+             YV.diffuseColor = new IV.b(.4, .4, .4), YV.emissiveColor = new IV.b(.62, .62, .62), YV.specularColor = IV.b.Black();
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1793-L1810` → after: `L251-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L251-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L251-L261) · [Before (L1793-L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1793-L1810)

```diff
-       }), []);
-       const wI = (0, AI.useRef)(new Map);
-       return {
-         lit: JI,
-         held: uI,
-         jumpTo: II => {
-           hI(II), pI(II)
-         },
-         placeHeld: zI,
-         sectionRef: II => {
-           let LI = wI.current.get(II);
-           return void 0 === LI && (LI = LI => {
-             LI ? GI.current.set(II, LI) : GI.current.delete(II)
-           }, wI.current.set(II, LI)), LI
-         },
-         scrollerProps: {
- ... (2 more removed lines; see GitHub link above)
+         return dG.current = GV, GV.engine.runRenderLoop((() => {
+           const VV = GV.camera;
+           VV.fov !== GV.targetFieldOfView && (VV.fov += (GV.targetFieldOfView - VV.fov) * (VV.fov > GV.targetFieldOfView ? .3 : .2), Math.abs(GV.targetFieldOfView - VV.fov) < 5e-4 && (VV.fov = GV.targetFieldOfView), GV.needsRender = !0), GV.needsRender && (GV.OF.render(), GV.need … [truncated]
+         })), () => {
+           dG.current = null, GV.engine.dispose()
+         }
+       }), []), (0, kV.useEffect)((() => {
+         const VV = IG.current;
+         if (!VV) return;
+         const GV = () => {
+             YG.current = !1, RG(document.pointerLockElement === VV)
```

#### 8. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1812-L1814` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L263-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L263-L264) · [Before (L1812-L1814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1812-L1814)

```diff
-           onClick: II => {
-             var LI;
-             null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
+           FV = () => {
+             YG.current && (YG.current = !1, gG(!1))
```

#### 9. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1816-L1855` → after: `L266-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L266-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L266-L280) · [Before (L1816-L1855)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1816-L1855)

```diff
-           onFocus: II => {
-             var LI;
-             const eI = null === TI.current ? null : GI.current.get(TI.current);
-             !eI || eI.contains(II.target) || null !== (LI = aI.current) && void 0 !== LI && LI.contains(II.target) || CI()
-           }
-         }
-       }
-     }
-   },
-   42467: (II, LI, eI) => {
-     eI.d(LI, {
-       d: () => yI
-     });
-     var AI = eI(73),
-       XI = eI(1309),
-       aI = eI.n(XI),
- ... (24 more removed lines; see GitHub link above)
+           kV = GV => {
+             const FV = !ZG.current.canLock && document.activeElement === VV && 0 !== (1 & GV.buttons);
+             if (document.pointerLockElement !== VV && !FV) return;
+             const kV = ZG.current.mouseSensitivity * qV.f;
+             pG((VV => function(VV, GV, FV) {
+               const kV = 2 * Math.PI;
+               return {
+                 ...VV,
+                 heading: ((VV.heading + GV) % kV + kV) % kV,
+                 pitch: Math.max(-uV, Math.min(uV, VV.pitch + FV))
+               }
+             }(null !== VV && void 0 !== VV ? VV : ZG.current.fittedView, GV.movementX * kV, GV.movementY * kV)))
+           };
+         return document.addEventListener("pointerlockchange", GV), document.addEventListener("pointerlockerror", FV), document.addEventListener("pointermove", kV), () => {
+           document.removeEventListener("pointerlockchange", GV), document.removeEventListener("pointerlockerror", FV), document.removeEventListener("pointermove", kV), document.pointerLockElement === VV && (0, tV.e)()
```

#### 10. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1857-L1863` → after: `L282-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L282-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L282-L350) · [Before (L1857-L1863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1857-L1863)

```diff
-       }), [cI]);
-       const pI = () => {
-         const II = HI.trim();
-         "" !== II && "Enter" === cI && (JI("Loading"), yI(II).then((II => {
-           TI.current && ("error" in II ? null === II.error ? JI("Enter") : (hI(II.error), JI("Error")) : JI("Success"))
-         })))
-       };
+       }), []), (0, kV.useEffect)((() => {
+         const VV = dG.current;
+         null !== VV && 0 !== XG.width && 0 !== XG.height && (VV.engine.resize(), VV.needsRender = !0)
+       }), [XG.width, XG.height]), (0, kV.useEffect)((() => {
+         const VV = dG.current;
+         null !== VV && (VV.targetFieldOfView = UG * (tG ? cV : 1))
+       }), [UG, tG]), (0, kV.useEffect)((() => {
+         const VV = dG.current;
+         null !== VV && function(VV, GV, FV, kV) {
+           const iV = [],
+             lV = [],
+             fV = [],
+             KV = [];
+           for (let yV = 0; yV < GV.count; yV++) {
+             const VV = GV.values[yV],
+               IV = (0, oV.x)(VV, FV, kV);
+ ... (53 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1865-L1873` → after: `L352-L434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L352-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L352-L434) · [Before (L1865-L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1865-L1873)

```diff
-         className: "PlayerNameField",
-         onKeyDown: II => {
-           II.target === TI.current && "Escape" !== II.key && II.stopPropagation()
-         },
-         children: [(0, uI.jsxs)("div", {
-           className: aI()("AddFriendBodyOverlay", `AddFriendBodyOverlay${cI}`),
-           children: ["Loading" === cI && (0, uI.jsx)(fI.e, {}), "Success" === cI && (0, uI.jsx)(GI.d, {
-             name: "check"
-           }), "Error" === cI && BI]
+         className: "StudioHeatmapMap StudioHeatmap3D",
+         ref: yG,
+         children: [(0, AV.jsx)("canvas", {
+           className: "StudioHeatmapMapCanvas",
+           ref: IG,
+           style: {
+             width: `${XG.width}px`,
+             height: `${XG.height}px`
+           },
+           tabIndex: 0,
+           "aria-label": sV("3D heatmap"),
+           onClick: () => {
+             const VV = IG.current;
+             if (null === VV) return;
+             if (VV.focus({
+                 preventScroll: !0
+ ... (67 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1875-L1884` → after: `L436-L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L436-L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L436-L440) · [Before (L1875-L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1875-L1884)

```diff
-           className: "PlayerSearch",
-           children: [(0, uI.jsx)(KI.c, {
-             className: "PlayerSearchInput",
-             domRef: TI,
-             maxLength: 32,
-             placeholderText: XI,
-             ariaLabel: XI,
-             stopPropagation: !1,
-             onValueChange: II => {
-               vI(II)
+           className: "StudioHeatmapMapControls",
+           children: [vV, (0, AV.jsx)(YV.W, {
+             active: null === cG,
+             onClick: () => {
+               pG(null)
```

#### 13. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1886-L1893` → after: `L442-L444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L442-L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L442-L444) · [Before (L1886-L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1886-L1893)

```diff
-             onEnter: pI
-           }), (0, uI.jsxs)(SI.f, {
-             className: "PlayerSearchInputButton SmallTextLight",
-             disabled: "Enter" !== cI || "" === HI.trim(),
-             onClick: pI,
-             children: [(0, uI.jsx)(GI.d, {
-               name: eI
-             }), " ", LI]
+             children: (0, AV.jsx)(wV.e, {
+               name: "eye"
+             })
```

#### 14. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1919-L1920` → after: `L452-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L452-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L452-L456) · [Before (L1919-L1920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1919-L1920)

```diff
-         visibility: LI,
-         onPick: eI
+         heading: GV,
+         pitch: FV,
+         onViewFrom: iV,
+         onTurn: lV,
+         onFlip: fV
```

#### 15. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1924-L1954` → after: `L460-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L460-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L460-L530) · [Before (L1924-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1924-L1954)

```diff
-       } = (0, KI.C)(), yI = (0, AI.useRef)([]);
-       return (0, fI.jsx)("div", {
-         className: "WorldSocialTiles",
-         role: "group",
-         "aria-label": XI("worldSocial:whoCanJoin"),
-         children: uI.map(((II, AI) => {
-           const KI = II === LI;
-           return (0, fI.jsxs)("button", {
-             ref: II => {
-               yI.current[AI] = II
-             },
-             type: "button",
-             className: aI()("WorldSocialTile", {
-               WorldSocialTileSelected: KI
-             }),
-             "aria-pressed": KI,
- ... (15 more removed lines; see GitHub link above)
+       } = (0, RV.D)(), yV = (0, kV.useRef)(null), IV = VG({
+         heading: GV,
+         pitch: FV
+       }), dV = GG(GV), XV = IG(IV, dV), MV = SV + PV + 2, LV = vV.flatMap((VV => [1, -1].map((GV => {
+         const FV = KG(VV.direction, GV);
+         return {
+           ...VV,
+           sign: GV,
+           direction: FV,
+           endX: MV + yG(FV, dV) * SV,
+           endY: MV - yG(FV, XV) * SV,
+           depth: yG(FV, IV)
+         }
+       })))).sort(((VV, GV) => GV.depth - VV.depth));
+       return (0, AV.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+ ... (55 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1956-L1964` → after: `L532-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L532-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L532-L541) · [Before (L1956-L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1956-L1964)

```diff
-             }), (0, fI.jsxs)("span", {
-               className: "WorldSocialTileText",
-               children: [(0, fI.jsx)("span", {
-                 className: "WorldSocialTileTitle",
-                 children: XI(`worldSocial:${II}`)
-               }), (0, fI.jsx)("span", {
-                 className: "WorldSocialTileDescription",
-                 children: XI(`worldSocial:${II}Description`)
-               })]
+             }), FV && (0, AV.jsx)("text", {
+               pointerEvents: "none",
+               x: VV.endX,
+               y: VV.endY,
+               fill: "#151515",
+               fontSize: 9,
+               fontWeight: "bold",
+               textAnchor: "middle",
+               dominantBaseline: "central",
+               children: VV.name
```

#### 17. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1966-L1967` → after: `L543-L555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L543-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L543-L555) · [Before (L1966-L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1966-L1967)

```diff
-           }, II)
-         }))
+           }, `${FV?"+":"-"}${VV.name}`)
+         })), (0, AV.jsx)("circle", {
+           className: "StudioHeatmap3DGizmoEnd",
+           "data-middle": !0,
+           cx: MV,
+           cy: MV,
+           r: HV,
+           fill: "#d0d0d0",
+           fillOpacity: .85,
+           children: (0, AV.jsx)("title", {
+             children: KV("View from the opposite side")
+           })
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1981-L1985` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L560) · [Before (L1981-L1985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1981-L1985)

```diff
-       let {
-         gy: LI,
-         children: eI,
-         ...SI
-       } = II;
+       var GV, FV, kV;
```

#### 19. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L1987-L2017` → after: `L562-L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L562-L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L562-L593) · [Before (L1987-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L1987-L2017)

```diff
-         t: fI
-       } = (0, AI.C)();
-       return (0, KI.jsx)("div", {
-         className: "WhitelistTickRow",
-         onClick: () => {
-           LI.onChange(!LI.on)
-         },
-         children: (0, KI.jsx)(XI.c, {
-           ...SI,
-           opensProfileCard: !1,
-           children: (0, KI.jsxs)("div", {
-             className: "WhitelistTickRowActions",
-             onClick: II => {
-               II.stopPropagation()
-             },
-             children: [eI, (0, KI.jsx)("label", {
- ... (15 more removed lines; see GitHub link above)
+         chunkGridOrigin: iV,
+         camera: lV
+       } = VV;
+       if (null === iV) return;
+       const fV = [lV.position.x, lV.position.y, lV.position.z],
+         KV = [0, 2].map((VV => Math.floor((fV[VV] + iV[VV]) / jV.h.UX))),
+         yV = VV.chunkGridCentre;
+       if (null !== yV && yV.every(((VV, GV) => VV === KV[GV]))) return;
+       const XV = null === (GV = null === (FV = VV.chunkGrid) || void 0 === FV ? void 0 : FV.isVisible) || void 0 === GV || GV;
+       null === (kV = VV.chunkGrid) || void 0 === kV || kV.dispose();
+       const [LV, RV] = [0, 2].map(((VV, GV) => {
+         const FV = [];
+         for (let kV = KV[GV] - UV; kV <= KV[GV] + UV + 1; kV++) FV.push(kV * jV.h.UX - iV[VV]);
+         return FV
+       })), eV = -iV[1], gV = [];
+       for (const IV of RV) gV.push([new dV.c(LV[0], eV, IV), new dV.c(LV[LV.length - 1], eV, IV)]);
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2048-L2125` → after: `L598-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L598-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L598-L616) · [Before (L2048-L2125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2048-L2125)

```diff
-         t: pI
-       } = (0, KI.C)(), {
-         isTouchScreen: zI
-       } = (0, GI.n)(["isTouchScreen"]), [dI] = (0, AI.useState)(zI), CI = fI.featureFlags.canUseInviteLinks || (0, yI.d)(), wI = (0, HI.i)(CI && null === eI), [mI, UI] = (0, yI.i)(), sI = (0, AI.useRef)(null);
-       if (null !== eI) return (0, BI.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, BI.jsx)(cI.d, {
-           name: "lock"
-         }), (0, BI.jsx)("span", {
-           children: eI
-         })]
-       });
-       const WI = CI ? wI : LI,
-         FI = dI && CI && (0, yI.e)(),
-         lI = II => {
-           null !== WI && (0, yI.g)(WI, {
- ... (62 more removed lines; see GitHub link above)
+         camera: GV,
+         translucent: FV
+       } = VV, kV = [GV.position.x, GV.position.y, GV.position.z], iV = VV.translucentSortedFrom;
+       if (null !== iV && Math.hypot(kV[0] - iV[0], kV[1] - iV[1], kV[2] - iV[2]) < CV) return;
+       VV.translucentSortedFrom = kV;
+       const lV = new Float64Array(FV.count),
+         fV = new Uint32Array(FV.count);
+       for (let IV = 0; IV < FV.count; IV++) {
+         const VV = FV.uC[3 * IV] - kV[0],
+           GV = FV.uC[3 * IV + 1] - kV[1],
+           iV = FV.uC[3 * IV + 2] - kV[2];
+         lV[IV] = VV * VV + GV * GV + iV * iV, fV[IV] = IV
+       }
+       fV.sort(((VV, GV) => lV[GV] - lV[VV]));
+       const KV = new Float32Array(3 * FV.count),
+         yV = new Float32Array(4 * FV.count);
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2144-L2154` → after: `L620-L624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L620-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L620-L624) · [Before (L2144-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2144-L2154)

```diff
-       var eI;
-       return {
-         isError: !1,
-         name: II,
-         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
-         cosmetics: null !== LI && void 0 !== LI ? LI : {},
-         nameColour: null !== (eI = null === LI || void 0 === LI ? void 0 : LI.nameColour) && void 0 !== eI ? eI : AI.c,
-         location: {
-           status: "offline"
-         }
-       }
+       const FV = (FV, kV, iV) => new dV.c(0 === FV ? VV[0] : GV[0], 0 === kV ? VV[1] : GV[1], 0 === iV ? VV[2] : GV[2]),
+         kV = [];
+       for (const iV of [0, 1])
+         for (const VV of [0, 1]) kV.push([FV(0, iV, VV), FV(1, iV, VV)], [FV(iV, 0, VV), FV(iV, 1, VV)], [FV(iV, VV, 0), FV(iV, VV, 1)]);
+       return kV
```

#### 22. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2158-L2200` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L628) · [Before (L2158-L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2158-L2200)

```diff
-       let {
-         player: LI,
-         isFriend: eI = !1,
-         status: AI,
-         showLocation: fI = void 0 === AI,
-         gy: yI,
-         onSendFriendRequest: TI,
-         actions: HI,
-         zIndex: vI
-       } = II;
-       const {
-         t: cI
-       } = (0, XI.C)();
-       let JI = AI;
-       null !== yI && void 0 !== yI && yI.on && (JI = (0, uI.jsxs)(uI.Fragment, {
-         children: [null !== AI && void 0 !== AI ? AI : (0, uI.jsx)(SI.d, {
- ... (27 more removed lines; see GitHub link above)
+       return [Math.sin(VV.heading) * Math.cos(VV.pitch), -Math.sin(VV.pitch), Math.cos(VV.heading) * Math.cos(VV.pitch)]
```

#### 23. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2204-L2230` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L632) · [Before (L2204-L2230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2204-L2230)

```diff
-       let {
-         row: LI,
-         gy: eI,
-         canInvite: AI,
-         pending: aI,
-         invited: KI,
-         onInvite: SI,
-         zIndex: GI
-       } = II;
-       const {
-         t: yI
-       } = (0, XI.C)(), HI = "online" === LI.place ? fI.f : fI.g;
-       return (0, uI.jsx)(TI, {
-         player: LI.friend,
-         isFriend: !0,
-         status: "here" === LI.place ? yI("worldSocial:inThisWorld") : void 0,
- ... (11 more removed lines; see GitHub link above)
+       return [Math.cos(VV), 0, -Math.sin(VV)]
```

#### 24. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2245-L2249` → after: `L635-L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L635-L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L635-L638) · [Before (L2245-L2249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2245-L2249)

```diff
-     function fI(II) {
-       const LI = {
-         lobbyName: II,
-         answer: null,
-         response: XI.e.getSocialSettings(II)
+     function FG(VV, GV, FV) {
+       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: rV,
+         pitch: ZV
```

#### 25. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2251-L2253` → after: `L640-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L640-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L640-L658) · [Before (L2251-L2253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2251-L2253)

```diff
-       return LI.response.then((II => {
-         LI.answer = II
-       })), LI
+       const iV = [VV.max[0] - VV.min[0], VV.max[1] - VV.min[1], VV.max[2] - VV.min[2]],
+         lV = VG(kV),
+         fV = GG(kV.heading),
+         KV = IG(lV, fV),
+         yV = Math.tan(FV / 2),
+         IV = yV * GV;
+       let dV = 1;
+       for (const XV of [-iV[0] / 2, iV[0] / 2])
+         for (const VV of [-iV[1] / 2, iV[1] / 2])
+           for (const GV of [-iV[2] / 2, iV[2] / 2]) {
+             const FV = [XV, VV, GV],
+               kV = yG(FV, lV);
+             dV = Math.max(dV, Math.abs(yG(FV, fV)) / IV - kV, Math.abs(yG(FV, KV)) / yV - kV)
+           }
+       return {
+         position: fG([VV.min[0] + iV[0] / 2, VV.min[1] + iV[1] / 2, VV.min[2] + iV[2] / 2], KG(lV, -dV * WV)),
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2257-L2258` → after: `L661-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L661-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L661-L670) · [Before (L2257-L2258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2257-L2258)

```diff
-     function uI(II) {
-       GI.set(II.lobbyName, II)
+     function kG(VV, GV, FV) {
+       const kV = lG(VV),
+         iV = lG(FV),
+         lV = fG(VV.position, KG(GV, -1)),
+         fV = [0, 1, 2].reduce(((VV, GV) => fG(VV, KG(iV[GV], yG(lV, kV[GV])))), [0, 0, 0]);
+       return {
+         position: fG(GV, fV),
+         heading: FV.heading,
+         pitch: FV.pitch
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2262-L2264` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L673-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L673-L674) · [Before (L2262-L2264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2262-L2264)

```diff
-     function TI() {
-       var II, LI;
-       return null !== (II = null === (LI = KI.userContextManager.peekCurrentUserContextOwner()) || void 0 === LI ? void 0 : LI.whamm) && void 0 !== II ? II : null
+     function iG(VV) {
+       return KG(fG(VV.min, VV.max), .5)
```

#### 28. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2268-L2363` → after: `L678-L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L678-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L678-L696) · [Before (L2268-L2363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2268-L2363)

```diff
-       const [LI] = (0, AI.useState)((() => function(II) {
-         var LI;
-         const eI = null !== (LI = GI.get(II)) && void 0 !== LI ? LI : null;
-         return null !== eI && void 0 !== eI && eI.answer && "error" in eI.answer ? null : eI
-       }(II))), [eI] = (0, AI.useState)((() => function(II, LI) {
-         if (null !== LI && void 0 !== LI && LI.answer && "settings" in LI.answer) return {
-           settings: LI.answer.settings,
-           cached: !1
-         };
-         const eI = function(II) {
-           var LI;
-           if (!II) return null;
-           const eI = "owner" === II.you.role || "coOwner" === II.you.role;
-           return {
-             visibility: II.visibility,
-             canManage: eI,
- ... (80 more removed lines; see GitHub link above)
+       const GV = VG(VV),
+         FV = GG(VV.heading);
+       return [GV, FV, IG(GV, FV)]
+     }
+ 
+     function fG(VV, GV) {
+       return [VV[0] + GV[0], VV[1] + GV[1], VV[2] + GV[2]]
+     }
+ 
+     function KG(VV, GV) {
+       return [VV[0] * GV, VV[1] * GV, VV[2] * GV]
+     }
+ 
+     function yG(VV, GV) {
+       return VV[0] * GV[0] + VV[1] * GV[1] + VV[2] * GV[2]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2366` → after: `L699-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L699-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L699-L716) · [Before (L2366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2366)

```diff
-   42437: (II, LI, eI) => {
+   42383: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => kV,
+       f: () => iV,
+       h: () => MV,
+       j: () => XV,
+       l: () => KV,
+       m: () => jV,
+       n: () => RV,
+       p: () => IV,
+       t: () => yV,
+       x: () => dV
+     });
+     const kV = Math.PI / 2 - .001,
+       iV = .0066 * Math.PI / 180,
+       lV = 2 * Math.PI,
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2368-L2371` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L718) · [Before (L2368-L2371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2368-L2371)

```diff
-       const eI = LI.toLowerCase();
-       for (const AI of II)
-         if (AI.toLowerCase() === eI) return !0;
-       return !1
+       GV.heading = VV.heading, GV.pitch = VV.pitch
```

#### 31. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2374-L2388` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L721-L723) · [Before (L2374-L2388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2374-L2388)

```diff
-     function XI(II, LI, eI) {
-       const XI = [],
-         aI = [],
-         KI = [];
-       for (const SI of II) !SI.isError && SI.name && ("inGame" === SI.location.status && SI.location.inLobbyName === LI || AI(eI, SI.name) ? aI.push({
-         friend: SI,
-         place: "here"
-       }) : "offline" === SI.location.status ? KI.push({
-         friend: SI,
-         place: "offline"
-       }) : XI.push({
-         friend: SI,
-         place: "online"
-       }));
-       return [...XI, ...aI, ...KI]
+     function yV(VV, GV) {
+       const FV = GV - VV;
+       return FV - lV * Math.floor((FV + Math.PI) / lV)
```

#### 32. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2391-L2395` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L726-L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L726-L729) · [Before (L2391-L2395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2391-L2395)

```diff
-     function aI(II, LI, eI) {
-       const XI = [],
-         aI = II.flatMap((II => "here" === II.place ? [II.friend.name] : []));
-       for (const KI of [...aI, ...LI]) AI(XI, KI) || AI(eI, KI) || XI.push(KI);
-       return XI
+     function IV(VV) {
+       if (!Number.isFinite(VV)) return VV;
+       const GV = VV - lV * Math.floor(VV / lV);
+       return GV < lV ? GV : 0
```

#### 33. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2399` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L733) · [Before (L2399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2399)

```diff
-       return null === II || void 0 === II || !II.canManage || AI(II.whitelist, LI) ? "none" : "whitelist" === II.visibility ? "required" : "quiet"
+       return VV + yV(VV, GV)
```

#### 34. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2403-L2407` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L737) · [Before (L2403-L2407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2403-L2407)

```diff
-       if (null === II) return !0;
-       const {
-         visibility: LI
-       } = II;
-       return "public" === LI || "unlisted" === LI || "whitelist" === LI && II.canManage
+       return Math.max(-kV, Math.min(kV, VV))
```

#### 35. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2411-L2421` → after: `L741-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L741-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L741-L747) · [Before (L2411-L2421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2411-L2421)

```diff
-       if (eI) {
-         const eI = LI.filter((LI => !AI(II.whitelist, LI)));
-         return {
-           ...II,
-           whitelist: [...II.whitelist, ...eI]
-         }
-       }
-       return {
-         ...II,
-         whitelist: II.whitelist.filter((II => !AI(LI, II)))
-       }
+       const kV = Math.cos(GV);
+       return FV[0] = kV * Math.sin(VV), FV[1] = -Math.sin(GV), FV[2] = kV * Math.cos(VV), FV
+     }
+ 
+     function LV(VV, GV, FV, kV) {
+       const iV = Math.sqrt(VV * VV + FV * FV);
+       return iV < fV && Math.abs(GV) < fV || (iV >= fV && (kV.heading = Math.atan2(VV, FV)), kV.pitch = XV(Math.atan2(-GV, iV) + 0)), kV
```

#### 36. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2425-L2427` → after: `L751-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L751-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L751-L755) · [Before (L2425-L2427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2425-L2427)

```diff
-       const eI = [];
-       for (let AI = 0; AI < II.length; AI += LI) eI.push(II.slice(AI, AI + LI));
-       return eI
+       return LV(VV[0], VV[1], VV[2], GV)
+     }
+ 
+     function RV(VV, GV, FV) {
+       return LV(GV[0] - VV[0], GV[1] - VV[1], GV[2] - VV[2], FV)
```

#### 37. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2439` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L758) · [Before (L2439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2439)

```diff
-   42712: (II, LI, eI) => {
+   43838: (VV, GV, FV) => {
```

#### 38. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2441` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L760) · [Before (L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2441)

```diff
-       c: () => aI
+       e: () => fV
```

#### 39. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2443-L2444` → after: `L762-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L762-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L762-L767) · [Before (L2443-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2443-L2444)

```diff
-     var AI = eI(73),
-       XI = eI(4126);
+     var kV = FV(4268),
+       iV = FV(4277);
+ 
+     function lV() {
+       document.pointerLockElement && document.exitPointerLock()
+     }
```

#### 40. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L2447-L2459` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L770-L771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/325.js#L770-L771) · [Before (L2447-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/325.js#L2447-L2459)

```diff
-       const II = (0, XI.j)("lobbyLeaderboardInfo");
-       return (0, AI.useMemo)((() => function(II) {
-         if (null === II) return null;
-         const LI = Object.entries(II),
-           eI = LI.filter((II => {
-             let [, LI] = II;
-             return void 0 !== LI
-           }));
-         if (eI.length === LI.length) return II;
-         const AI = Object.fromEntries(eI),
-           XI = Object.keys(II).filter((II => !Object.hasOwn(AI, II)));
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${XI.join(", ")}`), AI
-       }(II)), [II])
+       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lV;
+       (0, iV.w)(kV.f.PointerLock, kV.i.Releasing, 0, 0, 0), VV()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L4-L161) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L4)

```diff
-   43264: (II, LI, eI) => {
+   42626: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => OV,
+       g: () => oV
+     });
+     var kV = FV(4008),
+       iV = FV(1966),
+       lV = FV(76),
+       fV = FV(42628),
+       KV = FV(3981),
+       yV = FV(1690),
+       IV = FV(2645),
+       dV = FV(2605),
+       XV = FV(1979),
+       MV = FV(1565),
+       LV = FV(42632),
+ ... (142 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L6` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L163) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L6)

```diff
-       default: () => tI
+       startWasmPadGameplay: () => xG
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L36` → after: `L165-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L165-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L165-L209) · [Before (L8-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L8-L36)

```diff
-     eI(9343);
-     var AI = eI(73),
-       XI = eI(43272),
-       aI = eI(43531),
-       KI = eI(43634),
-       SI = eI(43656),
-       fI = eI(43660),
-       GI = eI(43736),
-       uI = eI(43738),
-       yI = eI(43742),
-       TI = eI(43778),
-       HI = (eI(43786), eI(424)),
-       vI = eI(896),
-       cI = eI(1438),
-       JI = eI(26),
-       BI = eI(5594),
- ... (13 more removed lines; see GitHub link above)
+     var kV = FV(12999);
+     var iV = FV(27),
+       lV = FV(12894),
+       fV = FV(12907),
+       KV = FV(12250),
+       yV = FV(12288),
+       IV = FV(12265),
+       dV = FV(12225);
+     class XV {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+       update(VV, GV, FV) {
+         const kV = (0, dV.h)(VV, GV.lookDeadzone);
+         if (Math.hypot(kV.x, kV.y) < .9 || Math.abs(kV.x) < Math.abs(kV.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = FV);
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L38-L48` → after: `L211-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L211-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L211-L233) · [Before (L38-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L38-L48)

```diff
-       lI = "ArrowUp",
-       nI = new Set([...Object.keys(FI), lI, "ArrowDown"]),
-       DI = 32,
-       OI = 1,
-       MI = 10,
-       NI = "F4",
-       ZI = "Period",
-       jI = Math.PI / 2 - .001,
-       QI = Math.PI / 6,
-       iI = Math.PI / 6,
-       VI = 1.08,
+       LV = (VV, GV) => GV ? {
+         move: VV.rightStick,
+         look: VV.leftStick
+       } : {
+         move: VV.leftStick,
+         look: VV.rightStick
+       };
+     var jV = FV(1690),
+       RV = FV(6640),
+       eV = FV(42626),
+       gV = FV(2399),
+       YV = FV(1558),
+       wV = FV(12301),
+       oV = FV(12805),
+       OV = FV(12922);
+     const tV = {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L50-L52` → after: `L235-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L235-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L235-L245) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L50-L52)

```diff
-         name: "X",
-         direction: [1, 0, 0],
-         colour: "#e5534b"
+         isOpen: lV.d,
+         openButton: () => (0, KV.i)("emoteWheel"),
+         aim: VV => {
+           iV.i.wX("emoteWheelPadAim", VV)
+         },
+         commit: VV => {
+           iV.i.wX("requestEmoteWheelPadCommit", VV)
+         },
+         close: () => {
+           iV.i.wX("requestEmoteWheelClose")
+         }
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L54-L56` → after: `L247-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L247-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L247-L258) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L54-L56)

```diff
-         name: "Y",
-         direction: [0, 1, 0],
-         colour: "#57ab5a"
+         isOpen: oV.c,
+         openButton: () => (0, KV.i)("chat"),
+         aim: VV => {
+           iV.i.wX(oV.g, VV)
+         },
+         commit: VV => {
+           iV.i.wX(oV.m, VV)
+         },
+         close: () => {
+           iV.i.wX(oV.k)
+         },
+         keptOpenBy: [AV]
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L58-L60` → after: `L260-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L260-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L260-L270) · [Before (L58-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L58-L60)

```diff
-         name: "Z",
-         direction: [0, 0, 1],
-         colour: "#539bf5"
+         isOpen: OV.l,
+         openButton: () => (0, KV.i)("actionButton"),
+         aim: VV => {
+           iV.i.wX(OV.b, VV)
+         },
+         commit: VV => {
+           iV.i.wX(OV.f, VV)
+         },
+         close: () => {
+           iV.i.wX(OV.c)
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L62-L165` → after: `L272-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L272-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L272-L344) · [Before (L62-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L62-L165)

```diff
-       xI = 24,
-       YI = 7,
-       rI = 4,
-       RI = .01,
-       qI = 4;
- 
-     function tI(II) {
-       let {
-         heatmap: LI,
-         scale: eI,
-         fullyOpaqueFrom: OI,
-         bounds: QI,
-         fitBounds: iI,
-         schematic: VI,
-         controls: EI,
-         onStepTime: xI,
- ... (88 more removed lines; see GitHub link above)
+       pV = () => {
+         var VV;
+         return null !== (VV = cV.find((VV => VV.isOpen()))) && void 0 !== VV ? VV : null
+       },
+       aV = VV => (0, KV.K)(VV.openButton()),
+       BV = (VV, GV) => !(0, dV.K)(VV.frame.values, GV);
+     var mV = FV(21),
+       DV = FV(2208),
+       CV = FV(6659),
+       UV = FV(12794),
+       JV = FV(12293),
+       EV = FV(1909),
+       uV = FV(2359),
+       rV = FV(12758),
+       ZV = FV(12917),
+       WV = FV(2645),
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L167-L186` → after: `L346-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L346-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L346-L366) · [Before (L167-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L167-L186)

```diff
-             }(QL.position, IL(QL), DL, ((LI, AI, XI) => (0, zI.x)(II(LI, AI, XI), eI, OI)));
-           return null === AI ? null : {
-             x: AI[0] + FL[0],
-             y: AI[1] + FL[1],
-             z: AI[2] + FL[2],
-             value: II(AI[0], AI[1], AI[2])
-           }
-         }), [dL, LI, FL, QL, DL, eI, OI]),
-         {
-           keyHandlers: EL
-         } = (0, dI.h)({
-           isEnabled: dL,
-           claimedKeyCodes: nI,
-           rM: II => {
-             WL((LI => function(II, LI) {
-               const eI = [Math.sin(II.heading), 0, Math.cos(II.heading)],
- ... (4 more removed lines; see GitHub link above)
+             })(VV, GV.bodies, GV.action), GV = null)
+           },
+           lV = (FV, iV, lV, fV) => {
+             kV(), GV = {
+               action: iV,
+               bodies: FV,
+               heldBy: lV,
+               atMs: fV
+             }, ((VV, GV, FV) => {
+               switch (FV.kind) {
+                 case "reload":
+                   return GV.reloadGun(), void GV.specialActionDown("SpecialAction1");
+                 case "specialAction":
+                   return void GV.specialActionDown(FV.action);
+                 case "customButton":
+                   return void WV.gameBridge.send("pressCustomButton", {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L188` → after: `L368-L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L368-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L368-L383) · [Before (L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L188)

```diff
-             }(null !== LI && void 0 !== LI ? LI : iL.current.fittedView, II)))
+             })(VV, FV, iV)
+           };
+         return {
+           update: (fV, IV, XV, MV) => {
+             var LV;
+             const jV = (0, vV.j)(VV.contextActionInputs()),
+               RV = null !== (LV = jV[0]) && void 0 !== LV ? LV : xV;
+             (0, SV.e)((0, vV.f)(RV) ? RV : null);
+             const eV = (0, vV.b)(jV);
+             (0, SV.g)(eV);
+             const gV = (0, KV.i)("actionButton");
+             if (eV) {
+               const VV = FV.update(IV.wasPressed(gV), IV.isHeld(gV), XV, MV);
+               "tap" === VV ? lV(fV, RV, [gV], XV) : "hold" === VV && (yV.d.consumeButton(gV), iV.i.wX(OV.i, jV))
+             } else FV.release(), IV.wasPressed(gV) && lV(fV, RV, [gV], XV);
+             GV && XV - GV.atMs >= 40 && !GV.heldBy.some((VV => (0, dV.K)(IV.frame.values, VV))) && kV()
```

#### 11. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L190-L249` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L385-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L385-L390) · [Before (L190-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L190-L249)

```diff
-           onZoomChange: wL
-         });
-       (0, AI.useEffect)((() => {
-         const II = GL.current;
-         if (!II) return;
-         let LI;
-         try {
-           LI = function(II, LI) {
-             const eI = new XI.c(II, !0, {
-                 stencil: !1
-               }, !0),
-               AI = new aI.d(eI),
-               [HI, vI, cI] = zI.Q;
-             AI.clearColor = new GI.f(HI / 255, vI / 255, cI / 255, 1);
-             const JI = new KI.c("Heatmap3DCamera", uI.c.Zero(), AI);
-             JI.fov = LI, JI.minZ = .05;
- ... (44 more removed lines; see GitHub link above)
+           pressPicked: (VV, GV) => {
+             lV(VV, GV, [(0, KV.i)("menuConfirm"), (0, KV.i)("actionButton")], performance.now())
+           },
+           release: () => {
+             FV.release(), kV(), (0, SV.e)(null), (0, SV.g)(!1)
+           }
```

#### 12. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L251-L255` → after: `L392-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L392-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L392-L412) · [Before (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L251-L255)

```diff
-         return uL.current = LI, LI.engine.runRenderLoop((() => {
-           const II = LI.camera;
-           II.fov !== LI.targetFieldOfView && (II.fov += (LI.targetFieldOfView - II.fov) * (II.fov > LI.targetFieldOfView ? .3 : .2), Math.abs(LI.targetFieldOfView - II.fov) < 5e-4 && (II.fov = LI.targetFieldOfView), LI.needsRender = !0), LI.needsRender && (LI.IS.render(), LI.need … [truncated]
-         })), () => {
-           uL.current = null, LI.engine.dispose()
+       };
+     var NV = FV(12218);
+     var zV = FV(12854),
+       bV = FV(481),
+       hV = FV(4327),
+       QV = FV(12281),
+       VG = FV(12993);
+     class GG {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
+       }
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(VV, GV) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = GV, this.graceEndsMs = GV + 500);
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L257-L259` → after: `L414-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L414-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L414-L476) · [Before (L257-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L257-L259)

```diff
-       }), []), (0, AI.useEffect)((() => {
-         const II = GL.current;
-         if (!II) return;
+       }
+     }
+     var FG = FV(12973),
+       kG = FV(12856),
+       iG = FV(12863),
+       lG = FV(12868);
+     class fG {
+       constructor(VV) {
+         this.bodies = VV, this.gesture = new PV.e, this.zoomBodies = null
+       }
+       update(VV, GV, FV, kV, iV) {
+         if (!iV) return this.release(), VV.wasPressed(GV);
+         if (null !== this.zoomBodies) return VV.isHeld(GV) || this.endZoom(), !1;
+         const lV = this.gesture.update(VV.wasPressed(GV), VV.isHeld(GV), FV, kV);
+         return "hold" === lV && VV.isHeld(GV) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === lV
+       }
+ ... (47 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L261-L262` → after: `L478-L503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L478-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L478-L503) · [Before (L261-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L261-L262)

```diff
-             hL.current = !1, cL(document.pointerLockElement === II)
-           },
+           XV = null, (0, kG.c)(null)
+         };
+         let cV = !1;
+         const pV = new HV,
+           aV = VV.look,
+           BV = new PV.e,
+           UV = new PV.e,
+           WV = sV(VV),
+           vV = iV.i.subscribe(OV.j, (GV => {
+             WV.pressPicked(VV.bodies(), GV)
+           })),
+           SV = XG(VV, ((VV, GV) => VV.primaryFireDown(!GV)), ((VV, GV) => {
+             VV.primaryFireUp(GV)
+           })),
+           nV = XG(VV, (VV => VV.altFireDown()), ((VV, GV) => {
+             VV.altFireUp(GV)
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L264` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L505) · [Before (L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L264)

```diff
-             hL.current && (hL.current = !1, BL(!1))
+             RG.reset(), eG.reset(), gG.release(), wG.release(), (0, lG.f)(!1), aV.release(), SV.cancel(), (0, iG.g)(!1), nV.cancel(), WV.release(), BV.release(), UV.release(), jV()
```

#### 16. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L266-L271` → after: `L507-L559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L507-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L507-L559) · [Before (L266-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L266-L271)

```diff
-           AI = LI => {
-             const eI = !iL.current.canLock && document.activeElement === II && 0 !== (1 & LI.buttons);
-             if (document.pointerLockElement !== II && !eI) return;
-             const AI = iL.current.mouseSensitivity * wI.f;
-             WL((II => function(II, LI, eI) {
-               const AI = 2 * Math.PI;
+           OG = function() {
+             let kV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+             oG(), LG = !1, kV || (xV = !1, FV = MG, Object.assign(GV, {
+               x: 0,
+               y: 0,
+               magnitude: 0,
+               headingOffset: 0,
+               jumpHeld: !1,
+               jumpPressed: !1,
+               running: !1,
+               sprintHeld: !1
+             }), VV.stopMoving())
+           };
+         let tG = !1;
+         const qG = function(kV, fV, yV) {
+             let XV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (37 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L273-L275` → after: `L561-L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L561-L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L561-L623) · [Before (L273-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L273-L275)

```diff
-                 ...II,
-                 heading: ((II.heading + LI) % AI + AI) % AI,
-                 pitch: Math.max(-jI, Math.min(jI, II.pitch + eI))
+                 running: KV,
+                 latchedAtMs: KV ? -1 / 0 : fV
+               }
+             })(FV, {
+               sprintPressed: kV.wasPressed(jV),
+               magnitude: LV.magnitude,
+               autoSprint: MV.autoSprint,
+               nowMs: yV
+             }), GV.running = FV.running, GV.sprintHeld = kV.isHeld(jV), GV.x = LV.x, GV.y = LV.y, GV.magnitude = LV.speed, GV.headingOffset = LV.headingOffset, LV.magnitude > 0 && (!xV || yV - yG >= 1e3) && (yG = yV, iV.i.wX("stickMoved")), xV = LV.magnitude > 0;
+             const RV = (0, KV.i)("jump");
+             if (GV.jumpHeld = kV.isHeld(RV), GV.jumpPressed = kV.wasPressed(RV), GV.jumpPressed && VV.bodies().jumpDown(), XV) return void VV.move(GV, null);
+             const eV = (0, KV.i)("sneak"),
+               gV = lV.filter({
+                 sneakHeld: kV.isHeld(eV),
+                 sneakPressed: kV.wasPressed(eV),
+                 sneakTogglePressed: wG.update(kV, (0, KV.i)("sneakToggle"), yV, IG(), VV.zoomAllowed())
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L277` → after: `L625-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L625-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L625-L736) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L277)

```diff
-             }(null !== II && void 0 !== II ? II : iL.current.fittedView, LI.movementX * AI, LI.movementY * AI)))
+               null !== XV && (!GV.isHeld(iV) || VV.selectedSlotEmpty() ? jV() : kV - XV >= MV && (jV(), FV.dropItem(!0)))
+             })(GV, kV, FV), WV.update(kV, GV, FV, IG()), TG(GV, FV)
+           },
+           pG = yV.d.register({
+             name: "gameplay",
+             isActive: () => {
+               const GV = xV && "keyboardMouse" === mV.e.get("activeInputDevice") && !(0, JV.F)(),
+                 FV = (0, JV.j)() ? [AV] : [];
+               return ((0, JV.j)() || GV) && (0, wV.g)(FV) && VV.hasPlayer()
+             },
+             onFrame: VV => {
+               const GV = performance.now(),
+                 FV = (0, IV.i)(),
+                 iV = ((VV, GV) => GV ? {
+                   ...VV,
+                   isHeld: FV => FV !== GV && VV.isHeld(FV),
+ ... (96 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L279-L280` → after: `L738-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L738-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L738-L747) · [Before (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L279-L280)

```diff
-         return document.addEventListener("pointerlockchange", LI), document.addEventListener("pointerlockerror", eI), document.addEventListener("pointermove", AI), () => {
-           document.removeEventListener("pointerlockchange", LI), document.removeEventListener("pointerlockerror", eI), document.removeEventListener("pointermove", AI), document.pointerLockElement === II && (0, CI.d)()
+         return {
+           update: (kV, lV, fV) => {
+             FV || (VV.discardPending(), FV = !0);
+             const KV = MV(GV, kV, lV, fV, performance.now());
+             iV(KV.yawRadPerSec, KV.pitchRadPerSec);
+             const yV = VV.drainLookDelta();
+             0 === yV.WU && 0 === yV.PU || (0, qG.u)(gG.T.PadLook, eG.md.Gyro, yV.WU, yV.PU, 0)
+           },
+           release: lV,
+           uninstall: lV
```

#### 20. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L282-L300` → after: `L749-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L749-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L749-L789) · [Before (L282-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L282-L300)

```diff
-       }), []), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && 0 !== yL.width && 0 !== yL.height && (II.engine.resize(), II.needsRender = !0)
-       }), [yL.width, yL.height]), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && (II.targetFieldOfView = ML * (CL ? sI : 1))
-       }), [ML, CL]), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && function(II, LI, eI, AI) {
-           const XI = [],
-             aI = [],
-             KI = [],
-             SI = [];
-           for (let fI = 0; fI < LI.count; fI++) {
-             const II = LI.values[fI],
-               GI = (0, zI.x)(II, eI, AI);
- ... (3 more removed lines; see GitHub link above)
+       },
+       HG = () => {
+         const VV = WG();
+         return null !== VV && 0 !== (vG(VV) & eG.ud.PadSneakToggled)
+       },
+       nG = () => {
+         const VV = (VV => {
+           const GV = VV => function() {
+             return (0, tG.c)(), VV(...arguments)
+           };
+           return {
+             primaryFireDown: GV((VV => (EG(cG, eG.id.Down | (VV ? eG.id.Repeat : 0)), 0))),
+             primaryFireUp: GV((() => {
+               rG(cG)
+             })),
+             altFireDown: GV((() => (uG(pG), 0))),
+ ... (25 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L302-L318` → after: `L791-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L791-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L791-L803) · [Before (L302-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L302-L318)

```diff
-           bI(II.cells, Float32Array.from(XI), Float32Array.from(aI), aI.length / 4), II.translucent = {
-             eD: Float32Array.from(KI),
-             colours: Float32Array.from(SI),
-             count: SI.length / 4
-           }, II.translucentSortedFrom = null, kI(II), II.needsRender = !0
-         }(II, OL, eI, OI)
-       }), [OL, eI, OI]), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && function(II, LI) {
-           II.chunkGridOrigin = LI, II.chunkGridCentre = null, PI(II)
-         }(II, QI.min)
-       }), [QI]), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && function(II, LI, eI) {
-           const AI = [],
-             XI = [];
- ... (1 more removed lines; see GitHub link above)
+         })(WG);
+         let GV = !1,
+           FV = null;
+         const kV = () => {
+           var VV;
+           null === (VV = FV) || void 0 === VV || VV(), FV = null
+         };
+         return {
+           bodies: () => VV,
+           look: PG(),
+           move: (VV, FV) => {
+             var iV;
+             kV();
```

#### 22. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L320-L359` → after: `L805-L821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L805-L821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L805-L821) · [Before (L320-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L320-L359)

```diff
-               positions: II,
-               colours: aI,
-               count: KI
-             } = LI.surface;
-             for (let LI = 0; LI < KI; LI++) {
-               const KI = [II[3 * LI], II[3 * LI + 1], II[3 * LI + 2]];
-               [0, 1, 2].every((II => KI[II] >= eI.min[II] - DI && KI[II] <= eI.max[II] + DI)) && (AI.push(KI[0] - eI.min[0] + .5, KI[1] - eI.min[1] + .5, KI[2] - eI.min[2] + .5), XI.push(aI[3 * LI] / 255, aI[3 * LI + 1] / 255, aI[3 * LI + 2] / 255, 1))
-             }
-           }
-           bI(II.schematicBlocks, Float32Array.from(AI), Float32Array.from(XI), XI.length / 4), II.needsRender = !0
-         }(II, VI, QI)
-       }), [VI, QI]), (0, AI.useEffect)((() => {
-         const II = uL.current;
-         null !== II && null !== II.chunkGrid && (II.chunkGrid.isVisible = mL, II.needsRender = !0)
-       }), [mL, QI]), (0, AI.useEffect)((() => {
-         const II = uL.current;
- ... (24 more removed lines; see GitHub link above)
+               bits: lV,
+               flips: fV
+             } = (VV => {
+               if (null === VV) return {
+                 bits: eG.ld.Peek,
+                 flips: 0
+               };
+               const GV = VV.sneakHeld ? eG.ld.SneakHeld : 0;
+               return "hold" === VV.mode ? {
+                 bits: GV | eG.ld.SneakHoldMode,
+                 flips: VV.sneakTogglePressed ? 1 : 0
+               } : {
+                 bits: GV,
+                 flips: VV.sneakPressed || VV.sneakTogglePressed ? 1 : 0
+               }
+             })(FV);
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L361-L372` → after: `L823-L827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L823-L827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L823-L827) · [Before (L361-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L361-L372)

```diff
-           tabIndex: 0,
-           "aria-label": tI("3D heatmap"),
-           onClick: () => {
-             const II = GL.current;
-             if (null === II) return;
-             if (II.focus({
-                 preventScroll: !0
-               }), vL || !JL) return;
-             const LI = II.requestPointerLock();
-             LI instanceof Promise ? LI.catch((II => {
-               II instanceof DOMException && ("WrongDocumentError" === II.name || "NotSupportedError" === II.name) && BL(!1)
-             })) : hL.current = !0
+           stopMoving: () => {
+             var VV;
+             GV && (GV = !(null !== (VV = WG()) && void 0 !== VV && VV.padMove(0, 0, 0, 0, 0, 0)), kV(), FV = (0, YG.t)((() => {
+               kV(), (0, FG.d)(HG())
+             })))
```

#### 24. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L374-L381` → after: `L829-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L829-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L829-L832) · [Before (L374-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L374-L381)

```diff
-           ...EL,
-           onKeyDown: II => {
-             if (dL && WI.has(II.code)) return II.preventDefault(), void(() => {
-               const II = GL.current;
-               null !== II && document.pointerLockElement === II ? (0, CI.d)() : null === II || void 0 === II || II.blur()
-             })();
-             const LI = FI[II.code];
-             return dL && void 0 !== LI ? (II.preventDefault(), void xI(LI)) : dL && (0, dI.e)("replayPlayPause", II.code) && !(0, dI.e)("Zoom", II.code) ? (II.preventDefault(), void(II.repeat || rI())) : dL && II.code === lI ? (II.preventDefault(), void YI()) : dL && II.code ===  … [truncated]
+           uninstall: kV,
+           deviceChanged: VV => {
+             var FV;
+             "touch" === VV ? ((0, FG.d)(!1), null !== (FV = WG()) && void 0 !== FV && FV.padMove(0, 0, 0, 0, eG.ld.EndToggle, 0) && (GV = !1)) : "gamepad" === VV && (0, FG.d)(HG())
```

#### 25. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L383-L384` → after: `L834-L837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L834-L837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L834-L837) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L383-L384)

```diff
-           onFocus: () => {
-             zL(!0)
+           hasPlayer: () => null !== WG(),
+           isPlayerDead: () => {
+             var VV;
+             return !1 === (null === (VV = WG()) || void 0 === VV ? void 0 : VV.localPlayerAlive())
```

#### 26. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L386-L409` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L839-L841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L839-L841) · [Before (L386-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L386-L409)

```diff
-           onBlur: () => {
-             zL(!1), EL.onBlur()
-           }
-         }), TL && (0, mI.jsx)("div", {
-           className: "StudioHeatmap3DUnavailable SmallTextLight",
-           children: tI("3D view isn't available in this browser.")
-         }), dL && (0, mI.jsx)("div", {
-           className: "StudioHeatmap3DCrosshair"
-         }), (0, mI.jsx)("div", {
-           className: "StudioHeatmap3DCoordinates SmallTextLight",
-           children: QL.position.map(((II, LI) => (II + FL[LI]).toFixed(2))).join(" ")
-         }), mL && (0, mI.jsx)(gI, {
-           heading: QL.heading,
-           pitch: QL.pitch,
-           onViewFrom: II => {
-             const LI = SL(II, -1),
- ... (8 more removed lines; see GitHub link above)
+           isReplayMode: () => {
+             const VV = WG();
+             return null !== VV && 0 !== (vG(VV) & eG.ud.Replay)
```

#### 27. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L411-L417` → after: `L843-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L843-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L843-L845) · [Before (L411-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L411-L417)

```diff
-           onTurn: (II, LI) => {
-             WL((eI => function(II, LI, eI, AI) {
-               return AL(II, LI, {
-                 heading: II.heading + eI * RI,
-                 pitch: Math.max(-jI, Math.min(jI, II.pitch + AI * RI))
-               })
-             }(null !== eI && void 0 !== eI ? eI : iL.current.fittedView, XL(ZL), II, LI)))
+           isFreeCameraOn: () => {
+             const VV = WG();
+             return null !== VV && 0 !== (vG(VV) & eG.ud.FreeCam)
```

#### 28. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L419-L425` → after: `L847-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L847-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/326.js#L847-L872) · [Before (L419-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/326.js#L419-L425)

```diff
-           onFlip: () => {
-             WL((II => function(II, LI) {
-               return AL(II, LI, {
-                 heading: II.heading + Math.PI,
-                 pitch: -II.pitch
-               })
-             }(null !== II && void 0 !== II ? II : iL.current.fittedView, XL(ZL))))
+           targetsBlock: () => SG(WG()),
+           selectedSlotEmpty: () => {
+             var VV;
+             return !(null !== (VV = WG()) && void 0 !== VV && VV.items.held())
+           },
+           pickBlockAllowed: () => (0, jG.h)((VV => RG.b.get(VV))) && !!RG.b.get("canPickBlocks"),
+           zoomAllowed: () => !!RG.b.get("canUseZoomKey"),
+           scrollHotbar: VV => {
+             EG(eG.kd.Hotbar, eG.id.Down | (VV > 0 ? eG.id.Next : 0))
+           },
+           hasFullInventory: wG.s,
+           hasLobbyTab: () => (0, AG.b)({
+             lobbyLeaderboardInfo: RG.b.get("lobbyLeaderboardInfo"),
+             lobbyManage: RG.b.get("lobbyManage")
+           }),
+           contextActionInputs: () => {
+ ... (10 more added lines; see GitHub link above)
```
